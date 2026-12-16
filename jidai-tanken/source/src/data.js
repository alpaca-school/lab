// 時代たんけん：ゲームの文章とデータ（ふりがなは 漢字《よみ》 の書き方。LabCore.renderRubyText で表示）
// 事実の確認表にあるものだけを入れる。どの文も 漢字には ふりがなを つける（lint で確認）。

export const GAME_TITLE = 'カーギーの 時代《じだい》たんけん'

export const SHARDS = {
  chikara: { id: 'chikara', name: 'ちからの かけら', era: '戦国《せんごく》', color: '#e0584a', emoji: '🔥' },
  soroeru: { id: 'soroeru', name: 'そろえるの かけら', era: '秦《しん》と 漢《かん》', color: '#e0b030', emoji: '📏' },
  nakama: { id: 'nakama', name: 'なかまの かけら', era: '三国《さんごく》', color: '#3aa56c', emoji: '🤝' },
  atsumaru: { id: 'atsumaru', name: 'あつまるの かけら', era: '宋《そう》', color: '#6aa0d8', emoji: '🏮' },
  tsunagaru: { id: 'tsunagaru', name: 'つながるの かけら', era: '琉球《りゅうきゅう》と 明《みん》', color: '#9a6ad0', emoji: '⛵' }
}
export const SHARD_ORDER = ['chikara', 'soroeru', 'nakama', 'atsumaru', 'tsunagaru']

export const ITEMS = {
  onigiri: { id: 'onigiri', name: 'おにぎり', emoji: '🍙' },
  tate: { id: 'tate', name: 'たて', emoji: '🛡️' },
  ruler: { id: 'ruler', name: 'そろいの ものさし', emoji: '📏' },
  masu: { id: 'masu', name: 'ばらばらの ます', emoji: '🥣' },
  maki: { id: 'maki', name: 'まき', emoji: '🪵' },
  hako: { id: 'hako', name: 'にもつ', emoji: '📦' }
}

// ずかんカード（しらべて 見つけた ことを ためる）
export const CARDS = {
  sengoku1: { town: 'sengoku', title: '戦国《せんごく》の 国《くに》', text: 'いくつもの 国《くに》が きそった じだい。いちばん にしの 秦《しん》が、だんだん 強《つよ》くなった。' },
  sengoku2: { town: 'sengoku', title: 'まんが「キングダム」', text: 'この ころの 秦《しん》の 王《おう》を えがいた まんが。まんがの おはなしと、ほんとうの れきしは すこし ちがう。' },
  qin1: { town: 'qin', title: '秦《しん》が ひとつに まとめた', text: '紀元前《きげんぜん》221ねん、秦《しん》が 中国《ちゅうごく》を ひとつに まとめた。' },
  qin2: { town: 'qin', title: 'そろえた もの', text: '文字《もじ》・ものさしや ますの 大《おお》きさ・おかねを そろえた。' },
  qin3: { town: 'qin', title: '秦《しん》の あと、漢《かん》', text: '秦《しん》は 15ねんで おわり、そのあと 劉邦《りゅうほう》が 漢《かん》を たてた。' },
  san1: { town: 'san', title: '三《み》つの 国《くに》', text: '220ねんに 魏《ぎ》、221ねんに 蜀《しょく》、229ねんに 呉《ご》が 皇帝《こうてい》を なのった。' },
  san2: { town: 'san', title: '「三国志演義《さんごくしえんぎ》」', text: '「三国志演義《さんごくしえんぎ》」は おはなしの 本《ほん》。れきしの 本《ほん》と ちがう ところも ある。' },
  sou1: { town: 'sou', title: '宋江《そうこう》たち', text: '宋《そう》の じだいに、宋江《そうこう》という 人《ひと》たちが いた。この はなしが もとに なった。' },
  sou2: { town: 'sou', title: '水滸伝《すいこでん》', text: '宋江《そうこう》たちの はなしを もとにした 小説《しょうせつ》。小説《しょうせつ》に まとまったのは 明《みん》の じだいごろ。' },
  ryu1: { town: 'ryu', title: '1372ねん', text: '明《みん》の 使《つか》いが 琉球《りゅうきゅう》に きて、察度《さっと》王《おう》は 弟《おとうと》を 明《みん》に おくった。' },
  ryu2: { town: 'ryu', title: '久米村《くめむら》', text: '中国《ちゅうごく》から きた 人《ひと》たちが 久米村《くめむら》に すんだ。' }
}

const POS = (x, z) => ({ x, z })

// 町のデータ。pos は (x, z)。町の おおきさは およそ 14×14。
export const TOWNS = {
  sengoku: {
    id: 'sengoku', no: 1, era: '戦国《せんごく》', name: '戦国《せんごく》の 町《まち》', short: '戦国《せんごく》',
    shard: 'chikara', bg: 0xf2d9b0, ground: 0xc9985b, bgm: 'minor',
    intro: 'ここは 戦国《せんごく》の じだい。国《くに》どうしが きそって いるよ。',
    hint: 'へいたいさんが おなかを すかせて いるよ。',
    start: POS(0, 5.5), door: POS(0, 7.2),
    npcs: [
      { id: 'heitai', name: 'へいたい', pos: POS(-3.2, -0.5), look: { robe: 0x9c3b2e, belt: 0x3a3a3a, hair: 0x2b2b2b, hat: 0x7c5a3a },
        wants: { onigiri: 1 },
        say: ['おなかが ぺこぺこ だよ。', 'たべものが ないと、ちからが でないんだ。'],
        wrong: { tate: 'たてを ありがとう。でも いま ほしいのは たべもの だよ。' },
        done: 'おいしい！ ちからが わいてきた！ ありがとう！', key: true },
      { id: 'tsukai', name: 'つかいの 人《ひと》', pos: POS(3.2, 1.2), look: { robe: 0x3c6e91, belt: 0xe9c46a, hair: 0x2b2b2b, beard: true },
        say: ['いま、７つの 国《くに》が きそって いるよ。', '秦《しん》は いちばん にしの 国《くに》。ととのえて、だんだん 強《つよ》く なったんだ。'], card: 'sengoku1' }
    ],
    spots: [
      { id: 'hatake', name: 'はたけ', pos: POS(-5, 3), emoji: '🌾', give: 'onigiri', max: 1, text: 'はたけで おにぎりを みつけた！' },
      { id: 'bukiko', name: 'ぐんの くら', pos: POS(5, -2.5), emoji: '🛡️', give: 'tate', max: 1, text: 'くらに たてが あった。もらって いこう。' },
      { id: 'yagura', name: 'ものみやぐら', pos: POS(-1, -5), emoji: '🏯', text: '「キングダム」は、この ころの 秦《しん》の 王《おう》を えがいた まんが だよ。', card: 'sengoku2' }
    ],
    ending: 'ちからだけでは つづかない。たべものも だいじ。'
  },
  qin: {
    id: 'qin', no: 2, era: '秦《しん》と 漢《かん》', name: '秦《しん》と 漢《かん》の 町《まち》', short: '秦《しん》と 漢《かん》',
    shard: 'soroeru', bg: 0xe8e2d0, ground: 0x8a8a7c, bgm: 'major',
    intro: 'ここは 秦《しん》の じだい。中国《ちゅうごく》が ひとつに まとまった ところ。',
    hint: 'いちばの 人《ひと》が こまって いるよ。',
    start: POS(0, 5.5), door: POS(0, 7.2),
    npcs: [
      { id: 'shonin', name: 'いちばの 人《ひと》', pos: POS(-3, 0), look: { robe: 0x2f6b4f, belt: 0xe9c46a, hair: 0x3b2a20, hat: 0x2f6b4f },
        wants: { ruler: 1 },
        say: ['ものを はかる ますが、ばらばらで こまって いるんだ。', 'おなじ ものさしが あれば いいのに…'],
        wrong: { masu: 'この ますは 大《おお》きさが ばらばら。みんな こまるよ。' },
        done: 'そろった ものさしで、いちばが すっきり！ ありがとう！', key: true },
      { id: 'kanri', name: 'やくにん', pos: POS(3.4, 0.8), look: { robe: 0x222a52, belt: 0xd0a030, hair: 0x1a1a1a, hat: 0x222a52, beard: true },
        say: ['紀元前《きげんぜん》221ねん、秦《しん》が 中国《ちゅうごく》を ひとつに まとめた。', '文字《もじ》も、ものさしも、おかねも そろえたんだよ。'], card: 'qin2' }
    ],
    spots: [
      { id: 'hashira', name: 'ものさしの はしら', pos: POS(5, -3), emoji: '📏', give: 'ruler', max: 1, text: 'はしらに そろいの ものさしが かかって いた。もらって いこう。' },
      { id: 'masuya', name: 'ますの たな', pos: POS(-5, 3.5), emoji: '🥣', give: 'masu', max: 1, text: 'ますが ならんで いる。どれも 大《おお》きさが ばらばら。' },
      { id: 'kanban', name: 'たてふだ', pos: POS(0, -5), emoji: '🪧', text: '秦《しん》は 15ねんで おわり、そのあと 劉邦《りゅうほう》が 漢《かん》を たてた。', card: 'qin3' }
    ],
    ending: 'そろえると、みんなが くらしやすい。'
  },
  san: {
    id: 'san', no: 3, era: '三国《さんごく》', name: '三国《さんごく》の 町《まち》', short: '三国《さんごく》',
    shard: 'nakama', bg: 0xd6ead8, ground: 0x6aa56a, bgm: 'major',
    intro: 'ここは 三国《さんごく》の じだい。魏《ぎ》・蜀《しょく》・呉《ご》の 三《みっ》つの 国《くに》が あったよ。',
    hint: '三《みっ》つの 国《くに》の 使《つか》いに、おにぎりを とどけよう。',
    start: POS(0, 5.5), door: POS(0, 7.2),
    npcs: [
      { id: 'gi', name: '魏《ぎ》の 使《つか》い', pos: POS(-4, -0.5), look: { robe: 0x2f4f8a, belt: 0xe9c46a, hair: 0x1a1a1a, hat: 0x2f4f8a },
        wants: { onigiri: 1 }, say: ['魏《ぎ》の 国《くに》から きたよ。おなかが すいたな。'], done: 'ありがとう！ おいしい！', key: true },
      { id: 'shoku', name: '蜀《しょく》の 使《つか》い', pos: POS(0, -3.5), look: { robe: 0x2f8a5a, belt: 0xe9c46a, hair: 0x1a1a1a, hat: 0x2f8a5a },
        wants: { onigiri: 1 }, say: ['蜀《しょく》の 国《くに》から きたよ。おなかが ぺこぺこ。'], done: 'ありがとう！ げんきが でた！', key: true },
      { id: 'go', name: '呉《ご》の 使《つか》い', pos: POS(4, -0.5), look: { robe: 0xc04a3a, belt: 0xe9c46a, hair: 0x1a1a1a, hat: 0xc04a3a },
        wants: { onigiri: 1 }, say: ['呉《ご》の 国《くに》から きたよ。ひとつ もらえるかな。'], done: 'ありがとう！ みんな おなじ だね！', key: true }
    ],
    spots: [
      { id: 'onigiriyama', name: 'おにぎりの やま', pos: POS(-5, 4), emoji: '🍙', give: 'onigiri', max: 3, text: 'おにぎりを ひとつ もらった！' },
      { id: 'hata', name: '三《みっ》つの はた', pos: POS(5, 3.5), emoji: '🚩', text: '220ねんに 魏《ぎ》、221ねんに 蜀《しょく》、229ねんに 呉《ご》が 皇帝《こうてい》を なのったよ。', card: 'san1' },
      { id: 'hon', name: 'ふるい 本《ほん》', pos: POS(0, 1.5), emoji: '📖', text: '「三国志演義《さんごくしえんぎ》」は おはなしの 本《ほん》。れきしの 本《ほん》と ちがう ところも あるよ。', card: 'san2' }
    ],
    ending: 'みんなに おなじだけ わけると、なかよく なれる。'
  },
  sou: {
    id: 'sou', no: 4, era: '宋《そう》', name: '宋《そう》の 町《まち》', short: '宋《そう》',
    shard: 'atsumaru', bg: 0xd7e6f0, ground: 0x9ab0a2, bgm: 'minor',
    intro: 'ここは 宋《そう》の じだい。水《みず》の ちかくの 町《まち》だよ。',
    hint: 'おやかたさんは、まきと おにぎりが ほしいって。',
    start: POS(0, 5.5), door: POS(0, 7.2),
    npcs: [
      { id: 'oyakata', name: 'おやかた', pos: POS(-2.5, -0.5), look: { robe: 0x5a4a7a, belt: 0xe9c46a, hair: 0x1a1a1a, beard: true },
        wants: { maki: 1, onigiri: 1 },
        say: ['さむい なかで、みんな あつまって きたんだ。', 'あたたまる まきと、たべものが ほしいな。'],
        wrong: {},
        done: 'たきびが ついた！ みんな ほっと したよ。ありがとう！', key: true },
      { id: 'rouji', name: 'ものしりの おじいさん', pos: POS(3.6, 1), look: { robe: 0x3a6a6a, belt: 0xd0a030, hair: 0xe8e4de, beard: true },
        say: ['むかし、宋江《そうこう》という 人《ひと》たちが いてね。', 'その はなしが もとに なって、水滸伝《すいこでん》という 小説《しょうせつ》が うまれたんだ。'], card: 'sou1' }
    ],
    spots: [
      { id: 'makiyama', name: 'まきの やま', pos: POS(5, -3), emoji: '🪵', give: 'maki', max: 1, text: 'まきを ひとたば もらった！' },
      { id: 'ichiba', name: 'いちば', pos: POS(-5, 3.5), emoji: '🍙', give: 'onigiri', max: 1, text: 'いちばで おにぎりを もらった！' },
      { id: 'tatefuda', name: 'たてふだ', pos: POS(0, -5), emoji: '🪧', text: '水滸伝《すいこでん》が 小説《しょうせつ》に まとまったのは、明《みん》の じだいごろ だよ。', card: 'sou2' }
    ],
    ending: '人《ひと》が あつまる ところには、たすけあいが いるね。'
  },
  ryu: {
    id: 'ryu', no: 5, era: '琉球《りゅうきゅう》と 明《みん》', name: '琉球《りゅうきゅう》の みなと', short: '琉球《りゅうきゅう》と 明《みん》',
    shard: 'tsunagaru', bg: 0xcfeaf5, ground: 0xe9d9a8, bgm: 'ryukyu',
    intro: 'ここは 琉球《りゅうきゅう》の みなと。海《うみ》を わたって、明《みん》と 行《い》き来《き》して いたよ。',
    hint: 'ふねの にもつを、みなとの 人《ひと》に とどけよう。',
    start: POS(0, 5.5), door: POS(0, 7.2),
    npcs: [
      { id: 'minato', name: 'みなとの 人《ひと》', pos: POS(-3, 0.5), look: { robe: 0xb03a2e, belt: 0xf2c94c, hair: 0x1a1a1a, hat: 0xb03a2e },
        wants: { hako: 2 },
        say: ['ふねが ついたよ。にもつを ２《ふた》つ、はこんで ほしいな。'], wrong: {},
        done: 'たすかった！ 海《うみ》の むこうの 品物《しなもの》が とどいたよ。', key: true },
      { id: 'kume', name: '久米村《くめむら》の 人《ひと》', pos: POS(3.5, 1.2), look: { robe: 0x2f4f8a, belt: 0xe9c46a, hair: 0x1a1a1a, hat: 0x2f4f8a },
        say: ['わたしの 先《せん》そは、中国《ちゅうごく》から わたって きたんだ。', 'この 久米村《くめむら》に すんで、海《うみ》の しごとを ささえたよ。'], card: 'ryu2' }
    ],
    spots: [
      { id: 'fune', name: 'おおきな ふね', pos: POS(-5.5, 4), emoji: '⛵', give: 'hako', max: 2, text: 'ふねから にもつを ひとつ おろした！' },
      { id: 'tatefuda', name: 'たてふだ', pos: POS(1, -4.5), emoji: '🪧', text: '1372ねん、明《みん》の 使《つか》いが きて、察度《さっと》王《おう》は 弟《おとうと》を 明《みん》に おくったよ。', card: 'ryu1' }
    ],
    ending: '海《うみ》を わたって つながると、ゆたかに なる。'
  },
  okinawa: {
    id: 'okinawa', no: 6, era: 'いまの 沖縄《おきなわ》', name: 'いまの 沖縄《おきなわ》', short: 'いまの 沖縄《おきなわ》',
    shard: null, bg: 0xbfe6f6, ground: 0xf0e2b0, bgm: 'ryukyu',
    intro: 'ここは いまの 沖縄《おきなわ》。こまって いる 人《ひと》を、かけらの ちからで たすけよう。',
    hint: '三人《さんにん》に はなしかけて、かけらを えらんで たすけよう。',
    start: POS(0, 5.5), door: POS(0, 7.2),
    npcs: [
      { id: 'umi', name: 'うみの 人《ひと》', pos: POS(-4, -0.5), look: { robe: 0x1f7a8c, belt: 0xf2c94c, hair: 0x2b2b2b, hat: 0xf2c94c },
        say: ['うみに ごみが ふえて、いきものが すくなく なって きたよ。'], problem: 'umi' },
      { id: 'ojii', name: 'おじい', pos: POS(1, -3.5), look: { robe: 0x7a4a2a, belt: 0xd0a030, hair: 0xe8e4de, beard: true },
        say: ['ひとりで いえに いると、さみしい ときが あるんだ。'], problem: 'ojii' },
      { id: 'wakamono', name: 'わかい 人《ひと》', pos: POS(4.5, 0.5), look: { robe: 0xd06a8a, belt: 0xf2c94c, hair: 0x3b2a20 },
        say: ['しごとを さがして いるけど、なかなか みつからないんだ。'], problem: 'wakamono' }
    ],
    spots: [],
    ending: ''
  }
}
export const TOWN_ORDER = ['sengoku', 'qin', 'san', 'sou', 'ryu']

// いまの沖縄：かけら × 人 の たすけ方（どの かけらでも たすけられる）
export const HELP = {
  umi: {
    seed: 'うみ・もり',
    chikara: 'みんなで ちからを あわせて、ごみひろい。うみが きれいに なったよ！',
    soroeru: 'ごみの わけかたを そろえたら、まちが すっきり！ うみにも ごみが へったよ。',
    nakama: 'なかまを よんで、はまべそうじ。たのしく つづけられるね！',
    atsumaru: 'みんなが あつまって、うみを まもる かいが できたよ！',
    tsunagaru: 'ほかの しまの 人《ひと》と つながって、ごみを へらす くふうを おそわったよ！'
  },
  ojii: {
    seed: 'ひと',
    chikara: 'ちからもちの 人《ひと》が にもつを はこんで くれて、おじいは にこにこ！',
    soroeru: 'あつまる ひを そろえて、まいしゅう おちゃのみかいに なったよ！',
    nakama: 'となりの 人《ひと》と なかまに なって、まいにち こえを かけあうよ！',
    atsumaru: 'みんなが あつまる ひろばが できて、さみしく なくなったよ！',
    tsunagaru: 'とおくの 人《ひと》と つながる でんわで、おはなしが ふえたよ！'
  },
  wakamono: {
    seed: 'しごと',
    chikara: 'ちからを だして、あたらしい おみせを はじめる ゆうきが でたよ！',
    soroeru: 'しごとの きまりを そろえて、はたらきやすい ばしょに なったよ！',
    nakama: 'なかまと いっしょに はたらく ばしょが できたよ！',
    atsumaru: 'あつまった 人《ひと》と、あたらしい しごとを かんがえたよ！',
    tsunagaru: 'しまの そとと つながって、海《うみ》の しごとが ひろがったよ！'
  }
}

export const HELP_NOPE = 'どの かけらでも だいじょうぶ。すきな ものを えらんでね。'

export const KAGI = {
  start: 'カーギーだよ！ いっしょに むかしの 町《まち》を たんけん しよう！',
  hubFirst: 'ここは 年表《ねんぴょう》の 広場《ひろば》。とびらを タップして、むかしの 町《まち》へ いこう！',
  hubOrder: 'かけらを むかしの じゅんに ならべよう。いちばん むかしは 戦国《せんごく》だよ。',
  hubWrong: 'うーん、ちがうみたい。もういちど かんがえて みよう。',
  hubRight: 'ぴったり！ つぎの かけらも ならべよう。',
  hubAll: 'ぜんぶ ならんだ！ 「いまの 沖縄《おきなわ》」の とびらが ひらいたよ！',
  doorLocked: 'まだ とびらは とじて いるよ。かけらを 五《いつ》つ ならべよう。',
  getShard: 'かけらを てに いれた！ 年表《ねんぴょう》の 広場《ひろば》に もどろう。',
  needSelect: 'かけらを えらんで、ならべる ばしょを タップしてね。',
  seedDone: 'たねが めを だしたよ！',
  allSeeds: 'みんなを たすけられたね。むかしの ことが、いまの 沖縄《おきなわ》に いきて いるよ！'
}

// このゲームのお話（子ども向け：ふりがな）
export const INTRO = {
  lead: 'カーギーは、ふしぎな とびらの ある 広場《ひろば》に つきました。とびらの むこうは、むかしの 町《まち》です。',
  steps: [
    'いきたい ところを タップ。カーギーが あるくよ。',
    'ひかる ものを タップして、しらべよう。人《ひと》には はなしかけよう。',
    'こまって いる 人《ひと》を たすけて、「かけら」を あつめよう。'
  ],
  safe: 'じかんの せいげんは ないよ。ゆっくり あるいて、だいじょうぶ。'
}

// おとなの方へ（おとな向け）
export const ADULT = {
  origin: 'このゲームは、「水滸伝・三国志・キングダム」などの物語から、中国の歴史の流れ（戦国→秦と漢→三国→宋）を知り、さらに琉球と明の交流を通して沖縄の歴史につなげるために作りました。IQ80前後のお子さんでも、画面を見て触りながら進められるよう、説明を短くしています。',
  learn: 'ねらいは3つです。（1）時代の順番を、町を歩いて体で覚えること。（2）「たべもの・そろえる・なかま・あつまる・つながる」という5つのことばを、こまっている人を助ける体験で身につけること。（3）最後の「いまの沖縄」で、むかしに学んだことを自分の町の未来に生かすこと。ゲームオーバーも時間制限もありません。',
  talk: '遊んだあとに、「どのかけらで誰を助けた？」「どうしてそれを選んだ？」と聞いてみてください。答えは1つではありません。お子さんが自分で選んだ理由を聞くことが、未来を考えるきっかけになります。',
  note: '町の人の頼みごとや会話は、学びのために作った「たとえ話」で、史実そのものではありません。「キングダム」は漫画、「三国志演義」と「水滸伝」は小説で、歴史書とちがう部分があります。沖縄の現在の課題は、数字を出さず身近な場面だけで表しています。'
}

export const SOURCES = [
  { t: '世界史の窓「始皇帝」', u: 'https://www.y-history.net/appendix/wh0203-073_1.html', n: '前221年の統一、文字・貨幣・度量衡の統一' },
  { t: '世界史の窓「秦」', u: 'https://y-history.net/appendix/wh0203-073.html', n: '戦国七雄の中で最も西に位置する秦／統一後約15年で漢に交代' },
  { t: 'Timeline of the Three Kingdoms period（Wikipedia）', u: 'https://en.wikipedia.org/wiki/Timeline_of_the_Three_Kingdoms_period', n: '220年 魏、221年 蜀、229年 呉、280年 呉の降伏' },
  { t: '東京学芸大学紀要（水滸伝について）', u: 'https://tcue.repo.nii.ac.jp/record/1338/files/%E7%AC%AC65%E5%B7%BB%E7%AC%AC3%E5%8F%B702_%E7%AC%A0%E8%A6%8B%E6%A7%98.pdf', n: '宋江の実在、宋史の記録、水滸伝は明代に成立した小説' },
  { t: '国土交通省 多言語解説文データベース「琉球年表」', u: 'https://www.mlit.go.jp/tagengo-db/en/R1-00872.html', n: '1372年 明の使者と察度王の対応／1392年 閩人36姓（のちの久米村）' },
  { t: '中国・香港教育局 教材（秦の歴史）', u: 'https://www.edb.gov.hk/attachment/sc/curriculum-development/kla/pshe/references-and-resources/chinese-history/ancient_artifacts/Chapter3_sc.pdf', n: '劉邦が咸陽を攻略し秦が滅んだこと' }
]

export const ENDING = {
  title: 'わたしの みらいの 沖縄《おきなわ》',
  lead: 'きみが えらんだ かけらで、いまの 沖縄《おきなわ》に たねが そだったよ。'
}
