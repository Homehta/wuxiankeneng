/**
 * 儿童英语口语发音评测引擎
 * - 支持逐词对齐（Needleman-Wunsch 动态规划）
 * - 支持常见缩略词展开、同音词容错、音近词识别
 * - 支持鼓励模式 / 标准模式 / 拔高严格模式
 * - 支持 BOSS 情景对话关键词灵活表达判定
 * - 支持离线声学流利度降级评测（当浏览器语音识别网络不可用时）
 */

window.EI = window.EI || {};
(function () {
const CONTRACTIONS = {
  "don't": 'do not',
  "dont": 'do not',
  "doesn't": 'does not',
  "doesnt": 'does not',
  "didn't": 'did not',
  "didnt": 'did not',
  "can't": 'can not',
  "cant": 'can not',
  "cannot": 'can not',
  "won't": 'will not',
  "wont": 'will not',
  "i'm": 'i am',
  "you're": 'you are',
  "youre": 'you are',
  "he's": 'he is',
  "she's": 'she is',
  "it's": 'it is',
  "we're": 'we are',
  "they're": 'they are',
  "theyre": 'they are',
  "let's": 'let us',
  "lets": 'let us',
  "what's": 'what is',
  "whats": 'what is',
  "that's": 'that is',
  "thats": 'that is',
  "there's": 'there is',
  "theres": 'there is',
  "i'd": 'i would',
  "i'll": 'i will',
  "i've": 'i have',
  "isn't": 'is not',
  "isnt": 'is not',
  "aren't": 'are not',
  "arent": 'are not'
};

const NUMBER_WORDS = {
  '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four',
  '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine',
  '10': 'ten', '11': 'eleven', '12': 'twelve'
};

const HOMOPHONE_GROUPS = [
  ['two', 'to', 'too'],
  ['for', 'four'],
  ['see', 'sea'],
  ['wear', 'where'],
  ['sun', 'son'],
  ['our', 'hour'],
  ['their', 'there'],
  ['know', 'no'],
  ['right', 'write'],
  ['by', 'buy', 'bye'],
  ['ate', 'eight'],
  ['one', 'won'],
  ['red', 'read'],
  ['meat', 'meet'],
  ['flower', 'flour'],
  ['tail', 'tale'],
  ['feel', 'fill'],
  ['favorite', 'favourite'],
  ['colorful', 'colourful']
];

function expandText(str) {
  let s = (str || '').toLowerCase().replace(/[’‘]/g, "'");
  s = s.replace(/[^a-z0-9'\s]/g, ' ');
  const rawTokens = s.split(/\s+/).filter(Boolean);
  const out = [];
  for (const tok of rawTokens) {
    if (CONTRACTIONS[tok]) {
      out.push(...CONTRACTIONS[tok].split(' '));
    } else if (NUMBER_WORDS[tok]) {
      out.push(NUMBER_WORDS[tok]);
    } else {
      out.push(tok.replace(/'/g, ''));
    }
  }
  return out.filter(Boolean);
}

function tokenizeDisplayWords(sentence) {
  return (sentence || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((display) => ({
      display,
      clean: display.toLowerCase().replace(/[^a-z0-9']/g, ''),
      expanded: expandText(display)
    }));
}

function areHomophones(a, b) {
  if (a === b) return true;
  for (const group of HOMOPHONE_GROUPS) {
    if (group.includes(a) && group.includes(b)) return true;
  }
  return false;
}

function phoneticKey(word) {
  if (!word) return '';
  let w = word.toLowerCase().replace(/[^a-z]/g, '');
  w = w
    .replace(/ph/g, 'f')
    .replace(/ck/g, 'k')
    .replace(/qu/g, 'kw')
    .replace(/ch/g, 'C')
    .replace(/sh/g, 'S')
    .replace(/th/g, 'T')
    .replace(/ee|ea/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/ou|ow/g, 'o')
    .replace(/c(?=[ei])/g, 's')
    .replace(/c/g, 'k')
    .replace(/(.)\1+/g, '$1');
  return w;
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function wordSimilarity(target, spoken) {
  if (!target || !spoken) return 0;
  if (target === spoken) return 1.0;
  if (areHomophones(target, spoken)) return 0.96;

  // Plural / tense close match (e.g. noodle vs noodles)
  if (target + 's' === spoken || spoken + 's' === target || target + 'es' === spoken || spoken + 'es' === target) {
    return 0.84;
  }

  const maxLen = Math.max(target.length, spoken.length);
  const charSim = 1 - levenshtein(target, spoken) / maxLen;

  const p1 = phoneticKey(target);
  const p2 = phoneticKey(spoken);
  const pMax = Math.max(p1.length, p2.length) || 1;
  const phonSim = 1 - levenshtein(p1, p2) / pMax;

  return Math.max(charSim, phonSim * 0.95);
}

/**
 * 逐词动态规划对齐，给目标句中的每个词找到最佳匹配
 */
function alignWords(targetTokens, spokenTokens) {
  const m = targetTokens.length;
  const n = spokenTokens.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const trace = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const sim = wordSimilarity(targetTokens[i - 1], spokenTokens[j - 1]);
      const matchVal = dp[i - 1][j - 1] + (sim >= 0.45 ? sim : -0.2);
      const skipTarget = dp[i - 1][j] - 0.15;
      const skipSpoken = dp[i][j - 1] - 0.1;

      if (matchVal >= skipTarget && matchVal >= skipSpoken) {
        dp[i][j] = matchVal;
        trace[i][j] = 1; // diag
      } else if (skipTarget >= skipSpoken) {
        dp[i][j] = skipTarget;
        trace[i][j] = 2; // up (target missed)
      } else {
        dp[i][j] = skipSpoken;
        trace[i][j] = 3; // left (extra spoken word)
      }
    }
  }

  const result = new Array(m).fill(null);
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (trace[i][j] === 1) {
      const sim = wordSimilarity(targetTokens[i - 1], spokenTokens[j - 1]);
      result[i - 1] = { target: targetTokens[i - 1], spoken: spokenTokens[j - 1], sim };
      i--;
      j--;
    } else if (trace[i][j] === 2) {
      result[i - 1] = { target: targetTokens[i - 1], spoken: null, sim: 0 };
      i--;
    } else {
      j--;
    }
  }
  while (i > 0) {
    result[i - 1] = { target: targetTokens[i - 1], spoken: null, sim: 0 };
    i--;
  }
  return result;
}

/**
 * 综合评测入口
 */
function evaluatePronunciation({
  targetText,
  transcripts = [],
  confidence = 0.85,
  strictness = 'standard',
  acceptKeywords = null,
  acousticStats = null
}) {
  const displayTokens = tokenizeDisplayWords(targetText);
  const targetExpanded = expandText(targetText);

  // Choose best candidate transcript among SpeechRecognition alternatives
  const candidates = (Array.isArray(transcripts) ? transcripts : [transcripts])
    .map((t) => (typeof t === 'string' ? t.trim() : ''))
    .filter(Boolean);

  if (candidates.length === 0) {
    // No recognized text: fall back to acoustic analysis if child actually spoke loudly
    return evaluateAcousticFallback(targetText, displayTokens, acousticStats, strictness);
  }

  let bestAlignment = null;
  let bestTranscript = candidates[0];
  let bestAvg = -1;

  for (const cand of candidates) {
    const spokenTokens = expandText(cand);
    const aligned = alignWords(targetExpanded, spokenTokens);
    const avg = aligned.reduce((acc, item) => acc + item.sim, 0) / Math.max(1, aligned.length);
    if (avg > bestAvg) {
      bestAvg = avg;
      bestAlignment = aligned;
      bestTranscript = cand;
    }
  }

  // Strictness thresholds
  const cfg = {
    encouraging: { good: 0.72, close: 0.46, confWeight: 0.08, star3: 82, star2: 60 },
    standard:    { good: 0.80, close: 0.52, confWeight: 0.14, star3: 88, star2: 68 },
    strict:      { good: 0.88, close: 0.60, confWeight: 0.20, star3: 92, star2: 75 }
  }[strictness] || { good: 0.80, close: 0.52, confWeight: 0.14, star3: 88, star2: 68 };

  // Map expanded alignment back to display words
  let cursor = 0;
  const wordDetails = displayTokens.map((dt) => {
    const count = Math.max(1, dt.expanded.length);
    const slice = bestAlignment.slice(cursor, cursor + count);
    cursor += count;
    const sim = slice.length > 0
      ? slice.reduce((a, b) => a + (b ? b.sim : 0), 0) / slice.length
      : 0;
    const spoken = slice.map((s) => s?.spoken).filter(Boolean).join(' ');
    let status = 'miss';
    if (sim >= cfg.good) status = 'good';
    else if (sim >= cfg.close) status = 'close';
    return {
      word: dt.display,
      clean: dt.clean,
      spoken: spoken || '—',
      sim: Math.round(sim * 100),
      status
    };
  });

  // Base accuracy score
  const confFactor = Math.min(1, Math.max(0.6, confidence || 0.85));
  let score = Math.round((bestAvg * (1 - cfg.confWeight) + bestAvg * confFactor * cfg.confWeight) * 100);

  // Bonus for BOSS free-expression keyword match (encourages real speaking!)
  let bossKeywordMatched = false;
  if (Array.isArray(acceptKeywords) && acceptKeywords.length > 0) {
    const spokenSet = new Set(expandText(bestTranscript));
    const hits = acceptKeywords.filter((kw) => {
      const k = kw.toLowerCase();
      if (spokenSet.has(k)) return true;
      for (const sp of spokenSet) {
        if (wordSimilarity(k, sp) >= 0.82) return true;
      }
      return false;
    });
    if (hits.length > 0 && expandText(bestTranscript).length >= 2) {
      bossKeywordMatched = true;
      score = Math.max(score, Math.min(96, 76 + hits.length * 8));
    }
  }

  score = Math.max(0, Math.min(100, score));

  let stars = 1;
  if (score >= cfg.star3) stars = 3;
  else if (score >= cfg.star2) stars = 2;
  else stars = 1;

  const needImproveWords = wordDetails
    .filter((w) => w.status !== 'good')
    .map((w) => w.word.replace(/[.,!?]/g, ''));

  const feedback = buildFeedback({ score, stars, needImproveWords, bossKeywordMatched, mode: 'speech' });

  return {
    mode: 'speech',
    score,
    stars,
    passed: stars >= 2,
    recognizedText: bestTranscript,
    wordDetails,
    needImproveWords,
    feedback
  };
}

/**
 * 声学流利度降级评测（例如无外网代理的 Chrome 无法连接 Google 语音识别时）
 */
function evaluateAcousticFallback(targetText, displayTokens, acousticStats, strictness) {
  const stats = acousticStats || { durationMs: 0, peakVolume: 0, activeRatio: 0 };
  const expectedWords = Math.max(1, displayTokens.length);
  const expectedMinMs = expectedWords === 1 ? 350 : Math.min(4500, expectedWords * 260);

  // Did the child actually speak into the mic?
  if (stats.peakVolume < 0.03 || stats.activeRatio < 0.06 || stats.durationMs < 250) {
    return {
      mode: 'silent',
      score: 0,
      stars: 0,
      passed: false,
      recognizedText: '',
      wordDetails: displayTokens.map((d) => ({
        word: d.display,
        clean: d.clean,
        spoken: '—',
        sim: 0,
        status: 'miss'
      })),
      needImproveWords: displayTokens.map((d) => d.display),
      feedback: '好像没有听到你的声音哦！靠近麦克风，大声再试一次吧～'
    };
  }

  // Acoustic rhythm & clarity heuristic (honestly marked as acoustic fallback)
  const volumeScore = Math.min(1, stats.peakVolume / 0.22);
  const durationFit = Math.min(1, stats.durationMs / expectedMinMs);
  const fluencyScore = Math.min(1, stats.activeRatio / 0.35);
  let score = Math.round((volumeScore * 0.35 + durationFit * 0.4 + fluencyScore * 0.25) * 86);
  if (strictness === 'encouraging') score = Math.min(92, score + 8);
  score = Math.max(45, Math.min(92, score));

  const stars = score >= 82 ? 3 : score >= 65 ? 2 : 1;

  return {
    mode: 'acoustic',
    score,
    stars,
    passed: stars >= 2,
    recognizedText: '（已完成录音 · 声学流畅度模式）',
    wordDetails: displayTokens.map((d) => ({
      word: d.display,
      clean: d.clean,
      spoken: '已录音',
      sim: score,
      status: stars >= 2 ? 'good' : 'close'
    })),
    needImproveWords: [],
    feedback:
      stars >= 2
        ? '声音响亮流畅！点一下「🆚 原音对比」听听自己的发音，更精准的逐词判音建议使用 Safari/Edge 浏览器或配置 AI 评测。'
        : '声音稍微有点小或停顿较短，点击「🔊 原音对比」听听看，大声完整读一遍吧！'
  };
}

function buildFeedback({ score, stars, needImproveWords, bossKeywordMatched }) {
  if (stars === 3) {
    if (bossKeywordMatched && needImproveWords.length > 0) {
      return '太棒了！你的表达很自然地道，完全回答出了问题！⚡ 能量暴击！';
    }
    if (score >= 96) return '完美发音！听起来像英语小达人一样地道！⚡ 能量暴击！';
    return '太棒啦！发音清晰准确，能量槽飙升！⚡';
  }
  if (stars === 2) {
    if (needImproveWords.length > 0) {
      const sample = needImproveWords.slice(0, 2).join('、');
      return `很不错，已经过关啦！再重点听一下「${sample}」会更完美（点击橙/红词可单听）！`;
    }
    return '读得很好，再自信大声一点就能拿 3 颗星啦！';
  }
  if (needImproveWords.length > 0) {
    const sample = needImproveWords.slice(0, 2).join('、');
    return `加油！先点一下「🐢 慢速范读」，重点练练「${sample}」，再来一次一定行！`;
  }
  return '没关系，先听一遍慢速示范，张大嘴巴大声跟读一次吧！';
}

window.EI.scoring = {
  evaluatePronunciation,
  tokenizeDisplayWords
};
})();
