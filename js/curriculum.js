/**
 * 无限可能 · 英语能量岛（升级版）
 * 频道 1（g3b）：沪教版三年级下册（进阶版，4 座岛）
 * 频道 2（g4a）：沪教版四年级上册（超前抢跑版，6 座岛）
 * 频道 3（ext）：课外实景延伸（KET / 真实生活口语拔高，3 座岛）
 *
 * 每个单元均保留完整的 3 关：
 * 1. words（单词充能，含音标拆解 phoneticParts，支持龟速音标拼读）
 * 2. sentences（短句加速，含意群分段 chunks，支持龟速分段慢读）
 * 3. boss（情景问答，问题清晰、回答简短实用、容易开口过关）
 */

window.EI = window.EI || {};

window.EI.CHANNELS = [
  { id: 'all', label: '全部岛屿', icon: '🗺️' },
  { id: 'g3b', label: '沪教三下 · 进阶', icon: '🌱' },
  { id: 'g4a', label: '沪教四上 · 抢跑', icon: '🚀' },
  { id: 'ext', label: '课外实景延伸', icon: '🌍' }
];

window.EI.DEFAULT_UNITS = [
  /* ==================== 频道 1：沪教版三年级下册（进阶） ==================== */
  {
    id: 'g3b-u1-freetime',
    channel: 'g3b',
    unitCode: '三下 Unit 1',
    title: 'How do we spend our free time?',
    cnTitle: '活力爱好岛',
    emoji: '🏸',
    themeColor: '#8B5CF6',
    themeGradient: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '活力达人 Max',
    bossEmoji: '🤖',
    words: [
      {
        id: 'g3b1-w1',
        text: 'badminton',
        phonetic: '/ˈbædmɪntən/',
        syllables: 'bad · min · ton',
        phoneticParts: [
          { display: 'bad', ipa: '/ˈbæd/', say: 'bad' },
          { display: 'min', ipa: '/mɪn/', say: 'min' },
          { display: 'ton', ipa: '/tən/', say: 'tun' }
        ],
        cn: '羽毛球',
        emoji: '🏸',
        level: '三下核心',
        tip: '三个音节，重音在最前面的 bad 上。'
      },
      {
        id: 'g3b1-w2',
        text: 'skateboard',
        phonetic: '/ˈskeɪtbɔːrd/',
        syllables: 'skate · board',
        phoneticParts: [
          { display: 'skate', ipa: '/ˈskeɪt/', say: 'skate' },
          { display: 'board', ipa: '/bɔːrd/', say: 'board' }
        ],
        cn: '滑板',
        emoji: '🛹',
        level: '三下核心',
        tip: 'skate + board 合成词，重音在 skate。'
      },
      {
        id: 'g3b1-w3',
        text: 'instrument',
        phonetic: '/ˈɪnstrəmənt/',
        syllables: 'in · stru · ment',
        phoneticParts: [
          { display: 'in', ipa: '/ˈɪn/', say: 'in' },
          { display: 'stru', ipa: '/strə/', say: 'struh' },
          { display: 'ment', ipa: '/mənt/', say: 'munt' }
        ],
        cn: '乐器',
        emoji: '🎸',
        level: '进阶词汇',
        tip: '注意 str 的连读，结尾 nt 要轻发出来。'
      },
      {
        id: 'g3b1-w4',
        text: 'schedule',
        phonetic: '/ˈskedʒuːl/',
        syllables: 'sche · dule',
        phoneticParts: [
          { display: 'sche', ipa: '/ˈske/', say: 'skeh' },
          { display: 'dule', ipa: '/dʒuːl/', say: 'jool' }
        ],
        cn: '日程表、计划表',
        emoji: '📅',
        level: '拔高词汇',
        tip: '美音读作 /ˈskedʒuːl/，英音也可读作 /ˈʃedjuːl/。'
      },
      {
        id: 'g3b1-w5',
        text: 'practice',
        phonetic: '/ˈpræktɪs/',
        syllables: 'prac · tice',
        phoneticParts: [
          { display: 'prac', ipa: '/ˈpræk/', say: 'prack' },
          { display: 'tice', ipa: '/tɪs/', say: 'tiss' }
        ],
        cn: '练习',
        emoji: '🎯',
        level: '进阶词汇',
        tip: 'pr 紧连在一起读，不要在中间加音。'
      },
      {
        id: 'g3b1-w6',
        text: 'energetic',
        phonetic: '/ˌenərˈdʒetɪk/',
        syllables: 'en · er · ge · tic',
        phoneticParts: [
          { display: 'en', ipa: '/ˌen/', say: 'en' },
          { display: 'er', ipa: '/ər/', say: 'er' },
          { display: 'ge', ipa: '/ˈdʒe/', say: 'jeh' },
          { display: 'tic', ipa: '/tɪk/', say: 'tick' }
        ],
        cn: '精力充沛的、充满活力的',
        emoji: '⚡',
        level: '拔高词汇',
        tip: '四音节大词！重音在第三个音节 ge 上。'
      }
    ],
    sentences: [
      {
        id: 'g3b1-s1',
        text: 'What do you enjoy doing in your free time?',
        chunks: ['What do you', 'enjoy doing', 'in your free time?'],
        cn: '你空闲时间喜欢做什么？',
        emoji: '⏰',
        level: '三下核心',
        tip: 'enjoy doing 比 like doing 更地道哦！'
      },
      {
        id: 'g3b1-s2',
        text: 'I enjoy playing badminton with my dad after school.',
        chunks: ['I enjoy playing badminton', 'with my dad', 'after school.'],
        cn: '放学后我喜欢和爸爸打羽毛球。',
        emoji: '🏸',
        level: '句型进阶',
        tip: '注意 with 的尾音 th 要轻咬舌尖。'
      },
      {
        id: 'g3b1-s3',
        text: 'Can you play any musical instrument?',
        chunks: ['Can you play', 'any musical', 'instrument?'],
        cn: '你会演奏什么乐器吗？',
        emoji: '🎹',
        level: '句型进阶',
        tip: '一般疑问句句尾语调轻轻上扬。'
      },
      {
        id: 'g3b1-s4',
        text: 'Playing sports makes me feel strong and energetic.',
        chunks: ['Playing sports', 'makes me feel', 'strong and energetic.'],
        cn: '做运动让我觉得强壮又充满活力。',
        emoji: '💪',
        level: '拔高长句',
        tip: 'makes me feel 是超好用的万能口语结构！'
      },
      {
        id: 'g3b1-s5',
        text: 'I have a clear weekend schedule for reading and sports.',
        chunks: ['I have a clear', 'weekend schedule', 'for reading and sports.'],
        cn: '我有一份清晰的周末阅读和运动计划表。',
        emoji: '📋',
        level: '拔高长句',
        tip: '按三个意群自然停顿，节奏感一下就出来了。'
      }
    ],
    boss: [
      {
        id: 'g3b1-b1',
        promptEn: 'Hi! What sport do you like best?',
        promptCn: '嗨！你最喜欢什么运动？',
        targetEn: 'I like playing badminton best.',
        targetCn: '我最喜欢打羽毛球。',
        acceptKeywords: ['badminton', 'football', 'basketball', 'swimming', 'skateboard', 'running', 'like']
      },
      {
        id: 'g3b1-b2',
        promptEn: 'Who do you usually play with?',
        promptCn: '你平时和谁一起玩呀？',
        targetEn: 'I play with my dad.',
        targetCn: '我和我爸爸一起玩。',
        acceptKeywords: ['dad', 'mom', 'friend', 'friends', 'father', 'mother', 'with']
      },
      {
        id: 'g3b1-b3',
        promptEn: 'How do you feel after playing sports?',
        promptCn: '运动完之后你感觉怎么样？',
        targetEn: 'I feel happy and energetic.',
        targetCn: '我感觉开心又充满活力。',
        acceptKeywords: ['energetic', 'happy', 'strong', 'great', 'good']
      },
      {
        id: 'g3b1-b4',
        promptEn: 'Do you practice English on weekends?',
        promptCn: '你周末会练习英语吗？',
        targetEn: 'Yes, I practice every day.',
        targetCn: '是的，我每天都练习。',
        acceptKeywords: ['yes', 'practice', 'every', 'day']
      }
    ]
  },

  {
    id: 'g3b-u2-friends',
    channel: 'g3b',
    unitCode: '三下 Unit 2',
    title: 'How do we make friends?',
    cnTitle: '暖心友谊岛',
    emoji: '🤝',
    themeColor: '#EC4899',
    themeGradient: 'linear-gradient(135deg, #F472B6 0%, #DB2777 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '友谊精灵 Lulu',
    bossEmoji: '🦊',
    words: [
      {
        id: 'g3b2-w1',
        text: 'patient',
        phonetic: '/ˈpeɪʃnt/',
        syllables: 'pa · tient',
        phoneticParts: [
          { display: 'pa', ipa: '/ˈpeɪ/', say: 'pay' },
          { display: 'tient', ipa: '/ʃnt/', say: 'shunt' }
        ],
        cn: '有耐心的',
        emoji: '🧘',
        level: '进阶词汇',
        tip: 'tient 在这里读作 /ʃnt/，不要读成 tent！'
      },
      {
        id: 'g3b2-w2',
        text: 'generous',
        phonetic: '/ˈdʒenərəs/',
        syllables: 'ge · ne · rous',
        phoneticParts: [
          { display: 'ge', ipa: '/ˈdʒe/', say: 'jeh' },
          { display: 'ne', ipa: '/nə/', say: 'nuh' },
          { display: 'rous', ipa: '/rəs/', say: 'russ' }
        ],
        cn: '大方的、慷慨的',
        emoji: '🎁',
        level: '拔高词汇',
        tip: '重音在第一音节 ge 上，形容乐于分享的好朋友！'
      },
      {
        id: 'g3b2-w3',
        text: 'humorous',
        phonetic: '/ˈhjuːmərəs/',
        syllables: 'hu · mo · rous',
        phoneticParts: [
          { display: 'hu', ipa: '/ˈhjuː/', say: 'hue' },
          { display: 'mo', ipa: '/mə/', say: 'muh' },
          { display: 'rous', ipa: '/rəs/', say: 'russ' }
        ],
        cn: '幽默的、风趣的',
        emoji: '😄',
        level: '拔高词汇',
        tip: 'hu 读作类似 “hue”，比 funny 更高级的夸人词！'
      },
      {
        id: 'g3b2-w4',
        text: 'encourage',
        phonetic: '/ɪnˈkʌrɪdʒ/',
        syllables: 'en · cou · rage',
        phoneticParts: [
          { display: 'en', ipa: '/ɪn/', say: 'in' },
          { display: 'cou', ipa: '/ˈkʌ/', say: 'kuh' },
          { display: 'rage', ipa: '/rɪdʒ/', say: 'ridge' }
        ],
        cn: '鼓励',
        emoji: '👏',
        level: '拔高词汇',
        tip: '重音在中间的 cou，结尾 rage 轻读作 /rɪdʒ/。'
      },
      {
        id: 'g3b2-w5',
        text: 'honest',
        phonetic: '/ˈɒnɪst/',
        syllables: 'ho · nest',
        phoneticParts: [
          { display: 'ho', ipa: '/ˈɒ/', say: 'on' },
          { display: 'nest', ipa: '/nɪst/', say: 'ist' }
        ],
        cn: '诚实的',
        emoji: '💎',
        level: '三下核心',
        tip: '特别注意：开头的字母 h 不发音！直接从 /ɒ/ 起音。'
      },
      {
        id: 'g3b2-w6',
        text: 'teamwork',
        phonetic: '/ˈtiːmwɜːrk/',
        syllables: 'team · work',
        phoneticParts: [
          { display: 'team', ipa: '/ˈtiːm/', say: 'team' },
          { display: 'work', ipa: '/wɜːrk/', say: 'work' }
        ],
        cn: '团队合作',
        emoji: '🧩',
        level: '进阶词汇',
        tip: 'team 的 ea 发长音 /iː/，不要读短了。'
      }
    ],
    sentences: [
      {
        id: 'g3b2-s1',
        text: 'Good friends always share toys and help each other.',
        chunks: ['Good friends always', 'share toys', 'and help each other.'],
        cn: '好朋友总是分享玩具并互相帮助。',
        emoji: '🧸',
        level: '三下核心',
        tip: 'each other（互相）是交友话题高频短语。'
      },
      {
        id: 'g3b2-s2',
        text: 'My best friend is very kind and humorous.',
        chunks: ['My best friend', 'is very kind', 'and humorous.'],
        cn: '我最好的朋友非常善良又幽默。',
        emoji: '🌟',
        level: '句型进阶',
        tip: 'best friend 之间的 t 可以轻微略读，听起来更自然。'
      },
      {
        id: 'g3b2-s3',
        text: 'She is always patient when she teaches me math.',
        chunks: ['She is always patient', 'when she teaches', 'me math.'],
        cn: '她教我数学时总是很有耐心。',
        emoji: '📐',
        level: '句型进阶',
        tip: 'math 尾音 th 轻咬舌尖吹气。'
      },
      {
        id: 'g3b2-s4',
        text: 'We encourage each other when a task feels hard.',
        chunks: ['We encourage each other', 'when a task', 'feels hard.'],
        cn: '当任务很难时，我们会互相鼓励。',
        emoji: '🔥',
        level: '拔高长句',
        tip: '注意 task 和 hard 的清晰收音。'
      },
      {
        id: 'g3b2-s5',
        text: 'Being honest and generous helps us make more friends.',
        chunks: ['Being honest and generous', 'helps us', 'make more friends.'],
        cn: '诚实和大方能帮助我们交到更多朋友。',
        emoji: '🌈',
        level: '拔高长句',
        tip: 'helps us 可以连读为 "help-sus"。'
      }
    ],
    boss: [
      {
        id: 'g3b2-b1',
        promptEn: 'What is your best friend like?',
        promptCn: '你最好的朋友是什么样的？',
        targetEn: 'He is kind and humorous.',
        targetCn: '他善良又幽默。',
        acceptKeywords: ['kind', 'humorous', 'patient', 'generous', 'honest', 'nice', 'friendly']
      },
      {
        id: 'g3b2-b2',
        promptEn: 'What do you do together at school?',
        promptCn: '你们在学校一起做什么呀？',
        targetEn: 'We share books and play games.',
        targetCn: '我们分享书本、一起玩游戏。',
        acceptKeywords: ['share', 'play', 'books', 'games', 'study', 'read']
      },
      {
        id: 'g3b2-b3',
        promptEn: 'What do you say when your friend feels sad?',
        promptCn: '朋友难过时你会怎么做？',
        targetEn: 'I encourage my friend.',
        targetCn: '我会鼓励我的朋友。',
        acceptKeywords: ['encourage', 'help', 'cheer', 'hug', 'happy']
      },
      {
        id: 'g3b2-b4',
        promptEn: 'Is teamwork important in games?',
        promptCn: '游戏中团队合作重要吗？',
        targetEn: 'Yes, teamwork is very important.',
        targetCn: '是的，团队合作非常重要。',
        acceptKeywords: ['yes', 'teamwork', 'important']
      }
    ]
  },

  {
    id: 'g3b-u4-sounds',
    channel: 'g3b',
    unitCode: '三下 Unit 4',
    title: 'What sounds can we hear?',
    cnTitle: '奇妙声音岛',
    emoji: '🎵',
    themeColor: '#06B6D4',
    themeGradient: 'linear-gradient(135deg, #22D3EE 0%, #0284C7 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '声波猫头鹰 Echo',
    bossEmoji: '🦉',
    words: [
      {
        id: 'g3b4-w1',
        text: 'whisper',
        phonetic: '/ˈwɪspər/',
        syllables: 'whis · per',
        phoneticParts: [
          { display: 'whis', ipa: '/ˈwɪs/', say: 'wiss' },
          { display: 'per', ipa: '/pər/', say: 'per' }
        ],
        cn: '低语、耳语',
        emoji: '🤫',
        level: '进阶词汇',
        tip: 'wh 发 /w/，双唇先噘圆，声音轻柔。'
      },
      {
        id: 'g3b4-w2',
        text: 'thunder',
        phonetic: '/ˈθʌndər/',
        syllables: 'thun · der',
        phoneticParts: [
          { display: 'thun', ipa: '/ˈθʌn/', say: 'thun' },
          { display: 'der', ipa: '/dər/', say: 'der' }
        ],
        cn: '雷声',
        emoji: '⛈️',
        level: '三下核心',
        tip: '开头 th 轻咬舌尖吹气 /θ/！'
      },
      {
        id: 'g3b4-w3',
        text: 'melody',
        phonetic: '/ˈmelədi/',
        syllables: 'me · lo · dy',
        phoneticParts: [
          { display: 'me', ipa: '/ˈme/', say: 'meh' },
          { display: 'lo', ipa: '/lə/', say: 'luh' },
          { display: 'dy', ipa: '/di/', say: 'dee' }
        ],
        cn: '旋律、优美的曲调',
        emoji: '🎶',
        level: '拔高词汇',
        tip: '三个轻快音节，重音在第一个 me。'
      },
      {
        id: 'g3b4-w4',
        text: 'peaceful',
        phonetic: '/ˈpiːsfl/',
        syllables: 'peace · ful',
        phoneticParts: [
          { display: 'peace', ipa: '/ˈpiːs/', say: 'peace' },
          { display: 'ful', ipa: '/fl/', say: 'full' }
        ],
        cn: '宁静的、平和的',
        emoji: '🍃',
        level: '拔高词汇',
        tip: 'ea 发长音 /iː/，读作 peace-ful。'
      },
      {
        id: 'g3b4-w5',
        text: 'noisy',
        phonetic: '/ˈnɔɪzi/',
        syllables: 'noi · sy',
        phoneticParts: [
          { display: 'noi', ipa: '/ˈnɔɪ/', say: 'noy' },
          { display: 'sy', ipa: '/zi/', say: 'zee' }
        ],
        cn: '吵闹的',
        emoji: '📢',
        level: '三下核心',
        tip: '中间的 s 读浊音 /z/，不是 /s/ 哦！'
      },
      {
        id: 'g3b4-w6',
        text: 'echo',
        phonetic: '/ˈekoʊ/',
        syllables: 'e · cho',
        phoneticParts: [
          { display: 'e', ipa: '/ˈe/', say: 'eh' },
          { display: 'cho', ipa: '/koʊ/', say: 'koh' }
        ],
        cn: '回声',
        emoji: '🏔️',
        level: '拔高词汇',
        tip: '注意 ch 在这里发 /k/，读作 eh-koh！'
      }
    ],
    sentences: [
      {
        id: 'g3b4-s1',
        text: 'Listen carefully! What sounds can you hear outside?',
        chunks: ['Listen carefully!', 'What sounds', 'can you hear outside?'],
        cn: '仔细听！你在外面能听到什么声音？',
        emoji: '👂',
        level: '三下核心',
        tip: 'listen 里的 t 不发音！直接读 /ˈlɪsn/。'
      },
      {
        id: 'g3b4-s2',
        text: 'The soft piano melody sounds very peaceful.',
        chunks: ['The soft piano melody', 'sounds very', 'peaceful.'],
        cn: '轻柔的钢琴旋律听起来非常宁静。',
        emoji: '🎹',
        level: '句型进阶',
        tip: 'sounds + 形容词表示“听起来……”。'
      },
      {
        id: 'g3b4-s3',
        text: 'We should whisper in the library and never be noisy.',
        chunks: ['We should whisper', 'in the library', 'and never be noisy.'],
        cn: '我们在图书馆里应该轻声说话，绝不吵闹。',
        emoji: '📚',
        level: '句型进阶',
        tip: 'library 读作 /ˈlaɪbreri/，注意 r 卷舌。'
      },
      {
        id: 'g3b4-s4',
        text: 'Loud thunder sounds like a big drum in the sky.',
        chunks: ['Loud thunder', 'sounds like', 'a big drum in the sky.'],
        cn: '响亮的雷声听起来像天空中的一面大鼓。',
        emoji: '🥁',
        level: '拔高长句',
        tip: 'sounds like（听起来像……）是极好的比喻句型！'
      },
      {
        id: 'g3b4-s5',
        text: 'When we shout in the valley, we can hear an echo.',
        chunks: ['When we shout', 'in the valley,', 'we can hear an echo.'],
        cn: '当我们在山谷里呼喊时，能听到回声。',
        emoji: '⛰️',
        level: '拔高长句',
        tip: 'an echo 可以自然连读为 "a-necho"。'
      }
    ],
    boss: [
      {
        id: 'g3b4-b1',
        promptEn: 'What sound do you like in nature?',
        promptCn: '你喜欢大自然里的什么声音？',
        targetEn: 'I like the sound of birds.',
        targetCn: '我喜欢小鸟的声音。',
        acceptKeywords: ['birds', 'rain', 'wind', 'water', 'sea', 'ocean', 'sound']
      },
      {
        id: 'g3b4-b2',
        promptEn: 'How should we talk in the library?',
        promptCn: '我们在图书馆应该怎样说话？',
        targetEn: 'We should whisper quietly.',
        targetCn: '我们应该轻声耳语。',
        acceptKeywords: ['whisper', 'quiet', 'quietly', 'softly']
      },
      {
        id: 'g3b4-b3',
        promptEn: 'Is a busy street quiet or noisy?',
        promptCn: '繁忙的街道是安静还是吵闹的？',
        targetEn: 'It is very noisy.',
        targetCn: '它非常吵闹。',
        acceptKeywords: ['noisy', 'loud']
      },
      {
        id: 'g3b4-b4',
        promptEn: 'How does soft music make you feel?',
        promptCn: '轻柔的音乐让你感觉怎么样？',
        targetEn: 'It makes me feel peaceful.',
        targetCn: '它让我觉得很宁静。',
        acceptKeywords: ['peaceful', 'happy', 'relaxed', 'calm', 'good']
      }
    ]
  },

  {
    id: 'g3b-u7-school',
    channel: 'g3b',
    unitCode: '三下 Unit 7',
    title: 'What do we do at school?',
    cnTitle: '智慧校园岛',
    emoji: '🔬',
    themeColor: '#3B82F6',
    themeGradient: 'linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '科学博士 Dr. Owl',
    bossEmoji: '🧪',
    words: [
      {
        id: 'g3b7-w1',
        text: 'experiment',
        phonetic: '/ɪkˈsperɪmənt/',
        syllables: 'ex · pe · ri · ment',
        phoneticParts: [
          { display: 'ex', ipa: '/ɪk/', say: 'ick' },
          { display: 'pe', ipa: '/ˈspe/', say: 'speh' },
          { display: 'ri', ipa: '/rɪ/', say: 'rih' },
          { display: 'ment', ipa: '/mənt/', say: 'munt' }
        ],
        cn: '科学实验',
        emoji: '🧪',
        level: '拔高词汇',
        tip: '超酷的四音节词，重音在第二个音节 pe！'
      },
      {
        id: 'g3b7-w2',
        text: 'timetable',
        phonetic: '/ˈtaɪmteɪbl/',
        syllables: 'time · ta · ble',
        phoneticParts: [
          { display: 'time', ipa: '/ˈtaɪm/', say: 'time' },
          { display: 'ta', ipa: '/teɪ/', say: 'tay' },
          { display: 'ble', ipa: '/bl/', say: 'bull' }
        ],
        cn: '课程表',
        emoji: '🗓️',
        level: '三下核心',
        tip: 'time + table 合成词，沪教版核心词！'
      },
      {
        id: 'g3b7-w3',
        text: 'subject',
        phonetic: '/ˈsʌbdʒɪkt/',
        syllables: 'sub · ject',
        phoneticParts: [
          { display: 'sub', ipa: '/ˈsʌb/', say: 'sub' },
          { display: 'ject', ipa: '/dʒɪkt/', say: 'jikt' }
        ],
        cn: '学科、科目',
        emoji: '📖',
        level: '三下核心',
        tip: '重音在 sub，结尾 ct 轻轻收音。'
      },
      {
        id: 'g3b7-w4',
        text: 'curious',
        phonetic: '/ˈkjʊəriəs/',
        syllables: 'cu · ri · ous',
        phoneticParts: [
          { display: 'cu', ipa: '/ˈkjʊə/', say: 'kyoo' },
          { display: 'ri', ipa: '/ri/', say: 'ree' },
          { display: 'ous', ipa: '/əs/', say: 'uss' }
        ],
        cn: '好奇的',
        emoji: '🔍',
        level: '拔高词汇',
        tip: 'be curious about 表示“对……充满好奇”！'
      },
      {
        id: 'g3b7-w5',
        text: 'creative',
        phonetic: '/kriˈeɪtɪv/',
        syllables: 'cre · a · tive',
        phoneticParts: [
          { display: 'cre', ipa: '/kri/', say: 'kree' },
          { display: 'a', ipa: '/ˈeɪ/', say: 'ay' },
          { display: 'tive', ipa: '/tɪv/', say: 'tiv' }
        ],
        cn: '有创造力的',
        emoji: '💡',
        level: '拔高词汇',
        tip: '重音在中间的 a (/ˈeɪ/)，v 轻咬下唇。'
      },
      {
        id: 'g3b7-w6',
        text: 'library',
        phonetic: '/ˈlaɪbreri/',
        syllables: 'li · bra · ry',
        phoneticParts: [
          { display: 'li', ipa: '/ˈlaɪ/', say: 'lie' },
          { display: 'bra', ipa: '/bre/', say: 'breh' },
          { display: 'ry', ipa: '/ri/', say: 'ree' }
        ],
        cn: '图书馆',
        emoji: '🏛️',
        level: '三下核心',
        tip: '注意有两个 r，都要清晰读出来哦！'
      }
    ],
    sentences: [
      {
        id: 'g3b7-s1',
        text: 'What is your favorite subject at school?',
        chunks: ['What is your', 'favorite subject', 'at school?'],
        cn: '你在学校最喜欢什么科目？',
        emoji: '🎒',
        level: '三下核心',
        tip: 'favorite 读作 3 个音节 fa-vo-rite，轻快自然。'
      },
      {
        id: 'g3b7-s2',
        text: 'We do fun experiments in our science class.',
        chunks: ['We do fun experiments', 'in our', 'science class.'],
        cn: '我们在科学课上做有趣的实验。',
        emoji: '🔬',
        level: '句型进阶',
        tip: 'science 读作 /ˈsaɪəns/，c 不发音。'
      },
      {
        id: 'g3b7-s3',
        text: 'Look at our timetable. We have art on Wednesday.',
        chunks: ['Look at our timetable.', 'We have art', 'on Wednesday.'],
        cn: '看我们的课表，周三我们有美术课。',
        emoji: '🎨',
        level: '三下核心',
        tip: 'Wednesday 中的 d 不发音，读作 /ˈwenzdeɪ/！'
      },
      {
        id: 'g3b7-s4',
        text: 'I am curious about science and space stories.',
        chunks: ['I am curious about', 'science', 'and space stories.'],
        cn: '我对科学和太空故事充满好奇。',
        emoji: '🔭',
        level: '拔高长句',
        tip: 'curious about 是非常地道的英语高分搭配。'
      },
      {
        id: 'g3b7-s5',
        text: 'Reading in the library makes us smart and creative.',
        chunks: ['Reading in the library', 'makes us', 'smart and creative.'],
        cn: '在图书馆看书让我们变得聪明又有创造力。',
        emoji: '📚',
        level: '拔高长句',
        tip: 'makes us 连读为 "make-sus"，听起来很流畅。'
      }
    ],
    boss: [
      {
        id: 'g3b7-b1',
        promptEn: 'What is your favorite subject?',
        promptCn: '你最喜欢哪门课呀？',
        targetEn: 'My favorite subject is science.',
        targetCn: '我最喜欢的科目是科学。',
        acceptKeywords: ['science', 'english', 'math', 'art', 'music', 'pe', 'chinese', 'subject']
      },
      {
        id: 'g3b7-b2',
        promptEn: 'What do you do in science class?',
        promptCn: '你在科学课上做什么？',
        targetEn: 'We do fun experiments.',
        targetCn: '我们做有趣的实验。',
        acceptKeywords: ['experiment', 'experiments', 'learn', 'science', 'make']
      },
      {
        id: 'g3b7-b3',
        promptEn: 'Where do you read books at school?',
        promptCn: '你在学校哪里看书？',
        targetEn: 'I read in the library.',
        targetCn: '我在图书馆看书。',
        acceptKeywords: ['library', 'classroom', 'school']
      },
      {
        id: 'g3b7-b4',
        promptEn: 'Are you curious about new things?',
        promptCn: '你对新鲜事物充满好奇吗？',
        targetEn: 'Yes, I am very curious.',
        targetCn: '是的，我非常好奇。',
        acceptKeywords: ['yes', 'curious']
      }
    ]
  },

  /* ==================== 频道 2：沪教版四年级上册（超前抢跑） ==================== */
  {
    id: 'g4a-u1-live',
    channel: 'g4a',
    unitCode: '四上 Unit 1',
    title: 'Where do people live?',
    cnTitle: '城市社区岛',
    emoji: '🏙️',
    themeColor: '#6366F1',
    themeGradient: 'linear-gradient(135deg, #818CF8 0%, #4F46E5 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '城市规划师 Alex',
    bossEmoji: '🏗️',
    words: [
      {
        id: 'g4a1-w1',
        text: 'neighborhood',
        phonetic: '/ˈneɪbərhʊd/',
        syllables: 'neigh · bor · hood',
        phoneticParts: [
          { display: 'neigh', ipa: '/ˈneɪ/', say: 'nay' },
          { display: 'bor', ipa: '/bər/', say: 'ber' },
          { display: 'hood', ipa: '/hʊd/', say: 'hood' }
        ],
        cn: '街区、社区、邻里',
        emoji: '🏘️',
        level: '四上核心',
        tip: 'gh 不发音！读作 nay-ber-hood。'
      },
      {
        id: 'g4a1-w2',
        text: 'apartment',
        phonetic: '/əˈpɑːrtmənt/',
        syllables: 'a · part · ment',
        phoneticParts: [
          { display: 'a', ipa: '/ə/', say: 'uh' },
          { display: 'part', ipa: '/ˈpɑːrt/', say: 'part' },
          { display: 'ment', ipa: '/mənt/', say: 'munt' }
        ],
        cn: '公寓、套房',
        emoji: '🏢',
        level: '四上核心',
        tip: '重音在中间的 part 上！'
      },
      {
        id: 'g4a1-w3',
        text: 'countryside',
        phonetic: '/ˈkʌntrisaɪd/',
        syllables: 'coun · try · side',
        phoneticParts: [
          { display: 'coun', ipa: '/ˈkʌn/', say: 'kun' },
          { display: 'try', ipa: '/tri/', say: 'tree' },
          { display: 'side', ipa: '/saɪd/', say: 'side' }
        ],
        cn: '乡村、郊外',
        emoji: '🌾',
        level: '四上核心',
        tip: 'country + side 合成词，对比 city（城市）记超牢！'
      },
      {
        id: 'g4a1-w4',
        text: 'downtown',
        phonetic: '/ˌdaʊnˈtaʊn/',
        syllables: 'down · town',
        phoneticParts: [
          { display: 'down', ipa: '/ˌdaʊn/', say: 'down' },
          { display: 'town', ipa: '/ˈtaʊn/', say: 'town' }
        ],
        cn: '市中心',
        emoji: '🌆',
        level: '进阶词汇',
        tip: '两个 ow 都发双元音 /aʊ/，嘴巴张大再收圆。'
      },
      {
        id: 'g4a1-w5',
        text: 'convenient',
        phonetic: '/kənˈviːniənt/',
        syllables: 'con · ve · nient',
        phoneticParts: [
          { display: 'con', ipa: '/kən/', say: 'kun' },
          { display: 've', ipa: '/ˈviː/', say: 'vee' },
          { display: 'nient', ipa: '/niənt/', say: 'nyunt' }
        ],
        cn: '方便的、便利的',
        emoji: '🚇',
        level: '拔高词汇',
        tip: '四上高分形容词！重音在 ve 上。'
      },
      {
        id: 'g4a1-w6',
        text: 'museum',
        phonetic: '/mjuːˈziːəm/',
        syllables: 'mu · se · um',
        phoneticParts: [
          { display: 'mu', ipa: '/mjuː/', say: 'myoo' },
          { display: 'se', ipa: '/ˈziː/', say: 'zee' },
          { display: 'um', ipa: '/əm/', say: 'um' }
        ],
        cn: '博物馆',
        emoji: '🏛️',
        level: '四上核心',
        tip: '重音在中间的 se (/ˈziː/)，不要读成重音在前面哦！'
      }
    ],
    sentences: [
      {
        id: 'g4a1-s1',
        text: 'I live in a bright apartment in Shanghai.',
        chunks: ['I live in', 'a bright apartment', 'in Shanghai.'],
        cn: '我住在上海一间明亮的公寓里。',
        emoji: '🏢',
        level: '四上核心',
        tip: 'live in 连读为 "li-vin"，非常顺口。'
      },
      {
        id: 'g4a1-s2',
        text: 'Our neighborhood has a big park and a subway station.',
        chunks: ['Our neighborhood', 'has a big park', 'and a subway station.'],
        cn: '我们社区有一个大公园和一个地铁站。',
        emoji: '🌳',
        level: '四上核心',
        tip: 'has a 连读成 "ha-za"，流畅自然！'
      },
      {
        id: 'g4a1-s3',
        text: 'Living in the city is very convenient.',
        chunks: ['Living in the city', 'is very', 'convenient.'],
        cn: '住在城市里非常方便。',
        emoji: '🚇',
        level: '句型进阶',
        tip: '动名词 Living 作主语，地道又高级。'
      },
      {
        id: 'g4a1-s4',
        text: 'The countryside is quiet and the air is very fresh.',
        chunks: ['The countryside is quiet', 'and the air', 'is very fresh.'],
        cn: '乡村很安静，空气也非常清新。',
        emoji: '🌿',
        level: '拔高长句',
        tip: 'fresh 的 sh 嘴唇微撅吹气 /ʃ/。'
      },
      {
        id: 'g4a1-s5',
        text: 'There is a cool science museum downtown.',
        chunks: ['There is a cool', 'science museum', 'downtown.'],
        cn: '市中心有一座很酷的科学博物馆。',
        emoji: '🦕',
        level: '拔高长句',
        tip: 'There is a 快速连读为 "The-ri-za"。'
      }
    ],
    boss: [
      {
        id: 'g4a1-b1',
        promptEn: 'Where do you live?',
        promptCn: '你住在哪里呀？',
        targetEn: 'I live in an apartment.',
        targetCn: '我住在一间公寓里。',
        acceptKeywords: ['apartment', 'city', 'shanghai', 'house', 'countryside', 'live']
      },
      {
        id: 'g4a1-b2',
        promptEn: 'What is near your home?',
        promptCn: '你家附近有什么呢？',
        targetEn: 'There is a park near my home.',
        targetCn: '我家附近有一个公园。',
        acceptKeywords: ['park', 'school', 'subway', 'shop', 'supermarket', 'library', 'museum']
      },
      {
        id: 'g4a1-b3',
        promptEn: 'Is your neighborhood convenient?',
        promptCn: '你们社区生活方便吗？',
        targetEn: 'Yes, it is very convenient.',
        targetCn: '是的，非常方便。',
        acceptKeywords: ['yes', 'convenient', 'nice', 'good']
      },
      {
        id: 'g4a1-b4',
        promptEn: 'Do you like the city or the countryside?',
        promptCn: '你喜欢城市还是乡村？',
        targetEn: 'I like the quiet countryside.',
        targetCn: '我喜欢安静的乡村。',
        acceptKeywords: ['city', 'countryside', 'both', 'like']
      }
    ]
  },

  {
    id: 'g4a-u2-habitats',
    channel: 'g4a',
    unitCode: '四上 Unit 2',
    title: 'Where do animals live?',
    cnTitle: '自然栖息岛',
    emoji: '🦁',
    themeColor: '#10B981',
    themeGradient: 'linear-gradient(135deg, #34D399 0%, #059669 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '自然探险家 Maya',
    bossEmoji: '🦒',
    words: [
      {
        id: 'g4a2-w1',
        text: 'habitat',
        phonetic: '/ˈhæbɪtæt/',
        syllables: 'ha · bi · tat',
        phoneticParts: [
          { display: 'ha', ipa: '/ˈhæ/', say: 'ha' },
          { display: 'bi', ipa: '/bɪ/', say: 'bih' },
          { display: 'tat', ipa: '/tæt/', say: 'tat' }
        ],
        cn: '栖息地、自然家园',
        emoji: '🌿',
        level: '拔高词汇',
        tip: '科学英语核心词！重音在第一音节 ha。'
      },
      {
        id: 'g4a2-w2',
        text: 'grassland',
        phonetic: '/ˈɡræslænd/',
        syllables: 'grass · land',
        phoneticParts: [
          { display: 'grass', ipa: '/ˈɡræs/', say: 'grass' },
          { display: 'land', ipa: '/lænd/', say: 'land' }
        ],
        cn: '草原',
        emoji: '🦓',
        level: '四上核心',
        tip: 'grass + land 合成词，狮子斑马的家！'
      },
      {
        id: 'g4a2-w3',
        text: 'desert',
        phonetic: '/ˈdezərt/',
        syllables: 'de · sert',
        phoneticParts: [
          { display: 'de', ipa: '/ˈde/', say: 'deh' },
          { display: 'sert', ipa: '/zərt/', say: 'zert' }
        ],
        cn: '沙漠',
        emoji: '🐪',
        level: '四上核心',
        tip: '重音在前面是沙漠 /ˈdezərt/；重音在后面 dessert 才是甜点！'
      },
      {
        id: 'g4a2-w4',
        text: 'ocean',
        phonetic: '/ˈoʊʃn/',
        syllables: 'o · cean',
        phoneticParts: [
          { display: 'o', ipa: '/ˈoʊ/', say: 'oh' },
          { display: 'cean', ipa: '/ʃn/', say: 'shun' }
        ],
        cn: '海洋',
        emoji: '🐋',
        level: '四上核心',
        tip: 'cean 发 /ʃn/，读作 oh-shun！'
      },
      {
        id: 'g4a2-w5',
        text: 'eagle',
        phonetic: '/ˈiːɡl/',
        syllables: 'ea · gle',
        phoneticParts: [
          { display: 'ea', ipa: '/ˈiː/', say: 'ee' },
          { display: 'gle', ipa: '/ɡl/', say: 'gull' }
        ],
        cn: '老鹰',
        emoji: '🦅',
        level: '四上核心',
        tip: '开头长音 /iː/，后面轻轻收出 gle。'
      },
      {
        id: 'g4a2-w6',
        text: 'protect',
        phonetic: '/prəˈtekt/',
        syllables: 'pro · tect',
        phoneticParts: [
          { display: 'pro', ipa: '/prə/', say: 'pruh' },
          { display: 'tect', ipa: '/ˈtekt/', say: 'tekt' }
        ],
        cn: '保护',
        emoji: '🛡️',
        level: '拔高词汇',
        tip: '重音在后面的 tect 上，结尾 ct 清晰有力！'
      }
    ],
    sentences: [
      {
        id: 'g4a2-s1',
        text: 'Eagles build big nests high up in tall trees.',
        chunks: ['Eagles build big nests', 'high up', 'in tall trees.'],
        cn: '老鹰在高高的树顶搭大巢。',
        emoji: '🦅',
        level: '四上核心',
        tip: 'build 里的 u 不发音，读作 /bɪld/！'
      },
      {
        id: 'g4a2-s2',
        text: 'Lions and zebras live on the open grassland.',
        chunks: ['Lions and zebras', 'live on the', 'open grassland.'],
        cn: '狮子和斑马生活在开阔的草原上。',
        emoji: '🦁',
        level: '四上核心',
        tip: '注意在草原上用介词 on the grassland。'
      },
      {
        id: 'g4a2-s3',
        text: 'Camels can walk for days in the hot desert.',
        chunks: ['Camels can walk', 'for days', 'in the hot desert.'],
        cn: '骆驼能在炎热的沙漠里走上好几天。',
        emoji: '🐪',
        level: '句型进阶',
        tip: 'walk 里的 l 不发音，读作 /wɔːk/。'
      },
      {
        id: 'g4a2-s4',
        text: 'Whales and dolphins swim freely in the deep ocean.',
        chunks: ['Whales and dolphins', 'swim freely', 'in the deep ocean.'],
        cn: '鲸鱼和海豚在深海里自由游动。',
        emoji: '🐬',
        level: '拔高长句',
        tip: 'dolphin 中的 ph 发 /f/ 音！'
      },
      {
        id: 'g4a2-s5',
        text: 'We must protect wild animals and their natural habitats.',
        chunks: ['We must protect', 'wild animals', 'and their natural habitats.'],
        cn: '我们必须保护野生动物和它们的自然栖息地。',
        emoji: '🌍',
        level: '拔高长句',
        tip: 'wild 读作 /waɪld/，natural 读作 /ˈnætʃrəl/。'
      }
    ],
    boss: [
      {
        id: 'g4a2-b1',
        promptEn: 'Where do lions live?',
        promptCn: '狮子生活在哪里？',
        targetEn: 'Lions live on the grassland.',
        targetCn: '狮子生活在草原上。',
        acceptKeywords: ['grassland', 'africa', 'wild', 'forest']
      },
      {
        id: 'g4a2-b2',
        promptEn: 'Where do whales and dolphins live?',
        promptCn: '鲸鱼和海豚生活在哪里？',
        targetEn: 'They live in the deep ocean.',
        targetCn: '它们生活在深海里。',
        acceptKeywords: ['ocean', 'sea', 'water']
      },
      {
        id: 'g4a2-b3',
        promptEn: 'What animal lives in the hot desert?',
        promptCn: '什么动物生活在炎热的沙漠里？',
        targetEn: 'Camels live in the desert.',
        targetCn: '骆驼生活在沙漠里。',
        acceptKeywords: ['camel', 'camels', 'snake', 'lizard', 'desert']
      },
      {
        id: 'g4a2-b4',
        promptEn: 'What should we do for wild animals?',
        promptCn: '我们应该为野生动物做些什么？',
        targetEn: 'We should protect wild animals.',
        targetCn: '我们应该保护野生动物。',
        acceptKeywords: ['protect', 'help', 'love', 'save', 'animals']
      }
    ]
  },

  {
    id: 'g4a-u4-shopping',
    channel: 'g4a',
    unitCode: '四上 Unit 4',
    title: 'What do we buy?',
    cnTitle: '智慧购物岛',
    emoji: '🛒',
    themeColor: '#F59E0B',
    themeGradient: 'linear-gradient(135deg, #FBBF24 0%, #EA580C 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '超市店长 Ben',
    bossEmoji: '🧑‍🍳',
    words: [
      {
        id: 'g4a4-w1',
        text: 'supermarket',
        phonetic: '/ˈsuːpərmɑːrkɪt/',
        syllables: 'su · per · mar · ket',
        phoneticParts: [
          { display: 'su', ipa: '/ˈsuː/', say: 'soo' },
          { display: 'per', ipa: '/pər/', say: 'per' },
          { display: 'mar', ipa: '/mɑːr/', say: 'mar' },
          { display: 'ket', ipa: '/kɪt/', say: 'kit' }
        ],
        cn: '超市',
        emoji: '🏬',
        level: '四上核心',
        tip: 'super + market 合成词，重音在最前面 su。'
      },
      {
        id: 'g4a4-w2',
        text: 'cashier',
        phonetic: '/kæˈʃɪər/',
        syllables: 'ca · shier',
        phoneticParts: [
          { display: 'ca', ipa: '/kæ/', say: 'ka' },
          { display: 'shier', ipa: '/ˈʃɪər/', say: 'sheer' }
        ],
        cn: '收银员',
        emoji: '💳',
        level: '进阶词汇',
        tip: '重音在后面的 shier 上，读作 ka-sheer！'
      },
      {
        id: 'g4a4-w3',
        text: 'receipt',
        phonetic: '/rɪˈsiːt/',
        syllables: 're · ceipt',
        phoneticParts: [
          { display: 're', ipa: '/rɪ/', say: 'rih' },
          { display: 'ceipt', ipa: '/ˈsiːt/', say: 'seat' }
        ],
        cn: '收据、购物小票',
        emoji: '🧾',
        level: '拔高词汇',
        tip: '超容易读错的词！字母 p 完全不发音，直接读 rih-seat！'
      },
      {
        id: 'g4a4-w4',
        text: 'discount',
        phonetic: '/ˈdɪskaʊnt/',
        syllables: 'dis · count',
        phoneticParts: [
          { display: 'dis', ipa: '/ˈdɪs/', say: 'diss' },
          { display: 'count', ipa: '/kaʊnt/', say: 'count' }
        ],
        cn: '折扣、打折',
        emoji: '🏷️',
        level: '拔高词汇',
        tip: '出国购物超实用词，重音在前面 dis。'
      },
      {
        id: 'g4a4-w5',
        text: 'fresh',
        phonetic: '/freʃ/',
        syllables: 'fr · esh',
        phoneticParts: [
          { display: 'fr', ipa: '/fr/', say: 'fruh' },
          { display: 'esh', ipa: '/eʃ/', say: 'esh' }
        ],
        cn: '新鲜的',
        emoji: '🍓',
        level: '四上核心',
        tip: 'f 上齿咬下唇，立刻卷舌过渡到 r。'
      },
      {
        id: 'g4a4-w6',
        text: 'bottle',
        phonetic: '/ˈbɒtl/',
        syllables: 'bot · tle',
        phoneticParts: [
          { display: 'bot', ipa: '/ˈbɒt/', say: 'bot' },
          { display: 'tle', ipa: '/tl/', say: 'tull' }
        ],
        cn: '瓶子、一瓶',
        emoji: '🍼',
        level: '四上核心',
        tip: 'a bottle of water（一瓶水），四上量词必考点！'
      }
    ],
    sentences: [
      {
        id: 'g4a4-s1',
        text: 'How much is a bottle of apple juice?',
        chunks: ['How much is', 'a bottle of', 'apple juice?'],
        cn: '一瓶苹果汁多少钱？',
        emoji: '🧃',
        level: '四上核心',
        tip: '问不可数或单数物品价格用 How much is...?'
      },
      {
        id: 'g4a4-s2',
        text: 'We need a shopping list before going to the supermarket.',
        chunks: ['We need a shopping list', 'before going', 'to the supermarket.'],
        cn: '去超市前我们需要列一份购物清单。',
        emoji: '📝',
        level: '句型进阶',
        tip: 'shopping list（购物清单）是生活高频短语。'
      },
      {
        id: 'g4a4-s3',
        text: 'Excuse me, where can I find fresh strawberries?',
        chunks: ['Excuse me,', 'where can I find', 'fresh strawberries?'],
        cn: '打扰一下，我在哪里能找到新鲜草莓？',
        emoji: '🍓',
        level: '句型进阶',
        tip: '礼貌问路或找东西，永远先说 Excuse me! '
      },
      {
        id: 'g4a4-s4',
        text: 'These storybooks are on discount today.',
        chunks: ['These storybooks', 'are on discount', 'today.'],
        cn: '这些故事书今天在打折。',
        emoji: '📚',
        level: '拔高长句',
        tip: 'on discount / on sale 都表示“在打折”！'
      },
      {
        id: 'g4a4-s5',
        text: 'Here is the money. May I have the receipt, please?',
        chunks: ['Here is the money.', 'May I have', 'the receipt, please?'],
        cn: '给您钱。请问可以给我小票吗？',
        emoji: '🧾',
        level: '拔高长句',
        tip: 'May I have...? 是最礼貌的请求句型。'
      }
    ],
    boss: [
      {
        id: 'g4a4-b1',
        promptEn: 'Welcome! What would you like to buy?',
        promptCn: '欢迎光临！你想买点什么？',
        targetEn: 'I would like a bottle of juice.',
        targetCn: '我想要一瓶果汁。',
        acceptKeywords: ['juice', 'milk', 'water', 'fruit', 'apples', 'strawberries', 'bottle', 'buy', 'like']
      },
      {
        id: 'g4a4-b2',
        promptEn: 'Would you like some fresh fruit too?',
        promptCn: '你还想要一些新鲜水果吗？',
        targetEn: 'Yes, some fresh apples please.',
        targetCn: '好的，请给我一些新鲜苹果。',
        acceptKeywords: ['yes', 'no', 'please', 'fresh', 'fruit', 'apples', 'strawberries', 'bananas']
      },
      {
        id: 'g4a4-b3',
        promptEn: 'It is ten yuan in total. How do you ask for the receipt?',
        promptCn: '一共十元。你怎样礼貌地要小票？',
        targetEn: 'May I have the receipt, please?',
        targetCn: '请问可以给我小票吗？',
        acceptKeywords: ['receipt', 'please', 'may']
      },
      {
        id: 'g4a4-b4',
        promptEn: 'Here is your receipt! Have a nice day!',
        promptCn: '这是你的小票！祝你今天愉快！',
        targetEn: 'Thank you very much!',
        targetCn: '非常感谢！',
        acceptKeywords: ['thank', 'thanks', 'you']
      }
    ]
  },

  {
    id: 'g4a-u5-seasons',
    channel: 'g4a',
    unitCode: '四上 Unit 5',
    title: 'How are the seasons different?',
    cnTitle: '四季奇观岛',
    emoji: '🍁',
    themeColor: '#F97316',
    themeGradient: 'linear-gradient(135deg, #FB923C 0%, #EA580C 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '四季使者 Robin',
    bossEmoji: '🍂',
    words: [
      {
        id: 'g4a5-w1',
        text: 'temperature',
        phonetic: '/ˈtemprətʃər/',
        syllables: 'tem · pra · ture',
        phoneticParts: [
          { display: 'tem', ipa: '/ˈtem/', say: 'tem' },
          { display: 'pra', ipa: '/prə/', say: 'pruh' },
          { display: 'ture', ipa: '/tʃər/', say: 'cher' }
        ],
        cn: '气温、温度',
        emoji: '🌡️',
        level: '拔高词汇',
        tip: '自然地道读法是 3 个音节：tem-pra-cher。'
      },
      {
        id: 'g4a5-w2',
        text: 'blossom',
        phonetic: '/ˈblɒsəm/',
        syllables: 'blos · som',
        phoneticParts: [
          { display: 'blos', ipa: '/ˈblɒ/', say: 'bloss' },
          { display: 'som', ipa: '/səm/', say: 'sum' }
        ],
        cn: '花朵、开花',
        emoji: '🌸',
        level: '进阶词汇',
        tip: 'spring blossoms（春花），很有画面感的词！'
      },
      {
        id: 'g4a5-w3',
        text: 'harvest',
        phonetic: '/ˈhɑːrvɪst/',
        syllables: 'har · vest',
        phoneticParts: [
          { display: 'har', ipa: '/ˈhɑːr/', say: 'har' },
          { display: 'vest', ipa: '/vɪst/', say: 'vist' }
        ],
        cn: '收获、丰收',
        emoji: '🌾',
        level: '拔高词汇',
        tip: '秋天是丰收的季节：the season of harvest！'
      },
      {
        id: 'g4a5-w4',
        text: 'freezing',
        phonetic: '/ˈfriːzɪŋ/',
        syllables: 'free · zing',
        phoneticParts: [
          { display: 'free', ipa: '/ˈfriː/', say: 'free' },
          { display: 'zing', ipa: '/zɪŋ/', say: 'zing' }
        ],
        cn: '冰冷的、极冷的',
        emoji: '🥶',
        level: '拔高词汇',
        tip: '比 cold 更有表现力！It is freezing!（冷透啦！）'
      },
      {
        id: 'g4a5-w5',
        text: 'autumn',
        phonetic: '/ˈɔːtəm/',
        syllables: 'au · tumn',
        phoneticParts: [
          { display: 'au', ipa: '/ˈɔː/', say: 'aw' },
          { display: 'tumn', ipa: '/təm/', say: 'tum' }
        ],
        cn: '秋天',
        emoji: '🍁',
        level: '四上核心',
        tip: '特别注意：末尾的字母 n 不发音！读作 aw-tum。'
      },
      {
        id: 'g4a5-w6',
        text: 'breezy',
        phonetic: '/ˈbriːzi/',
        syllables: 'bree · zy',
        phoneticParts: [
          { display: 'bree', ipa: '/ˈbriː/', say: 'bree' },
          { display: 'zy', ipa: '/zi/', say: 'zee' }
        ],
        cn: '微风习习的',
        emoji: '🍃',
        level: '拔高词汇',
        tip: '比 windy 更柔和舒适，适合形容春天和秋天的微风！'
      }
    ],
    sentences: [
      {
        id: 'g4a5-s1',
        text: 'In spring, pink blossoms open and days get warmer.',
        chunks: ['In spring,', 'pink blossoms open', 'and days get warmer.'],
        cn: '春天里，粉色的花朵绽放，天气变暖和了。',
        emoji: '🌸',
        level: '四上核心',
        tip: 'get warmer（变得更暖和），自然练到比较级！'
      },
      {
        id: 'g4a5-s2',
        text: 'Autumn is cool and breezy with golden leaves.',
        chunks: ['Autumn is', 'cool and breezy', 'with golden leaves.'],
        cn: '秋天凉爽微风习习，到处是金黄的落叶。',
        emoji: '🍂',
        level: '句型进阶',
        tip: 'leaves 结尾发浊音 /vz/，是 leaf 的复数。'
      },
      {
        id: 'g4a5-s3',
        text: 'Farmers are busy with the autumn harvest.',
        chunks: ['Farmers are busy', 'with the', 'autumn harvest.'],
        cn: '农民们正忙着秋收。',
        emoji: '🚜',
        level: '句型进阶',
        tip: 'be busy with 表示“忙于某事”。'
      },
      {
        id: 'g4a5-s4',
        text: 'The temperature drops quickly in winter and it feels freezing.',
        chunks: ['The temperature drops quickly', 'in winter', 'and it feels freezing.'],
        cn: '冬天温度下降很快，感觉冰冷极了。',
        emoji: '❄️',
        level: '拔高长句',
        tip: 'drops quickly（快速下降），非常适合气象描述！'
      },
      {
        id: 'g4a5-s5',
        text: 'Each season is different and brings its own special beauty.',
        chunks: ['Each season is different', 'and brings', 'its own special beauty.'],
        cn: '每个季节都各不相同，带来各自独特的美。',
        emoji: '🌈',
        level: '拔高长句',
        tip: 'special 读作 /ˈspeʃl/，beauty 读作 /ˈbjuːti/。'
      }
    ],
    boss: [
      {
        id: 'g4a5-b1',
        promptEn: 'Which season do you like best?',
        promptCn: '你最喜欢哪个季节？',
        targetEn: 'I like autumn best.',
        targetCn: '我最喜欢秋天。',
        acceptKeywords: ['spring', 'summer', 'autumn', 'fall', 'winter']
      },
      {
        id: 'g4a5-b2',
        promptEn: 'What can you see in spring?',
        promptCn: '春天你能看到什么？',
        targetEn: 'I can see pretty blossoms.',
        targetCn: '我能看到漂亮的花朵。',
        acceptKeywords: ['blossom', 'blossoms', 'flowers', 'trees', 'green', 'birds']
      },
      {
        id: 'g4a5-b3',
        promptEn: 'How is the weather in winter?',
        promptCn: '冬天的天气怎么样？',
        targetEn: 'It is cold and freezing.',
        targetCn: '天气又冷又冻人。',
        acceptKeywords: ['cold', 'freezing', 'snowy', 'snow']
      },
      {
        id: 'g4a5-b4',
        promptEn: 'What do you like doing in autumn?',
        promptCn: '秋天你喜欢做什么？',
        targetEn: 'I like flying kites in autumn.',
        targetCn: '我喜欢在秋天放风筝。',
        acceptKeywords: ['kite', 'kites', 'park', 'walk', 'cycling', 'picnic', 'leaves', 'autumn']
      }
    ]
  },

  {
    id: 'g4a-u6-plants',
    channel: 'g4a',
    unitCode: '四上 Unit 6',
    title: "What's amazing about plants?",
    cnTitle: '植物奥秘岛',
    emoji: '🌱',
    themeColor: '#16A34A',
    themeGradient: 'linear-gradient(135deg, #4ADE80 0%, #15803D 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '植物学家 Leafy',
    bossEmoji: '🌻',
    words: [
      {
        id: 'g4a6-w1',
        text: 'sunlight',
        phonetic: '/ˈsʌnlaɪt/',
        syllables: 'sun · light',
        phoneticParts: [
          { display: 'sun', ipa: '/ˈsʌn/', say: 'sun' },
          { display: 'light', ipa: '/laɪt/', say: 'light' }
        ],
        cn: '阳光',
        emoji: '☀️',
        level: '四上核心',
        tip: 'gh 不发音，sun + light 轻松记住！'
      },
      {
        id: 'g4a6-w2',
        text: 'roots',
        phonetic: '/ruːts/',
        syllables: 'roo · ts',
        phoneticParts: [
          { display: 'roo', ipa: '/ruː/', say: 'roo' },
          { display: 'ts', ipa: '/ts/', say: 'ts' }
        ],
        cn: '根、根部',
        emoji: '🪴',
        level: '四上核心',
        tip: 'r 卷舌圆唇，oo 发长音 /uː/。'
      },
      {
        id: 'g4a6-w3',
        text: 'sprout',
        phonetic: '/spraʊt/',
        syllables: 'sp · rout',
        phoneticParts: [
          { display: 'sp', ipa: '/sp/', say: 'spuh' },
          { display: 'rout', ipa: '/raʊt/', say: 'rowt' }
        ],
        cn: '发芽、新芽',
        emoji: '🌱',
        level: '拔高词汇',
        tip: 'spr 连读要紧凑，ou 发双元音 /aʊ/。'
      },
      {
        id: 'g4a6-w4',
        text: 'oxygen',
        phonetic: '/ˈɒksɪdʒən/',
        syllables: 'ox · y · gen',
        phoneticParts: [
          { display: 'ox', ipa: '/ˈɒks/', say: 'ox' },
          { display: 'y', ipa: '/ɪ/', say: 'ih' },
          { display: 'gen', ipa: '/dʒən/', say: 'jun' }
        ],
        cn: '氧气',
        emoji: '💨',
        level: '拔高词汇',
        tip: '跨学科科学词！植物为我们制造 oxygen（氧气）！'
      },
      {
        id: 'g4a6-w5',
        text: 'absorb',
        phonetic: '/əbˈzɔːrb/',
        syllables: 'ab · sorb',
        phoneticParts: [
          { display: 'ab', ipa: '/əb/', say: 'ub' },
          { display: 'sorb', ipa: '/ˈzɔːrb/', say: 'zorb' }
        ],
        cn: '吸收',
        emoji: '💧',
        level: '拔高词汇',
        tip: '重音在后面的 sorb，s 发浊音 /z/！'
      },
      {
        id: 'g4a6-w6',
        text: 'sunflower',
        phonetic: '/ˈsʌnflaʊər/',
        syllables: 'sun · flow · er',
        phoneticParts: [
          { display: 'sun', ipa: '/ˈsʌn/', say: 'sun' },
          { display: 'flow', ipa: '/flaʊ/', say: 'flow' },
          { display: 'er', ipa: '/ər/', say: 'er' }
        ],
        cn: '向日葵',
        emoji: '🌻',
        level: '四上核心',
        tip: 'sun + flower，跟着太阳转的花！'
      }
    ],
    sentences: [
      {
        id: 'g4a6-s1',
        text: 'Plants need water, soil, and warm sunlight to grow.',
        chunks: ['Plants need', 'water, soil,', 'and warm sunlight to grow.'],
        cn: '植物需要水、土壤和温暖的阳光来生长。',
        emoji: '🌞',
        level: '四上核心',
        tip: 'soil 读作 /sɔɪl/，表示土壤。'
      },
      {
        id: 'g4a6-s2',
        text: 'A tiny seed sprouts into a green shoot.',
        chunks: ['A tiny seed', 'sprouts into', 'a green shoot.'],
        cn: '一颗小小的种子发芽长成绿嫩芽。',
        emoji: '🌱',
        level: '句型进阶',
        tip: 'sprouts into（发芽长成……），生动形象！'
      },
      {
        id: 'g4a6-s3',
        text: 'The roots absorb water from the earth.',
        chunks: ['The roots', 'absorb water', 'from the earth.'],
        cn: '植物的根从泥土里吸收水分。',
        emoji: '💧',
        level: '句型进阶',
        tip: 'earth 结尾 th 轻咬舌尖吹气。'
      },
      {
        id: 'g4a6-s4',
        text: 'Tall sunflowers always turn their faces toward the sun.',
        chunks: ['Tall sunflowers', 'always turn their faces', 'toward the sun.'],
        cn: '高高的向日葵总是把脸转向太阳。',
        emoji: '🌻',
        level: '拔高长句',
        tip: 'toward 读作 /tɔːrd/，表示“朝向”。'
      },
      {
        id: 'g4a6-s5',
        text: 'Green plants are amazing because they make fresh oxygen for us.',
        chunks: ['Green plants are amazing', 'because they make', 'fresh oxygen for us.'],
        cn: '绿色植物很神奇，因为它们为我们制造新鲜氧气。',
        emoji: '🌿',
        level: '拔高长句',
        tip: 'amazing 重音在中间的 ma (/əˈmeɪzɪŋ/)。'
      }
    ],
    boss: [
      {
        id: 'g4a6-b1',
        promptEn: 'What do plants need to grow?',
        promptCn: '植物生长需要什么？',
        targetEn: 'Plants need water and sunlight.',
        targetCn: '植物需要水和阳光。',
        acceptKeywords: ['water', 'sunlight', 'sun', 'soil', 'air']
      },
      {
        id: 'g4a6-b2',
        promptEn: 'Which part of a plant absorbs water?',
        promptCn: '植物的哪个部分吸收水分？',
        targetEn: 'The roots absorb water.',
        targetCn: '根部吸收水分。',
        acceptKeywords: ['root', 'roots']
      },
      {
        id: 'g4a6-b3',
        promptEn: 'Why are green plants important to us?',
        promptCn: '为什么绿色植物对我们很重要？',
        targetEn: 'They make fresh oxygen for us.',
        targetCn: '它们为我们制造新鲜氧气。',
        acceptKeywords: ['oxygen', 'air', 'food', 'fresh', 'fruit']
      },
      {
        id: 'g4a6-b4',
        promptEn: 'What is your favorite plant or flower?',
        promptCn: '你最喜欢什么植物或花？',
        targetEn: 'My favorite flower is the sunflower.',
        targetCn: '我最喜欢的花是向日葵。',
        acceptKeywords: ['sunflower', 'rose', 'tree', 'flower', 'plant', 'bamboo']
      }
    ]
  },

  {
    id: 'g4a-u7-safety',
    channel: 'g4a',
    unitCode: '四上 Unit 7',
    title: 'How do we keep safe on the road?',
    cnTitle: '安全出行岛',
    emoji: '🚦',
    themeColor: '#EF4444',
    themeGradient: 'linear-gradient(135deg, #F87171 0%, #DC2626 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '交通警官 Sam',
    bossEmoji: '👮',
    words: [
      {
        id: 'g4a7-w1',
        text: 'crosswalk',
        phonetic: '/ˈkrɒswɔːk/',
        syllables: 'cross · walk',
        phoneticParts: [
          { display: 'cross', ipa: '/ˈkrɒs/', say: 'cross' },
          { display: 'walk', ipa: '/wɔːk/', say: 'walk' }
        ],
        cn: '斑马线、人行横道',
        emoji: '🦓',
        level: '四上核心',
        tip: 'cross + walk，过马路一定要走 crosswalk！'
      },
      {
        id: 'g4a7-w2',
        text: 'helmet',
        phonetic: '/ˈhelmɪt/',
        syllables: 'hel · met',
        phoneticParts: [
          { display: 'hel', ipa: '/ˈhel/', say: 'hell' },
          { display: 'met', ipa: '/mɪt/', say: 'mit' }
        ],
        cn: '安全头盔',
        emoji: '⛑️',
        level: '四上核心',
        tip: '骑车或滑板必备：wear a helmet！'
      },
      {
        id: 'g4a7-w3',
        text: 'pavement',
        phonetic: '/ˈpeɪvmənt/',
        syllables: 'pave · ment',
        phoneticParts: [
          { display: 'pave', ipa: '/ˈpeɪv/', say: 'pave' },
          { display: 'ment', ipa: '/mənt/', say: 'munt' }
        ],
        cn: '人行道',
        emoji: '🚶',
        level: '进阶词汇',
        tip: '英音常用 pavement，美音也常说 sidewalk。'
      },
      {
        id: 'g4a7-w4',
        text: 'traffic',
        phonetic: '/ˈtræfɪk/',
        syllables: 'traf · fic',
        phoneticParts: [
          { display: 'traf', ipa: '/ˈtræf/', say: 'traff' },
          { display: 'fic', ipa: '/ɪk/', say: 'ick' }
        ],
        cn: '交通、往来车辆',
        emoji: '🚦',
        level: '四上核心',
        tip: 'tr 紧凑起步，traffic lights 表示红绿灯。'
      },
      {
        id: 'g4a7-w5',
        text: 'attention',
        phonetic: '/əˈtenʃn/',
        syllables: 'at · ten · tion',
        phoneticParts: [
          { display: 'at', ipa: '/ə/', say: 'uh' },
          { display: 'ten', ipa: '/ˈten/', say: 'ten' },
          { display: 'tion', ipa: '/ʃn/', say: 'shun' }
        ],
        cn: '注意、专注',
        emoji: '👀',
        level: '拔高词汇',
        tip: 'pay attention（注意看）是超高频实用短语！'
      },
      {
        id: 'g4a7-w6',
        text: 'dangerous',
        phonetic: '/ˈdeɪndʒərəs/',
        syllables: 'dan · ge · rous',
        phoneticParts: [
          { display: 'dan', ipa: '/ˈdeɪn/', say: 'dane' },
          { display: 'ge', ipa: '/dʒə/', say: 'juh' },
          { display: 'rous', ipa: '/rəs/', say: 'russ' }
        ],
        cn: '危险的',
        emoji: '⚠️',
        level: '进阶词汇',
        tip: '重音在第一音节 dan，读作 dane-juh-russ。'
      }
    ],
    sentences: [
      {
        id: 'g4a7-s1',
        text: 'Always wait for the green traffic light.',
        chunks: ['Always wait', 'for the green', 'traffic light.'],
        cn: '一定要等绿灯亮了再走。',
        emoji: '🟢',
        level: '四上核心',
        tip: 'wait for（等待）可以连贯轻快地读。'
      },
      {
        id: 'g4a7-s2',
        text: 'Look left and right before you cross the street.',
        chunks: ['Look left and right', 'before you', 'cross the street.'],
        cn: '过马路前先向左看再向右看。',
        emoji: '👀',
        level: '四上核心',
        tip: 'before you 连读很自然，street 的 str 不要拆开。'
      },
      {
        id: 'g4a7-s3',
        text: 'We must walk on the pavement and use the crosswalk.',
        chunks: ['We must walk', 'on the pavement', 'and use the crosswalk.'],
        cn: '我们必须在人行道上走，并走斑马线。',
        emoji: '🚶',
        level: '句型进阶',
        tip: 'must 表示“必须”，语气坚定清晰。'
      },
      {
        id: 'g4a7-s4',
        text: 'Playing football on the road is very dangerous.',
        chunks: ['Playing football', 'on the road', 'is very dangerous.'],
        cn: '在马路上踢足球非常危险。',
        emoji: '⚠️',
        level: '拔高长句',
        tip: 'road 的 oa 发长双元音 /oʊ/。'
      },
      {
        id: 'g4a7-s5',
        text: 'Wear a helmet when riding a bike and pay attention.',
        chunks: ['Wear a helmet', 'when riding a bike', 'and pay attention.'],
        cn: '骑自行车时要戴头盔，并注意周围。',
        emoji: '🚲',
        level: '拔高长句',
        tip: 'Wear a 可以连读成 "Wea-ra"。'
      }
    ],
    boss: [
      {
        id: 'g4a7-b1',
        promptEn: 'What does a red traffic light mean?',
        promptCn: '红灯亮起时代表什么？',
        targetEn: 'It means we must stop.',
        targetCn: '代表我们必须停下来。',
        acceptKeywords: ['stop', 'wait', 'red']
      },
      {
        id: 'g4a7-b2',
        promptEn: 'Where should we cross the street?',
        promptCn: '我们应该从哪里过马路？',
        targetEn: 'We should use the crosswalk.',
        targetCn: '我们应该走斑马线。',
        acceptKeywords: ['crosswalk', 'zebra', 'green']
      },
      {
        id: 'g4a7-b3',
        promptEn: 'What should you wear when riding a bike?',
        promptCn: '骑自行车时你应该戴什么？',
        targetEn: 'I should wear a helmet.',
        targetCn: '我应该戴上安全头盔。',
        acceptKeywords: ['helmet']
      },
      {
        id: 'g4a7-b4',
        promptEn: 'Can we run or play on the road?',
        promptCn: '我们可以在马路上奔跑或玩耍吗？',
        targetEn: 'No, it is very dangerous.',
        targetCn: '不行，那样非常危险。',
        acceptKeywords: ['no', 'dangerous', 'cannot', 'never']
      }
    ]
  },

  /* ==================== 频道 3：课外实景延伸（KET / 实用口语拔高） ==================== */
  {
    id: 'ext-travel',
    channel: 'ext',
    unitCode: '延伸 · 旅行实战',
    title: 'Airport & Restaurant',
    cnTitle: '环球旅行岛',
    emoji: '✈️',
    themeColor: '#0EA5E9',
    themeGradient: 'linear-gradient(135deg, #38BDF8 0%, #0369A1 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '机长 Captain Leo',
    bossEmoji: '👨‍✈️',
    words: [
      {
        id: 'ext1-w1',
        text: 'luggage',
        phonetic: '/ˈlʌɡɪdʒ/',
        syllables: 'lug · gage',
        phoneticParts: [
          { display: 'lug', ipa: '/ˈlʌɡ/', say: 'lug' },
          { display: 'gage', ipa: '/ɪdʒ/', say: 'idge' }
        ],
        cn: '行李',
        emoji: '🧳',
        level: '课外实用',
        tip: '不可数名词！结尾 gage 轻读作 /ɪdʒ/。'
      },
      {
        id: 'ext1-w2',
        text: 'passport',
        phonetic: '/ˈpɑːspɔːrt/',
        syllables: 'pass · port',
        phoneticParts: [
          { display: 'pass', ipa: '/ˈpɑːs/', say: 'pass' },
          { display: 'port', ipa: '/pɔːrt/', say: 'port' }
        ],
        cn: '护照',
        emoji: '🛂',
        level: '课外实用',
        tip: '出国旅行第一件要带的东西：passport！'
      },
      {
        id: 'ext1-w3',
        text: 'recommend',
        phonetic: '/ˌrekəˈmend/',
        syllables: 're · com · mend',
        phoneticParts: [
          { display: 're', ipa: '/ˌre/', say: 'reh' },
          { display: 'com', ipa: '/kə/', say: 'kuh' },
          { display: 'mend', ipa: '/ˈmend/', say: 'mend' }
        ],
        cn: '推荐',
        emoji: '👍',
        level: 'KET拔高',
        tip: '重音在最后 mend！餐厅点菜问推荐必会词！'
      },
      {
        id: 'ext1-w4',
        text: 'menu',
        phonetic: '/ˈmenjuː/',
        syllables: 'me · nu',
        phoneticParts: [
          { display: 'me', ipa: '/ˈme/', say: 'men' },
          { display: 'nu', ipa: '/njuː/', say: 'you' }
        ],
        cn: '菜单',
        emoji: '📋',
        level: '课外实用',
        tip: '听起来像 "men-you"，重音在前面！'
      },
      {
        id: 'ext1-w5',
        text: 'boarding',
        phonetic: '/ˈbɔːrdɪŋ/',
        syllables: 'boar · ding',
        phoneticParts: [
          { display: 'boar', ipa: '/ˈbɔːr/', say: 'bore' },
          { display: 'ding', ipa: '/dɪŋ/', say: 'ding' }
        ],
        cn: '登机（boarding pass 登机牌）',
        emoji: '🎫',
        level: '课外实用',
        tip: 'boarding gate（登机口）、boarding pass（登机牌）。'
      },
      {
        id: 'ext1-w6',
        text: 'delicious',
        phonetic: '/dɪˈlɪʃəs/',
        syllables: 'de · li · cious',
        phoneticParts: [
          { display: 'de', ipa: '/dɪ/', say: 'dih' },
          { display: 'li', ipa: '/ˈlɪ/', say: 'lih' },
          { display: 'cious', ipa: '/ʃəs/', say: 'shuss' }
        ],
        cn: '美味的',
        emoji: '🍝',
        level: '课外实用',
        tip: '夸赞餐厅食物超好吃的王牌词！'
      }
    ],
    sentences: [
      {
        id: 'ext1-s1',
        text: 'Could I have a window seat, please?',
        chunks: ['Could I have', 'a window seat,', 'please?'],
        cn: '请问可以给我一个靠窗的座位吗？',
        emoji: '🪟',
        level: '旅行实战',
        tip: 'Could I have...? 比 Can I 更礼貌！'
      },
      {
        id: 'ext1-s2',
        text: 'Here is my passport and my boarding pass.',
        chunks: ['Here is', 'my passport', 'and my boarding pass.'],
        cn: '这是我的护照和登机牌。',
        emoji: '🛂',
        level: '旅行实战',
        tip: '机场过安检和登机时直接脱口而出！'
      },
      {
        id: 'ext1-s3',
        text: 'May I look at the menu, please?',
        chunks: ['May I', 'look at the menu,', 'please?'],
        cn: '请问我可以看一下菜单吗？',
        emoji: '📖',
        level: '餐厅实战',
        tip: 'look at 连读为 "loo-kat"。'
      },
      {
        id: 'ext1-s4',
        text: 'What dish do you recommend today?',
        chunks: ['What dish', 'do you recommend', 'today?'],
        cn: '请问今天您推荐哪道菜？',
        emoji: '🍽️',
        level: 'KET拔高',
        tip: '在国外餐厅问服务员招牌菜的满分句型！'
      },
      {
        id: 'ext1-s5',
        text: 'The pasta tastes delicious. Could we have the bill?',
        chunks: ['The pasta tastes delicious.', 'Could we have', 'the bill?'],
        cn: '意大利面非常美味。可以帮我们结账吗？',
        emoji: '🧾',
        level: 'KET拔高',
        tip: 'the bill / the check 都表示“账单”。'
      }
    ],
    boss: [
      {
        id: 'ext1-b1',
        promptEn: 'Welcome to the airport! May I see your passport?',
        promptCn: '欢迎来到机场！我可以看一下你的护照吗？',
        targetEn: 'Sure, here is my passport.',
        targetCn: '当然，这是我的护照。',
        acceptKeywords: ['here', 'passport', 'sure', 'yes']
      },
      {
        id: 'ext1-b2',
        promptEn: 'Would you like a window seat on the plane?',
        promptCn: '飞机上你想要靠窗的座位吗？',
        targetEn: 'Yes, a window seat please.',
        targetCn: '好的，请给我靠窗座位。',
        acceptKeywords: ['yes', 'window', 'seat', 'please']
      },
      {
        id: 'ext1-b3',
        promptEn: 'Welcome to our restaurant! What would you like to order?',
        promptCn: '欢迎来到餐厅！你想点点什么？',
        targetEn: 'What do you recommend today?',
        targetCn: '您今天推荐什么菜呢？',
        acceptKeywords: ['recommend', 'pasta', 'noodles', 'chicken', 'pizza', 'menu', 'like']
      },
      {
        id: 'ext1-b4',
        promptEn: 'How did you like the food?',
        promptCn: '你觉得今天的食物怎么样？',
        targetEn: 'It was really delicious!',
        targetCn: '真的太美味了！',
        acceptKeywords: ['delicious', 'good', 'great', 'yummy', 'nice']
      }
    ]
  },

  {
    id: 'ext-space',
    channel: 'ext',
    unitCode: '延伸 · 太空科技',
    title: 'Space & Future Tech',
    cnTitle: '星际探索岛',
    emoji: '🚀',
    themeColor: '#7C3AED',
    themeGradient: 'linear-gradient(135deg, #8B5CF6 0%, #4C1D95 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '宇航员 Nova',
    bossEmoji: '👩‍🚀',
    words: [
      {
        id: 'ext2-w1',
        text: 'astronaut',
        phonetic: '/ˈæstrənɔːt/',
        syllables: 'as · tro · naut',
        phoneticParts: [
          { display: 'as', ipa: '/ˈæs/', say: 'ass' },
          { display: 'tro', ipa: '/trə/', say: 'truh' },
          { display: 'naut', ipa: '/nɔːt/', say: 'nawt' }
        ],
        cn: '宇航员',
        emoji: '🧑‍🚀',
        level: '科技拔高',
        tip: '重音在第一音节，naut 读作 /nɔːt/。'
      },
      {
        id: 'ext2-w2',
        text: 'gravity',
        phonetic: '/ˈɡrævəti/',
        syllables: 'gra · vi · ty',
        phoneticParts: [
          { display: 'gra', ipa: '/ˈɡræ/', say: 'gra' },
          { display: 'vi', ipa: '/və/', say: 'vih' },
          { display: 'ty', ipa: '/ti/', say: 'tee' }
        ],
        cn: '重力、地心引力',
        emoji: '🪐',
        level: '科技拔高',
        tip: '太空里没有重力，所以宇航员会飘起来！'
      },
      {
        id: 'ext2-w3',
        text: 'planet',
        phonetic: '/ˈplænɪt/',
        syllables: 'pla · net',
        phoneticParts: [
          { display: 'pla', ipa: '/ˈplæ/', say: 'pla' },
          { display: 'net', ipa: '/nɪt/', say: 'nit' }
        ],
        cn: '行星',
        emoji: '🌍',
        level: '课外实用',
        tip: '注意区分 planet（行星）和 plant（植物）！'
      },
      {
        id: 'ext2-w4',
        text: 'universe',
        phonetic: '/ˈjuːnɪvɜːrs/',
        syllables: 'u · ni · verse',
        phoneticParts: [
          { display: 'u', ipa: '/ˈjuː/', say: 'you' },
          { display: 'ni', ipa: '/nɪ/', say: 'nih' },
          { display: 'verse', ipa: '/vɜːrs/', say: 'verse' }
        ],
        cn: '宇宙',
        emoji: '🌌',
        level: '科技拔高',
        tip: 'u 发字母本音 /juː/，verse 的 v 轻咬下唇。'
      },
      {
        id: 'ext2-w5',
        text: 'invention',
        phonetic: '/ɪnˈvenʃn/',
        syllables: 'in · ven · tion',
        phoneticParts: [
          { display: 'in', ipa: '/ɪn/', say: 'in' },
          { display: 'ven', ipa: '/ˈven/', say: 'ven' },
          { display: 'tion', ipa: '/ʃn/', say: 'shun' }
        ],
        cn: '发明、创造',
        emoji: '💡',
        level: 'KET拔高',
        tip: '重音在中间的 ven 上，tion 固定读 /ʃn/！'
      },
      {
        id: 'ext2-w6',
        text: 'explore',
        phonetic: '/ɪkˈsplɔːr/',
        syllables: 'ex · plore',
        phoneticParts: [
          { display: 'ex', ipa: '/ɪk/', say: 'ick' },
          { display: 'plore', ipa: '/ˈsplɔːr/', say: 'splore' }
        ],
        cn: '探索、探险',
        emoji: '🔭',
        level: 'KET拔高',
        tip: '重音在 plore，充满探险精神的动词！'
      }
    ],
    sentences: [
      {
        id: 'ext2-s1',
        text: 'Earth is our beautiful blue planet in the universe.',
        chunks: ['Earth is our', 'beautiful blue planet', 'in the universe.'],
        cn: '地球是宇宙中我们美丽的蓝色行星。',
        emoji: '🌍',
        level: '科普核心',
        tip: '注意 planet 和 universe 的饱满发音。'
      },
      {
        id: 'ext2-s2',
        text: 'Astronauts float in space because there is almost no gravity.',
        chunks: ['Astronauts float in space', 'because there is', 'almost no gravity.'],
        cn: '宇航员在太空中漂浮，因为几乎没有重力。',
        emoji: '👨‍🚀',
        level: '科普拔高',
        tip: 'float（漂浮）读作 /floʊt/。'
      },
      {
        id: 'ext2-s3',
        text: 'I want to explore Mars in a cool spaceship.',
        chunks: ['I want to', 'explore Mars', 'in a cool spaceship.'],
        cn: '我想乘酷炫的宇宙飞船去探索火星。',
        emoji: '🚀',
        level: '科普核心',
        tip: 'Mars（火星）卷舌清晰读出来！'
      },
      {
        id: 'ext2-s4',
        text: 'Smart robots are one of the greatest inventions.',
        chunks: ['Smart robots are', 'one of the', 'greatest inventions.'],
        cn: '智能机器人是最伟大的发明之一。',
        emoji: '🤖',
        level: 'KET拔高',
        tip: 'one of the + 最高级 + 复数名词，超强高分句型！'
      },
      {
        id: 'ext2-s5',
        text: 'Maybe humans will build a station on the moon one day.',
        chunks: ['Maybe humans will build', 'a station on the moon', 'one day.'],
        cn: '也许有一天人类会在月球上建造一座空间站。',
        emoji: '🌕',
        level: 'KET拔高',
        tip: 'will build 表示将来时“将会建造”。'
      }
    ],
    boss: [
      {
        id: 'ext2-b1',
        promptEn: 'Would you like to be an astronaut?',
        promptCn: '你想当一名宇航员吗？',
        targetEn: 'Yes, I want to explore space.',
        targetCn: '想呀，我想去探索太空。',
        acceptKeywords: ['yes', 'astronaut', 'space', 'explore', 'cool']
      },
      {
        id: 'ext2-b2',
        promptEn: 'Why do astronauts float in space?',
        promptCn: '为什么宇航员在太空会飘起来？',
        targetEn: 'Because there is no gravity.',
        targetCn: '因为太空中没有重力。',
        acceptKeywords: ['gravity', 'float']
      },
      {
        id: 'ext2-b3',
        promptEn: 'Which planet do we live on?',
        promptCn: '我们生活在哪一颗行星上？',
        targetEn: 'We live on planet Earth.',
        targetCn: '我们生活在地球上。',
        acceptKeywords: ['earth', 'planet']
      },
      {
        id: 'ext2-b4',
        promptEn: 'What cool invention do you like?',
        promptCn: '你喜欢什么酷炫的发明？',
        targetEn: 'I like smart robots.',
        targetCn: '我喜欢智能机器人。',
        acceptKeywords: ['robot', 'robots', 'spaceship', 'rocket', 'computer', 'ai', 'phone', 'car']
      }
    ]
  },

  {
    id: 'ext-speaking',
    channel: 'ext',
    unitCode: '延伸 · 观点表达',
    title: 'Express Your Ideas',
    cnTitle: '小小演说岛',
    emoji: '🎤',
    themeColor: '#D946EF',
    themeGradient: 'linear-gradient(135deg, #E879F9 0%, #A21CAF 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '演讲导师 Mia',
    bossEmoji: '🎙️',
    words: [
      {
        id: 'ext3-w1',
        text: 'opinion',
        phonetic: '/əˈpɪnjən/',
        syllables: 'o · pi · nion',
        phoneticParts: [
          { display: 'o', ipa: '/ə/', say: 'uh' },
          { display: 'pi', ipa: '/ˈpɪ/', say: 'pin' },
          { display: 'nion', ipa: '/jən/', say: 'yun' }
        ],
        cn: '观点、看法',
        emoji: '💭',
        level: '演说核心',
        tip: 'In my opinion（在我看来），开口就显专业！'
      },
      {
        id: 'ext3-w2',
        text: 'confident',
        phonetic: '/ˈkɒnfɪdənt/',
        syllables: 'con · fi · dent',
        phoneticParts: [
          { display: 'con', ipa: '/ˈkɒn/', say: 'kon' },
          { display: 'fi', ipa: '/fɪ/', say: 'fih' },
          { display: 'dent', ipa: '/dənt/', say: 'dunt' }
        ],
        cn: '自信的',
        emoji: '😎',
        level: '演说核心',
        tip: '重音在第一音节 con，大声自信地说出来！'
      },
      {
        id: 'ext3-w3',
        text: 'challenge',
        phonetic: '/ˈtʃælɪndʒ/',
        syllables: 'chal · lenge',
        phoneticParts: [
          { display: 'chal', ipa: '/ˈtʃæ/', say: 'chal' },
          { display: 'lenge', ipa: '/lɪndʒ/', say: 'linj' }
        ],
        cn: '挑战',
        emoji: '🏔️',
        level: 'KET拔高',
        tip: 'ch 发清脆的 /tʃ/，重音在前面！'
      },
      {
        id: 'ext3-w4',
        text: 'improve',
        phonetic: '/ɪmˈpruːv/',
        syllables: 'im · prove',
        phoneticParts: [
          { display: 'im', ipa: '/ɪm/', say: 'im' },
          { display: 'prove', ipa: '/ˈpruːv/', say: 'proov' }
        ],
        cn: '提高、进步',
        emoji: '📈',
        level: 'KET拔高',
        tip: 'o 发长音 /uː/，v 轻咬下唇振动声带。'
      },
      {
        id: 'ext3-w5',
        text: 'finally',
        phonetic: '/ˈfaɪnəli/',
        syllables: 'fi · nal · ly',
        phoneticParts: [
          { display: 'fi', ipa: '/ˈfaɪ/', say: 'fie' },
          { display: 'nal', ipa: '/nə/', say: 'nuh' },
          { display: 'ly', ipa: '/li/', say: 'lee' }
        ],
        cn: '最后、终于',
        emoji: '🏁',
        level: '演说核心',
        tip: '讲故事三步连接词：First... Then... Finally...!'
      },
      {
        id: 'ext3-w6',
        text: 'amazing',
        phonetic: '/əˈmeɪzɪŋ/',
        syllables: 'a · ma · zing',
        phoneticParts: [
          { display: 'a', ipa: '/ə/', say: 'uh' },
          { display: 'ma', ipa: '/ˈmeɪ/', say: 'may' },
          { display: 'zing', ipa: '/zɪŋ/', say: 'zing' }
        ],
        cn: '令人惊叹的、超棒的',
        emoji: '✨',
        level: '演说核心',
        tip: '重音在中间的 ma，语气饱满有感情！'
      }
    ],
    sentences: [
      {
        id: 'ext3-s1',
        text: 'In my opinion, reading every day is a great habit.',
        chunks: ['In my opinion,', 'reading every day', 'is a great habit.'],
        cn: '在我看来，每天阅读是一个很棒的习惯。',
        emoji: '📖',
        level: '演说核心',
        tip: 'habit 读作 /ˈhæbɪt/，表示习惯。'
      },
      {
        id: 'ext3-s2',
        text: 'First I finish my homework, and then I play outside.',
        chunks: ['First I finish my homework,', 'and then', 'I play outside.'],
        cn: '我先完成作业，然后再去外面玩。',
        emoji: '⏱️',
        level: '逻辑表达',
        tip: 'First... and then... 让口语表达立刻有条理！'
      },
      {
        id: 'ext3-s3',
        text: 'Although English is a challenge, I enjoy learning it.',
        chunks: ['Although English is a challenge,', 'I enjoy', 'learning it.'],
        cn: '虽然英语是个挑战，但我很享受学习它。',
        emoji: '🌟',
        level: 'KET拔高',
        tip: 'Although（虽然）引导让步状语从句，小学口语天花板！'
      },
      {
        id: 'ext3-s4',
        text: 'Speaking aloud helps me become more confident.',
        chunks: ['Speaking aloud', 'helps me become', 'more confident.'],
        cn: '大声开口说帮我变得更加自信。',
        emoji: '🎤',
        level: '逻辑表达',
        tip: 'aloud 读作 /əˈlaʊd/，表示“出声地、大声地”。'
      },
      {
        id: 'ext3-s5',
        text: 'If I keep practicing, my English will improve every week.',
        chunks: ['If I keep practicing,', 'my English will improve', 'every week.'],
        cn: '如果我坚持练习，我的英语每周都会进步。',
        emoji: '🏆',
        level: 'KET拔高',
        tip: 'If 引导条件句，逻辑超级清晰！'
      }
    ],
    boss: [
      {
        id: 'ext3-b1',
        promptEn: 'In your opinion, is reading a good habit?',
        promptCn: '在你看来，阅读是一个好习惯吗？',
        targetEn: 'Yes, reading is a great habit.',
        targetCn: '是的，阅读是一个很棒的习惯。',
        acceptKeywords: ['yes', 'reading', 'habit', 'good', 'great']
      },
      {
        id: 'ext3-b2',
        promptEn: 'What do you do first after school?',
        promptCn: '放学后你首先做什么？',
        targetEn: 'First, I finish my homework.',
        targetCn: '首先，我完成作业。',
        acceptKeywords: ['first', 'homework', 'read', 'eat', 'rest', 'play']
      },
      {
        id: 'ext3-b3',
        promptEn: 'How can you improve your spoken English?',
        promptCn: '你怎么提高自己的英语口语呀？',
        targetEn: 'I practice speaking aloud every day.',
        targetCn: '我每天大声练习说英语。',
        acceptKeywords: ['practice', 'speak', 'speaking', 'read', 'aloud', 'every']
      },
      {
        id: 'ext3-b4',
        promptEn: 'Do you feel more confident speaking English now?',
        promptCn: '你现在说英语觉得更自信了吗？',
        targetEn: 'Yes, I feel very confident!',
        targetCn: '是的，我觉得非常自信！',
        acceptKeywords: ['yes', 'confident', 'happy', 'great', 'good']
      }
    ]
  }
];
