import { get, set, rt, reset, START } from './store'
import { sfx } from './audio'

// ===== 基本の道具 =====
export const addG = (k, v) => set(s => ({ g: { ...s.g, [k]: Math.max(0, Math.min(100, s.g[k] + v)) } }))
export const say = (lines, onDone) => set({ dialog: { lines, i: 0, onDone } })
export const ask = q => set({ choice: q })
export function toast(msg, ms = 1900) {
  set({ toast: { msg, id: Math.random() } })
  clearTimeout(rt.toastT); rt.toastT = setTimeout(() => set({ toast: null }), ms)
}
export function badge(b) {
  if (get().badges.includes(b)) return
  set(s => ({ badges: [...s.badges, b], newBadge: b })); sfx('badge')
  setTimeout(() => { if (get().newBadge === b) set({ newBadge: null }) }, 2600)
  try { const k = 'chimu-deigo-badges'; const old = JSON.parse(localStorage.getItem(k) || '[]'); if (!old.includes(b)) localStorage.setItem(k, JSON.stringify([...old, b])) } catch (e) { /* 保存できなくても遊べる */ }
}
const mistake = c => set(s => ({ mistakes: { ...s.mistakes, [c]: s.mistakes[c] + 1 } }))
const starOf = m => Math.max(1, 3 - m)

export const BADGES = [
  { id: 'asahi', icon: '☀️', name: '朝日《あさひ》の子' },
  { id: 'kiku', icon: '👂', name: '聞《き》く名人《めいじん》' },
  { id: 'gokigen', icon: '😊', name: 'ごきげん名人《めいじん》' },
  { id: 'help', icon: '🤲', name: 'お手伝《てつだ》い名人《めいじん》' },
  { id: 'yuimaru', icon: '🤝', name: 'ゆいまーる' },
  { id: 'sns', icon: '🛡️', name: 'SNS守《まも》り隊《たい》' },
  { id: 'hai', icon: '🌸', name: '思《おも》いの灰《はい》' },
  { id: 'deigo', icon: '🌺', name: 'デイゴ満開《まんかい》' }
]

// ===== 場所 =====
export const P = {
  deigo: [0, 0, -4], yoshi: [3, 0, -2], bed: [-11.6, 0, 8.6], table: [-5.2, 0, 8.4], window: [-8, 0, 7.4], sun: [5, 0, 10.5],
  harly: [9.5, 0, 4], ganjuu: [-8, 0, -8.5], kagi: [8.5, 0, -7.5],
  domino: [-3, 0, 15.5]
}
export const FRUITS = [[-11.5, -6], [-5, -12], [-12, -11], [-4, -6.5], [-9.5, -14]]

// ===== 選択肢 =====
export const CAUSES = [
  { value: 'sleep', icon: '🛌', label: 'ねぶそく' },
  { value: 'alone', icon: '🧎', label: '一人《ひとり》ぼっち' },
  { value: 'stress', icon: '😓', label: 'ストレス' }
]
export const ACTIONS = [
  { value: 'listen', icon: '👂', label: '聞《き》く', sub: '🎯ドーパミンが 増《ふ》える' },
  { value: 'smile', icon: '😊', label: 'ごきげん', sub: '☀️セロトニンが ひつよう' },
  { value: 'help', icon: '🤲', label: 'May I help you?', sub: '🤝オキシトシンが 増《ふ》える' }
]

export const NPC = {
  harly: {
    name: 'ハーリー', cause: 'sleep', action: 'smile', mark: '💢',
    talk: [['harly', 'あー もう！ うるせー！ 話《はな》しかけんな！'], ['harly', 'ふわぁ…。昨日《きのう》 夜中《よなか》まで スマホで「いいね」を 見《み》てたんだよ…']],
    causeHint: 'ハーリーの 話《はなし》を 思《おも》い出《だ》そう。夜中《よなか》まで 起《お》きてたって…？',
    chain: [['🛌', 'ねぶそく'], ['😠', 'イライラ'], ['💥', 'きつい 言葉《ことば》']],
    actionHint: 'イライラに イライラで 返《かえ》さない。まずは 自分《じぶん》が ニコッと できるかな？',
    pre: [['sara', '（イライラが 移《うつ》らないように、ごきげんで いよう！）'], ['yoshi', 'トゲトゲの 言葉《ことば》を タップして、お花《はな》に 変《か》えよう。☀️セロトニンを 使《つか》うよ。']],
    after: [['harly', '…悪《わる》かった。ねぶそくで イライラ してた。'], ['harly', 'お前《まえ》が ずっと ごきげん だったから、オレも 落《お》ち着《つ》いたぜ。'], ['yoshi', 'ごきげんは 周《まわ》りにも 移《うつ》るんだね。海外《かいがい》では、ごきげんは マナー なんだって。']],
    badge: 'gokigen'
  },
  ganjuu: {
    name: 'ガンジュー', cause: 'alone', action: 'help', mark: '😶',
    talk: [['ganjuu', '……。'], ['ganjuu', '果物《くだもの》、全部《ぜんぶ》 落《お》としちゃった。でも…だれにも たのめない…'], ['ganjuu', '一人《ひとり》で いると、なんか みんなに「あっち いって！」って 言《い》いたく なる…']],
    causeHint: 'ガンジューは だれにも たのめなくて、ずっと 一人《ひとり》…。',
    chain: [['🧎', '一人《ひとり》ぼっち'], ['😤', 'こうげきてき'], ['🚪', 'もっと 一人《ひとり》に']],
    actionHint: 'こまって いるのに たのめない人《ひと》には、こちらから 声《こえ》を かけよう。',
    pre: [['sara', 'May I help you？ 何《なに》か 手伝《てつだ》える？'], ['ganjuu', '…いいの？ 果物《くだもの》 5個《こ》、拾《ひろ》って ほしい…'], ['yoshi', '歩《ある》いて 果物《くだもの》を 集《あつ》めよう。🍍が 光《ひか》って いるよ。']],
    after: [['ganjuu', 'ありがとう…。手伝《てつだ》って もらうと、むねが あったかい。'], ['sara', 'オレも なんだか あったかい！'], ['yoshi', '🤝オキシトシンは、一人《ひとり》では 増《ふ》えない。人《ひと》に やさしく すると、自分《じぶん》も 幸《しあわ》せに なるんだよ。']],
    badge: 'help'
  },
  kagi: {
    name: 'カーギー', cause: 'stress', action: 'listen', mark: '💦',
    talk: [['kagi', 'どうしよう…。明日《あした》の テスト、全然《ぜんぜん》 自信《じしん》が ないの。'], ['kagi', 'あせって、何度《なんど》も まちがえちゃう…。']],
    causeHint: 'テストの 事《こと》で、心《こころ》が ずっと ぎゅっと なって いるみたい。',
    chain: [['😓', 'ストレス'], ['🌀', 'あせる'], ['❌', '判断《はんだん》ミス']],
    actionHint: '答《こた》えを 教《おし》えるより、まず 気《き》もちを 受《う》け止《と》めよう。',
    pre: [['yoshi', '最後《さいご》まで 聞《き》く。これだけで すくわれる 人《ひと》が いるよ。'], ['yoshi', 'カーギーの 話《はなし》に 合《あ》う 返事《へんじ》を 選《えら》んでね。']],
    after: [['kagi', '最後《さいご》まで 聞《き》いて もらったら、頭《あたま》が すっきり！'], ['kagi', 'あ、ここ。最後《さいご》の 一歩《いっぽ》で まちがえてた！'], ['yoshi', '聞《き》いて もらえた人《ひと》も、聞《き》いた人《ひと》も「やったー！」。🎯ドーパミンが 増《ふ》えたね。']],
    badge: 'kiku'
  }
}

// ===== はじまり =====
export function startGame() {
  const muted = get().muted
  reset({ muted, scene: 'prologue' })
  Object.assign(rt, { pos: [...START], rotY: 0, focus: null, hAnim: null, dominoT0: null, run: null, sunAcc: 0 })
  say([
    ['narr', 'ここは 沖縄《おきなわ》の 小《ちい》さな 島《しま》。'],
    ['yoshi', 'サラバンジ、よく 来《き》たね。わたしは 仲程《なかほど》の ヨシおばぁ。'],
    ['yoshi', '見《み》てごらん。島《しま》の デイゴの 木《き》に、花《はな》が さかないのさ。'],
    ['yoshi', 'みんなの 上《うえ》に「こまった雲《ぐも》」が 出《で》て いるからね。'],
    ['sara', 'こまった雲《ぐも》？ よーし、いっきに ふきとばして やる！'],
    ['yoshi', 'あわてない あわてない。人《ひと》が こまる 事《こと》。それが 人権《じんけん》の 問題《もんだい》 なんだよ。'],
    ['yoshi', '体《からだ》 → 気《き》もち → 考《かんが》え → 行動《こうどう》 → 結果《けっか》。ドミノみたいに つながって いるの。'],
    ['yoshi', 'だから 人《ひと》を 助《たす》ける 前《まえ》に、まず 自分《じぶん》を 整《ととの》えよう。']
  ], startMorning)
}

// ===== 第1章：あさ =====
export function startMorning() {
  rt.pos = [...START]; rt.rotY = 0
  set({ scene: 'morning', night: true })
  say([
    ['narr', '第《だい》1章《しょう》　自分《じぶん》を 整《ととの》える'],
    ['yoshi', 'もう 夜《よる》だよ。まずは よく ねること。ふとんへ 行《い》って「ねる」を おしてね。'],
    ['yoshi', '左下《ひだりした》の 丸《まる》を 指《ゆび》で 動《うご》かすと 歩《ある》けるよ。']
  ])
}
export function actBed() {
  set({ fade: 'zzz' }); sfx('sleep')
  setTimeout(() => {
    set(s => ({ task: { ...s.task, sleep: true }, night: false, fade: null }))
    addG('sero', 20); toast('🛌 ぐっすり ねた！ ☀️+20')
    say([
      ['yoshi', 'おはよう！ ねむると、体《からだ》が 整《ととの》うよ。'],
      ['yoshi', '次《つぎ》は 🪟まどを 開《あ》けて 光《ひかり》を 浴《あ》びる（そとに 出《で》ても いいよ）・🍚ご飯《はん》・🏃ジャンプ5回《かい》。好《す》きな 順番《じゅんばん》で どうぞ。']
    ], checkMorning)
  }, 1900)
}
export function actFood() {
  set(s => ({ task: { ...s.task, food: true } })); addG('sero', 20); sfx('ok')
  toast('🍚 いただきます！ ☀️+20'); setTimeout(checkMorning, 600)
}
export function onJump() {
  const s = get()
  if (s.scene !== 'morning' || !s.task.sleep || s.task.jump >= 5) return
  const n = s.task.jump + 1
  set({ task: { ...s.task, jump: n } })
  if (n === 5) { addG('sero', 20); sfx('ok'); toast('🏃 体《からだ》を 動《うご》かした！ ☀️+20'); setTimeout(checkMorning, 600) }
}
export function actWindow() {
  if (get().win) return
  set({ win: true }); sfx('whoosh'); toast('🪟 まどを 開《あ》けた！')
  setTimeout(() => { set(s => ({ task: { ...s.task, sun: 100 } })); addG('sero', 30); sunDone() }, 1100)
}
export function outsideSun() {
  set(s => ({ task: { ...s.task, sun: 100 } })); addG('sero', 30); sunDone()
}
export function actBask() {
  const s = get(); if (s.g.sero >= 100) return
  addG('sero', 25); sfx('ok'); toast('☀️ ひなたぼっこ… ☀️+25')
}
export function sunDone() { toast('☀️ 朝《あさ》の 光《ひかり》を 浴《あ》びた！'); sfx('ok'); setTimeout(checkMorning, 600) }
function checkMorning() {
  const s = get(); const t = s.task
  if (s.scene !== 'morning' || s.dialog) return
  if (t.sleep && t.sun >= 100 && t.food && t.jump >= 5) {
    say([
      ['yoshi', '☀️セロトニンが たまったね。心《こころ》と 体《からだ》を リラックス させて くれる、幸《しあわ》せの 元《もと》だよ。'],
      ['yoshi', '体《からだ》が 整《ととの》ったら、ドミノを おしてごらん。']
    ], () => { set({ scene: 'domino', sub: 'ready' }) })
  }
}
export function pushDomino() {
  set({ sub: 'fall' }); rt.dominoT0 = rt.clock; sfx('domino')
  setTimeout(() => {
    sfx('ok')
    say([
      ['yoshi', '体《からだ》が 整《ととの》うと、気《き》もちも 考《かんが》えも、いい 方《ほう》へ たおれて いく。'],
      ['yoshi', 'ねぶそくだと イライラ。一人《ひとり》ぼっちだと こうげきてき。ストレスだと 判断《はんだん》ミス。そういう 事《こと》も あるんだよ。']
    ], () => { set(s => ({ stars: { ...s.stars, c1: 3 } })); badge('asahi'); startTown() })
  }, 2600)
}

// ===== 第2章：まち =====
export function startTown() {
  rt.pos = [0, 0, 7]; rt.rotY = Math.PI
  set({ scene: 'town', sub: null })
  say([
    ['narr', '第《だい》2章《しょう》　町《まち》の こまった'],
    ['yoshi', '島《しま》の 3人《にん》に こまった雲《ぐも》が 出《で》ているよ。近《ちか》づいて 話《はな》して 見《み》よう。'],
    ['yoshi', '助《たす》け方《かた》は 3つ。👂聞《き》く・😊ごきげん・🤲May I help you？'],
    ['yoshi', '☀️が 減《へ》ったら、ベンチで ひなたぼっこ すれば また ためられるよ。']
  ])
}
export function talkNPC(id) {
  const s = get(); if (s.solved[id]) return
  const n = NPC[id]; rt.focus = id
  rt.rotY = Math.atan2(P[id][0] - rt.pos[0], P[id][2] - rt.pos[2])
  if (s.progress[id] === 'mini') { startMini(id); return }
  say(n.talk, () => askCause(id))
}
function askCause(id) {
  const n = NPC[id]
  ask({
    title: `${n.name}は どうして こまって いるのかな？`, options: CAUSES,
    onPick: v => {
      if (v === n.cause) { sfx('ok'); showChain(id) }
      else { sfx('ng'); mistake('c2'); toast(n.causeHint, 2600) }
    }
  })
}
function showChain(id) {
  const n = NPC[id]
  ask({
    type: 'chain', title: '体《からだ》 → 気《き》もち の ドミノ', chain: n.chain,
    options: [{ value: 'next', icon: '👉', label: 'どう 助《たす》ける？' }],
    onPick: () => askAction(id)
  })
}
function askAction(id) {
  const n = NPC[id]
  ask({
    title: `${n.name}に どうする？`, options: ACTIONS,
    onPick: v => {
      if (v === n.action) { set({ choice: null }); sfx('ok'); say(n.pre, () => startMini(id)) }
      else { sfx('ng'); mistake('c2'); toast(n.actionHint, 2800) }
    }
  })
}
function startMini(id) {
  const type = NPC[id].action
  set(s => ({ choice: null, mini: { type, npc: id }, progress: { ...s.progress, [id]: 'mini' } }))
  if (type === 'help') rt.focus = null
}
export function abortMini(msg) {
  set({ mini: null }); rt.focus = null
  say([['yoshi', msg]])
}
export function finishMini(id, miss = 0) {
  if (miss) set(s => ({ mistakes: { ...s.mistakes, c2: s.mistakes.c2 + Math.min(2, Math.floor(miss / 2)) } }))
  set(s => ({ mini: null, solved: { ...s.solved, [id]: true }, bloom: Math.min(1, s.bloom + .13) }))
  rt.focus = id; rt.cheer = rt.clock; sfx('bloom')
  say(NPC[id].after, () => {
    badge(NPC[id].badge); rt.focus = null
    const s = get()
    if (s.solved.harly && s.solved.ganjuu && s.solved.kagi) {
      set(t => ({ stars: { ...t.stars, c2: starOf(t.mistakes.c2) } })); badge('yuimaru')
      say([
        ['yoshi', 'すごい！ 3つの 雲《くも》が 晴《は》れたね。デイゴに つぼみが ついたよ。'],
        ['harly', 'でも オレの スマホの 中《なか》に、まだ ヘンな 雲《くも》が あるんだ…'],
        ['yoshi', 'ネットの 世界《せかい》にも、人《ひと》が こまる 事《こと》が あるのさ。行《い》って 見《み》よう。']
      ], startSNS)
    }
  })
}

// ===== 第3章：SNS =====
export function startSNS() {
  set({ scene: 'sns', sub: 'intro', overloaded: false })
  say([['narr', '第《だい》3章《しょう》　スマホの 中《なか》の かみなり雲《ぐも》']], () => ask({
    type: 'threats', title: 'ネットで おきる こまった 事《こと》',
    threats: [['💻', 'こじんじょうほうが もれる'], ['🔐', 'ランサムウェア（データを 人質《ひとじち》に とる）'], ['📱', 'ネットの 悪口《わるぐち》']],
    options: [{ value: 'go', icon: '👉', label: 'わかった' }],
    onPick: () => say([
      ['yoshi', '指《ゆび》で 左右《さゆう》に 動《うご》かして よけよう。'],
      ['yoshi', '💛ありがとうは 集《あつ》める。⚡悪口《わるぐち》・🔗あやしい リンク・📍住所《じゅうしょ》は よける！'],
      ['yoshi', '❤️いいねは うれしいけど、取《と》りすぎ 注意《ちゅうい》。「もっと もっと」に なると…？']
    ], startRun)
  }))
}
function startRun() {
  rt.run = { t: 0, lane: 0, x: 0, items: [], spawn: .8, shields: 3, like: 0, over: 0, inv: 0, nextId: 1, uiT: 0 }
  set({ sub: 'run', run: { t: 0, shields: 3, like: 0, over: false } })
}
export function runMove(d) {
  const R = rt.run; if (!R || get().sub !== 'run') return
  const dir = R.over > 0 ? -d : d
  R.lane = Math.max(-1, Math.min(1, R.lane + dir)); sfx('tap')
}
export function finishRun() {
  const sh = rt.run.shields
  set(s => ({ sub: 'after', stars: { ...s.stars, c3: Math.max(1, sh) }, bloom: Math.min(1, s.bloom + .1) }))
  const lost = 3 - sh
  say([
    ['yoshi', lost ? `守《まも》れなかった 物《もの》も あったね。なくすのは お金《かね》だけじゃ ない。` : '全部《ぜんぶ》 守《まも》れたね！ ネットで なくすのは、お金《かね》だけじゃ ない。'],
    ['yoshi', '🛡️安心《あんしん》・🤝しんらい・👑そんげん。人《ひと》が 大切《たいせつ》に して いる 物《もの》が きずつくんだ。'],
    ...(get().overloaded ? [['yoshi', '❤️いいねで「もっと もっと」に なったとき、動《うご》きが 逆《ぎゃく》に なったね。ドーパミンの 取《と》りすぎは、判断《はんだん》ミスに つながるよ。']] : [])
  ], () => ask({
    title: 'サイバー犯罪《はんざい》は、人権《じんけん》の 問題《もんだい》 だと 思《おも》う？', sub: '答《こた》えは 1つじゃ ないよ。自由《じゆう》に 選《えら》んでね。',
    options: [{ value: 'o', icon: '⭕', label: 'そう 思《おも》う' }, { value: 'x', icon: '❌', label: 'ちがうと 思《おも》う' }],
    onPick: v => {
      set({ choice: null })
      say([
        ['yoshi', v === 'o' ? 'そうだね。' : 'そう 考《かんが》える 人《ひと》も いるね。犯罪《はんざい》の 問題《もんだい》 でも あるからね。'],
        ['yoshi', 'でも、人《ひと》が こまる 問題《もんだい》 だから、人権《じんけん》の 問題《もんだい》 でも ある、と 考《かんが》える 事《こと》も できるんだよ。'],
        ['harly', 'もう 夜中《よなか》まで いいね 見《み》るの、やめとくぜ…。ねむいし。']
      ], () => { badge('sns'); startHanasaka() })
    }
  }))
}

// ===== 第4章：花さかじいさん =====
function play(type, ms, done) { rt.hAnim = { type, t0: rt.clock }; set({ sub: type }); setTimeout(done, ms) }
export function startHanasaka() {
  rt.pos = [6.5, 0, 12]; rt.rotY = -Math.PI * .75; rt.hAnim = null
  set({ scene: 'hanasaka', sub: 'intro' })
  say([
    ['narr', '第《だい》4章《しょう》　思《おも》いの 灰《はい》'],
    ['yoshi', '昔話《むかしばなし》「花《はな》さかじいさん」を 知《し》ってる？'],
    ['yoshi', 'やさしい おじいさんと、いじわるな おじいさん。2人《ふたり》とも 同《おな》じように 灰《はい》を まいたんだ。'],
    ['yoshi', 'まずは やさしい おじいさん。見《み》てて ごらん。']
  ], () => play('kind', 4600, () => say([
    ['narr', 'かれた 木《き》に 花《はな》が さいた！ とのさまに ほめられた。'],
    ['yoshi', '次《つぎ》は いじわるな おじいさん。']
  ], () => play('mean', 4600, () => say([
    ['narr', '灰《はい》が とのさまの 目《め》に 入《はい》った！ ろうやに 入《い》れられて しまった。']
  ], askWhy)))))
}
function askWhy() {
  ask({
    title: '同《おな》じ 事《こと》を したのに、なぜ 結果《けっか》が ちがうの？',
    options: [{ value: 'amount', icon: '⚖️', label: 'まいた 灰《はい》の 量《りょう》' }, { value: 'omoi', icon: '💭', label: '心《こころ》の 中《なか》の 思《おも》い' }, { value: 'luck', icon: '🎲', label: 'うんが 悪《わる》かった' }],
    onPick: v => {
      if (v === 'omoi') {
        sfx('ok')
        ask({
          type: 'formula', title: '行動《こうどう》 ＋ 思《おも》い → 結果《けっか》',
          sub: 'わたしたちは、行動《こうどう》 だけを 見《み》て 人《ひと》を 決《き》めつけがち。でも 結果《けっか》を 決《き》めるのは、行動《こうどう》 だけじゃ ない。',
          options: [{ value: 'n', icon: '👉', label: '次《つぎ》へ' }], onPick: askThoughtKind
        })
      } else { sfx('ng'); mistake('c4'); toast('2人《ふたり》は 同《おな》じように まいたよ。ちがうのは 心《こころ》の 中《なか》…', 2600) }
    }
  })
}
function askThoughtKind() {
  ask({
    title: 'やさしい おじいさんは、どんな 思《おも》い だったと 思《おも》う？', sub: '正解《せいかい》は ないよ。自由《じゆう》に 選《えら》んでね。',
    options: [{ value: 1, icon: '🌸', label: 'みんなに よろこんで ほしい' }, { value: 2, icon: '🐶', label: 'ポチの ために' }, { value: 3, icon: '🙏', label: 'とのさまの やくに たちたい' }],
    onPick: askThoughtMean
  })
}
function askThoughtMean() {
  ask({
    title: 'いじわるな おじいさんは、どんな 思《おも》い だったと 思《おも》う？', sub: '正解《せいかい》は ないよ。自由《じゆう》に 選《えら》んでね。',
    options: [{ value: 1, icon: '💰', label: 'ごほうびが ほしい' }, { value: 2, icon: '👀', label: 'みとめられたい' }, { value: 3, icon: '😤', label: 'まけたくない' }],
    onPick: () => {
      set({ choice: null })
      say([
        ['yoshi', 'いじわるな おじいさんは、最初《さいしょ》から 悪《わる》い人《ひと》 だったのかな？'],
        ['yoshi', 'お金《かね》が ほしかった。みとめられたかった。しかえし したかった。ネットで 悪《わる》い 事《こと》を する 人《ひと》も、そうかも しれない。'],
        ['yoshi', '思《おも》いは とつぜん 生《う》まれない。ねぶそく・一人《ひとり》ぼっち・ストレスから、ドミノが たおれて いくんだ。'],
        ['yoshi', 'さあ、今度《こんど》は サラバンジの 番《ばん》。みんなを 助《たす》けて 集《あつ》めた ハートが、灰《はい》に なったよ。デイゴの 前《まえ》へ。']
      ], askMine)
    }
  })
}
function askMine() {
  rt.pos = [0, 0, 1.2]; rt.rotY = Math.PI
  set({ sub: 'mineReady' })
  ask({
    title: 'どんな 思《おも》いで 灰《はい》を まく？',
    options: [{ value: 'praise', icon: '🏆', label: 'ほめられたい！' }, { value: 'smile', icon: '😊', label: 'みんなが えがおに なって ほしい' }, { value: 'more', icon: '💎', label: 'もっと もっと ほしい！' }],
    onPick: v => {
      set({ choice: null })
      if (v === 'smile') {
        sfx('whoosh')
        play('mine', 3400, () => {
          set(s => ({ scene: 'ending', sub: 'bloom', bloom: 1, stars: { ...s.stars, c4: starOf(s.mistakes.c4) } }))
          rt.cheer = rt.clock; sfx('bloom'); badge('hai'); setTimeout(() => badge('deigo'), 1400)
          setTimeout(startEnding, 2600)
        })
      } else {
        mistake('c4')
        play('poof', 2000, () => say([
          ['yoshi', v === 'praise' ? 'ほめられたい 気《き》もちも 分《わ》かるよ。でも それだけだと、目《め》は 自分《じぶん》に しか 向《む》かないね。' : '「もっと もっと」は ドーパミンの 取《と》りすぎ。止《と》まらなく なっちゃうよ。'],
          ['yoshi', 'もう一度《いちど》。だれの ために まくのか 考《かんが》えて 見《み》よう。']
        ], askMine))
      }
    }
  })
}

// ===== エンディング =====
function startEnding() {
  rt.pos = [0, 0, 1.5]; rt.rotY = 0
  say([
    ['yoshi', 'デイゴが 満開《まんかい》に なったよ！ 島《しま》じゅうの こまった雲《ぐも》が 晴《は》れた。'],
    ['kagi', 'きれい…。'], ['ganjuu', 'みんなで 見《み》ると、もっと きれい。'], ['harly', 'オレたち、やるじゃん！'],
    ['yoshi', '人権《じんけん》って、むずかしい 事《こと》じゃ ない。自分《じぶん》を 大切《たいせつ》に。そして 相手《あいて》も 大切《たいせつ》に。'],
    ['yoshi', '学校《がっこう》の 学《まな》びも、自分《じぶん》と 人《ひと》を 守《まも》る「防具《ぼうぐ》」に なるよ。'],
    ['yoshi', '平和《へいわ》は 遠《とお》い 国《くに》だけで 作《つく》る 物《もの》じゃ ない。教室《きょうしつ》・家《いえ》・SNSでも 作《つく》れるんだ。']
  ], () => {
    set({ sub: 'future' })
    say([['narr', '10年後《ねんご》の 沖縄《おきなわ》。'], ['yoshi', 'デイゴの 花《はな》が、島《しま》じゅうに 増《ふ》えて いる。みんなが 助《たす》け合《あ》った からさ。']], () => ask({
      title: '未来《みらい》の 沖縄《おきなわ》で、あなたは だれを 助《たす》けたい？',
      options: [{ value: 'family', icon: '👪', label: 'かぞく' }, { value: 'friend', icon: '🧑‍🤝‍🧑', label: 'ともだち' }, { value: 'elder', icon: '👵', label: 'ちいきの おとしより' }, { value: 'new', icon: '🌏', label: 'まだ あった 事《こと》の ない 人《ひと》' }],
      onPick: v => {
        set({ choice: null, future: v })
        say([['yoshi', 'その 気《き》もちが、沖縄《おきなわ》の 未来《みらい》を 作《つく》るよ。ゆいまーる だね。']], () => ask({
          title: '明日《あした》から できる、小《ちい》さな 平和《へいわ》活動《かつどう》を 1つ 選《えら》ぼう',
          options: PROMISES,
          onPick: p => { set({ choice: null, promise: p, scene: 'result', sub: null }); sfx('badge') }
        }))
      }
    }))
  })
}
export const PROMISES = [
  { value: 'kiku', icon: '👂', label: '最後《さいご》まで 聞《き》く' },
  { value: 'gokigen', icon: '😊', label: 'ごきげんで いる' },
  { value: 'help', icon: '🤲', label: 'May I help you？' },
  { value: 'sun', icon: '☀️', label: '朝《あさ》の 光《ひかり》を 浴《あ》びる' },
  { value: 'sleep', icon: '🛌', label: 'しっかり ねる' },
  { value: 'kind', icon: '💝', label: 'しんせつに する' },
  { value: 'try', icon: '🎯', label: 'ちょうせん する' }
]

// ===== とちゅうから はじめる =====
export function startChapter(n) {
  const muted = get().muted
  reset({ muted })
  Object.assign(rt, { pos: [...START], rotY: 0, focus: null, hAnim: null, dominoT0: null, run: null, sunAcc: 0 })
  const bl = [0, 0, .15, .4, 1][n - 1] || 0
  set({ bloom: bl })
  if (n === 1) return startGame()
  if (n === 2) return startTown()
  if (n === 3) return startSNS()
  if (n === 4) return startHanasaka()
  set({ scene: 'ending', sub: 'bloom', bloom: 1 }); rt.cheer = rt.clock; startEnding()
}
