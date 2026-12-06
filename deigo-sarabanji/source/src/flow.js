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
  { id: 'kiku', icon: '👂', name: 'きく名人《めいじん》' },
  { id: 'gokigen', icon: '😊', name: 'ごきげん名人《めいじん》' },
  { id: 'help', icon: '🤲', name: 'おてつだい名人《めいじん》' },
  { id: 'yuimaru', icon: '🤝', name: 'ゆいまーる' },
  { id: 'sns', icon: '🛡️', name: 'SNSまもり隊《たい》' },
  { id: 'hai', icon: '🌸', name: 'おもいの灰《はい》' },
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
  { value: 'alone', icon: '🧎', label: 'ひとりぼっち' },
  { value: 'stress', icon: '😓', label: 'ストレス' }
]
export const ACTIONS = [
  { value: 'listen', icon: '👂', label: 'きく', sub: '🎯ドーパミンが ふえる' },
  { value: 'smile', icon: '😊', label: 'ごきげん', sub: '☀️セロトニンが ひつよう' },
  { value: 'help', icon: '🤲', label: 'May I help you?', sub: '🤝オキシトシンが ふえる' }
]

export const NPC = {
  harly: {
    name: 'ハーリー', cause: 'sleep', action: 'smile', mark: '💢',
    talk: [['harly', 'あー もう！ うるせー！ はなしかけんな！'], ['harly', 'ふわぁ…。きのう よなかまで スマホで「いいね」を 見《み》てたんだよ…']],
    causeHint: 'ハーリーの はなしを 思《おも》い出《だ》そう。よなかまで おきてたって…？',
    chain: [['🛌', 'ねぶそく'], ['😠', 'イライラ'], ['💥', 'きつい ことば']],
    actionHint: 'イライラに イライラで かえさない。まずは じぶんが ニコッと できるかな？',
    pre: [['sara', '（イライラが うつらないように、ごきげんで いよう！）'], ['yoshi', 'トゲトゲの ことばを タップして、お花《はな》に かえよう。☀️セロトニンを つかうよ。']],
    after: [['harly', '…わるかった。ねぶそくで イライラ してた。'], ['harly', 'おまえが ずっと ごきげん だったから、オレも おちついたぜ。'], ['yoshi', 'ごきげんは まわりにも うつるんだね。海外《かいがい》では、ごきげんは マナー なんだって。']],
    badge: 'gokigen'
  },
  ganjuu: {
    name: 'ガンジュー', cause: 'alone', action: 'help', mark: '😶',
    talk: [['ganjuu', '……。'], ['ganjuu', 'くだもの、ぜんぶ おとしちゃった。でも…だれにも たのめない…'], ['ganjuu', 'ひとりで いると、なんか みんなに「あっち いって！」って 言《い》いたく なる…']],
    causeHint: 'ガンジューは だれにも たのめなくて、ずっと ひとり…。',
    chain: [['🧎', 'ひとりぼっち'], ['😤', 'こうげきてき'], ['🚪', 'もっと ひとりに']],
    actionHint: 'こまって いるのに たのめない人《ひと》には、こちらから 声《こえ》を かけよう。',
    pre: [['sara', 'May I help you？ なにか てつだえる？'], ['ganjuu', '…いいの？ くだもの 5こ、ひろって ほしい…'], ['yoshi', 'あるいて くだものを あつめよう。🍍が 光《ひか》って いるよ。']],
    after: [['ganjuu', 'ありがとう…。てつだって もらうと、むねが あったかい。'], ['sara', 'オレも なんだか あったかい！'], ['yoshi', '🤝オキシトシンは、ひとりでは ふえない。人《ひと》に やさしく すると、じぶんも しあわせに なるんだよ。']],
    badge: 'help'
  },
  kagi: {
    name: 'カーギー', cause: 'stress', action: 'listen', mark: '💦',
    talk: [['kagi', 'どうしよう…。あしたの テスト、ぜんぜん じしんが ないの。'], ['kagi', 'あせって、なんども まちがえちゃう…。']],
    causeHint: 'テストの ことで、心《こころ》が ずっと ぎゅっと なって いるみたい。',
    chain: [['😓', 'ストレス'], ['🌀', 'あせる'], ['❌', 'はんだんミス']],
    actionHint: 'こたえを おしえるより、まず 気《き》もちを うけとめよう。',
    pre: [['yoshi', 'さいごまで きく。これだけで すくわれる 人《ひと》が いるよ。'], ['yoshi', 'カーギーの はなしに あう へんじを えらんでね。']],
    after: [['kagi', 'さいごまで きいて もらったら、あたまが すっきり！'], ['kagi', 'あ、ここ。さいごの 一歩《いっぽ》で まちがえてた！'], ['yoshi', 'きいて もらえた人《ひと》も、きいた人《ひと》も「やったー！」。🎯ドーパミンが ふえたね。']],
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
    ['yoshi', 'あわてない あわてない。人《ひと》が こまる こと。それが 人権《じんけん》の もんだい なんだよ。'],
    ['yoshi', 'からだ → 気《き》もち → かんがえ → こうどう → けっか。ドミノみたいに つながって いるの。'],
    ['yoshi', 'だから 人《ひと》を たすける 前《まえ》に、まず じぶんを ととのえよう。']
  ], startMorning)
}

// ===== 第1章：あさ =====
export function startMorning() {
  rt.pos = [...START]; rt.rotY = 0
  set({ scene: 'morning', night: true })
  say([
    ['narr', '第《だい》1章《しょう》　じぶんを ととのえる'],
    ['yoshi', 'もう よるだよ。まずは よく ねること。ふとんへ 行《い》って「ねる」を おしてね。'],
    ['yoshi', '左下《ひだりした》の まるを ゆびで うごかすと あるけるよ。']
  ])
}
export function actBed() {
  set({ fade: 'zzz' }); sfx('sleep')
  setTimeout(() => {
    set(s => ({ task: { ...s.task, sleep: true }, night: false, fade: null }))
    addG('sero', 20); toast('🛌 ぐっすり ねた！ ☀️+20')
    say([
      ['yoshi', 'おはよう！ ねむると、からだが ととのうよ。'],
      ['yoshi', 'つぎは 🪟まどを あけて 光《ひかり》を あびる（そとに 出《で》ても いいよ）・🍚ごはん・🏃ジャンプ5回《かい》。すきな じゅんばんで どうぞ。']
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
  if (n === 5) { addG('sero', 20); sfx('ok'); toast('🏃 からだを うごかした！ ☀️+20'); setTimeout(checkMorning, 600) }
}
export function actWindow() {
  if (get().win) return
  set({ win: true }); sfx('whoosh'); toast('🪟 まどを あけた！')
  setTimeout(() => { set(s => ({ task: { ...s.task, sun: 100 } })); addG('sero', 30); sunDone() }, 1100)
}
export function outsideSun() {
  set(s => ({ task: { ...s.task, sun: 100 } })); addG('sero', 30); sunDone()
}
export function actBask() {
  const s = get(); if (s.g.sero >= 100) return
  addG('sero', 25); sfx('ok'); toast('☀️ ひなたぼっこ… ☀️+25')
}
export function sunDone() { toast('☀️ あさの 光《ひかり》を あびた！'); sfx('ok'); setTimeout(checkMorning, 600) }
function checkMorning() {
  const s = get(); const t = s.task
  if (s.scene !== 'morning' || s.dialog) return
  if (t.sleep && t.sun >= 100 && t.food && t.jump >= 5) {
    say([
      ['yoshi', '☀️セロトニンが たまったね。こころと からだを リラックス させて くれる、しあわせの もとだよ。'],
      ['yoshi', 'からだが ととのったら、ドミノを おしてごらん。']
    ], () => { set({ scene: 'domino', sub: 'ready' }) })
  }
}
export function pushDomino() {
  set({ sub: 'fall' }); rt.dominoT0 = rt.clock; sfx('domino')
  setTimeout(() => {
    sfx('ok')
    say([
      ['yoshi', 'からだが ととのうと、気《き》もちも かんがえも、いい ほうへ たおれて いく。'],
      ['yoshi', 'ねぶそくだと イライラ。ひとりぼっちだと こうげきてき。ストレスだと はんだんミス。そういう ことも あるんだよ。']
    ], () => { set(s => ({ stars: { ...s.stars, c1: 3 } })); badge('asahi'); startTown() })
  }, 2600)
}

// ===== 第2章：まち =====
export function startTown() {
  rt.pos = [0, 0, 7]; rt.rotY = Math.PI
  set({ scene: 'town', sub: null })
  say([
    ['narr', '第《だい》2章《しょう》　まちの こまった'],
    ['yoshi', '島《しま》の 3人《にん》に こまった雲《ぐも》が 出《で》ているよ。ちかづいて はなして みよう。'],
    ['yoshi', 'たすけかたは 3つ。👂きく・😊ごきげん・🤲May I help you？'],
    ['yoshi', '☀️が へったら、ベンチで ひなたぼっこ すれば また ためられるよ。']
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
    type: 'chain', title: 'からだ → 気《き》もち の ドミノ', chain: n.chain,
    options: [{ value: 'next', icon: '👉', label: 'どう たすける？' }],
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
        ['yoshi', 'すごい！ 3つの 雲《くも》が はれたね。デイゴに つぼみが ついたよ。'],
        ['harly', 'でも オレの スマホの 中《なか》に、まだ ヘンな 雲《くも》が あるんだ…'],
        ['yoshi', 'ネットの 世界《せかい》にも、人《ひと》が こまる ことが あるのさ。行《い》って みよう。']
      ], startSNS)
    }
  })
}

// ===== 第3章：SNS =====
export function startSNS() {
  set({ scene: 'sns', sub: 'intro', overloaded: false })
  say([['narr', '第《だい》3章《しょう》　スマホの 中《なか》の かみなり雲《ぐも》']], () => ask({
    type: 'threats', title: 'ネットで おきる こまった こと',
    threats: [['💻', 'こじんじょうほうが もれる'], ['🔐', 'ランサムウェア（データを 人質《ひとじち》に とる）'], ['📱', 'ネットの わるぐち']],
    options: [{ value: 'go', icon: '👉', label: 'わかった' }],
    onPick: () => say([
      ['yoshi', 'ゆびで 左右《さゆう》に うごかして よけよう。'],
      ['yoshi', '💛ありがとうは あつめる。⚡わるぐち・🔗あやしい リンク・📍じゅうしょは よける！'],
      ['yoshi', '❤️いいねは うれしいけど、とりすぎ ちゅうい。「もっと もっと」に なると…？']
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
    ['yoshi', lost ? `まもれなかった ものも あったね。なくすのは お金《かね》だけじゃ ない。` : 'ぜんぶ まもれたね！ ネットで なくすのは、お金《かね》だけじゃ ない。'],
    ['yoshi', '🛡️あんしん・🤝しんらい・👑そんげん。人《ひと》が 大切《たいせつ》に して いる ものが きずつくんだ。'],
    ...(get().overloaded ? [['yoshi', '❤️いいねで「もっと もっと」に なったとき、うごきが ぎゃくに なったね。ドーパミンの とりすぎは、はんだんミスに つながるよ。']] : [])
  ], () => ask({
    title: 'サイバーはんざいは、人権《じんけん》の もんだい だと 思《おも》う？', sub: 'こたえは 1つじゃ ないよ。じゆうに えらんでね。',
    options: [{ value: 'o', icon: '⭕', label: 'そう 思《おも》う' }, { value: 'x', icon: '❌', label: 'ちがうと 思《おも》う' }],
    onPick: v => {
      set({ choice: null })
      say([
        ['yoshi', v === 'o' ? 'そうだね。' : 'そう 考《かんが》える 人《ひと》も いるね。はんざいの もんだい でも あるからね。'],
        ['yoshi', 'でも、人《ひと》が こまる もんだい だから、人権《じんけん》の もんだい でも ある、と 考《かんが》える ことも できるんだよ。'],
        ['harly', 'もう よなかまで いいね 見《み》るの、やめとくぜ…。ねむいし。']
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
    ['narr', '第《だい》4章《しょう》　おもいの 灰《はい》'],
    ['yoshi', 'むかしばなし「花《はな》さかじいさん」を 知《し》ってる？'],
    ['yoshi', 'やさしい おじいさんと、いじわるな おじいさん。2人《ふたり》とも おなじように 灰《はい》を まいたんだ。'],
    ['yoshi', 'まずは やさしい おじいさん。見《み》てて ごらん。']
  ], () => play('kind', 4600, () => say([
    ['narr', 'かれた 木《き》に 花《はな》が さいた！ とのさまに ほめられた。'],
    ['yoshi', 'つぎは いじわるな おじいさん。']
  ], () => play('mean', 4600, () => say([
    ['narr', '灰《はい》が とのさまの 目《め》に 入《はい》った！ ろうやに 入《い》れられて しまった。']
  ], askWhy)))))
}
function askWhy() {
  ask({
    title: 'おなじ ことを したのに、なぜ けっかが ちがうの？',
    options: [{ value: 'amount', icon: '⚖️', label: 'まいた 灰《はい》の りょう' }, { value: 'omoi', icon: '💭', label: '心《こころ》の 中《なか》の おもい' }, { value: 'luck', icon: '🎲', label: 'うんが わるかった' }],
    onPick: v => {
      if (v === 'omoi') {
        sfx('ok')
        ask({
          type: 'formula', title: 'こうどう ＋ おもい → けっか',
          sub: 'わたしたちは、こうどう だけを 見《み》て 人《ひと》を きめつけがち。でも けっかを きめるのは、こうどう だけじゃ ない。',
          options: [{ value: 'n', icon: '👉', label: 'つぎへ' }], onPick: askThoughtKind
        })
      } else { sfx('ng'); mistake('c4'); toast('2人《ふたり》は おなじように まいたよ。ちがうのは 心《こころ》の 中《なか》…', 2600) }
    }
  })
}
function askThoughtKind() {
  ask({
    title: 'やさしい おじいさんは、どんな おもい だったと 思《おも》う？', sub: 'せいかいは ないよ。じゆうに えらんでね。',
    options: [{ value: 1, icon: '🌸', label: 'みんなに よろこんで ほしい' }, { value: 2, icon: '🐶', label: 'ポチの ために' }, { value: 3, icon: '🙏', label: 'とのさまの やくに たちたい' }],
    onPick: askThoughtMean
  })
}
function askThoughtMean() {
  ask({
    title: 'いじわるな おじいさんは、どんな おもい だったと 思《おも》う？', sub: 'せいかいは ないよ。じゆうに えらんでね。',
    options: [{ value: 1, icon: '💰', label: 'ごほうびが ほしい' }, { value: 2, icon: '👀', label: 'みとめられたい' }, { value: 3, icon: '😤', label: 'まけたくない' }],
    onPick: () => {
      set({ choice: null })
      say([
        ['yoshi', 'いじわるな おじいさんは、さいしょから わるい人《ひと》 だったのかな？'],
        ['yoshi', 'お金《かね》が ほしかった。みとめられたかった。しかえし したかった。ネットで わるい ことを する 人《ひと》も、そうかも しれない。'],
        ['yoshi', 'おもいは とつぜん うまれない。ねぶそく・ひとりぼっち・ストレスから、ドミノが たおれて いくんだ。'],
        ['yoshi', 'さあ、こんどは サラバンジの ばん。みんなを たすけて あつめた ハートが、灰《はい》に なったよ。デイゴの 前《まえ》へ。']
      ], askMine)
    }
  })
}
function askMine() {
  rt.pos = [0, 0, 1.2]; rt.rotY = Math.PI
  set({ sub: 'mineReady' })
  ask({
    title: 'どんな おもいで 灰《はい》を まく？',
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
          ['yoshi', v === 'praise' ? 'ほめられたい 気《き》もちも わかるよ。でも それだけだと、目《め》は じぶんに しか むかないね。' : '「もっと もっと」は ドーパミンの とりすぎ。とまらなく なっちゃうよ。'],
          ['yoshi', 'もういちど。だれの ために まくのか 考《かんが》えて みよう。']
        ], askMine))
      }
    }
  })
}

// ===== エンディング =====
function startEnding() {
  rt.pos = [0, 0, 1.5]; rt.rotY = 0
  say([
    ['yoshi', 'デイゴが まんかいに なったよ！ 島《しま》じゅうの こまった雲《ぐも》が はれた。'],
    ['kagi', 'きれい…。'], ['ganjuu', 'みんなで 見《み》ると、もっと きれい。'], ['harly', 'オレたち、やるじゃん！'],
    ['yoshi', '人権《じんけん》って、むずかしい ことじゃ ない。じぶんを 大切《たいせつ》に。そして あいても 大切《たいせつ》に。'],
    ['yoshi', 'がっこうの まなびも、じぶんと 人《ひと》を まもる「ぼうぐ」に なるよ。'],
    ['yoshi', 'へいわは とおい 国《くに》だけで つくる ものじゃ ない。きょうしつ・いえ・SNSでも つくれるんだ。']
  ], () => {
    set({ sub: 'future' })
    say([['narr', '10年後《ねんご》の 沖縄《おきなわ》。'], ['yoshi', 'デイゴの 花《はな》が、島《しま》じゅうに ふえて いる。みんなが 助《たす》け合《あ》った からさ。']], () => ask({
      title: 'みらいの 沖縄《おきなわ》で、あなたは だれを たすけたい？',
      options: [{ value: 'family', icon: '👪', label: 'かぞく' }, { value: 'friend', icon: '🧑‍🤝‍🧑', label: 'ともだち' }, { value: 'elder', icon: '👵', label: 'ちいきの おとしより' }, { value: 'new', icon: '🌏', label: 'まだ あった ことの ない 人《ひと》' }],
      onPick: v => {
        set({ choice: null, future: v })
        say([['yoshi', 'その 気《き》もちが、沖縄《おきなわ》の みらいを つくるよ。ゆいまーる だね。']], () => ask({
          title: 'あしたから できる、小《ちい》さな へいわ活動《かつどう》を 1つ えらぼう',
          options: PROMISES,
          onPick: p => { set({ choice: null, promise: p, scene: 'result', sub: null }); sfx('badge') }
        }))
      }
    }))
  })
}
export const PROMISES = [
  { value: 'kiku', icon: '👂', label: 'さいごまで きく' },
  { value: 'gokigen', icon: '😊', label: 'ごきげんで いる' },
  { value: 'help', icon: '🤲', label: 'May I help you？' },
  { value: 'sun', icon: '☀️', label: 'あさの 光《ひかり》を あびる' },
  { value: 'sleep', icon: '🛌', label: 'しっかり ねる' },
  { value: 'kind', icon: '💝', label: 'しんせつに する' },
  { value: 'try', icon: '🎯', label: 'ちょうせん する' }
]
