import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { R } from './text.jsx'
import { createGame } from './game.js'
import { STAGES } from './stages.js'
import { startMusic, setMuted, setParts, setSpeed, pauseMusic, SONGS } from './music.js'
import shizu from './shizu.svg'

const SONG = 'https://www.youtube.com/watch?v=_0vbvkBnFoc'
const LINK = { target: '_blank', rel: 'noopener noreferrer' }
const Face = () => <img className="face" alt="シズおばぁ" src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(shizu)} />

function Page({ children, nav }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.scrollTop = 0 })
  const [more, setMore] = useState(false)
  const check = () => { const e = ref.current; setMore(e.scrollHeight - e.scrollTop - e.clientHeight > 2) }
  useEffect(check)
  return <section className="page"><div className="scroll" ref={ref} onScroll={check}><article className="card">{children}</article></div>{more && <button type="button" className="more" onClick={() => ref.current.scrollBy({ top: ref.current.clientHeight * 0.7, behavior: 'smooth' })}>▼ つづき</button>}{nav && <nav className="nav">{nav}</nav>}</section>
}
const Btn = ({ children, sub, ...p }) => <button type="button" className={'btn' + (sub ? ' sub' : '')} {...p}>{children}</button>

function Play({ stage, free, muted, toggle, home, next }) {
  const cv = useRef(null), game = useRef(null)
  const [say, setSay] = useState(''), [stars, setStars] = useState(0)
  const [concert, setConcert] = useState(free), [slow, setSlow] = useState(false), [song, setSong] = useState(stage)
  useEffect(() => {
    setSpeed(1)
    const g = createGame(cv.current, stage, free, { say: setSay, progress: () => {}, stars: setStars, concert: () => setConcert(true) })
    game.current = g; window.__game = g
    return () => { g.destroy(); setSpeed(1) }
  }, [])
  const s = STAGES[stage]
  return <section className="play">
    <header className="hud">
      <button type="button" className="icon" onClick={home} aria-label="タイトルにもどる">🏠</button>
      <div className="where"><b>♪ <R t={SONGS[song].name} /></b><span><R t={free ? 'えんそう{会|かい}' : s.name} />　{free ? <R t={SONGS[song].by} /> : <>{stage + 1}/3　★ {stars}/3</>}</span></div>
      <button type="button" className="icon" onClick={toggle} aria-label={muted ? '音をオンにする' : '音をオフにする'}>{muted ? '🔇' : '🔊'}</button>
    </header>
    <canvas ref={cv} aria-label="指で光をつなぐ あそび場" />
    <footer>
      <div className="talk"><Face /><p aria-live="polite"><R t={say} /></p>{!concert && <button type="button" className="hint" onClick={() => game.current.hint()}>💡<span>ヒント</span></button>}</div>
      {free && <div className="songs">{SONGS.map((x, i) => <button type="button" key={i} aria-pressed={song === i} onClick={() => { game.current.song(i); setSong(i) }}><R t={x.name} /></button>)}</div>}
      {concert && <div className="acts">
        <Btn sub aria-pressed={slow} onClick={() => { setSpeed(slow ? 1 : 0.7); setSlow(!slow) }}>{slow ? '🐇 ふつうに' : '🐢 ゆっくり'}</Btn>
        {!free && <Btn onClick={next}>{stage < 2 ? <><R t="つぎの{曲|きょく}" /> ▶</> : <><R t="ほんとうの{話|はなし}" /> ▶</>}</Btn>}
      </div>}
    </footer>
  </section>
}

function App() {
  const [screen, setScreen] = useState('title'), [stage, setStage] = useState(0), [muted, setM] = useState(false), [free, setFree] = useState(false)
  const toggle = () => { setMuted(!muted); setM(!muted) }
  useEffect(() => {
    const f = () => pauseMusic(document.hidden)
    document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f)
  }, [])
  const go = s => { if (s !== 'play') setParts([]); setScreen(s) }
  const play = (i, f = false) => { startMusic(); setFree(f); setStage(i); setScreen('play') }

  if (screen === 'title') return <section className="title">
    <div className="stars" aria-hidden="true">✦　　　✧<br />　　✧　　　✦</div>
    <p className="eyebrow"><R t="ためしに あそぶ{版|ばん}" /></p>
    <h1><span>ほしあかり</span><span><R t="{合唱団|がっしょうだん}" /></span></h1>
    <p className="tag"><R t="ねがえば、はじまる" /></p>
    <Face />
    <div className="menu">
      <Btn onClick={() => { startMusic(); go('story') }}>はじめる ▶</Btn>
      <Btn sub onClick={() => go('adult')}>👪 おとなの{'\u200b'}<R t="{方|かた}へ" /></Btn>
    </div>
    <a className="lab-back-link" href="https://lab.alpaca-school.okinawa/">← 🔬 ラボいちらん</a>
    <button type="button" className="icon corner" onClick={toggle} aria-label={muted ? '音をオンにする' : '音をオフにする'}>{muted ? '🔇' : '🔊'}</button>
  </section>

  if (screen === 'story') return <Page nav={<><Btn sub onClick={() => go('title')}>◀ もどる</Btn><Btn onClick={() => play(0)}>あそぶ ▶</Btn></>}>
    <h2><R t="📖 このゲームの お{話|はなし}" /></h2>
    <p><R t="しずかな {夜|よる}の {島|しま}。みんな ねむっていて、{歌|うた}が きこえません。" /></p>
    <ol>
      <li><R t="{光|ひかり}を {指|ゆび}で なぞって、{友|とも}だちに つなぐ" /></li>
      <li><R t="{友|とも}だちが おきるたび、{楽器|がっき}の {音|おと}が ふえる" /></li>
      <li><R t="そろったら、タップして {音|おと}を くらべる" /></li>
    </ol>
    <p><R t="まちがいは ないよ。すきなように {聞|き}いてね。" /></p>
  </Page>

  if (screen === 'play') return <Play key={`${stage}-${free}`} stage={stage} free={free} muted={muted} toggle={toggle} home={() => go('title')}
    next={() => stage < 2 ? play(stage + 1) : go('truth1')} />

  if (screen === 'truth1') return <Page nav={<><Btn sub onClick={() => play(2, true)}>◀ えんそう<R t="{会|かい}" /></Btn><Btn onClick={() => go('truth2')}>つぎへ ▶</Btn></>}>
    <p className="eyebrow"><R t="ほんとうの お{話|はなし} 1/2" /></p>
    <h2><R t="ジョン・レノンたちの {歌|うた}" /></h2>
    <p><R t="1969{年|ねん}、ジョン・レノンと オノ・ヨーコは、{世界|せかい}の {町|まち}に {大|おお}きな こうこくを {出|だ}しました。" /></p>
    <p className="quote"><R t="「{戦争|せんそう}は {終|お}わる。あなたが {望|のぞ}めば」という {意味|いみ}の ことばです。" /></p>
    <p><R t="1971{年|ねん}には、この {思|おも}いを 「Happy Xmas (War Is Over)」という {曲|きょく}に しました。{子|こ}どもたちの {合唱団|がっしょうだん}も いっしょに {歌|うた}いました。" /></p>
    <p><R t="{歌|うた}が できても、{戦争|せんそう}は すぐには {終|お}わりませんでした。それでも、{平和|へいわ}を {望|のぞ}む {声|こえ}は のこりました。" /></p>
  </Page>

  if (screen === 'truth2') return <Page nav={<><Btn sub onClick={() => go('truth1')}>◀ もどる</Btn><Btn onClick={() => go('final')}>つぎへ ▶</Btn></>}>
    <p className="eyebrow"><R t="ほんとうの お{話|はなし} 2/2" /></p>
    <h2><R t="{沖縄|おきなわ}と ベトナム{戦争|せんそう}" /></h2>
    <p><R t="この {曲|きょく}は、ベトナム{戦争|せんそう}に はんたいする {気|き}もちから {生|う}まれました。" /></p>
    <p><R t="{曲|きょく}が できる すこし {前|まえ}の 1968{年|ねん}から 1970{年|ねん}、{沖縄|おきなわ}の かでな{基地|きち}には B52という {大|おお}きな ひこうきが おかれ、ベトナムへ ばくげきに {向|む}かいました。" /></p>
    <p className="quote"><R t="きみは、どんな {毎日|まいにち}が {平和|へいわ}だと {思|おも}う？ {今日|きょう} できる ことは なにかな？" /></p>
  </Page>

  if (screen === 'final') return <Page>
    <div className="big" aria-hidden="true">🌅</div>
    <h2 className="center"><R t="ねがえば、はじまる" /></h2>
    <p className="center"><R t="3つの {曲|きょく}を、みんなで えんそう できたね。" /></p>
    <div className="menu wide">
      <Btn onClick={() => play(0, true)}>🎼 えんそう<R t="{会|かい}" /></Btn>
    </div>
    <div className="grid">
      <Btn sub onClick={() => go('truth2')}>◀ もどる</Btn>
      <Btn sub onClick={() => go('title')} aria-label="タイトルにもどる">🏠 タイトル</Btn>
      <Btn sub onClick={() => play(0)}>もういちど</Btn>
      <a className="btn sub" href="https://lab.alpaca-school.okinawa/" {...LINK}>ラボ<R t="いちらん" /></a>
    </div>
  </Page>

  return <Page nav={<Btn onClick={() => go('title')}>◀ もどる</Btn>}>
    <h2>👪 おとなの<R t="{方|かた}へ" /></h2>
    <p><R t="ねらいは{一|ひと}つ。「{一人|ひとり}ひとりの{音|おと}が{重|かさ}なると{音楽|おんがく}になる」と{感|かん}じ、そこから{平和|へいわ}を{考|かんが}えることです。" /></p>
    <p><R t="まなべること：{音楽|おんがく}（{楽器|がっき}の{音|おと}を{聞|き}き{分|わ}ける）と、{平和|へいわ}について{話|はな}すきっかけ。{長|なが}い{説明|せつめい}を{読|よ}まずに{遊|あそ}びたい{子|こ}どもに{向|む}けて{作|つく}りました。" /></p>
    <p><R t="{声|こえ}かけの{例|れい}：「どの{楽器|がっき}がお{休|やす}みすると、さびしかった？」「きょう、だれかにできることはある？」" /></p>
    <p><R t="ゲーム{内|ない}の3{曲|きょく}は、{保護|ほご}{期間|きかん}が{終|お}わったメロディを、このゲーム{用|よう}に{打|う}ちこんで{合成|ごうせい}しています。{市販|しはん}の{録音|ろくおん}やかしは{使|つか}っていません。" /></p>
    <p><R t="ジョン・レノンの{原曲|げんきょく}はちょさくけんがあるため、ゲームには{入|はい}っていません。{下|した}はおとな{用|よう}の{公式|こうしき}おんげんリンクです。{広告|こうこく}やおすすめ{動画|どうが}が{出|で}ることがあるので、{先|さき}にごかくにんください。" /></p>
    <a className="btn sub" href={SONG} {...LINK}><R t="YouTube{公式|こうしき}おんげん（おとな{用|よう}）" /></a>
    <p><R t="ほかにも{平和|へいわ}を{願|ねが}うクリスマスの{曲|きょく}があります。スティービー・ワンダー「Someday at Christmas」（1967{年|ねん}）、ロングフェローの{詩|し}から{生|う}まれた「I Heard the Bells on Christmas Day」などです。" /></p>
    <p><R t="{石|いし}がき{島|じま}の{海辺|うみべ}という{場面|ばめん}と、オリオンざの{形|かたち}・{見|み}え{方|かた}は、ゲーム{用|よう}の かりの{設定|せってい}です。{登場人物|とうじょうじんぶつ}の {行動|こうどう}は そうさくです。" /></p>
    <h3>📚 <R t="{出典|しゅってん}・{参考|さんこう}ぶんけん" /></h3>
    <ul className="src">
      <li><a href="https://en.wikipedia.org/wiki/Happy_Xmas_(War_Is_Over)" {...LINK}>Wikipedia: Happy Xmas (War Is Over)</a></li>
      <li><a href="https://www.beatlesstory.com/blog/war-is-over-john-yoko-campaign-for-peace/" {...LINK}>The Beatles Story: John & Yoko's Campaign For Peace</a></li>
      <li><a href="https://ryukyushimpo.jp/news/entry-836189.html" {...LINK}><R t="{琉球新報|りゅうきゅうしんぽう}：かでな{基地|きち}のB52" /></a></li>
      <li><a href="https://ryukyushimpo.jp/editorial/entry-836085.html" {...LINK}><R t="{琉球新報|りゅうきゅうしんぽう}{社説|しゃせつ}：B52ついらく50{年|ねん}" /></a></li>
      <li><a href="https://www.history.com/articles/the-origins-of-6-classic-christmas-songs" {...LINK}>History.com: Christmas songs</a></li>
      <li><a href="https://www.songfacts.com/facts/stevie-wonder/someday-at-christmas" {...LINK}>Songfacts: Someday At Christmas</a></li>
      <li><a href="https://poets.org/anthology/christmas-bells" {...LINK}>Poets.org: Christmas Bells</a></li>
    </ul>
  </Page>
}
createRoot(document.getElementById('root')).render(<App />)
