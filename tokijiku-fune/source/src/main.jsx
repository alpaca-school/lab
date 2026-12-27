import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { R } from './Ruby.jsx'
import Scene from './Scene.jsx'
import Pack from './Pack.jsx'
import Sea from './Sea.jsx'
import Stars from './Stars.jsx'
import Play from './Play.jsx'
import Home from './Home.jsx'
import Grow from './Grow.jsx'
import { Btn } from './ui.jsx'
import { TitleArt } from './icons.jsx'
import { CHAPTERS, STEPS } from './story.js'
import { unlock, setMuted, sfx } from './sound.js'
import './style.css'

const PLAYS = { pack: Pack, sea: Sea, stars: Stars, play: Play, home: Home, grow: Grow }
const GIVE = [
  ['oba', 'おばぁ', 'シズおばぁ「いい {香|かお}り。いっしょに {食|た}べる {時間|じかん}が、{一番|いちばん}の ごちそうさ。」'],
  ['tomo', '{友達|ともだち}', '{友達|ともだち}「わあ、ありがとう！ {今度|こんど}は いっしょに {育|そだ}てようね。」'],
  ['senzo', 'ご{先祖|せんぞ}さま', 'そっと おそなえした。「いつも {見|み}ていてくれて、ありがとう。」']
]
const HELP = {
  scene: ['「{次|つぎ}へ」を おすと、お{話|はなし}が {進|すす}むよ。', '◀ を おすと、{前|まえ}の {文|ぶん}を もう {一度|いちど} {読|よ}めるよ。', '🏠 で やめても だいじょうぶ。「{続|つづ}きから」で もどれるよ。'],
  pack: ['{旅|たび}で {使|つか}う {物|もの}を 4つ {選|えら}ぼう。', 'まちがえても だいじょうぶ。わけを {教|おし}えるよ。'],
  sea: ['◀ ▶ で {船|ふね}を {動|うご}かすよ。', '{光|ひかり}を 10{個分|こぶん} {集|あつ}めると {進|すす}めるよ。', '{続|つづ}けて {取|と}ると {速|はや}くなるよ。', '{波|なみ}に {当|あ}たらないと {星|ほし}が {多|おお}いよ。'],
  stars: ['「{時間|じかん}を {進|すす}める」を 2{回|かい} おそう。', '{動|うご}いた {星|ほし}には {線|せん}が つくよ。', '{線|せん}が ない {星|ほし}を {選|えら}ぼう。まちがえても もう {一度|いちど} {選|えら}べるよ。'],
  play: ['「{次|つぎ}の {季節|きせつ}へ」を おすと、{表|ひょう}が うまるよ。', '{全部|ぜんぶ} うまったら、いつも {実|み}が ある {木|き}を {選|えら}ぼう。', 'まちがえても、もう {一度|いちど} {選|えら}べるよ。'],
  home: ['{何|なに}に こまって いるか {見|み}てみよう。', '{役|やく}に {立|た}つ {物|もの}を {選|えら}んで、3{回|かい} おそう。', 'まちがえても だいじょうぶ。ヒントが {出|で}るよ。'],
  grow: ['{丸|まる}が {緑|みどり}の ところに {来|き}たら、ボタンを おそう。', '{外|はず}れても だいじょうぶ。{緑|みどり}が {広|ひろ}くなるよ。'],
  give: ['{実|み}を {分|わ}けたい {人|ひと}を {選|えら}ぼう。', 'どれを {選|えら}んでも {正解|せいかい}だよ。']
}
const BADGES = [['pack', '{旅|たび}の {準備|じゅんび}'], ['sea', '{海|うみ}の {旅人|たびびと}'], ['stars', '{星|ほし}を {読|よ}む {人|ひと}'], ['play', '{季節|きせつ}{博士|はかせ}'], ['home', '{実|み}を {守|まも}る {人|ひと}'], ['grow', '{育|そだ}て{名人|めいじん}'], ['give', '{分|わ}ける {心|こころ}']]
const CARDS = [
  ['pack', '📜', '{昔|むかし}の {本|ほん}', '『{日本書紀|にほんしょき}』は、1300{年|ねん}ほど {前|まえ}に できた {本|ほん}。{田道間守|たじまもり}の お{話|はなし}が のって いるよ。'],
  ['pack', '👤', '{田道間守|たじまもり}', '{昔話|むかしばなし}で、いつも {香|かお}る {実|み}を {持|も}ち{帰|かえ}った {人|ひと}。'],
  ['sea', '🌊', 'とこよの{国|くに}', '{昔話|むかしばなし}に {出|で}てくる、{海|うみ}の {向|む}こうの {遠|とお}い {国|くに}。'],
  ['sea', '🐚', 'ニライカナイ', '{沖縄|おきなわ}で {海|うみ}の {向|む}こうに あると {考|かんが}えられて きた {所|ところ}。とこよの{国|くに}に {似|に}た {考|かんが}え{方|かた}だよ。'],
  ['stars', '⭐', '{北|きた}の {星|ほし}', '{北極星|ほっきょくせい}と いう {星|ほし}。ほとんど {動|うご}かないから、{北|きた}の {目印|めじるし}に なるよ。'],
  ['stars', '⛵', 'ニヌファブシ', '{沖縄|おきなわ}の {言葉|ことば}で {北極星|ほっきょくせい}の こと。{夜|よる}の {船|ふね}が {目印|めじるし}に したと {伝|つた}えられて いるよ。'],
  ['play', '🌼', 'たちばなの {花|はな}', '{夏|なつ}の {初|はじ}めごろに さく、{白|しろ}くて いい {香|かお}りの {花|はな}。'],
  ['play', '🍊', 'たちばなの {実|み}', '{冬|ふゆ}に {黄色|きいろ}く なる {小|ちい}さな {実|み}。とても すっぱいよ。'],
  ['home', '⏳', '10{年|ねん}の {旅|たび}', '{昔|むかし}の {本|ほん}には、{行|い}って {帰|かえ}るのに 10{年|ねん} かかったと {書|か}かれて いるよ。'],
  ['home', '🌱', '{種|たね}', '{実|み}の {中|なか}には {種|たね}が あるよ。{種|たね}から {芽|め}が {出|で}て、{次|つぎ}の {木|き}に {育|そだ}つよ。'],
  ['grow', '🌺', 'シークヮーサー', 'たちばなと {同|おな}じように、{沖縄|おきなわ}の ミカンを {先祖|せんぞ}に {持|も}つと {考|かんが}えられて いるよ。'],
  ['give', '🍡', 'おかしの {神|かみ}さま', '{田道間守|たじまもり}は、{兵庫県|ひょうごけん}の {神社|じんじゃ}で、おかしの {神|かみ}さまと して {大切|たいせつ}に されて いるよ。']
]
const SRC = [
  ['「{日本書紀|にほんしょき}」「{古事記|こじき}」の {原文|げんぶん}（ヤマトコトバ{学会|がっかい}）', 'https://yamatokotoba-gakkai.org/%E3%82%BF%E3%83%82%E3%83%9E%E3%83%A2%E3%83%AA%E3%81%AE%E3%80%8C%E9%9D%9E%E6%99%82%E9%A6%99%E8%8F%93%EF%BC%88%E3%81%A8%E3%81%8D%E3%81%98%E3%81%8F%E3%81%AE%E3%81%8B%E3%81%8F%E3%81%AE%E3%81%93%E3%81%AE/'],
  ['{北極星|ほっきょくせい}と さいさ（{国立天文台|こくりつてんもんだい}）', 'https://eco.mtk.nao.ac.jp/koyomi/wiki/BAD0BAB9.html'],
  ['ニヌファブシの {調|しら}べ（{大阪市立科学館|おおさかしりつかがくかん}）', 'https://www.sci-museum.jp/wp-content/uploads/2025/08/p011.pdf'],
  ['おかしの {神|かみ}さま（{兵庫県|ひょうごけん} とよおか{市|し}）', 'https://www.city.toyooka.lg.jp/_res/projects/default_project/_page_/001/032/884/20250303-3.pdf'],
  ['コトバンク「ニライカナイ」', 'https://kotobank.jp/word/%E3%83%8B%E3%83%A9%E3%82%A4%E3%82%AB%E3%83%8A%E3%82%A4-593469'],
  ['{愛媛県|えひめけん}レッドデータブック「タチバナ」', 'https://www.pref.ehime.jp/reddatabook2014/detail/09_04_005560_3.html'],
  ['OISTの {研究|けんきゅう}（{英語|えいご}）', 'https://www.oist.jp/news-center/news/2021/7/26/juicy-past-favorite-okinawan-fruit-revealed']
]
// 保存は この 端末の 中だけ。前の版とは 別の 名前
const KEY = 'tokijiku-fune-opus:v1'
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === 'object' ? { best: {}, now: {}, pos: 0, top: 0, ...v } : { best: {}, now: {}, pos: 0, top: 0 } } catch { return { best: {}, now: {}, pos: 0, top: 0 } } }
const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch {} }

const Stars3 = ({ n }) => <span className="stars" role="img" aria-label={`星 ${n}こ`}>{'★'.repeat(n)}{'☆'.repeat(3 - n)}</span>
function Help({ lines, close, title = '{遊|あそ}び{方|かた}' }) {
  return <div className="modal" role="dialog" aria-modal="true" aria-label="せつめい" onClick={e => e.target === e.currentTarget && close()}>
    <div className="box"><h2><R t={title} /></h2><div className="body">{lines.map(l => <p key={l}><R t={l} /></p>)}</div><Btn t="とじる" onClick={close} /></div>
  </div>
}
function Page({ title, children, nav, final, tools }) {
  const sc = useRef(null)
  const [more, setMore] = useState(false)
  const check = () => { const e = sc.current; if (e) setMore(e.scrollHeight - e.clientHeight - e.scrollTop > 4) }
  useEffect(() => { check(); const ro = new ResizeObserver(check); ro.observe(sc.current); if (sc.current.firstChild) ro.observe(sc.current.firstChild); return () => ro.disconnect() })
  return <section className="screen read">
    <div className="top">{tools}</div>
    <div className="scroll" ref={sc} onScroll={check}><article className="card"><h2><R t={title} /></h2>{children}{final && <nav className="nav final">{nav}</nav>}</article></div>
    {more && <button type="button" className="more" onClick={() => sc.current.scrollBy({ top: sc.current.clientHeight * .7, behavior: 'smooth' })}><R t="▼ {下|した}に {続|つづ}きが あるよ" /></button>}
    {!final && <nav className="nav">{nav}</nav>}
  </section>
}
const P = ({ t }) => <p><R t={t} /></p>
const UL = ({ list }) => <ul>{list.map(l => <li key={l}><R t={l} /></li>)}</ul>

const TRUTH = [
  ['{昔|むかし}の {本|ほん}の お{話|はなし}', <>
    <P t="1300{年|ねん}ほど {前|まえ}の {本|ほん}『{日本書紀|にほんしょき}』には、こう {書|か}かれて います。" />
    <UL list={['{天|てん}のうが、{田道間守|たじまもり}を とこよの{国|くに}へ {行|い}かせた。', '10{年|ねん} かかって {実|み}を {持|も}って {帰|かえ}ると、{天|てん}のうは {前|まえ}の {年|とし}に なくなって いた。', '{田道間守|たじまもり}は お{墓|はか}で {泣|な}き、なくなって しまった。']} />
    <p className="note"><R t="とても {悲|かな}しい お{話|はなし}なので、この ゲームでは {終|お}わりを {変|か}えました。{悲|かな}しい {時|とき}は、{近|ちか}くの {人|ひと}に {話|はな}してね。" /></p></>],
  ['ゲームの {作|つく}り{話|ばなし}', <>
    <P t="{次|つぎ}の ところは、この ゲームで {考|かんが}えた {作|つく}り{話|ばなし}です。" />
    <UL list={['コハルと ホノカ、{笛|ふえ}の {約束|やくそく}', 'サラバンジとの {旅|たび}、あらし、{星|ほし}さがし', '2{本|ほん}の {木|き}を {比|くら}べる ところ', '{種|たね}を {植|う}えた {庭|にわ}と、{沖縄|おきなわ}の {村|むら}']} />
    <p className="note"><R t="{田道間守|たじまもり}が {沖縄|おきなわ}に {来|き}たという お{話|はなし}では ありません。" /></p></>],
  ['{本当|ほんとう}の たちばな', <>
    <P t="たちばなは、{夏|なつ}の {初|はじ}めごろに {白|しろ}い {花|はな}が さき、{冬|ふゆ}に {黄色|きいろ}い {実|み}が なります。{実|み}は とても すっぱいです。" />
    <P t="「{不老不死|ふろうふし}の {実|み}」という {言|い}い{伝|つた}えも あります。でも、{本当|ほんとう}に {不老不死|ふろうふし}に なる {食|た}べ{物|もの}は ありません。" />
    <p className="note"><R t="{知|し}らない {木|き}の {実|み}は、{口|くち}に {入|い}れないでね。" /></p></>],
  ['{星|ほし}と {沖縄|おきなわ}の ミカン', <>
    <P t="⭐ {北|きた}の {空|そら}の {北極星|ほっきょくせい}は、ほとんど {動|うご}きません。{沖縄|おきなわ}では ニヌファブシと よび、{夜|よる}の {船|ふね}の {目印|めじるし}に したと {伝|つた}えられて います。" />
    <P t="🌺 シークヮーサーと たちばなは、どちらも {沖縄|おきなわ}の ミカンを {先祖|せんぞ}に {持|も}つと {考|かんが}えられて います。" /></>]
]

function App() {
  const [screen, go] = useState('title')
  const [step, setStep] = useState(0)
  const [muted, setM] = useState(false)
  const [run, setRun] = useState(0)
  const [give, setGive] = useState(null)
  const [data, setData] = useState(load)
  const [help, setHelp] = useState(false)
  const [card, setCard] = useState(null)
  const root = useRef(null), back = useRef('title')
  const keep = f => setData(o => { const v = { ...o, ...f(o) }; save(v); return v })
  useEffect(() => {
    const vv = window.visualViewport
    const sync = () => { if (vv && Math.abs(vv.scale - 1) > .01) return; document.documentElement.style.setProperty('--app-height', Math.round(vv ? vv.height : innerHeight) + 'px') }
    sync(); addEventListener('resize', sync); vv?.addEventListener('resize', sync)
    return () => { removeEventListener('resize', sync); vv?.removeEventListener('resize', sync) }
  }, [])
  useEffect(() => { root.current?.querySelector('.scroll')?.scrollTo(0, 0) }, [screen])
  useEffect(() => { if (screen === 'title' || screen === 'prize') back.current = screen }, [screen])
  const sound = <button type="button" className="icon" aria-pressed={muted} aria-label={muted ? '音を オンにする' : '音を オフにする'} onClick={() => { unlock(); setMuted(!muted); setM(!muted) }}>{muted ? '🔇' : '🔊'}</button>
  const tools = <><button type="button" className="icon" aria-label="あそびかた" onClick={() => setHelp(true)}>❓</button>{sound}</>
  const play = n => { unlock(); setRun(r => r + 1); setStep(n); go('step'); keep(o => ({ pos: n, top: Math.max(o.top, n) })) }
  const start = () => { setGive(null); keep(() => ({ now: {} })); play(0) }
  const award = (k, n) => keep(o => ({ now: { ...o.now, [k]: n }, best: { ...o.best, [k]: Math.max(n, o.best[k] || 0) } }))
  const [kind, id, chapter] = STEPS[step]
  const home = () => go('title')
  const Game = PLAYS[id]
  const total = BADGES.reduce((s, [k]) => s + (data.now[k] || 0), 0)
  const helpLines = screen === 'step' ? HELP[id] || HELP.scene : null
  const doneAll = () => { keep(() => ({ pos: 0 })); go('truth0') }
  return <main className="app" ref={root}>
    <div className="stage" inert={(help || card) ? '' : undefined}>
    {screen === 'title' && <section className="screen title">
      <div className="corner">{sound}</div>
      <p className="eyebrow"><R t="アルパカすく〜るラボ・{開発中|かいはつちゅう}" /></p>
      <h1>ときじくの ふね</h1>
      <TitleArt />
      {data.pos > 0
        ? <><button type="button" className="btn primary wide cont" onClick={() => play(data.pos)}><span><R t="{続|つづ}きから ▶" /><small><R t={`${STEPS[data.pos][2] + 1}{話|わ} ${CHAPTERS[STEPS[data.pos][2]]}`} /></small></span></button>
          <Btn kind="secondary wide" t="{始|はじ}めから" onClick={() => { unlock(); go('intro') }} /></>
        : <Btn kind="primary wide" t="{始|はじ}める" onClick={() => { unlock(); go('intro') }} />}
      <div className="two wide2">
        <Btn kind="secondary" t="🗺️ {話|はなし}を {選|えら}ぶ" onClick={() => go('map')} />
        <Btn kind="secondary" t="📖 {図|ず}かん" onClick={() => go('zukan')} />
      </div>
      <Btn kind="secondary wide" t="👪 {大人|おとな}の{方|かた}へ" onClick={() => go('adult')} />
      <a className="btn secondary lab-back" href="https://lab.alpaca-school.okinawa/"><R t="← ラボ{一|いち}らん" /></a>
    </section>}
    {screen === 'intro' && <Page title="📖 このゲームの お{話|はなし}" tools={sound} nav={<><Btn kind="secondary" onClick={home}>◀ もどる</Btn><Btn t="{始|はじ}める ▶" onClick={start} /></>}>
      <P t="{大|だい}すきな {人|ひと}に、とどけたい {物|もの}は ある？" />
      <P t="いつも {香|かお}る ふしぎな {実|み}を さがして、{海|うみ}の {向|む}こうへ {旅|たび}を する お{話|はなし}です。" />
      <ol><li><R t="お{話|はなし}を {読|よ}んで {進|すす}む（{全部|ぜんぶ}で 5{話|わ}）" /></li><li><R t="{間|あいだ}に ある 6つの {遊|あそ}びを する" /></li><li><R t="{最後|さいご}に、{実|み}を {分|わ}ける {人|ひと}を {選|えら}ぶ" /></li></ol>
      <P t="まちがえても だいじょうぶ。{休|やす}んでも、{続|つづ}きから {遊|あそ}べるよ。" />
    </Page>}
    {screen === 'map' && <Page title="🗺️ {話|はなし}を {選|えら}ぶ" tools={sound} nav={<Btn kind="secondary" onClick={home}>◀ もどる</Btn>}>
      <div className="choices">{CHAPTERS.map((c, i) => { const first = STEPS.findIndex(s => s[2] === i), open = data.top >= first; return <Btn key={c} kind="secondary" disabled={!open} t={open ? `${i + 1}{話|わ} ${c}` : `${i + 1}{話|わ} 🔒 まだ`} onClick={() => { setGive(null); play(first) }} /> })}</div>
      <P t="{読|よ}んだ {話|はなし}は、ここから もう {一度|いちど} {遊|あそ}べるよ。" />
    </Page>}
    {screen === 'adult' && <Page title="👪 {大人|おとな}の{方|かた}へ" tools={sound} nav={<Btn onClick={home}>◀ もどる</Btn>}>
      <h3><R t="{昔|むかし}の {本|ほん}に ある こと" /></h3>
      <P t="『{日本書紀|にほんしょき}』では、すいにん{天|てん}のうが {田道間守|たじまもり}を とこよの{国|くに}へ {行|い}かせ、{往復|おうふく}に 10{年|ねん} かかります。{帰|かえ}ると {天|てん}のうは {前|まえ}の {年|とし}に なくなって おり、{田道間守|たじまもり}も お{墓|はか}で {泣|な}いて なくなったと {書|か}かれて います。" />
      <P t="『{古事記|こじき}』では、{実|み}の {半分|はんぶん}を おきさきに、{半分|はんぶん}を お{墓|はか}に おそなえします。" />
      <h3><R t="この ゲームの {作|つく}り{話|ばなし}" /></h3>
      <P t="せりふ、コハルと ホノカ、サラバンジとの {旅|たび}、{冬|ふゆ}の {庭|にわ}の {願|ねが}い、{荷物|にもつ}、あらし、{星|ほし}さがし、2{本|ほん}の {木|き}、{帰|かえ}り{道|みち}の {手入|てい}れ、{種|たね}を {植|う}えた {庭|にわ}、{沖縄|おきなわ}の {村|むら}は {作|つく}り{話|ばなし}です。{田道間守|たじまもり}が {沖縄|おきなわ}に {来|き}たという {話|はなし}では ありません。" />
      <P t="{星|ほし}さがしは {今|いま}の {北極星|ほっきょくせい}を もとに しました。{大昔|おおむかし}は、{今|いま}の {北極星|ほっきょくせい}は {真北|まきた}から はなれて いました。{星|ほし}の {色|いろ}も ゲーム{用|よう}です。" />
      <h3><R t="{死|し}の あつかい" /></h3>
      <P t="お{話|はなし}の {中|なか}では、{田道間守|たじまもり}は {仲間|なかま}と いっしょに {生|い}きて いきます。{元|もと}の {話|はなし}での {死|し}は「{本当|ほんとう}の お{話|はなし}」で {短|みじか}く {伝|つた}えます。{身近|みぢか}な {人|ひと}を なくした {子|こ}には、{先|さき}に {読|よ}んで、{無理|むり}に {進|すす}めないで ください。" />
      <h3><R t="{学|まな}べること・{声|こえ}かけの {例|れい}" /></h3>
      <P t="{理科|りか}（{植物|しょくぶつ}の 1{年|ねん}、{北|きた}の {星|ほし}の {動|うご}き）、{昔話|むかしばなし}と {地|ち}いき。" />
      <P t="「2{本|ほん}の {木|き}は、どこが ちがった？」「だれに {分|わ}けた？ どうして？」" />
      <P t="{短|みじか}い {指示|しじ}で {進|すす}みたい {子|こ}に {向|む}けて {作|つく}りました。5{話|わ}に {分|わ}かれ、とちゅうで {休|やす}めます。{読|よ}むのが {苦手|にがて}な {子|こ}は、いっしょに {読|よ}んで ください。{記録|きろく}は この {機械|きかい}の {中|なか}だけに {残|のこ}ります。" />
    </Page>}
    {screen === 'step' && kind === 'scene' && <Scene key={run + id} id={id} chapter={chapter} done={() => play(step + 1)} home={home} tools={tools} />}
    {screen === 'step' && kind === 'game' && <Game key={run + id} chapter={chapter} shuffle={!!data.best.give} done={n => { award(id, n); play(step + 1) }} home={home} tools={tools} />}
    {screen === 'step' && kind === 'give' && <Page title="だれに {分|わ}ける？" tools={tools} nav={<><Btn kind="secondary" onClick={() => play(step - 1)}>◀ もどる</Btn><Btn t="{本当|ほんとう}の お{話|はなし} ▶" disabled={!give} onClick={doneAll} /></>}>
      <P t="{村|むら}で {育|そだ}てた {香|かお}る {実|み}。{最初|さいしょ}に、だれに あげる？" />
      <div className="choices">{GIVE.map(([k, label]) => <Btn key={k} t={label} kind={give === k ? 'primary' : 'secondary'} aria-pressed={give === k} onClick={() => { setGive(k); award('give', 3); sfx.win() }} />)}</div>
      {give && <p className="said" aria-live="polite"><R t={GIVE.find(g => g[0] === give)[2]} /></p>}
    </Page>}
    {TRUTH.map(([t, body], i) => screen === 'truth' + i && <Page key={i} title={`{本当|ほんとう}の お{話|はなし} ${i + 1} / 4`} tools={sound} nav={<><Btn kind="secondary" onClick={() => i ? go('truth' + (i - 1)) : play(STEPS.length - 1)}>◀ もどる</Btn><Btn t={i < 3 ? '{次|つぎ}へ ▶' : 'ごほうび ▶'} onClick={() => { if (i < 3) return go('truth' + (i + 1)); sfx.win(); go('prize') }} /></>}>
      <h3><R t={t} /></h3>{body}
    </Page>)}
    {screen === 'prize' && <Page title={`ごほうび ★ ${total} / 21`} tools={sound} nav={<><Btn t="もう {一度|いちど}" onClick={start} /><Btn kind="secondary" t="{出典|しゅってん} ▶" onClick={() => go('src')} /></>}>
      <P t="{長|なが}い {旅|たび}を、{最後|さいご}まで {進|すす}めたね！" />
      <Btn kind="secondary" t="📖 {図|ず}かんを {見|み}る" onClick={() => go('zukan')} />
      <ul className="badges">{BADGES.map(([k, n]) => <li key={k}><R t={n} /><Stars3 n={data.now[k] || 0} /></li>)}</ul>
      <P t="いつまでも {残|のこ}したい うれしいことは、{何|なに}？" />
    </Page>}
    {screen === 'zukan' && <Page title={`{図|ず}かん ${CARDS.filter(c => data.best[c[0]]).length} / ${CARDS.length}`} tools={sound} nav={<><Btn kind="secondary" onClick={() => go(back.current)}>◀ もどる</Btn><Btn kind="secondary" aria-label="タイトルへ もどる" onClick={home}>🏠</Btn></>}>
      <div className="cards">{CARDS.map(([k, icon, n]) => <button type="button" key={n} className="zcard" disabled={!data.best[k]} onClick={() => setCard(n)}><span aria-hidden="true">{data.best[k] ? icon : '❓'}</span><span><R t={data.best[k] ? n : 'まだ'} /></span></button>)}</div>
    </Page>}
    {['src', 'src2'].map((n, i) => screen === n && <Page key={n} title={`{出典|しゅってん} ${i + 1} / 2`} tools={sound} nav={<><Btn kind="secondary" onClick={() => go(i ? 'src' : 'prize')}>◀ もどる</Btn>{i ? <Btn kind="secondary" aria-label="タイトルへ もどる" onClick={home}>🏠</Btn> : <Btn kind="secondary" t="{次|つぎ}へ ▶" onClick={() => go('src2')} />}</>}>
      <div className="src"><ul>{SRC.slice(i * 4, i * 4 + 4).map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer"><R t={t} /></a></li>)}</ul>{i === 1 && <p><R t="「{不老不死|ふろうふし}」は {言|い}い{伝|つた}えで、1ページめの {原文|げんぶん}には {出|で}てきません。" /></p>}</div>
    </Page>)}
    </div>
    {help && helpLines && <Help lines={helpLines} close={() => setHelp(false)} />}
    {card && <Help title={card} lines={[CARDS.find(c => c[2] === card)[3]]} close={() => setCard(null)} />}
  </main>
}
createRoot(document.getElementById('root')).render(<App />)
