/**
 * 语音核心模块：
 * 1. 标准英语范读（Web Speech TTS，自动优选原生自然人声，支持正常/慢速与美式/英式）
 * 2. 真实录音采集（MediaRecorder + AnalyserNode 实时声波动画 + 声学统计）
 * 3. 实时语音识别（Web Speech Recognition，逐词识别 + 置信度）
 * 4. 可选 AI 录音精评（将真实音频发往本地代理 /api/ai-evaluate 进行音素级点评）
 */

window.EI = window.EI || {};
(function () {
let cachedVoices = [];

function loadVoices() {
  if (!window.speechSynthesis) return [];
  const v = window.speechSynthesis.getVoices();
  if (v && v.length > 0) cachedVoices = v;
  return cachedVoices;
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => loadVoices();
}

function pickBestVoice(accent = 'en-US') {
  const voices = loadVoices();
  if (!voices.length) return null;

  const isUK = accent === 'en-GB';
  const preferredNames = isUK
    ? ['Daniel', 'Serena', 'Martha', 'Google UK English Female', 'Microsoft Libby', 'Kate']
    : ['Samantha', 'Zoe', 'Ava', 'Nicky', 'Allison', 'Google US English', 'Microsoft Aria', 'Alex'];

  for (const name of preferredNames) {
    const hit = voices.find((v) => v.name.includes(name) && v.lang.toLowerCase().startsWith('en'));
    if (hit) return hit;
  }
  const exactLang = voices.find((v) => v.lang.toLowerCase().replace('_', '-') === accent.toLowerCase());
  if (exactLang) return exactLang;
  return voices.find((v) => v.lang.toLowerCase().startsWith('en')) || null;
}

let speechRunId = 0;

function stopSpeaking() {
  speechRunId++;
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function speakUtterance(text, { accent = 'en-US', rate = 1.05 } = {}) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis || !text) {
      resolve(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickBestVoice(accent);
    if (voice) utter.voice = voice;
    utter.lang = accent;
    utter.rate = rate;
    utter.pitch = 1.0;

    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        resolve(true);
      }
    };
    utter.onend = finish;
    utter.onerror = finish;
    // Safety timeout in case Safari doesn't fire onend
    const estMs = Math.max(2200, Math.round((text.length * 170) / Math.max(0.4, rate)));
    setTimeout(finish, estMs);
    window.speechSynthesis.speak(utter);
  });
}

function speakText(text, { accent = 'en-US', slow = false, rate = null } = {}) {
  stopSpeaking();
  const targetRate = rate !== null ? rate : (slow ? 0.52 : 1.06);
  return speakUtterance(text, { accent, rate: targetRate });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * 龟速音标/意群拆解朗读：
 * - 单词：按 phoneticParts 逐音节慢读（带屏幕高亮回调）+ 停顿 + 超慢完整连读
 * - 短句：按 chunks 意群逐段慢读（带屏幕高亮回调）+ 停顿 + 慢速整句连读
 */
async function speakPhoneticSlow(item, { accent = 'en-US', onHighlight = () => {} } = {}) {
  stopSpeaking();
  const myRun = speechRunId;

  const isAlive = () => myRun === speechRunId;

  // 1. Word with IPA phonetic parts (e.g. happy -> hap /ˈhæp/ · py /pi/ -> happy)
  if (item && Array.isArray(item.phoneticParts) && item.phoneticParts.length > 0) {
    for (let i = 0; i < item.phoneticParts.length; i++) {
      if (!isAlive()) return false;
      onHighlight(i);
      const part = item.phoneticParts[i];
      await speakUtterance(part.say || part.display, { accent, rate: 0.60 });
      if (!isAlive()) return false;
      await sleep(340);
    }
    if (!isAlive()) return false;
    onHighlight(-1); // highlight whole word blending
    await sleep(160);
    await speakUtterance(item.text, { accent, rate: 0.50 });
    if (isAlive()) onHighlight(null);
    return true;
  }

  // 2. Sentence with phrase chunks (or auto-chunked every 3 words)
  const text = typeof item === 'string' ? item : (item?.text || '');
  let chunks = Array.isArray(item?.chunks) && item.chunks.length > 0 ? item.chunks : null;
  if (!chunks && text.trim().split(/\s+/).length >= 4) {
    const words = text.trim().split(/\s+/);
    chunks = [];
    for (let i = 0; i < words.length; i += 3) {
      chunks.push(words.slice(i, i + 3).join(' '));
    }
  }

  if (chunks && chunks.length > 1) {
    for (let i = 0; i < chunks.length; i++) {
      if (!isAlive()) return false;
      onHighlight(i);
      await speakUtterance(chunks[i], { accent, rate: 0.56 });
      if (!isAlive()) return false;
      await sleep(380);
    }
    if (!isAlive()) return false;
    onHighlight(-1);
    await sleep(160);
    await speakUtterance(text, { accent, rate: 0.62 });
    if (isAlive()) onHighlight(null);
    return true;
  }

  // 3. Single custom word fallback: ultra-slow read twice
  onHighlight(-1);
  await speakUtterance(text, { accent, rate: 0.48 });
  if (isAlive()) onHighlight(null);
  return true;
}

function playAudioBlob(blob) {
  return new Promise((resolve) => {
    if (!blob) {
      resolve(false);
      return;
    }
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.playsInline = true;
    const cleanup = () => {
      URL.revokeObjectURL(url);
      resolve(true);
    };
    audio.onended = cleanup;
    audio.onerror = cleanup;
    audio.play().catch(cleanup);
  });
}

function getSpeechCapabilities() {
  const hasMic = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const hasSR = !!SR;
  const hasTTS = !!window.speechSynthesis;
  const ua = navigator.userAgent || '';
  const isSafari = /^((?!chrome|android).)*safari/i.test(ua);
  const isEdge = /edg\//i.test(ua);
  const isChrome = /chrome/i.test(ua) && !isEdge;
  return { hasMic, hasSR, hasTTS, isSafari, isEdge, isChrome };
}

function chooseMimeType() {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus'
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) return type;
  }
  return '';
}

/**
 * 同步采集录音 + 声波可视化 + 实时语音识别
 */
class RecordingSession {
  constructor({ accent = 'en-US', onWave, onInterim, onError }) {
    this.accent = accent;
    this.onWave = onWave || (() => {});
    this.onInterim = onInterim || (() => {});
    this.onError = onError || (() => {});

    this.stream = null;
    this.audioCtx = null;
    this.analyser = null;
    this.mediaRecorder = null;
    this.chunks = [];
    this.recognition = null;
    this.rafId = null;

    this.startedAt = 0;
    this.peakVolume = 0;
    this.activeFrames = 0;
    this.totalFrames = 0;

    this.finalTranscripts = [];
    this.interimText = '';
    this.maxConfidence = 0;
    this.srError = null;
    this.isActive = false;
  }

  async start() {
    stopSpeaking();
    this.isActive = true;
    this.startedAt = Date.now();

    // 1. Acquire microphone
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (!window.isSecureContext && window.location.hostname !== 'localhost') {
        throw new Error('手机浏览器要求使用 HTTPS 安全网址才能开启麦克风！请改用 https://' + window.location.hostname + ':8766 打开。');
      }
      throw new Error('当前浏览器不支持麦克风录音，请使用新版 Safari / Edge / Chrome 打开。');
    }
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    });

    // 2. Setup live audio analyser for waveform + acoustic stats
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      this.audioCtx = new AudioCtx();
      const source = this.audioCtx.createMediaStreamSource(this.stream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 128;
      source.connect(this.analyser);
      this._pumpWave();
    }

    // 3. Setup MediaRecorder to save actual child audio
    if (typeof MediaRecorder !== 'undefined') {
      const mimeType = chooseMimeType();
      this.mediaRecorder = mimeType
        ? new MediaRecorder(this.stream, { mimeType })
        : new MediaRecorder(this.stream);
      this.chunks = [];
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) this.chunks.push(e.data);
      };
      this.mediaRecorder.start(120);
    }

    // 4. Setup Web Speech Recognition
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        this.recognition = new SR();
        this.recognition.lang = this.accent;
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 3;

        this.recognition.onresult = (event) => {
          let interim = '';
          const finals = [];
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) {
              const alts = [];
              for (let k = 0; k < res.length; k++) {
                alts.push(res[k].transcript.trim());
                if (res[k].confidence > this.maxConfidence) {
                  this.maxConfidence = res[k].confidence;
                }
              }
              finals.push(alts);
            } else {
              interim += res[0].transcript;
            }
          }
          // Merge multiple final segments
          if (finals.length > 0) {
            const primary = finals.map((a) => a[0]).join(' ').trim();
            const alt1 = finals.map((a) => a[1] || a[0]).join(' ').trim();
            const alt2 = finals.map((a) => a[2] || a[0]).join(' ').trim();
            this.finalTranscripts = Array.from(new Set([primary, alt1, alt2].filter(Boolean)));
          }
          this.interimText = interim.trim();
          const preview = [this.finalTranscripts[0], this.interimText].filter(Boolean).join(' ');
          this.onInterim(preview);
        };

        this.recognition.onerror = (e) => {
          this.srError = e.error || 'unknown';
          this.onError(this.srError);
        };

        this.recognition.start();
      } catch (err) {
        this.srError = err.message || 'init-failed';
      }
    } else {
      this.srError = 'unsupported';
    }
  }

  _pumpWave() {
    if (!this.isActive || !this.analyser) return;
    const bufferLen = this.analyser.frequencyBinCount;
    const timeData = new Uint8Array(bufferLen);
    const freqData = new Uint8Array(bufferLen);

    const tick = () => {
      if (!this.isActive) return;
      this.analyser.getByteTimeDomainData(timeData);
      this.analyser.getByteFrequencyData(freqData);

      // Compute RMS volume
      let sumSq = 0;
      for (let i = 0; i < timeData.length; i++) {
        const v = (timeData[i] - 128) / 128;
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / timeData.length);
      if (rms > this.peakVolume) this.peakVolume = rms;
      this.totalFrames++;
      if (rms > 0.032) this.activeFrames++;

      // Build 18 bars for UI
      const bars = [];
      const step = Math.max(1, Math.floor(freqData.length / 18));
      for (let b = 0; b < 18; b++) {
        const val = freqData[Math.min(freqData.length - 1, b * step)] / 255;
        bars.push(Math.max(0.12, Math.min(1, val * 1.45)));
      }
      this.onWave(bars, rms);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  async stop() {
    if (!this.isActive) return null;
    this.isActive = false;
    const durationMs = Date.now() - this.startedAt;

    if (this.rafId) cancelAnimationFrame(this.rafId);

    // Stop speech recognition and give it a brief moment to emit final result
    const srDone = new Promise((resolve) => {
      if (!this.recognition) return resolve();
      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };
      this.recognition.onend = done;
      try {
        this.recognition.stop();
      } catch (_) {
        done();
      }
      setTimeout(done, 550);
    });

    // Stop MediaRecorder and collect audio blob
    const blobDone = new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        return resolve(null);
      }
      const mimeType = this.mediaRecorder.mimeType || 'audio/webm';
      this.mediaRecorder.onstop = () => {
        const blob = this.chunks.length > 0 ? new Blob(this.chunks, { type: mimeType }) : null;
        resolve(blob);
      };
      try {
        this.mediaRecorder.stop();
      } catch (_) {
        resolve(null);
      }
    });

    const [audioBlob] = await Promise.all([blobDone, srDone]);

    // Release mic resources
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
    }
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
    }

    // Collect transcripts (fallback to interim if final wasn't emitted before stop)
    const transcripts = [...this.finalTranscripts];
    if (this.interimText) {
      const combined = [this.finalTranscripts[0], this.interimText].filter(Boolean).join(' ').trim();
      if (combined && !transcripts.includes(combined)) {
        transcripts.unshift(combined);
      }
    }

    return {
      audioBlob,
      transcripts,
      confidence: this.maxConfidence || 0.85,
      srError: this.srError,
      acousticStats: {
        durationMs,
        peakVolume: this.peakVolume,
        activeRatio: this.totalFrames > 0 ? this.activeFrames / this.totalFrames : 0
      }
    };
  }
}

/**
 * 可选：将真实录音发给本地代理的 AI 评测接口，获取更细致的音素级反馈
 */
async function requestAIEvaluation({ audioBlob, targetText, settings }) {
  if (!settings?.aiApiKey || !settings?.aiApiUrl || !audioBlob) return null;
  try {
    const base64 = await blobToBase64(audioBlob);
    const resp = await fetch('/api/ai-evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        apiUrl: settings.aiApiUrl,
        apiKey: settings.aiApiKey,
        model: settings.aiModel || 'gpt-4o-mini-audio-preview',
        targetText,
        audioBase64: base64,
        mimeType: audioBlob.type || 'audio/webm'
      })
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (data && typeof data.score === 'number') return data;
    return null;
  } catch (e) {
    console.warn('AI eval skipped:', e);
    return null;
  }
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = String(reader.result || '');
      resolve(res.split(',')[1] || '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

window.EI.speech = {
  speakText,
  speakPhoneticSlow,
  stopSpeaking,
  playAudioBlob,
  getSpeechCapabilities,
  RecordingSession,
  requestAIEvaluation
};
})();
