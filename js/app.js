(function () {
const { DEFAULT_UNITS, CHANNELS, soundFX, storage, scoring, speech } = window.EI;
const {
  loadState,
  saveState,
  resetAllProgress,
  saveRecordingEntry,
  listRecordings,
  deleteRecordingEntry,
  clearAllRecordings
} = storage;
const { evaluatePronunciation, tokenizeDisplayWords } = scoring;
const {
  speakText,
  speakPhoneticSlow,
  stopSpeaking,
  playAudioBlob,
  getSpeechCapabilities,
  RecordingSession,
  requestAIEvaluation
} = speech;

/* ==================== App Runtime State ==================== */
let appState = loadState();
soundFX.muted = !!appState.settings.muteFx;

let currentView = 'map'; // 'map' | 'practice' | 'review' | 'parent'
let activeChannel = 'all'; // 'all' | 'g3b' | 'g4a' | 'ext'
let activeUnitId = DEFAULT_UNITS[0].id;
let activeStage = 'words'; // 'words' | 'sentences' | 'boss'
let activeIndex = 0;

let activeSession = null;
let isRecording = false;
let latestRecordingBlob = null;
let latestEvaluation = null;
let latestSrError = null;
let bossHintVisible = true;
let bossRoundCleared = {};

const mainEl = document.getElementById('main-content');
const toastEl = document.getElementById('toast');
const modalOverlay = document.getElementById('modal-overlay');
const modalCard = document.getElementById('modal-card');

/* ==================== Helpers ==================== */
function getUnitsWithCustom() {
  return DEFAULT_UNITS.map((u) => {
    const extras = (appState.customItems || []).filter((c) => c.unitId === u.id);
    const extraWords = extras.filter((e) => e.type === 'word');
    const extraSentences = extras.filter((e) => e.type === 'sentence');
    return {
      ...u,
      words: [...u.words, ...extraWords],
      sentences: [...u.sentences, ...extraSentences]
    };
  });
}

function getUnit(unitId) {
  return getUnitsWithCustom().find((u) => u.id === unitId) || getUnitsWithCustom()[0];
}

function getUnitProg(unitId) {
  if (!appState.unitProgress[unitId]) {
    appState.unitProgress[unitId] = { energy: 0, bossCleared: false, itemScores: {} };
  }
  return appState.unitProgress[unitId];
}

function getPetInfo(totalStars) {
  if (totalStars >= 60) return { level: 4, name: '星际英语王 Sparky', next: 100, mood: 'crown' };
  if (totalStars >= 30) return { level: 3, name: '闪电领航员 Sparky', next: 60, mood: 'cool' };
  if (totalStars >= 10) return { level: 2, name: '能量小火花 Sparky', next: 30, mood: 'happy' };
  return { level: 1, name: '元气能量芽 Sparky', next: 10, mood: 'cute' };
}

function renderMascotSVG(stars) {
  const pet = getPetInfo(stars);
  const crown = pet.level >= 4
    ? `<path d="M26 20 L33 10 L40 18 L47 10 L54 20 Z" fill="#FDE047" stroke="#B45309" stroke-width="2"/>`
    : `<path d="M40 10 L44 21 L36 21 Z" fill="#FDE047"/>`;
  return `
    <svg width="78" height="78" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${crown}
      <circle cx="40" cy="45" r="24" fill="#FDE047" stroke="#F59E0B" stroke-width="3"/>
      <circle cx="32" cy="41" r="3.5" fill="#1E293B"/>
      <circle cx="48" cy="41" r="3.5" fill="#1E293B"/>
      <circle cx="33" cy="40" r="1.2" fill="#FFFFFF"/>
      <circle cx="49" cy="40" r="1.2" fill="#FFFFFF"/>
      <ellipse cx="26" cy="47" rx="3.5" ry="2" fill="#FB7185" opacity="0.65"/>
      <ellipse cx="54" cy="47" rx="3.5" ry="2" fill="#FB7185" opacity="0.65"/>
      <path d="M33 50 Q40 57 47 50" stroke="#1E293B" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>
  `;
}

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2800);
}

function showModal(html) {
  modalCard.innerHTML = html;
  modalOverlay.classList.remove('hidden');
}

function closeModal() {
  modalOverlay.classList.add('hidden');
}

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTime(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function updateTopBar() {
  document.getElementById('stat-streak-val').textContent = appState.streakDays || 1;
  document.getElementById('stat-energy-val').textContent = appState.totalEnergy || 0;
  document.getElementById('stat-stars-val').textContent = appState.totalStars || 0;

  const weakCount = Object.keys(appState.weakItems || {}).length;
  const badge = document.getElementById('review-badge');
  badge.textContent = weakCount;
  badge.classList.toggle('hidden', weakCount === 0);

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const v = btn.dataset.view;
    btn.classList.toggle('active', v === currentView || (v === 'map' && currentView === 'practice'));
  });
}

/* ==================== Navigation ==================== */
function navigate(view, opts = {}) {
  stopActiveRecordingSilently();
  stopSpeaking();
  latestEvaluation = null;
  latestRecordingBlob = null;
  latestSrError = null;
  bossHintVisible = true;

  currentView = view;
  if (opts.unitId) activeUnitId = opts.unitId;
  if (opts.stage) activeStage = opts.stage;
  if (typeof opts.index === 'number') activeIndex = opts.index;

  updateTopBar();
  renderCurrentView();
}

function stopActiveRecordingSilently() {
  if (activeSession && isRecording) {
    isRecording = false;
    activeSession.stop().catch(() => {});
    activeSession = null;
  }
}

function renderCurrentView() {
  if (currentView === 'map') renderMapView();
  else if (currentView === 'practice') renderPracticeView();
  else if (currentView === 'review') renderReviewView();
  else if (currentView === 'parent') renderParentView();
}

/* ==================== VIEW 1: Island Map ==================== */
function renderMapView() {
  const allUnits = getUnitsWithCustom();
  const channels = CHANNELS || [{ id: 'all', label: '全部岛屿', icon: '🗺️' }];
  const units = activeChannel === 'all'
    ? allUnits
    : allUnits.filter((u) => u.channel === activeChannel);
  const pet = getPetInfo(appState.totalStars || 0);
  const caps = getSpeechCapabilities();
  const clearedCount = allUnits.filter((u) => getUnitProg(u.id).bossCleared).length;

  const browserTip = caps.isChrome
    ? '💡 提示：如无外网代理，用 Safari / Edge 浏览器可获得最稳定的逐词判音体验'
    : '✅ 当前浏览器支持麦克风录音与语音评测';

  const isFileProtocol = window.location.protocol === 'file:';
  const fileBanner = isFileProtocol
    ? `<div style="background:#fffbeb;border:2px solid #fcd34d;color:#92400e;border-radius:16px;padding:12px 16px;margin-bottom:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:14px;font-weight:700;">
        <span>📌 当前是直接打开的本地文件，已可正常浏览和听范读；如需稳定使用麦克风录音判音，推荐点击右侧打开本地服务版：</span>
        <a href="http://localhost:8765" class="btn btn-energy btn-sm" style="text-decoration:none;">⚡ 打开完整录音版 (localhost:8765)</a>
      </div>`
    : '';

  mainEl.innerHTML = `
    ${fileBanner}
    <section class="hero-banner">
      <div class="mascot-box">${renderMascotSVG(appState.totalStars || 0)}</div>
      <div class="hero-info">
        <h2>你好呀！我是 ${pet.name} (Lv.${pet.level})</h2>
        <p>覆盖 <strong>沪教三下进阶 + 四上抢跑 + 课外实景延伸</strong>！攒够 <strong>60⚡ 能量</strong> 即可解锁轻松好玩的 BOSS 情景问答关！</p>
        <div class="hero-badges">
          <span class="hero-chip">🎤 今日已开口 ${appState.todayCount || 0} 句</span>
          <span class="hero-chip">🏆 已点亮 ${clearedCount} / ${allUnits.length} 座岛</span>
          <span class="hero-chip">${browserTip}</span>
        </div>
      </div>
      <div class="hero-cta">
        <button class="btn btn-energy" id="btn-quick-start">⚡ 开始今日充能</button>
      </div>
    </section>

    <div class="section-header">
      <h3>🗺️ 进阶口语冒险地图（三下 · 四上 · 课外延伸）</h3>
      <span style="font-size:13px;color:var(--text-muted);font-weight:700;">按频道切换，点击任意小关立即开口</span>
    </div>

    <div class="channel-bar">
      ${channels.map((ch) => {
        const cnt = ch.id === 'all' ? allUnits.length : allUnits.filter((u) => u.channel === ch.id).length;
        return `
          <button class="channel-pill ${activeChannel === ch.id ? 'active' : ''}" data-channel="${ch.id}">
            ${ch.icon} ${escapeHtml(ch.label)}
            <span class="channel-count">(${cnt})</span>
          </button>
        `;
      }).join('')}
    </div>

    <div class="island-grid">
      ${units.map((u) => {
        const prog = getUnitProg(u.id);
        const pct = Math.min(100, Math.round((prog.energy / u.maxEnergy) * 100));
        const wordsDone = u.words.filter((w) => (prog.itemScores[w.id]?.stars || 0) >= 2).length;
        const sentDone = u.sentences.filter((s) => (prog.itemScores[s.id]?.stars || 0) >= 2).length;
        const bossUnlocked = prog.energy >= u.requiredEnergy;

        return `
          <article class="island-card">
            <div class="island-top" style="background: ${u.themeGradient};">
              <div>
                <span class="island-unit-code">${escapeHtml(u.unitCode)}</span>
                <h4>${escapeHtml(u.title)}</h4>
                <div class="island-cn-title">${escapeHtml(u.cnTitle)}</div>
              </div>
              <div class="island-emoji">${u.emoji}</div>
            </div>
            <div class="island-body">
              <div>
                <div class="energy-meter-label">
                  <span>⚡ 岛屿能量</span>
                  <span style="color:${bossUnlocked ? '#059669' : '#d97706'}">
                    ${prog.energy} / ${u.maxEnergy} ⚡ ${bossUnlocked ? '（BOSS已解锁！）' : `（还差 ${u.requiredEnergy - prog.energy}⚡ 解锁BOSS）`}
                  </span>
                </div>
                <div class="energy-bar-track">
                  <div class="energy-bar-fill ${bossUnlocked ? 'charged' : ''}" style="width: ${pct}%;"></div>
                </div>
              </div>

              <div class="stage-pills">
                <button class="stage-pill ${wordsDone === u.words.length ? 'done' : ''}" data-open-unit="${u.id}" data-stage="words">
                  🔤 单词充能
                  <span class="stage-pill-sub">${wordsDone}/${u.words.length} 词</span>
                </button>
                <button class="stage-pill ${sentDone === u.sentences.length ? 'done' : ''}" data-open-unit="${u.id}" data-stage="sentences">
                  💬 短句加速
                  <span class="stage-pill-sub">${sentDone}/${u.sentences.length} 句</span>
                </button>
                <button class="stage-pill ${prog.bossCleared ? 'done' : bossUnlocked ? '' : 'locked'}" data-open-unit="${u.id}" data-stage="boss">
                  ${prog.bossCleared ? '🏆 已通关' : bossUnlocked ? '👾 打BOSS' : '🔒 BOSS关'}
                  <span class="stage-pill-sub">${prog.bossCleared ? '可再挑战' : bossUnlocked ? '立即挑战' : `需${u.requiredEnergy}⚡`}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  document.getElementById('btn-quick-start').addEventListener('click', () => {
    soundFX.click();
    const nextUnit = units.find((u) => !getUnitProg(u.id).bossCleared) || units[0] || allUnits[0];
    navigate('practice', { unitId: nextUnit.id, stage: 'words', index: 0 });
  });

  mainEl.querySelectorAll('[data-channel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.click();
      activeChannel = btn.dataset.channel;
      renderMapView();
    });
  });

  mainEl.querySelectorAll('[data-open-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.click();
      const unitId = btn.dataset.openUnit;
      const stage = btn.dataset.stage;
      const u = getUnit(unitId);
      const prog = getUnitProg(unitId);
      if (stage === 'boss' && prog.energy < u.requiredEnergy) {
        showToast(`还需要积累 ${u.requiredEnergy - prog.energy} ⚡ 能量才能解锁 ${u.bossName} 哦！先去单词或短句站充能吧！`);
        navigate('practice', { unitId, stage: 'words', index: 0 });
        return;
      }
      navigate('practice', { unitId, stage, index: 0 });
    });
  });
}

/* ==================== VIEW 2: Practice & Boss Arena ==================== */
function renderPracticeView() {
  const unit = getUnit(activeUnitId);
  const prog = getUnitProg(unit.id);
  const bossUnlocked = prog.energy >= unit.requiredEnergy;
  const pct = Math.min(100, Math.round((prog.energy / unit.maxEnergy) * 100));

  const headerHtml = `
    <section class="practice-header">
      <div class="practice-header-top">
        <div style="display:flex;align-items:center;gap:12px;">
          <button class="btn btn-ghost btn-sm" id="btn-back-map">← 返回地图</button>
          <div>
            <div style="font-size:12px;color:var(--text-muted);font-weight:800;">${escapeHtml(unit.unitCode)} · ${escapeHtml(unit.cnTitle)}</div>
            <div style="font-size:18px;font-weight:900;">${unit.emoji} ${escapeHtml(unit.title)}</div>
          </div>
        </div>

        <div class="unit-energy-widget">
          <div class="energy-meter-label">
            <span>⚡ 当前岛屿能量</span>
            <span>${prog.energy} / ${unit.maxEnergy} ⚡</span>
          </div>
          <div class="energy-bar-track">
            <div class="energy-bar-fill ${bossUnlocked ? 'charged' : ''}" style="width:${pct}%"></div>
          </div>
        </div>

        <div style="display:flex;gap:8px;">
          <button class="btn btn-ghost btn-sm" id="btn-toggle-cn">
            ${appState.settings.hideCn ? '👁️ 显示中文' : '🙈 隐藏中文挑战'}
          </button>
          <button class="btn btn-ghost btn-sm" id="btn-toggle-accent">
            🌐 ${appState.settings.accent === 'en-GB' ? '英音 UK' : '美音 US'}
          </button>
        </div>
      </div>

      <div class="stage-tabs">
        <button class="stage-tab ${activeStage === 'words' ? 'active' : ''}" data-switch-stage="words">
          🔤 第1关：单词充能 (+10⚡)
        </button>
        <button class="stage-tab ${activeStage === 'sentences' ? 'active' : ''}" data-switch-stage="sentences">
          💬 第2关：短句加速 (+15⚡)
        </button>
        <button class="stage-tab ${activeStage === 'boss' ? 'active' : ''} ${bossUnlocked ? 'boss-ready' : 'locked'}" data-switch-stage="boss">
          ${prog.bossCleared ? '🏆' : bossUnlocked ? '👾' : '🔒'} 终极关：BOSS情景闯关 ${bossUnlocked ? '' : `(需${unit.requiredEnergy}⚡)`}
        </button>
      </div>
    </section>
  `;

  if (activeStage === 'boss') {
    mainEl.innerHTML = headerHtml + renderBossArenaHtml(unit, prog);
    bindPracticeHeaderEvents(unit);
    bindBossEvents(unit);
  } else {
    const items = activeStage === 'words' ? unit.words : unit.sentences;
    if (activeIndex >= items.length) activeIndex = 0;
    const item = items[activeIndex];
    mainEl.innerHTML = headerHtml + renderItemPracticeHtml(unit, prog, items, item);
    bindPracticeHeaderEvents(unit);
    bindItemPracticeEvents(unit, items, item);
  }
}

function bindPracticeHeaderEvents(unit) {
  document.getElementById('btn-back-map').addEventListener('click', () => {
    soundFX.click();
    navigate('map');
  });

  document.getElementById('btn-toggle-cn').addEventListener('click', () => {
    appState.settings.hideCn = !appState.settings.hideCn;
    saveState(appState);
    renderPracticeView();
  });

  document.getElementById('btn-toggle-accent').addEventListener('click', () => {
    appState.settings.accent = appState.settings.accent === 'en-US' ? 'en-GB' : 'en-US';
    saveState(appState);
    showToast(`已切换为 ${appState.settings.accent === 'en-GB' ? '英式发音 (UK)' : '美式发音 (US)'}`);
    renderPracticeView();
  });

  mainEl.querySelectorAll('[data-switch-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.click();
      const targetStage = btn.dataset.switchStage;
      const prog = getUnitProg(unit.id);
      if (targetStage === 'boss' && prog.energy < unit.requiredEnergy) {
        showToast(`还差 ${unit.requiredEnergy - prog.energy} ⚡ 能量！继续跟读单词或短句就能解锁 BOSS 啦！`);
        return;
      }
      activeStage = targetStage;
      activeIndex = 0;
      latestEvaluation = null;
      latestRecordingBlob = null;
      latestSrError = null;
      bossHintVisible = true;
      renderPracticeView();
    });
  });
}

function renderTargetTokensHtml(text, evalResult) {
  if (evalResult && Array.isArray(evalResult.wordDetails) && evalResult.wordDetails.length > 0) {
    return evalResult.wordDetails
      .map((wd) => {
        const title = wd.status === 'good'
          ? '读得很准！点击单听'
          : `系统听到「${wd.spoken}」，点击单听该词`;
        return `<span class="word-token ${wd.status}" data-speak-word="${escapeHtml(wd.clean || wd.word)}" title="${escapeHtml(title)}">${escapeHtml(wd.word)}</span>`;
      })
      .join('');
  }
  return tokenizeDisplayWords(text)
    .map((tok) => `<span class="word-token" data-speak-word="${escapeHtml(tok.clean || tok.display)}" title="点击单听此词">${escapeHtml(tok.display)}</span>`)
    .join('');
}

function renderWaveformHtml() {
  return `
    <div class="waveform" id="waveform">
      ${Array.from({ length: 18 }, () => `<div class="wave-bar"></div>`).join('')}
    </div>
  `;
}

function renderResultPanelHtml(evalRes, energyEarned, srError) {
  if (!evalRes) return '';
  const starsStr = '⭐'.repeat(evalRes.stars) + '☆'.repeat(Math.max(0, 3 - evalRes.stars));
  const isRetry = !evalRes.passed;
  const fallbackNote = (srError === 'network' || evalRes.mode === 'acoustic')
    ? `<div class="fallback-notice">ℹ️ <strong>家长提示：</strong>当前浏览器内置语音识别网络受限，已自动启用「声学流畅度评测 + 真实录音回放」。想体验精准逐词红绿判音，建议使用 <strong>Mac Safari 或 Edge 浏览器</strong>打开本页面，或在「家长看板」配置 AI 评测密钥。</div>`
    : '';

  return `
    <div class="result-panel ${isRetry ? 'retry' : ''}">
      <div class="result-top">
        <div class="result-stars">${starsStr}</div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="result-score-pill">${evalRes.score} 分</span>
          ${energyEarned > 0 ? `<span class="energy-gain-badge">+${energyEarned} ⚡ 能量</span>` : ''}
        </div>
      </div>
      <div class="result-feedback">${escapeHtml(evalRes.feedback)}</div>
      ${evalRes.recognizedText ? `<div class="result-heard">👂 识别到的发音：<strong>${escapeHtml(evalRes.recognizedText)}</strong></div>` : ''}
      ${evalRes.aiTip ? `<div class="result-heard" style="border-left:3px solid #6366f1;">🤖 AI 精评建议：${escapeHtml(evalRes.aiTip)}</div>` : ''}
      ${fallbackNote}
    </div>
  `;
}

function renderItemPracticeHtml(unit, prog, items, item) {
  const isStretch = (item.level || '').includes('拔高');
  const best = prog.itemScores[item.id];
  const energyGainPreview = latestEvaluation?.energyEarned || 0;

  return `
    <section class="practice-card">
      <div class="item-meta-row">
        <span class="level-tag ${isStretch ? 'stretch' : ''}">
          ${isStretch ? '🚀 ' : '📘 '}${escapeHtml(item.level || '核心练习')}
        </span>
        <div class="item-dots">
          ${items.map((it, idx) => {
            const done = (prog.itemScores[it.id]?.stars || 0) >= 2;
            return `<button class="item-dot ${idx === activeIndex ? 'current' : done ? 'done' : ''}" data-jump-idx="${idx}" title="第 ${idx + 1} 题"></button>`;
          }).join('')}
        </div>
        <span style="font-size:13px;font-weight:800;color:var(--text-muted);">
          ${best ? `历史最高 ${best.bestScore}分 ${'⭐'.repeat(best.stars)}` : `第 ${activeIndex + 1} / ${items.length} 题`}
        </span>
      </div>

      <div class="prompt-emoji">${item.emoji || '🗣️'}</div>

      <div class="target-sentence" id="target-sentence">
        ${renderTargetTokensHtml(item.text, latestEvaluation)}
      </div>

      ${Array.isArray(item.phoneticParts) && item.phoneticParts.length > 0 ? `
        <div class="phonetic-line">总音标：${escapeHtml(item.phonetic || '')} · 点击下方音节可单独听发音</div>
        <div class="phonetic-chips" id="phonetic-chips">
          ${item.phoneticParts.map((part, idx) => `
            <button type="button" class="phonetic-chip" data-part-idx="${idx}" data-part-say="${escapeHtml(part.say || part.display)}">
              <span class="phonetic-chip-letters">${escapeHtml(part.display)}</span>
              <span class="phonetic-chip-ipa">${escapeHtml(part.ipa)}</span>
            </button>
            ${idx < item.phoneticParts.length - 1 ? '<span class="phonetic-sep">+</span>' : ''}
          `).join('')}
        </div>
      ` : (item.phonetic || item.syllables) ? `
        <div class="phonetic-line">
          ${item.phonetic ? escapeHtml(item.phonetic) : ''}
          ${item.syllables ? ` · 拼读拆分：<strong>${escapeHtml(item.syllables)}</strong>` : ''}
        </div>
      ` : ''}

      ${Array.isArray(item.chunks) && item.chunks.length > 0 ? `
        <div class="chunk-chips" id="chunk-chips" title="点击任意意群分段慢听">
          ${item.chunks.map((ch, idx) => `
            <button type="button" class="chunk-chip" data-chunk-idx="${idx}" data-chunk-say="${escapeHtml(ch)}">
              ${idx + 1}. ${escapeHtml(ch)}
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div class="cn-meaning ${appState.settings.hideCn ? 'hidden' : ''}">
        ${escapeHtml(item.cn)}
      </div>

      ${item.tip ? `<div class="tip-box">💡 发音小妙招：${escapeHtml(item.tip)}</div>` : ''}

      <div class="audio-controls">
        <button class="btn btn-soft" id="btn-play-normal">🔊 标准常速范读</button>
        <button class="btn btn-energy" id="btn-play-slow">${Array.isArray(item.phoneticParts) ? '🐢 龟速音标拼读' : '🐢 龟速分段慢读'}</button>
        <button class="btn btn-ghost" id="btn-play-mine" ${latestRecordingBlob ? '' : 'disabled'}>🎧 听我的录音</button>
        <button class="btn btn-purple" id="btn-play-compare" ${latestRecordingBlob ? '' : 'disabled'}>🆚 原音对比</button>
      </div>

      <div class="recorder-zone ${isRecording ? 'recording' : ''}" id="recorder-zone">
        ${renderWaveformHtml()}
        <button class="record-btn ${isRecording ? 'recording' : ''}" id="btn-record">
          ${isRecording ? '⏹️ 读完了，点我评判' : '🎤 点击开始跟读录音'}
        </button>
        <div class="live-transcript" id="live-transcript">
          ${isRecording ? '正在认真倾听你的英语发音…' : '提示：点击上方任意单个英语单词，都可以单独听发音哦'}
        </div>
        <div class="hotkey-hint">⌨️ 电脑快捷键：按空格键（Space）可快速开始/结束录音</div>
      </div>

      ${renderResultPanelHtml(latestEvaluation, energyGainPreview, latestSrError)}

      <div class="practice-nav-footer">
        <button class="btn btn-ghost" id="btn-prev" ${activeIndex === 0 ? 'disabled' : ''}>← 上一题</button>
        <button class="btn btn-success" id="btn-next">
          ${activeIndex < items.length - 1 ? '下一题 →' : (activeStage === 'words' ? '去第2关：短句加速 →' : '检查 BOSS 能量状态 →')}
        </button>
      </div>
    </section>
  `;
}

function bindItemPracticeEvents(unit, items, item) {
  // Click any word to hear it slowly
  mainEl.querySelectorAll('[data-speak-word]').forEach((el) => {
    el.addEventListener('click', () => {
      speakText(el.dataset.speakWord, { accent: appState.settings.accent, slow: true });
    });
  });

  mainEl.querySelectorAll('[data-jump-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.click();
      activeIndex = Number(btn.dataset.jumpIdx);
      latestEvaluation = null;
      latestRecordingBlob = null;
      latestSrError = null;
      renderPracticeView();
    });
  });

  document.getElementById('btn-play-normal').addEventListener('click', () => {
    speakText(item.text, { accent: appState.settings.accent, slow: false });
  });

  // Single phonetic syllable chip click
  mainEl.querySelectorAll('[data-part-say]').forEach((el) => {
    el.addEventListener('click', () => {
      mainEl.querySelectorAll('.phonetic-chip').forEach((c) => c.classList.remove('active'));
      el.classList.add('active');
      speakText(el.dataset.partSay, { accent: appState.settings.accent, rate: 0.62 }).then(() => {
        el.classList.remove('active');
      });
    });
  });

  // Single sentence chunk chip click
  mainEl.querySelectorAll('[data-chunk-say]').forEach((el) => {
    el.addEventListener('click', () => {
      mainEl.querySelectorAll('.chunk-chip').forEach((c) => c.classList.remove('active'));
      el.classList.add('active');
      speakText(el.dataset.chunkSay, { accent: appState.settings.accent, rate: 0.56 }).then(() => {
        el.classList.remove('active');
      });
    });
  });

  document.getElementById('btn-play-slow').addEventListener('click', () => {
    speakPhoneticSlow(item, {
      accent: appState.settings.accent,
      onHighlight: (idx) => {
        const pChips = mainEl.querySelectorAll('.phonetic-chip');
        const cChips = mainEl.querySelectorAll('.chunk-chip');
        pChips.forEach((c, i) => c.classList.toggle('active', idx === -1 || i === idx));
        cChips.forEach((c, i) => c.classList.toggle('active', idx === -1 || i === idx));
      }
    });
  });

  document.getElementById('btn-play-mine').addEventListener('click', () => {
    if (latestRecordingBlob) playAudioBlob(latestRecordingBlob);
  });

  document.getElementById('btn-play-compare').addEventListener('click', async () => {
    if (!latestRecordingBlob) return;
    showToast('🔊 先听标准范读，再听你的录音对比～');
    await speakText(item.text, { accent: appState.settings.accent, slow: false });
    await new Promise((r) => setTimeout(r, 350));
    await playAudioBlob(latestRecordingBlob);
  });

  document.getElementById('btn-record').addEventListener('click', () => {
    toggleRecordForTarget({
      unit,
      item,
      targetText: item.text,
      baseEnergy: activeStage === 'words' ? 10 : 15
    });
  });

  document.getElementById('btn-prev').addEventListener('click', () => {
    if (activeIndex > 0) {
      soundFX.click();
      activeIndex--;
      latestEvaluation = null;
      latestRecordingBlob = null;
      renderPracticeView();
    }
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    soundFX.click();
    latestEvaluation = null;
    latestRecordingBlob = null;
    if (activeIndex < items.length - 1) {
      activeIndex++;
      renderPracticeView();
    } else if (activeStage === 'words') {
      activeStage = 'sentences';
      activeIndex = 0;
      renderPracticeView();
    } else {
      const prog = getUnitProg(unit.id);
      if (prog.energy >= unit.requiredEnergy) {
        activeStage = 'boss';
        activeIndex = 0;
        renderPracticeView();
      } else {
        showToast(`当前能量 ${prog.energy}/${unit.requiredEnergy}⚡，再把拿1星的题重读拿高分就能解锁BOSS！`);
      }
    }
  });
}

/* ==================== BOSS Dialogue Arena ==================== */
function renderBossArenaHtml(unit, prog) {
  const rounds = unit.boss || [];
  if (activeIndex >= rounds.length) activeIndex = 0;
  const round = rounds[activeIndex];
  const clearedCount = rounds.filter((r) => bossRoundCleared[r.id]).length;
  const remainingShields = Math.max(0, rounds.length - clearedCount);

  return `
    <section class="boss-arena">
      <div class="boss-top">
        <div class="boss-identity">
          <div class="boss-avatar">${unit.bossEmoji}</div>
          <div>
            <div style="font-size:12px;opacity:0.8;font-weight:700;">BOSS 情景对话挑战 · 第 ${activeIndex + 1} / ${rounds.length} 回合</div>
            <div style="font-size:20px;font-weight:900;">${escapeHtml(unit.bossName)}</div>
          </div>
        </div>
        <div class="boss-shields" title="BOSS 剩余能量护盾">
          ${'🛡️'.repeat(remainingShields)}${'💥'.repeat(clearedCount)}
        </div>
      </div>

      <div class="boss-speech-bubble">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
          <span style="font-size:12px;font-weight:800;opacity:0.85;">${unit.bossEmoji} BOSS 提问：</span>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-soft btn-sm" id="btn-boss-ask">🔊 听BOSS提问</button>
            <button class="btn btn-ghost btn-sm" id="btn-boss-ask-slow">🐢 慢速听</button>
          </div>
        </div>
        <div class="boss-q-en">${escapeHtml(round.promptEn)}</div>
        <div class="boss-q-cn ${appState.settings.hideCn ? 'hidden' : ''}">${escapeHtml(round.promptCn)}</div>
      </div>

      <div class="boss-hint-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <span style="font-size:14px;font-weight:800;color:#4f46e5;">🎤 轻松情景问答（可照着参考句读，也可以自己自由回答！）</span>
          <button class="btn btn-ghost btn-sm" id="btn-toggle-boss-hint">
            ${bossHintVisible ? '🙈 隐藏参考句（挑战自己说）' : '💡 显示参考回答'}
          </button>
        </div>

        <div class="${bossHintVisible ? '' : 'hidden'}" style="margin-bottom:16px;">
          <div class="target-sentence" style="font-size:24px;">
            ${renderTargetTokensHtml(round.targetEn, latestEvaluation)}
          </div>
          <div style="font-size:14px;color:var(--text-muted);font-weight:700;margin-bottom:8px;">${escapeHtml(round.targetCn)}</div>
          <button class="btn btn-soft btn-sm" id="btn-boss-ref-speak">🔊 听参考回答示范</button>
        </div>

        <div class="recorder-zone ${isRecording ? 'recording' : ''}" id="recorder-zone">
          ${renderWaveformHtml()}
          <button class="record-btn ${isRecording ? 'recording' : ''}" id="btn-record">
            ${isRecording ? '⏹️ 回答完毕，发射能量！' : '🎤 点击开口回答 BOSS'}
          </button>
          <div class="live-transcript" id="live-transcript">
            ${isRecording ? '正在倾听你的英文回答…' : '勇敢开口回答，只要发音清晰、切中要点就能击破护盾！'}
          </div>
        </div>

        <div class="audio-controls" style="margin-bottom:0;">
          <button class="btn btn-ghost btn-sm" id="btn-play-mine" ${latestRecordingBlob ? '' : 'disabled'}>🎧 听我的回答</button>
          <button class="btn btn-ghost btn-sm" id="btn-boss-next">
            ${activeIndex < rounds.length - 1 ? '下一回合 →' : '查看通关结果 🏆'}
          </button>
        </div>

        ${renderResultPanelHtml(latestEvaluation, latestEvaluation?.energyEarned || 0, latestSrError)}
      </div>
    </section>
  `;
}

function bindBossEvents(unit) {
  const rounds = unit.boss || [];
  const round = rounds[activeIndex];

  document.getElementById('btn-boss-ask').addEventListener('click', () => {
    speakText(round.promptEn, { accent: appState.settings.accent, slow: false });
  });

  document.getElementById('btn-boss-ask-slow').addEventListener('click', () => {
    speakText(round.promptEn, { accent: appState.settings.accent, slow: true });
  });

  document.getElementById('btn-toggle-boss-hint').addEventListener('click', () => {
    bossHintVisible = !bossHintVisible;
    renderPracticeView();
  });

  const refBtn = document.getElementById('btn-boss-ref-speak');
  if (refBtn) {
    refBtn.addEventListener('click', () => {
      speakText(round.targetEn, { accent: appState.settings.accent, slow: false });
    });
  }

  document.getElementById('btn-play-mine').addEventListener('click', () => {
    if (latestRecordingBlob) playAudioBlob(latestRecordingBlob);
  });

  document.getElementById('btn-record').addEventListener('click', () => {
    toggleRecordForTarget({
      unit,
      item: { id: round.id, text: round.targetEn, cn: round.targetCn },
      targetText: round.targetEn,
      acceptKeywords: round.acceptKeywords,
      baseEnergy: 10,
      isBoss: true
    });
  });

  document.getElementById('btn-boss-next').addEventListener('click', () => {
    soundFX.click();
    if (activeIndex < rounds.length - 1) {
      activeIndex++;
      latestEvaluation = null;
      latestRecordingBlob = null;
      bossHintVisible = true;
      renderPracticeView();
      speakText(rounds[activeIndex].promptEn, { accent: appState.settings.accent, slow: false });
    } else {
      finishBossVictory(unit);
    }
  });
}

function finishBossVictory(unit) {
  const prog = getUnitProg(unit.id);
  const firstClear = !prog.bossCleared;
  prog.bossCleared = true;
  if (firstClear) {
    prog.energy = Math.min(unit.maxEnergy, prog.energy + 20);
    appState.totalEnergy += 20;
    appState.totalStars += 5;
  }
  saveState(appState);
  updateTopBar();
  soundFX.bossVictory();

  showModal(`
    <div style="font-size:64px;margin-bottom:8px;">🏆🎉</div>
    <h2 style="margin:0 0 8px;">太厉害了！通关「${escapeHtml(unit.cnTitle)}」！</h2>
    <p style="color:var(--text-muted);margin:0 0 18px;">
      你用流利的英语打败了 <strong>${escapeHtml(unit.bossName)}</strong>，成功点亮本单元能量灯塔！
      ${firstClear ? '<br/><strong style="color:#d97706;">首通奖励：+20 ⚡ 能量 & +5 ⭐ 星星！</strong>' : ''}
    </p>
    <div style="display:flex;gap:10px;justify-content:center;">
      <button class="btn btn-primary" id="modal-back-map">🗺️ 返回冒险地图</button>
    </div>
  `);

  document.getElementById('modal-back-map').addEventListener('click', () => {
    closeModal();
    navigate('map');
  });
}

/* ==================== Core Recording + Evaluation Flow ==================== */
async function toggleRecordForTarget({ unit, item, targetText, acceptKeywords = null, baseEnergy = 10, isBoss = false, isReview = false }) {
  if (!isRecording) {
    // Start recording
    latestEvaluation = null;
    latestSrError = null;
    try {
      const zone = document.getElementById('recorder-zone');
      const btn = document.getElementById('btn-record');
      const liveEl = document.getElementById('live-transcript');
      const waveBars = document.querySelectorAll('#waveform .wave-bar');

      activeSession = new RecordingSession({
        accent: appState.settings.accent,
        onWave: (bars) => {
          bars.forEach((v, i) => {
            if (waveBars[i]) waveBars[i].style.height = `${Math.round(8 + v * 34)}px`;
          });
        },
        onInterim: (text) => {
          if (liveEl && text) {
            liveEl.innerHTML = `🗣️ 听到了：<strong style="color:#2563eb;">${escapeHtml(text)}</strong>`;
          }
        },
        onError: (err) => {
          latestSrError = err;
        }
      });

      await activeSession.start();
      isRecording = true;
      soundFX.startRecord();

      if (zone) zone.classList.add('recording');
      if (btn) {
        btn.classList.add('recording');
        btn.textContent = isBoss ? '⏹️ 回答完毕，发射能量！' : '⏹️ 读完了，点我评判';
      }
      if (liveEl) liveEl.textContent = '🎤 正在录音，请大声清晰地读出来…';
    } catch (err) {
      isRecording = false;
      activeSession = null;
      showToast(err.message || '无法打开麦克风，请在浏览器地址栏允许麦克风权限。');
    }
    return;
  }

  // Stop recording & evaluate
  isRecording = false;
  soundFX.stopRecord();
  const btn = document.getElementById('btn-record');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '✨ 正在评判发音…';
  }

  const captured = await activeSession.stop();
  activeSession = null;
  if (!captured) return;

  latestRecordingBlob = captured.audioBlob;
  latestSrError = captured.srError;

  // Evaluate locally first (instant feedback!)
  let evalRes = evaluatePronunciation({
    targetText,
    transcripts: captured.transcripts,
    confidence: captured.confidence,
    strictness: appState.settings.strictness,
    acceptKeywords,
    acousticStats: captured.acousticStats
  });

  // Optional AI Multimodal Evaluation if configured by parent
  if (appState.settings.aiApiKey && appState.settings.aiApiUrl && captured.audioBlob) {
    const aiRes = await requestAIEvaluation({
      audioBlob: captured.audioBlob,
      targetText,
      settings: appState.settings
    });
    if (aiRes) {
      evalRes.score = aiRes.score;
      evalRes.stars = aiRes.score >= 88 ? 3 : aiRes.score >= 68 ? 2 : 1;
      evalRes.passed = evalRes.stars >= 2;
      if (aiRes.tip) evalRes.aiTip = aiRes.tip;
      if (aiRes.recognizedText) evalRes.recognizedText = aiRes.recognizedText;
    }
  }

  // Update progress, energy, stars, and weak queue
  let energyEarned = 0;
  appState.todayCount = (appState.todayCount || 0) + 1;

  if (unit && item) {
    const prog = getUnitProg(unit.id);
    const prev = prog.itemScores[item.id] || { bestScore: 0, stars: 0, attempts: 0 };
    const wasBossUnlocked = prog.energy >= unit.requiredEnergy;

    if (evalRes.passed) {
      const firstPass = prev.stars < 2;
      const bonus = evalRes.stars === 3 ? 5 : 0;
      energyEarned = firstPass ? baseEnergy + bonus : Math.max(2, Math.round(baseEnergy * 0.3));

      prog.energy = Math.min(unit.maxEnergy, prog.energy + energyEarned);
      appState.totalEnergy += energyEarned;
      if (evalRes.stars > prev.stars) {
        appState.totalStars += evalRes.stars - prev.stars;
      }

      if (isBoss) {
        bossRoundCleared[item.id] = true;
      }

      // Clear from weak list if improved well
      if (evalRes.score >= 82 && appState.weakItems[item.id]) {
        delete appState.weakItems[item.id];
      }

      if (evalRes.stars === 3) soundFX.perfect();
      else soundFX.energyCharge();

      // Celebrate unlocking BOSS!
      if (!wasBossUnlocked && prog.energy >= unit.requiredEnergy) {
        setTimeout(() => {
          showToast(`🎉 能量满 ${unit.requiredEnergy}⚡！${unit.bossName} 终极关卡已解锁！`);
        }, 400);
      }
    } else {
      soundFX.tryAgain();
      if (evalRes.mode !== 'silent' && !isBoss) {
        appState.weakItems[item.id] = {
          itemId: item.id,
          unitId: unit.id,
          text: item.text,
          cn: item.cn || '',
          phonetic: item.phonetic || '',
          tip: item.tip || '',
          lastScore: evalRes.score,
          updatedAt: Date.now()
        };
      }
    }

    prog.itemScores[item.id] = {
      bestScore: Math.max(prev.bestScore, evalRes.score),
      stars: Math.max(prev.stars, evalRes.stars),
      attempts: (prev.attempts || 0) + 1
    };
  }

  evalRes.energyEarned = energyEarned;
  latestEvaluation = evalRes;
  saveState(appState);
  updateTopBar();

  // Persist real audio recording in IndexedDB for parent review
  if (captured.audioBlob && evalRes.mode !== 'silent') {
    await saveRecordingEntry({
      id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      itemId: item?.id || 'custom',
      unitId: unit?.id || '',
      unitTitle: unit ? `${unit.unitCode} ${unit.cnTitle}` : '自由练习',
      targetText,
      recognizedText: evalRes.recognizedText,
      score: evalRes.score,
      stars: evalRes.stars,
      mode: evalRes.mode,
      timestamp: Date.now(),
      audioBlob: captured.audioBlob
    });
  }

  if (isReview) renderReviewView();
  else renderPracticeView();
}

/* ==================== VIEW 3: Weak Words Energy Repair ==================== */
function renderReviewView() {
  const weakList = Object.values(appState.weakItems || {}).sort((a, b) => a.lastScore - b.lastScore);

  if (weakList.length === 0) {
    mainEl.innerHTML = `
      <section class="practice-card">
        <div style="font-size:64px;margin-bottom:10px;">🔋✨</div>
        <h2 style="margin:0 0 8px;">能量修复站干干净净！</h2>
        <p style="color:var(--text-muted);margin:0 0 20px;">
          目前没有待复习的薄弱词句。在冒险岛练习中遇到得分低于 80 分的词句，会自动收集到这里帮你强化记忆哦！
        </p>
        <button class="btn btn-primary" id="btn-go-map">🗺️ 去冒险岛继续闯关</button>
      </section>
    `;
    document.getElementById('btn-go-map').addEventListener('click', () => navigate('map'));
    return;
  }

  if (activeIndex >= weakList.length) activeIndex = 0;
  const current = weakList[activeIndex];
  const unit = getUnit(current.unitId);

  mainEl.innerHTML = `
    <div class="section-header">
      <h3>🔋 能量修复站（共 ${weakList.length} 个薄弱词句 · 读到 82 分即可修复！）</h3>
    </div>

    <section class="practice-card">
      <div class="item-meta-row">
        <span class="level-tag stretch">🔧 待修复 · 上次 ${current.lastScore} 分</span>
        <span style="font-size:13px;font-weight:800;color:var(--text-muted);">第 ${activeIndex + 1} / ${weakList.length} 题</span>
      </div>

      <div class="target-sentence">
        ${renderTargetTokensHtml(current.text, latestEvaluation)}
      </div>
      ${current.phonetic ? `<div class="phonetic-line">${escapeHtml(current.phonetic)}</div>` : ''}
      <div class="cn-meaning">${escapeHtml(current.cn)}</div>
      ${current.tip ? `<div class="tip-box">💡 ${escapeHtml(current.tip)}</div>` : ''}

      <div class="audio-controls">
        <button class="btn btn-soft" id="btn-play-normal">🔊 标准范读</button>
        <button class="btn btn-ghost" id="btn-play-slow">🐢 慢速精听</button>
        <button class="btn btn-ghost" id="btn-play-mine" ${latestRecordingBlob ? '' : 'disabled'}>🎧 听我的录音</button>
      </div>

      <div class="recorder-zone ${isRecording ? 'recording' : ''}" id="recorder-zone">
        ${renderWaveformHtml()}
        <button class="record-btn ${isRecording ? 'recording' : ''}" id="btn-record">
          ${isRecording ? '⏹️ 读完了，点我评判' : '🎤 点击重新挑战修复'}
        </button>
        <div class="live-transcript" id="live-transcript">达到 82 分以上就能成功修复并领 +10⚡ 奖励！</div>
      </div>

      ${renderResultPanelHtml(latestEvaluation, latestEvaluation?.energyEarned || 0, latestSrError)}

      <div class="practice-nav-footer">
        <button class="btn btn-ghost" id="btn-rev-prev" ${activeIndex === 0 ? 'disabled' : ''}>← 上一个</button>
        <button class="btn btn-primary" id="btn-rev-next" ${activeIndex >= weakList.length - 1 ? 'disabled' : ''}>下一个 →</button>
      </div>
    </section>
  `;

  mainEl.querySelectorAll('[data-speak-word]').forEach((el) => {
    el.addEventListener('click', () => speakText(el.dataset.speakWord, { accent: appState.settings.accent, slow: true }));
  });
  document.getElementById('btn-play-normal').addEventListener('click', () => speakText(current.text, { accent: appState.settings.accent }));
  document.getElementById('btn-play-slow').addEventListener('click', () => {
    const fullItem = [...(unit?.words || []), ...(unit?.sentences || [])].find((x) => x.id === current.itemId) || current;
    speakPhoneticSlow(fullItem, { accent: appState.settings.accent });
  });
  document.getElementById('btn-play-mine').addEventListener('click', () => latestRecordingBlob && playAudioBlob(latestRecordingBlob));
  document.getElementById('btn-record').addEventListener('click', () => {
    toggleRecordForTarget({
      unit,
      item: { id: current.itemId, text: current.text, cn: current.cn, phonetic: current.phonetic, tip: current.tip },
      targetText: current.text,
      baseEnergy: 10,
      isReview: true
    });
  });
  document.getElementById('btn-rev-prev').addEventListener('click', () => {
    if (activeIndex > 0) {
      activeIndex--;
      latestEvaluation = null;
      latestRecordingBlob = null;
      renderReviewView();
    }
  });
  document.getElementById('btn-rev-next').addEventListener('click', () => {
    if (activeIndex < weakList.length - 1) {
      activeIndex++;
      latestEvaluation = null;
      latestRecordingBlob = null;
      renderReviewView();
    }
  });
}

/* ==================== VIEW 4: Parent Dashboard ==================== */
async function renderParentView() {
  const units = getUnitsWithCustom();
  const recordings = await listRecordings(40);
  const clearedCount = units.filter((u) => getUnitProg(u.id).bossCleared).length;
  const weakCount = Object.keys(appState.weakItems || {}).length;
  const avgScore = recordings.length > 0
    ? Math.round(recordings.reduce((s, r) => s + (r.score || 0), 0) / recordings.length)
    : 0;

  mainEl.innerHTML = `
    <div class="section-header">
      <h3>👨‍👩‍👧 家长看板 · 录音回听与内容管理</h3>
    </div>

    <div class="parent-grid">
      <div class="kpi-card">
        <div class="kpi-label">🎤 今日开口练习</div>
        <div class="kpi-value">${appState.todayCount || 0} <span style="font-size:14px;color:var(--text-muted);">次</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">🎯 近期平均准确度</div>
        <div class="kpi-value">${avgScore || '—'} <span style="font-size:14px;color:var(--text-muted);">${avgScore ? '分' : ''}</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">🏆 已通关单元岛</div>
        <div class="kpi-value">${clearedCount} / ${units.length}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">🔋 待巩固薄弱词</div>
        <div class="kpi-value">${weakCount}</div>
      </div>
    </div>

    <!-- Recordings Archive -->
    <section class="panel-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
        <h3 style="margin:0;">🎧 孩子跟读录音档案（最近 ${recordings.length} 条，支持随时回听对比）</h3>
        ${recordings.length > 0 ? `<button class="btn btn-ghost btn-sm" id="btn-clear-recs">🗑️ 清空录音</button>` : ''}
      </div>
      ${recordings.length === 0 ? `
        <p style="color:var(--text-muted);font-size:14px;margin:0;">还没有保存的录音记录。孩子在冒险岛跟读后，真实录音会自动保存在这里供您随时回听！</p>
      ` : `
        <div class="recording-list">
          ${recordings.map((rec) => `
            <div class="recording-row">
              <div style="flex:1;min-width:220px;">
                <div style="font-weight:800;font-size:15px;">${escapeHtml(rec.targetText)}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                  ${formatTime(rec.timestamp)} · ${escapeHtml(rec.unitTitle || '')} · 识别结果：「${escapeHtml(rec.recognizedText || '')}」
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="level-tag ${rec.score >= 85 ? '' : 'stretch'}">${rec.score}分 ${'⭐'.repeat(rec.stars || 1)}</span>
                <button class="btn btn-soft btn-sm" data-play-rec="${rec.id}">▶️ 听孩子录音</button>
                <button class="btn btn-ghost btn-sm" data-speak-ref="${escapeHtml(rec.targetText)}">🔊 听原音</button>
                <button class="btn btn-ghost btn-sm" data-del-rec="${rec.id}">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </section>

    <!-- Custom Textbook / Homework Adder -->
    <section class="panel-card">
      <h3>➕ 家长自定义加词/加句（同步校内作业或课外拔高）</h3>
      <form id="custom-item-form" class="form-grid">
        <div class="form-field">
          <label>添加到哪个单元岛</label>
          <select name="unitId">
            ${DEFAULT_UNITS.map((u) => `<option value="${u.id}">${escapeHtml(u.unitCode)} · ${escapeHtml(u.cnTitle)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label>类型</label>
          <select name="type">
            <option value="sentence">短句 / 拔高长句</option>
            <option value="word">单词</option>
          </select>
        </div>
        <div class="form-field">
          <label>英文内容（必填）</label>
          <input name="text" required placeholder="例如：I love reading English stories." />
        </div>
        <div class="form-field">
          <label>中文意思（必填）</label>
          <input name="cn" required placeholder="例如：我喜欢读英语故事。" />
        </div>
        <div class="form-field">
          <label>发音小贴士（选填）</label>
          <input name="tip" placeholder="例如：注意 stories 结尾的复数发音" />
        </div>
        <div class="form-field" style="justify-content:flex-end;">
          <button type="submit" class="btn btn-success">✅ 添加到对应关卡</button>
        </div>
      </form>
    </section>

    <!-- Settings -->
    <section class="panel-card">
      <h3>⚙️ 评测与练习设置</h3>
      <div class="form-grid">
        <div class="form-field">
          <label>英语口音</label>
          <select id="set-accent">
            <option value="en-US" ${appState.settings.accent === 'en-US' ? 'selected' : ''}>美式英语 (en-US)</option>
            <option value="en-GB" ${appState.settings.accent === 'en-GB' ? 'selected' : ''}>英式英语 (en-GB)</option>
          </select>
        </div>
        <div class="form-field">
          <label>评分严格度</label>
          <select id="set-strictness">
            <option value="encouraging" ${appState.settings.strictness === 'encouraging' ? 'selected' : ''}>鼓励模式（建立自信，易过关）</option>
            <option value="standard" ${appState.settings.strictness === 'standard' ? 'selected' : ''}>标准模式（推荐）</option>
            <option value="strict" ${appState.settings.strictness === 'strict' ? 'selected' : ''}>拔高严格模式（抠细节发音）</option>
          </select>
        </div>
        <div class="form-field">
          <label>互动音效</label>
          <select id="set-mute">
            <option value="false" ${!appState.settings.muteFx ? 'selected' : ''}>开启趣味音效</option>
            <option value="true" ${appState.settings.muteFx ? 'selected' : ''}>静音</option>
          </select>
        </div>
      </div>

      <details style="margin-top:16px;background:#f8fafc;padding:12px 14px;border-radius:14px;border:1.5px solid var(--border);">
        <summary style="cursor:pointer;font-weight:800;font-size:14px;">🤖 进阶选配：接入 AI 大模型进行录音音素级精评（留空则完全免费使用本地引擎）</summary>
        <div class="form-grid" style="margin-top:12px;">
          <div class="form-field">
            <label>兼容 OpenAI Audio 的 API Endpoint</label>
            <input id="set-ai-url" value="${escapeHtml(appState.settings.aiApiUrl || '')}" placeholder="例如：https://api.openai.com/v1/chat/completions" />
          </div>
          <div class="form-field">
            <label>API Key（仅保存在本机浏览器）</label>
            <input id="set-ai-key" type="password" value="${escapeHtml(appState.settings.aiApiKey || '')}" placeholder="sk-..." />
          </div>
          <div class="form-field">
            <label>模型名称</label>
            <input id="set-ai-model" value="${escapeHtml(appState.settings.aiModel || 'gpt-4o-mini-audio-preview')}" />
          </div>
        </div>
      </details>

      <div style="margin-top:16px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-primary" id="btn-save-settings">💾 保存设置</button>
        <button class="btn btn-ghost" id="btn-reset-all" style="color:var(--danger);">⚠️ 重置学习进度</button>
      </div>
    </section>
  `;

  // Recording playback map
  const recMap = new Map(recordings.map((r) => [r.id, r]));
  mainEl.querySelectorAll('[data-play-rec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rec = recMap.get(btn.dataset.playRec);
      if (rec?.audioBlob) playAudioBlob(rec.audioBlob);
    });
  });

  mainEl.querySelectorAll('[data-speak-ref]').forEach((btn) => {
    btn.addEventListener('click', () => speakText(btn.dataset.speakRef, { accent: appState.settings.accent }));
  });

  mainEl.querySelectorAll('[data-del-rec]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await deleteRecordingEntry(btn.dataset.delRec);
      renderParentView();
    });
  });

  const clearRecsBtn = document.getElementById('btn-clear-recs');
  if (clearRecsBtn) {
    clearRecsBtn.addEventListener('click', async () => {
      if (confirm('确定清空所有已保存的录音吗？')) {
        await clearAllRecordings();
        showToast('录音已清空');
        renderParentView();
      }
    });
  }

  document.getElementById('custom-item-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newItem = {
      id: `custom-${Date.now()}`,
      unitId: String(fd.get('unitId')),
      type: String(fd.get('type')),
      text: String(fd.get('text')).trim(),
      cn: String(fd.get('cn')).trim(),
      tip: String(fd.get('tip') || '').trim(),
      emoji: fd.get('type') === 'word' ? '🌟' : '📝',
      level: '家长拔高定制'
    };
    appState.customItems = appState.customItems || [];
    appState.customItems.push(newItem);
    saveState(appState);
    e.target.reset();
    showToast('✅ 已添加！去对应单元岛就能练到啦！');
  });

  document.getElementById('btn-save-settings').addEventListener('click', () => {
    appState.settings.accent = document.getElementById('set-accent').value;
    appState.settings.strictness = document.getElementById('set-strictness').value;
    appState.settings.muteFx = document.getElementById('set-mute').value === 'true';
    appState.settings.aiApiUrl = document.getElementById('set-ai-url').value.trim();
    appState.settings.aiApiKey = document.getElementById('set-ai-key').value.trim();
    appState.settings.aiModel = document.getElementById('set-ai-model').value.trim() || 'gpt-4o-mini-audio-preview';
    soundFX.muted = appState.settings.muteFx;
    saveState(appState);
    showToast('✅ 设置已保存！');
  });

  document.getElementById('btn-reset-all').addEventListener('click', () => {
    if (confirm('确定重置所有能量、星星和关卡进度吗？（自定义词句和设置也将重置）')) {
      appState = resetAllProgress();
      updateTopBar();
      showToast('已重置全部学习进度');
      renderParentView();
    }
  });
}

/* ==================== Global Bindings & Boot ==================== */
document.getElementById('btn-home').addEventListener('click', () => {
  soundFX.click();
  navigate('map');
});

document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    soundFX.click();
    navigate(btn.dataset.view);
  });
});

const mobileLinkBtn = document.getElementById('btn-mobile-link');
if (mobileLinkBtn) {
  mobileLinkBtn.addEventListener('click', async () => {
    soundFX.click();
    const isPublicHttps = window.location.protocol === 'https:' && !/^(localhost|127\.|192\.168\.|10\.|172\.)/.test(window.location.hostname);
    let info = null;
    if (!isPublicHttps) {
      try {
        const resp = await fetch('/api/network-info');
        if (resp.ok) info = await resp.json();
      } catch (_) {}
    }

    const mobileUrl = isPublicHttps
      ? window.location.origin + window.location.pathname
      : (info?.mobileHttpsUrl || 'https://homehta.github.io/wuxiankeneng/');
    const isLocalFile = window.location.protocol === 'file:';

    showModal(`
      <div style="font-size:48px;margin-bottom:6px;">📱</div>
      <h2 style="margin:0 0 8px;font-size:20px;">手机 / iPad 随时登录</h2>
      <p style="font-size:13px;color:var(--text-muted);margin:0 0 14px;text-align:left;line-height:1.6;">
        ${isPublicHttps
          ? '这是专属永久公网 HTTPS 网址，<strong>不需要开电脑、不限 Wi-Fi / 4G / 5G</strong>，手机和 iPad 随时随地直接打开就能录音练习：'
          : '把下方网址发到微信或直接输入手机/iPad 浏览器，即可开启<strong>完整录音与发音评测</strong>：'}
      </p>
      <div style="background:#f1f5f9;border:2px solid #cbd5e1;border-radius:14px;padding:12px 14px;font-family:monospace;font-size:15px;font-weight:800;color:#1d4ed8;word-break:break-all;margin-bottom:12px;">
        ${escapeHtml(mobileUrl)}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;margin-bottom:14px;">
        <button class="btn btn-primary btn-sm" id="btn-copy-mobile-url">📋 复制网址</button>
      </div>
      <div style="background:#eff6ff;border:1.5px solid #bfdbfe;border-radius:12px;padding:10px 12px;text-align:left;font-size:12px;color:#1e40af;line-height:1.55;margin-bottom:16px;">
        <strong>✨ 变成手机/iPad 桌面 App 的方法：</strong><br/>
        • <strong>iPhone / iPad (Safari)</strong>：点底部「分享」图标 → 选「添加到主屏幕」，桌面上就会出现专属 App 图标！<br/>
        • <strong>安卓手机 (Chrome/Edge)</strong>：点右上角菜单 →「添加到主屏幕 / 安装应用」。<br/>
        ${(!isPublicHttps && !isLocalFile) ? '• <em>本地局域网模式首次打开如遇安全提示，点「高级/显示详细信息」→「继续访问」即可。</em>' : ''}
      </div>
      <button class="btn btn-ghost btn-sm" id="btn-close-mobile-modal">知道了</button>
    `);

    const copyBtn = document.getElementById('btn-copy-mobile-url');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(mobileUrl).then(() => {
          showToast('✅ 已复制网址！发到微信或手机浏览器就能打开～');
        }).catch(() => {
          showToast('请手动复制上方网址');
        });
      });
    }
    document.getElementById('btn-close-mobile-modal').addEventListener('click', closeModal);
  });
}

// Register PWA Service Worker when served over HTTPS or localhost
if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Spacebar shortcut for fast recording toggle in Practice / Review view
window.addEventListener('keydown', (e) => {
  if (e.code !== 'Space') return;
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button') return;
  if (currentView === 'practice' || currentView === 'review') {
    const recBtn = document.getElementById('btn-record');
    if (recBtn && !recBtn.disabled) {
      e.preventDefault();
      recBtn.click();
    }
  }
});

updateTopBar();
renderMapView();
})();
