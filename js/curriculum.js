/**
 * 上海教育出版社（沪教版）小学三年级英语（新版三起上/下册核心 + 拔高拓展）
 * 每个单词均配有 phoneticParts（拼写切片 + 音标切片 + 精准拟音 TTS），
 * 用于「🐢 龟速音标拼读」逐音节拆解跟读！
 */

window.EI = window.EI || {};
window.EI.DEFAULT_UNITS = [
  {
    id: 'u1-feelings',
    unitCode: 'Unit 1 · 三上',
    title: 'How do we feel?',
    cnTitle: '情绪能量岛',
    emoji: '🌈',
    themeColor: '#FF6B6B',
    themeGradient: 'linear-gradient(135deg, #FF7E67 0%, #FF5277 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '情绪小怪兽 Moody',
    bossEmoji: '👾',
    bossIntro: '欢迎来到情绪岛！用英语回答我 4 个关于心情的问题，就能点亮情绪灯塔！',
    words: [
      {
        id: 'u1-w1',
        text: 'happy',
        phonetic: '/ˈhæpi/',
        syllables: 'hap · py',
        phoneticParts: [
          { display: 'hap', ipa: '/ˈhæp/', say: 'hap' },
          { display: 'py', ipa: '/pi/', say: 'pee' }
        ],
        cn: '开心的',
        emoji: '😄',
        level: '课本基础',
        tip: '注意第一个音节重读 /ˈhæp/，嘴巴向两边微微咧开。'
      },
      {
        id: 'u1-w2',
        text: 'angry',
        phonetic: '/ˈæŋɡri/',
        syllables: 'an · gry',
        phoneticParts: [
          { display: 'an', ipa: '/ˈæŋ/', say: 'ang' },
          { display: 'gry', ipa: '/ɡri/', say: 'gree' }
        ],
        cn: '生气的',
        emoji: '😠',
        level: '课本基础',
        tip: '注意 an 发鼻音 /æŋ/，后面紧接 /ɡri/。'
      },
      {
        id: 'u1-w3',
        text: 'tired',
        phonetic: '/ˈtaɪərd/',
        syllables: 'ti · red',
        phoneticParts: [
          { display: 'ti', ipa: '/ˈtaɪ/', say: 'tie' },
          { display: 'red', ipa: '/ərd/', say: 'erd' }
        ],
        cn: '累的、疲倦的',
        emoji: '🥱',
        level: '课本基础',
        tip: '先读双元音 /taɪ/，尾音 d 要轻读出来，不要吞掉哦。'
      },
      {
        id: 'u1-w4',
        text: 'hungry',
        phonetic: '/ˈhʌŋɡri/',
        syllables: 'hun · gry',
        phoneticParts: [
          { display: 'hun', ipa: '/ˈhʌŋ/', say: 'hung' },
          { display: 'gry', ipa: '/ɡri/', say: 'gree' }
        ],
        cn: '饥饿的',
        emoji: '😋',
        level: '课本基础',
        tip: '注意区分 hungry（饿的）和 angry（生气的），开头有轻吐气 /h/！'
      },
      {
        id: 'u1-w5',
        text: 'excited',
        phonetic: '/ɪkˈsaɪtɪd/',
        syllables: 'ex · ci · ted',
        phoneticParts: [
          { display: 'ex', ipa: '/ɪk/', say: 'ick' },
          { display: 'ci', ipa: '/ˈsaɪ/', say: 'sigh' },
          { display: 'ted', ipa: '/tɪd/', say: 'tid' }
        ],
        cn: '兴奋的、激动的',
        emoji: '🤩',
        level: '拔高词汇',
        tip: '重音在中间的 ci 上，读作 /ˈsaɪ/！'
      },
      {
        id: 'u1-w6',
        text: 'nervous',
        phonetic: '/ˈnɜːrvəs/',
        syllables: 'ner · vous',
        phoneticParts: [
          { display: 'ner', ipa: '/ˈnɜːr/', say: 'nur' },
          { display: 'vous', ipa: '/vəs/', say: 'vuss' }
        ],
        cn: '紧张的',
        emoji: '😬',
        level: '拔高词汇',
        tip: 'v 要用上齿轻咬下唇发出摩擦音哦！'
      }
    ],
    sentences: [
      {
        id: 'u1-s1',
        text: 'I feel happy today.',
        chunks: ['I feel', 'happy', 'today.'],
        cn: '我今天感觉很开心。',
        emoji: '☀️',
        level: '课本核心',
        tip: 'feel 尾音舌尖轻顶上齿龈，句尾语调自然下降。'
      },
      {
        id: 'u1-s2',
        text: 'Are you hungry or thirsty?',
        chunks: ['Are you', 'hungry', 'or thirsty?'],
        cn: '你饿了还是渴了？',
        emoji: '🥤',
        level: '句型进阶',
        tip: '选择疑问句：hungry 语调微微上扬，thirsty 语调下降！注意 th 咬舌音。'
      },
      {
        id: 'u1-s3',
        text: 'Look at the boy. He is very tired.',
        chunks: ['Look at the boy.', 'He is', 'very tired.'],
        cn: '看那个男孩，他非常累。',
        emoji: '😴',
        level: '课本核心',
        tip: 'Look at 可以自然连读成 "loo-kat"，听起来更地道！'
      },
      {
        id: 'u1-s4',
        text: 'I feel excited because we have an English game.',
        chunks: ['I feel excited', 'because we have', 'an English game.'],
        cn: '我很兴奋，因为我们有英语游戏。',
        emoji: '🎮',
        level: '拔高长句',
        tip: '长句按意群停顿：I feel excited / because we have / an English game.'
      },
      {
        id: 'u1-s5',
        text: 'Take a deep breath when you feel nervous.',
        chunks: ['Take a deep breath', 'when you feel', 'nervous.'],
        cn: '当你觉得紧张时，深吸一口气。',
        emoji: '🌬️',
        level: '拔高长句',
        tip: 'Take a 可以连读；breath 结尾的 th 要轻咬舌尖吹气。'
      }
    ],
    boss: [
      {
        id: 'u1-b1',
        promptEn: 'Hi there! How do you feel today?',
        promptCn: '嗨！你今天感觉怎么样？',
        targetEn: 'I feel very happy today.',
        targetCn: '我今天感觉非常开心。',
        acceptKeywords: ['happy', 'good', 'great', 'excited', 'fine', 'feel']
      },
      {
        id: 'u1-b2',
        promptEn: 'Oh no, I did not eat breakfast. How do I feel?',
        promptCn: '哎呀，我没吃早饭，我现在是什么感觉呀？',
        targetEn: 'You feel very hungry.',
        targetCn: '你觉得非常饿。',
        acceptKeywords: ['hungry']
      },
      {
        id: 'u1-b3',
        promptEn: 'We are going to the zoo tomorrow! Are you excited?',
        promptCn: '明天我们要去动物园！你兴奋吗？',
        targetEn: 'Yes, I am really excited!',
        targetCn: '是的，我超级兴奋！',
        acceptKeywords: ['yes', 'excited']
      },
      {
        id: 'u1-b4',
        promptEn: 'What can I do when I feel nervous before a test?',
        promptCn: '考试前我觉得紧张，我可以做什么呢？',
        targetEn: 'You can take a deep breath.',
        targetCn: '你可以深呼吸一下。',
        acceptKeywords: ['deep', 'breath']
      }
    ]
  },

  {
    id: 'u2-food',
    unitCode: 'Unit 5 · 三上',
    title: 'What do we eat?',
    cnTitle: '美食能量岛',
    emoji: '🍜',
    themeColor: '#F59E0B',
    themeGradient: 'linear-gradient(135deg, #FBBF24 0%, #F97316 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '熊猫大厨 Chef Bao',
    bossEmoji: '🐼',
    bossIntro: '欢迎光临熊猫餐厅！请用流畅的英语点餐并聊一聊健康美食吧！',
    words: [
      {
        id: 'u2-w1',
        text: 'noodles',
        phonetic: '/ˈnuːdlz/',
        syllables: 'noo · dles',
        phoneticParts: [
          { display: 'noo', ipa: '/ˈnuː/', say: 'new' },
          { display: 'dles', ipa: '/dlz/', say: 'dulls' }
        ],
        cn: '面条',
        emoji: '🍜',
        level: '课本基础',
        tip: '注意结尾复数 s 在 l 后面发浊音 /z/。'
      },
      {
        id: 'u2-w2',
        text: 'chicken',
        phonetic: '/ˈtʃɪkɪn/',
        syllables: 'chick · en',
        phoneticParts: [
          { display: 'chick', ipa: '/ˈtʃɪk/', say: 'chick' },
          { display: 'en', ipa: '/ɪn/', say: 'in' }
        ],
        cn: '鸡肉',
        emoji: '🍗',
        level: '课本基础',
        tip: 'ch 发清脆的 /tʃ/，不要读成中文的“吃”。'
      },
      {
        id: 'u2-w3',
        text: 'vegetables',
        phonetic: '/ˈvedʒtəblz/',
        syllables: 'veg · ta · bles',
        phoneticParts: [
          { display: 'veg', ipa: '/ˈvedʒ/', say: 'vedge' },
          { display: 'ta', ipa: '/tə/', say: 'tuh' },
          { display: 'bles', ipa: '/blz/', say: 'bulls' }
        ],
        cn: '蔬菜',
        emoji: '🥦',
        level: '句型进阶',
        tip: '难点词！实际只读 3 个音节：veg-ta-bles，中间的 e 不发音。'
      },
      {
        id: 'u2-w4',
        text: 'juice',
        phonetic: '/dʒuːs/',
        syllables: 'j · ui · ce',
        phoneticParts: [
          { display: 'j', ipa: '/dʒ/', say: 'juh' },
          { display: 'uice', ipa: '/uːs/', say: 'oose' }
        ],
        cn: '果汁',
        emoji: '🧃',
        level: '课本基础',
        tip: '元音 ui 发长音 /uː/，结尾轻轻吐气 /s/。'
      },
      {
        id: 'u2-w5',
        text: 'healthy',
        phonetic: '/ˈhelθi/',
        syllables: 'heal · thy',
        phoneticParts: [
          { display: 'heal', ipa: '/ˈhel/', say: 'hell' },
          { display: 'thy', ipa: '/θi/', say: 'thee' }
        ],
        cn: '健康的',
        emoji: '🥗',
        level: '拔高词汇',
        tip: 'th 要轻咬舌尖吹气 /θ/，不要读成 s！'
      },
      {
        id: 'u2-w6',
        text: 'delicious',
        phonetic: '/dɪˈlɪʃəs/',
        syllables: 'de · li · cious',
        phoneticParts: [
          { display: 'de', ipa: '/dɪ/', say: 'dih' },
          { display: 'li', ipa: '/ˈlɪ/', say: 'lih' },
          { display: 'cious', ipa: '/ʃəs/', say: 'shuss' }
        ],
        cn: '美味的、好吃的',
        emoji: '🤤',
        level: '拔高词汇',
        tip: '重音在中间的 li，cious 读作 /ʃəs/。'
      }
    ],
    sentences: [
      {
        id: 'u2-s1',
        text: 'What do you like to eat for lunch?',
        chunks: ['What do you', 'like to eat', 'for lunch?'],
        cn: '你午饭喜欢吃什么？',
        emoji: '🍱',
        level: '课本核心',
        tip: '特殊疑问句句尾降调，What do 可以轻快连读。'
      },
      {
        id: 'u2-s2',
        text: 'I would like some noodles and orange juice.',
        chunks: ['I would like', 'some noodles', 'and orange juice.'],
        cn: '我想要一些面条和橙汁。',
        emoji: '🍊',
        level: '句型进阶',
        tip: 'would like 是礼貌点餐的黄金表达，比 I want 更地道！'
      },
      {
        id: 'u2-s3',
        text: 'Do you like carrots and tomatoes?',
        chunks: ['Do you like', 'carrots', 'and tomatoes?'],
        cn: '你喜欢胡萝卜和西红柿吗？',
        emoji: '🥕',
        level: '课本核心',
        tip: '一般疑问句句尾语调要上扬哦！'
      },
      {
        id: 'u2-s4',
        text: 'Fruit and vegetables are very healthy for us.',
        chunks: ['Fruit and vegetables', 'are very healthy', 'for us.'],
        cn: '水果和蔬菜对我们非常健康。',
        emoji: '🍎',
        level: '拔高长句',
        tip: 'for us 可以连读成 "fo-rus"，非常自然。'
      },
      {
        id: 'u2-s5',
        text: 'The chicken soup smells wonderful and tastes delicious.',
        chunks: ['The chicken soup', 'smells wonderful', 'and tastes delicious.'],
        cn: '这碗鸡汤闻起来很香，尝起来很美味。',
        emoji: '🍲',
        level: '拔高长句',
        tip: '注意第三人称单数 smells 和 tastes 的结尾 s 发音！'
      }
    ],
    boss: [
      {
        id: 'u2-b1',
        promptEn: 'Welcome to Panda Kitchen! What would you like to eat?',
        promptCn: '欢迎来到熊猫厨房！你想吃点什么？',
        targetEn: 'I would like some noodles and chicken.',
        targetCn: '我想要一些面条和鸡肉。',
        acceptKeywords: ['like', 'noodles', 'chicken']
      },
      {
        id: 'u2-b2',
        promptEn: 'Would you like some orange juice to drink?',
        promptCn: '你想喝点橙汁吗？',
        targetEn: 'Yes, please. Thank you!',
        targetCn: '好的，麻烦了。谢谢！',
        acceptKeywords: ['yes', 'please', 'thank']
      },
      {
        id: 'u2-b3',
        promptEn: 'Why should we eat vegetables every day?',
        promptCn: '为什么我们每天都要吃蔬菜呀？',
        targetEn: 'Because vegetables are very healthy.',
        targetCn: '因为蔬菜非常健康。',
        acceptKeywords: ['vegetables', 'healthy']
      },
      {
        id: 'u2-b4',
        promptEn: 'Here is your soup! How does it taste?',
        promptCn: '你的汤来啦！尝起来味道怎么样？',
        targetEn: 'It tastes really delicious!',
        targetCn: '它尝起来真的太美味了！',
        acceptKeywords: ['delicious', 'yummy', 'good', 'great']
      }
    ]
  },

  {
    id: 'u3-animals',
    unitCode: 'Unit 6 · 三上',
    title: 'Small Animals',
    cnTitle: '萌宠能量岛',
    emoji: '🐿️',
    themeColor: '#10B981',
    themeGradient: 'linear-gradient(135deg, #34D399 0%, #059669 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '森林守护者 Leo',
    bossEmoji: '🦊',
    bossIntro: '小动物们都躲在森林里！用英语描述它们的特点，就能和它们成为好朋友！',
    words: [
      {
        id: 'u3-w1',
        text: 'rabbit',
        phonetic: '/ˈræbɪt/',
        syllables: 'rab · bit',
        phoneticParts: [
          { display: 'rab', ipa: '/ˈræb/', say: 'rab' },
          { display: 'bit', ipa: '/bɪt/', say: 'bit' }
        ],
        cn: '兔子',
        emoji: '🐰',
        level: '课本基础',
        tip: '开头 r 要微微翘舌圆唇，不要发成中文的 l。'
      },
      {
        id: 'u3-w2',
        text: 'squirrel',
        phonetic: '/ˈskwɜːrəl/',
        syllables: 'squir · rel',
        phoneticParts: [
          { display: 'squir', ipa: '/ˈskwɜːr/', say: 'skwur' },
          { display: 'rel', ipa: '/əl/', say: 'ull' }
        ],
        cn: '松鼠',
        emoji: '🐿️',
        level: '课本基础',
        tip: '很酷的单词！先发 skw，再卷舌过渡到 rel。'
      },
      {
        id: 'u3-w3',
        text: 'turtle',
        phonetic: '/ˈtɜːrtl/',
        syllables: 'tur · tle',
        phoneticParts: [
          { display: 'tur', ipa: '/ˈtɜːr/', say: 'tur' },
          { display: 'tle', ipa: '/tl/', say: 'tull' }
        ],
        cn: '乌龟',
        emoji: '🐢',
        level: '课本基础',
        tip: 'ur 发长卷舌音 /ɜːr/，后面轻轻带出 tle。'
      },
      {
        id: 'u3-w4',
        text: 'tail',
        phonetic: '/teɪl/',
        syllables: 't · ai · l',
        phoneticParts: [
          { display: 'tai', ipa: '/teɪ/', say: 'tay' },
          { display: 'l', ipa: '/l/', say: 'ull' }
        ],
        cn: '尾巴',
        emoji: '🐾',
        level: '课本基础',
        tip: '元音 ai 发双元音 /eɪ/，结尾舌尖顶住上齿龈。'
      },
      {
        id: 'u3-w5',
        text: 'clever',
        phonetic: '/ˈklevər/',
        syllables: 'cle · ver',
        phoneticParts: [
          { display: 'cle', ipa: '/ˈkle/', say: 'kleh' },
          { display: 'ver', ipa: '/vər/', say: 'ver' }
        ],
        cn: '聪明的',
        emoji: '🧠',
        level: '拔高词汇',
        tip: 'cl 要紧连在一起读，不要在中间加上“额”音。'
      },
      {
        id: 'u3-w6',
        text: 'friendly',
        phonetic: '/ˈfrendli/',
        syllables: 'friend · ly',
        phoneticParts: [
          { display: 'friend', ipa: '/ˈfrend/', say: 'friend' },
          { display: 'ly', ipa: '/li/', say: 'lee' }
        ],
        cn: '友好的',
        emoji: '🤝',
        level: '拔高词汇',
        tip: '注意 friend 中的 d 在快速口语中可以读得很轻。'
      }
    ],
    sentences: [
      {
        id: 'u3-s1',
        text: 'Look at the cute rabbit. It has two long ears.',
        chunks: ['Look at the cute rabbit.', 'It has', 'two long ears.'],
        cn: '看那只可爱的兔子，它有两只长耳朵。',
        emoji: '🐰',
        level: '课本核心',
        tip: '注意 has 和 ears 的尾音不要漏掉哦。'
      },
      {
        id: 'u3-s2',
        text: 'The green frog can jump very high.',
        chunks: ['The green frog', 'can jump', 'very high.'],
        cn: '这只绿色的青蛙能跳得很高。',
        emoji: '🐸',
        level: '课本核心',
        tip: 'frog 中的 fr 要流畅过渡，jump 结尾双唇闭合。'
      },
      {
        id: 'u3-s3',
        text: 'What is your favorite small animal?',
        chunks: ['What is your', 'favorite', 'small animal?'],
        cn: '你最喜欢的小动物是什么？',
        emoji: '❓',
        level: '句型进阶',
        tip: 'favorite 读作 /ˈfeɪvrɪt/，重音在最前面。'
      },
      {
        id: 'u3-s4',
        text: 'Squirrels have big tails and they are good at climbing trees.',
        chunks: ['Squirrels have big tails', 'and they are good at', 'climbing trees.'],
        cn: '松鼠有大尾巴，而且它们擅长爬树。',
        emoji: '🌳',
        level: '拔高长句',
        tip: 'be good at 表示“擅长做某事”，climb 里的 b 不发音！'
      },
      {
        id: 'u3-s5',
        text: 'We should be kind and friendly to all small animals.',
        chunks: ['We should be', 'kind and friendly', 'to all small animals.'],
        cn: '我们应该对所有小动物都善良友好。',
        emoji: '💚',
        level: '拔高长句',
        tip: 'should 里的 l 不发音，读作 /ʃʊd/。'
      }
    ],
    boss: [
      {
        id: 'u3-b1',
        promptEn: 'Guess! What small animal has two long ears and red eyes?',
        promptCn: '猜一猜！什么小动物有两只长耳朵和红眼睛？',
        targetEn: 'It is a cute rabbit.',
        targetCn: '它是一只可爱的兔子。',
        acceptKeywords: ['rabbit']
      },
      {
        id: 'u3-b2',
        promptEn: 'What can a little squirrel do in the forest?',
        promptCn: '小松鼠在森林里能做什么呀？',
        targetEn: 'It can climb tall trees.',
        targetCn: '它能爬高高的树。',
        acceptKeywords: ['climb', 'tree', 'trees', 'jump']
      },
      {
        id: 'u3-b3',
        promptEn: 'What is your favorite small animal?',
        promptCn: '你最喜欢哪种小动物？',
        targetEn: 'My favorite animal is the clever dog.',
        targetCn: '我最喜欢的动物是聪明的小狗。',
        acceptKeywords: ['favorite', 'animal', 'like']
      },
      {
        id: 'u3-b4',
        promptEn: 'How should we treat small animals?',
        promptCn: '我们应该怎样对待小动物呢？',
        targetEn: 'We should be kind and friendly to them.',
        targetCn: '我们应该对它们善良又友好。',
        acceptKeywords: ['kind', 'friendly', 'nice', 'love']
      }
    ]
  },

  {
    id: 'u4-weather',
    unitCode: 'Unit 7 · 三上',
    title: 'What do we know about weather?',
    cnTitle: '气象能量岛',
    emoji: '⛅',
    themeColor: '#0EA5E9',
    themeGradient: 'linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '云朵船长 Captain Sky',
    bossEmoji: '☁️',
    bossIntro: '气象飞船准备起飞！帮我完成 4 项英语天气播报任务吧！',
    words: [
      {
        id: 'u4-w1',
        text: 'sunny',
        phonetic: '/ˈsʌni/',
        syllables: 'sun · ny',
        phoneticParts: [
          { display: 'sun', ipa: '/ˈsʌn/', say: 'sun' },
          { display: 'ny', ipa: '/ni/', say: 'nee' }
        ],
        cn: '晴朗的',
        emoji: '☀️',
        level: '课本基础',
        tip: '元音 u 发短促的 /ʌ/，轻快有力。'
      },
      {
        id: 'u4-w2',
        text: 'windy',
        phonetic: '/ˈwɪndi/',
        syllables: 'win · dy',
        phoneticParts: [
          { display: 'win', ipa: '/ˈwɪn/', say: 'win' },
          { display: 'dy', ipa: '/di/', say: 'dee' }
        ],
        cn: '有风的',
        emoji: '💨',
        level: '课本基础',
        tip: 'w 发音时双唇先噘圆，不要咬下唇哦！'
      },
      {
        id: 'u4-w3',
        text: 'cloudy',
        phonetic: '/ˈklaʊdi/',
        syllables: 'clou · dy',
        phoneticParts: [
          { display: 'clou', ipa: '/ˈklaʊ/', say: 'clow' },
          { display: 'dy', ipa: '/di/', say: 'dee' }
        ],
        cn: '多云的',
        emoji: '☁️',
        level: '课本基础',
        tip: 'ou 发双元音 /aʊ/，嘴巴从大张到收圆。'
      },
      {
        id: 'u4-w4',
        text: 'rainy',
        phonetic: '/ˈreɪni/',
        syllables: 'rai · ny',
        phoneticParts: [
          { display: 'rai', ipa: '/ˈreɪ/', say: 'ray' },
          { display: 'ny', ipa: '/ni/', say: 'nee' }
        ],
        cn: '下雨的',
        emoji: '🌧️',
        level: '课本基础',
        tip: '注意 r 翘舌圆唇，ai 发 /eɪ/。'
      },
      {
        id: 'u4-w5',
        text: 'umbrella',
        phonetic: '/ʌmˈbrelə/',
        syllables: 'um · brel · la',
        phoneticParts: [
          { display: 'um', ipa: '/ʌm/', say: 'um' },
          { display: 'brel', ipa: '/ˈbrel/', say: 'brell' },
          { display: 'la', ipa: '/lə/', say: 'luh' }
        ],
        cn: '雨伞',
        emoji: '☂️',
        level: '拔高词汇',
        tip: '重音在第二个音节 brel 上！'
      },
      {
        id: 'u4-w6',
        text: 'temperature',
        phonetic: '/ˈtemprətʃər/',
        syllables: 'tem · pra · ture',
        phoneticParts: [
          { display: 'tem', ipa: '/ˈtem/', say: 'tem' },
          { display: 'pra', ipa: '/prə/', say: 'pruh' },
          { display: 'ture', ipa: '/tʃər/', say: 'cher' }
        ],
        cn: '温度、气温',
        emoji: '🌡️',
        level: '拔高词汇',
        tip: '拔高大词！读成 3 个音节 tem-pra-ture，你一定行！'
      }
    ],
    sentences: [
      {
        id: 'u4-s1',
        text: 'How is the weather in Shanghai today?',
        chunks: ['How is the weather', 'in Shanghai', 'today?'],
        cn: '今天上海的天气怎么样？',
        emoji: '🏙️',
        level: '课本核心',
        tip: 'weather 里的 th 是浊咬舌音 /ð/，声带要振动！'
      },
      {
        id: 'u4-s2',
        text: 'It is windy today. Let us fly a kite in the park.',
        chunks: ['It is windy today.', 'Let us fly a kite', 'in the park.'],
        cn: '今天有风，我们去公园放风筝吧。',
        emoji: '🪁',
        level: '课本核心',
        tip: 'fly a kite 三个词可以连贯轻快地读出来。'
      },
      {
        id: 'u4-s3',
        text: 'It is sunny and warm outside.',
        chunks: ['It is', 'sunny and warm', 'outside.'],
        cn: '外面晴朗又温暖。',
        emoji: '🌻',
        level: '句型进阶',
        tip: 'warm 的 w 圆唇起步，尾音 m 双唇紧闭。'
      },
      {
        id: 'u4-s4',
        text: 'Do not forget to take an umbrella on a rainy day.',
        chunks: ['Do not forget', 'to take an umbrella', 'on a rainy day.'],
        cn: '下雨天别忘了带雨伞。',
        emoji: '☔',
        level: '拔高长句',
        tip: 'umbrella 是元音开头，所以前面用 an umbrella！'
      },
      {
        id: 'u4-s5',
        text: 'The weather is cool today, so I put on my blue jacket.',
        chunks: ['The weather is cool today,', 'so I put on', 'my blue jacket.'],
        cn: '今天天气凉爽，所以我穿上了蓝夹克。',
        emoji: '🧥',
        level: '拔高长句',
        tip: 'put on（穿上）可以自然连读为 "pu-ton"。'
      }
    ],
    boss: [
      {
        id: 'u4-b1',
        promptEn: 'Hello weather reporter! How is the weather today?',
        promptCn: '你好小小天气播报员！今天天气怎么样？',
        targetEn: 'It is sunny and warm today.',
        targetCn: '今天晴朗又温暖。',
        acceptKeywords: ['sunny', 'warm', 'cloudy', 'windy', 'rainy', 'cool']
      },
      {
        id: 'u4-b2',
        promptEn: 'It is very windy outside! What can we do in the park?',
        promptCn: '外面风很大！我们可以在公园做什么？',
        targetEn: 'We can fly a kite in the park.',
        targetCn: '我们可以在公园放风筝。',
        acceptKeywords: ['fly', 'kite']
      },
      {
        id: 'u4-b3',
        promptEn: 'Oh look, it is starting to rain! What should I take?',
        promptCn: '快看，开始下雨了！我应该带什么？',
        targetEn: 'You should take an umbrella.',
        targetCn: '你应该带一把雨伞。',
        acceptKeywords: ['umbrella', 'raincoat']
      },
      {
        id: 'u4-b4',
        promptEn: 'The temperature is dropping and it feels cool. What do you wear?',
        promptCn: '气温下降变凉快了，你穿什么衣服呢？',
        targetEn: 'I put on my warm jacket.',
        targetCn: '我穿上我的暖和夹克。',
        acceptKeywords: ['jacket', 'coat', 'sweater', 'wear', 'put']
      }
    ]
  },

  {
    id: 'u5-freetime',
    unitCode: 'Unit 1 · 三下',
    title: 'How do we spend our free time?',
    cnTitle: '活力能量岛',
    emoji: '🛹',
    themeColor: '#8B5CF6',
    themeGradient: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '活力达人 Max',
    bossEmoji: '🤖',
    bossIntro: '周末到啦！和我用英语聊聊你的课余爱好和运动计划吧！',
    words: [
      {
        id: 'u5-w1',
        text: 'skateboard',
        phonetic: '/ˈskeɪtbɔːrd/',
        syllables: 'skate · board',
        phoneticParts: [
          { display: 'skate', ipa: '/ˈskeɪt/', say: 'skate' },
          { display: 'board', ipa: '/bɔːrd/', say: 'board' }
        ],
        cn: '滑板',
        emoji: '🛹',
        level: '课本基础',
        tip: '合成词：skate（滑冰）+ board（木板），重音在前面！'
      },
      {
        id: 'u5-w2',
        text: 'skip',
        phonetic: '/skɪp/',
        syllables: 'sk · ip',
        phoneticParts: [
          { display: 'sk', ipa: '/sk/', say: 'skuh' },
          { display: 'ip', ipa: '/ɪp/', say: 'ip' }
        ],
        cn: '跳绳、蹦跳',
        emoji: '🤸',
        level: '课本基础',
        tip: 'sk 在一起时，k 听起来会轻微浊化接近 g 的感觉，非常自然。'
      },
      {
        id: 'u5-w3',
        text: 'paint',
        phonetic: '/peɪnt/',
        syllables: 'pai · nt',
        phoneticParts: [
          { display: 'pai', ipa: '/peɪ/', say: 'pay' },
          { display: 'nt', ipa: '/nt/', say: 'ent' }
        ],
        cn: '画画、涂色',
        emoji: '🎨',
        level: '课本基础',
        tip: '结尾的 nt 要读清晰，不要只读成 pain。'
      },
      {
        id: 'u5-w4',
        text: 'hobby',
        phonetic: '/ˈhɒbi/',
        syllables: 'hob · by',
        phoneticParts: [
          { display: 'hob', ipa: '/ˈhɒb/', say: 'hob' },
          { display: 'by', ipa: '/bi/', say: 'bee' }
        ],
        cn: '业余爱好',
        emoji: '⭐',
        level: '拔高词汇',
        tip: '注意和 happy 区分开，hobby 是圆唇短音 /ɒ/。'
      },
      {
        id: 'u5-w5',
        text: 'practice',
        phonetic: '/ˈpræktɪs/',
        syllables: 'prac · tice',
        phoneticParts: [
          { display: 'prac', ipa: '/ˈpræk/', say: 'prack' },
          { display: 'tice', ipa: '/tɪs/', say: 'tiss' }
        ],
        cn: '练习',
        emoji: '🎯',
        level: '拔高词汇',
        tip: 'pr 紧连，重音在第一音节 prac。'
      },
      {
        id: 'u5-w6',
        text: 'together',
        phonetic: '/təˈɡeðər/',
        syllables: 'to · ge · ther',
        phoneticParts: [
          { display: 'to', ipa: '/tə/', say: 'tuh' },
          { display: 'ge', ipa: '/ˈɡe/', say: 'geh' },
          { display: 'ther', ipa: '/ðər/', say: 'ther' }
        ],
        cn: '一起',
        emoji: '👫',
        level: '句型进阶',
        tip: '重音在中间的 ge，ther 轻咬舌尖发浊音 /ð/。'
      }
    ],
    sentences: [
      {
        id: 'u5-s1',
        text: 'What do you like doing in your free time?',
        chunks: ['What do you', 'like doing', 'in your free time?'],
        cn: '你在空闲时间喜欢做什么？',
        emoji: '⏰',
        level: '课本核心',
        tip: 'like doing 表示长期的兴趣爱好！'
      },
      {
        id: 'u5-s2',
        text: 'I like riding a bike and skipping rope.',
        chunks: ['I like', 'riding a bike', 'and skipping rope.'],
        cn: '我喜欢骑自行车和跳绳。',
        emoji: '🚲',
        level: '课本核心',
        tip: 'riding 和 skipping 的 ing 尾音发后鼻音 /ŋ/。'
      },
      {
        id: 'u5-s3',
        text: 'Let us play football together after school.',
        chunks: ['Let us play football', 'together', 'after school.'],
        cn: '放学后我们一起踢足球吧。',
        emoji: '⚽',
        level: '句型进阶',
        tip: 'after school 读作一组短语，自然流畅。'
      },
      {
        id: 'u5-s4',
        text: 'My favorite hobby is painting colorful pictures.',
        chunks: ['My favorite hobby', 'is painting', 'colorful pictures.'],
        cn: '我最喜欢的爱好是画色彩缤纷的画。',
        emoji: '🖼️',
        level: '拔高长句',
        tip: 'colorful（色彩缤纷的）是很好的写作与口语高级形容词！'
      },
      {
        id: 'u5-s5',
        text: 'I practice speaking English for ten minutes every day.',
        chunks: ['I practice speaking English', 'for ten minutes', 'every day.'],
        cn: '我每天练习说十分钟英语。',
        emoji: '🏆',
        level: '拔高长句',
        tip: 'practice doing sth. 表示“练习做某事”，超实用！'
      }
    ],
    boss: [
      {
        id: 'u5-b1',
        promptEn: 'Hi friend! What do you like doing in your free time?',
        promptCn: '嗨朋友！你空闲时间喜欢做什么呀？',
        targetEn: 'I like reading books and painting.',
        targetCn: '我喜欢看书和画画。',
        acceptKeywords: ['like', 'reading', 'painting', 'playing', 'riding', 'skipping', 'swimming']
      },
      {
        id: 'u5-b2',
        promptEn: 'Can you ride a bike or skateboard?',
        promptCn: '你会骑自行车或者玩滑板吗？',
        targetEn: 'Yes, I can ride a bike very well.',
        targetCn: '会的，我骑自行车骑得很好。',
        acceptKeywords: ['yes', 'can', 'bike', 'skateboard']
      },
      {
        id: 'u5-b3',
        promptEn: 'Let us play together this Saturday! Do you want to join?',
        promptCn: '这周六我们一起玩吧！你想加入吗？',
        targetEn: 'Sure, that sounds like a lot of fun!',
        targetCn: '当然好呀，听起来超好玩！',
        acceptKeywords: ['sure', 'yes', 'fun', 'great', 'good']
      },
      {
        id: 'u5-b4',
        promptEn: 'How do you make your spoken English so great?',
        promptCn: '你是怎么把英语口语练得这么棒的？',
        targetEn: 'I practice speaking English every day.',
        targetCn: '我每天都练习说英语。',
        acceptKeywords: ['practice', 'english', 'every', 'day']
      }
    ]
  },

  {
    id: 'u6-homes',
    unitCode: 'Unit 6 · 三下',
    title: 'What are our homes like?',
    cnTitle: '梦幻家园岛',
    emoji: '🏡',
    themeColor: '#EC4899',
    themeGradient: 'linear-gradient(135deg, #F472B6 0%, #DB2777 100%)',
    requiredEnergy: 60,
    maxEnergy: 100,
    bossName: '设计师 Mimi',
    bossEmoji: '🐱',
    bossIntro: '欢迎来做小小英语导游！带我参观一下你温暖漂亮的家吧！',
    words: [
      {
        id: 'u6-w1',
        text: 'bedroom',
        phonetic: '/ˈbedruːm/',
        syllables: 'bed · room',
        phoneticParts: [
          { display: 'bed', ipa: '/ˈbed/', say: 'bed' },
          { display: 'room', ipa: '/ruːm/', say: 'room' }
        ],
        cn: '卧室',
        emoji: '🛏️',
        level: '课本基础',
        tip: 'bed + room 合成，重音在前面的 bed。'
      },
      {
        id: 'u6-w2',
        text: 'kitchen',
        phonetic: '/ˈkɪtʃɪn/',
        syllables: 'kit · chen',
        phoneticParts: [
          { display: 'kit', ipa: '/ˈkɪt/', say: 'kit' },
          { display: 'chen', ipa: '/tʃɪn/', say: 'chin' }
        ],
        cn: '厨房',
        emoji: '🍳',
        level: '课本基础',
        tip: '不要和 chicken（鸡肉）搞混啦，kitchen 是 k 开头！'
      },
      {
        id: 'u6-w3',
        text: 'balcony',
        phonetic: '/ˈbælkəni/',
        syllables: 'bal · co · ny',
        phoneticParts: [
          { display: 'bal', ipa: '/ˈbæl/', say: 'bal' },
          { display: 'co', ipa: '/kə/', say: 'kuh' },
          { display: 'ny', ipa: '/ni/', say: 'nee' }
        ],
        cn: '阳台',
        emoji: '🪴',
        level: '句型进阶',
        tip: '三个音节，重音在第一音节 bal。'
      },
      {
        id: 'u6-w4',
        text: 'garden',
        phonetic: '/ˈɡɑːrdn/',
        syllables: 'gar · den',
        phoneticParts: [
          { display: 'gar', ipa: '/ˈɡɑːr/', say: 'gar' },
          { display: 'den', ipa: '/dn/', say: 'den' }
        ],
        cn: '花园',
        emoji: '🌷',
        level: '课本基础',
        tip: 'ar 发长音 /ɑːr/，结尾 den 轻快收音。'
      },
      {
        id: 'u6-w5',
        text: 'comfortable',
        phonetic: '/ˈkʌmftəbl/',
        syllables: 'comf · ta · ble',
        phoneticParts: [
          { display: 'comf', ipa: '/ˈkʌmf/', say: 'kumf' },
          { display: 'ta', ipa: '/tə/', say: 'tuh' },
          { display: 'ble', ipa: '/bl/', say: 'bull' }
        ],
        cn: '舒适的',
        emoji: '🛋️',
        level: '拔高词汇',
        tip: '高频拔高词！地道读法偏近 3 个音节：comf-ta-ble。'
      },
      {
        id: 'u6-w6',
        text: 'tidy',
        phonetic: '/ˈtaɪdi/',
        syllables: 'ti · dy',
        phoneticParts: [
          { display: 'ti', ipa: '/ˈtaɪ/', say: 'tie' },
          { display: 'dy', ipa: '/di/', say: 'dee' }
        ],
        cn: '整洁的、整齐的',
        emoji: '✨',
        level: '拔高词汇',
        tip: 'clean and tidy（干净又整洁）是非常地道的固定搭配！'
      }
    ],
    sentences: [
      {
        id: 'u6-s1',
        text: 'Welcome to my home. This is our living room.',
        chunks: ['Welcome to my home.', 'This is', 'our living room.'],
        cn: '欢迎来到我家，这是我们的客厅。',
        emoji: '🛋️',
        level: '课本核心',
        tip: 'Welcome to 语气热情友好，可以微笑着读出来！'
      },
      {
        id: 'u6-s2',
        text: 'There is a big desk and a bookshelf in my bedroom.',
        chunks: ['There is a big desk', 'and a bookshelf', 'in my bedroom.'],
        cn: '我的卧室里有一张大书桌和一个书架。',
        emoji: '📚',
        level: '句型进阶',
        tip: 'There is 表示“某处有某物”，in my bedroom 连贯自然。'
      },
      {
        id: 'u6-s3',
        text: 'My mom is cooking dinner in the kitchen.',
        chunks: ['My mom is', 'cooking dinner', 'in the kitchen.'],
        cn: '我妈妈正在厨房做晚饭。',
        emoji: '🥘',
        level: '课本核心',
        tip: 'be + doing 表示“正在做某事”。'
      },
      {
        id: 'u6-s4',
        text: 'Our balcony is bright and full of green plants.',
        chunks: ['Our balcony is bright', 'and full of', 'green plants.'],
        cn: '我们的阳台很明亮，种满了绿色植物。',
        emoji: '🌿',
        level: '拔高长句',
        tip: 'full of（充满……）可以让你的英语描述瞬间变高级！'
      },
      {
        id: 'u6-s5',
        text: 'I always keep my bedroom clean, tidy and comfortable.',
        chunks: ['I always keep my bedroom', 'clean, tidy', 'and comfortable.'],
        cn: '我总是把卧室保持得干净、整洁又舒适。',
        emoji: '🌟',
        level: '拔高长句',
        tip: '三个并列形容词：clean（升）、tidy（升）、and comfortable（降）！'
      }
    ],
    boss: [
      {
        id: 'u6-b1',
        promptEn: 'Hi little guide! Which room do you like best at home?',
        promptCn: '嗨小小导游！你在家里最喜欢哪个房间？',
        targetEn: 'I like my bedroom best.',
        targetCn: '我最喜欢我的卧室。',
        acceptKeywords: ['bedroom', 'living', 'balcony', 'study', 'garden', 'kitchen']
      },
      {
        id: 'u6-b2',
        promptEn: 'What is in your bedroom?',
        promptCn: '你的卧室里有什么呀？',
        targetEn: 'There is a nice bed and a big desk.',
        targetCn: '有一张漂亮的床和一张大书桌。',
        acceptKeywords: ['bed', 'desk', 'bookshelf', 'books', 'chair', 'there']
      },
      {
        id: 'u6-b3',
        promptEn: 'What is on your balcony?',
        promptCn: '你们家阳台上有什么呢？',
        targetEn: 'It is full of green plants and flowers.',
        targetCn: '阳台上摆满了绿色植物和花朵。',
        acceptKeywords: ['plants', 'flowers', 'bright', 'full', 'green']
      },
      {
        id: 'u6-b4',
        promptEn: 'Your home looks amazing! How do you keep your room nice?',
        promptCn: '你们家真棒！你是怎么保持房间这么好的？',
        targetEn: 'I always keep my bedroom clean and tidy.',
        targetCn: '我总是保持卧室干净又整洁。',
        acceptKeywords: ['clean', 'tidy', 'keep']
      }
    ]
  }
];
