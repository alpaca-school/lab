// 石敢當なおし旅 — データ定義
// 【区別】card.tag: 'つたえ'（一般に言われる伝承）／'かりせってい'（未確認・ゲーム内の仮設定）／'ゲームの そうさく'（ゲーム独自の創作）

export const FONT =
  "'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP','Noto Serif CJK JP','Noto Serif CJK SC','Songti SC',serif";

export const TOOLS = {
  water: { icon: '💧', name: 'みず' },
  brush: { icon: '🧽', name: 'たわし' },
  ink: { icon: '🖌️', name: 'すみふで' },
  chisel: { icon: '🔨', name: 'のみ' },
  trowel: { icon: '🧱', name: 'しっくい' },
};

export const STAGES = [
  {
    kind: 'dirt',
    name: 'ふくぎの つじ',
    sub: 'どろと こけで よごれてる！',
    tools: ['water', 'brush'],
    newTool: 'water',
    maji: ['gorogoro', 'gorogoro', 'gorogoro'],
    card: {
      tag: 'つたえ',
      title: '石敢當は まよけの石',
      body:
        '石敢當（いしがんとう）は、わるいものを よせつけない「まよけ」の石だと いわれているよ。T字路（つじ）や つきあたりに たてられることが おおいんだって。',
    },
  },
  {
    kind: 'faded',
    name: 'かすれた つじ',
    sub: '字が きえかけてる！',
    tools: ['water', 'brush', 'ink'],
    newTool: 'ink',
    maji: ['bonyari', 'bonyari', 'gorogoro'],
    card: {
      tag: 'つたえ',
      title: 'もとは 中国から',
      body:
        '石敢當は、むかし 中国から つたわったと いわれているよ。いまも 沖縄の まちや むらで みつかるんだよ。',
    },
  },
  {
    kind: 'wrong',
    name: 'まちがいの つじ',
    sub: '字が まちがってる！',
    tools: ['water', 'brush', 'ink', 'chisel'],
    newTool: 'chisel',
    wrongIdx: 0,
    wrongCh: '右',
    maji: ['machigai', 'machigai', 'bonyari'],
    card: {
      tag: 'かりせってい',
      title: '字の かきかたは いろいろ',
      body:
        '「泰山石敢當（たいざんいしがんとう）」と かく 石も あるよ。かきかたは ところで ちがうんだって。このゲームでは、おてほんを「石敢當」に きめているよ。（かりせってい）',
    },
  },
  {
    kind: 'crack',
    name: 'ひびわれの つじ',
    sub: 'ひびが はいってる！',
    tools: ['water', 'brush', 'ink', 'chisel', 'trowel'],
    newTool: 'trowel',
    maji: ['bonyari', 'machigai', 'gorogoro'],
    card: {
      tag: 'つたえ',
      title: '赤がわらは しっくいで',
      body:
        '沖縄の 赤がわらの やねは、しっくい（白い ぬりもの）で かためることが おおいよ。石の ひびを しっくいで うめるのは、このゲームの そうさくだよ。',
    },
  },
  {
    kind: 'finale',
    name: 'ウフマジの つじ',
    sub: 'ぜんぶ まとめて なおそう！',
    tools: ['water', 'brush', 'ink', 'chisel', 'trowel'],
    newTool: null,
    wrongIdx: 2,
    wrongCh: '富',
    maji: ['gorogoro', 'ufu', 'bonyari'],
    card: {
      tag: 'ゲームの そうさく',
      title: 'ウフマジは オリジナル',
      body:
        'ウフマジは このゲームだけの マジムンだよ。「ウフ」は 沖縄のことばで「大きい」という いみ だと いわれているよ。マジムンの すがたは ところで ちがうんだって。',
    },
  },
];

export const ENDING_CARDS = [
  {
    tag: 'つたえ',
    title: 'マジムンは まっすぐ',
    body:
      'マジムンは まっすぐにしか すすめない、という いいつたえが あるよ。だから つきあたりに 石敢當を おくんだって。ちいきで ちがうことも あるよ。',
  },
  {
    tag: 'ゲームの そうさく',
    title: 'このゲームの おはなし',
    body:
      '「字が よごれたり まちがうと きかなくなる」「マジムンが たまる」「なおす どうぐ」は、このゲームだけの おはなしだよ。ほんものの 石は さわらずに、そっと みまもろうね。',
  },
];

export const TAG_COLOR = {
  'つたえ': '#2f7d6d',
  'かりせってい': '#d98324',
  'ゲームの そうさく': '#b9477a',
};

export const MAJI_WORDS = ['ひゃー！', 'あれー！', 'またねー！'];
