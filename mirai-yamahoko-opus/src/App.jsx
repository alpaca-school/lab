import React, { useEffect, useRef, useState } from 'react'
import * as A from './audio.js'
import { createStage } from './stage.js'
import Journey from './Journey.jsx'
import { Build, Deco, Pull, Turn, Mirai } from './Play.jsx'
import { SCENES, STAMPS, SPOTS, MIRAI, STORY, ADULT, SOURCES, yomi } from './data.js'
import { game, S, T, Btn, Page, Ic, Stamp } from './ui.jsx'
import { Art } from './art.jsx'
const KEY = 'mirai-yamahoko-opus-v1', load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
const DEF = { roof: 'shu', cloth: 'nami', top: 'tsuki' }

export default function App() {
  const s0 = useRef(load()).current, [view, setView] = useState('title'), [scene, setScene] = useState(0), [run, setRun] = useState(0), [stamps, setStamps] = useState(s0.stamps || []), [at, setAt] = useState(s0.at || 0), [deco, setDeco] = useState(s0.deco || {}), [choice, setChoice] = useState(s0.choice || []), [act, setAct] = useState(s0.act || null), [visited, setVisited] = useState(s0.visited || [])
  const [mute, setMute] = useState(!!s0.mute), [photo, setPhoto] = useState(null), [pg, setPg] = useState(0), [src, setSrc] = useState(0), [got, setGot] = useState(null), [ask, setAsk] = useState(false), [noGL, setNoGL] = useState(false), [ready, setReady] = useState(false), cv = useRef(null), back = useRef('title'), all = stamps.length === STAMPS.length
  useEffect(() => { A.setMuted(!!s0.mute); if (!game.stage) game.stage = createStage(cv.current); setNoGL(!game.stage); setReady(true) }, [])
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ stamps, at, deco, choice, act, visited, mute })) } catch {} }, [stamps, at, deco, choice, act, visited, mute])
  useEffect(() => { window.speechSynthesis?.cancel(); window.__say = ''; if (!ready) return
    if (view === 'title') { A.setMode('calm'); S(st => { st.pause(false); st.set('kyoto', 'dusk'); st.hoko(-14, Math.PI / 2 - .5, true); st.H.setBuild({}); st.H.setDeco({ ...DEF, ...deco }); st.insets(170, 210); st.saraba(-9.6, .05, -2.3, Math.PI / 2 + .1, { hop: true, fan: true }); st.shot({ look: [-13, 5.6, 0], dir: [1, .1, .02], w: 7.6, h: 14.4 }, true); if (all) st.fire(9) }) }
    if (view === 'card' && all) S(st => st.fire(8)) }, [view, ready])
  const start = i => { setScene(i); setRun(r => r + 1); setGot(null); setView('play') }
  const fresh = () => { setDeco({}); setChoice([]); setAct(null); setPhoto(null); start(0) }
  const finish = () => { const id = SCENES[scene].id; if (!stamps.includes(id)) setStamps([...stamps, id]); setAt(Math.max(at, Math.min(scene + 1, SCENES.length - 1))); if (id === 'mirai') setView('card'); else { setGot(id); A.sfx('clear') } }
  const mt = () => { const m = !mute; setMute(m); A.setMuted(m); if (!m) { A.unlock(); A.sfx('tap') } }
  const Sound = <button type="button" data-go="sound" className="round" aria-pressed={mute} aria-label={mute ? '音を だす' : '音を けす'} onClick={mt}><Ic n={mute ? 'mute' : 'sound'} /></button>
  const go = v => () => setView(v), book = from => () => { back.current = from; setView('book') }
  const G = [<Journey done={finish} visited={visited} visit={id => setVisited(v => v.includes(id) ? v : [...v, id])} />, <Build done={finish} />, <Deco pick={deco} setPick={setDeco} special={all} done={finish} />, <Pull pick={{ ...DEF, ...deco }} done={finish} />, <Turn pick={{ ...DEF, ...deco }} done={finish} />, <Mirai pick={{ ...DEF, ...deco }} {...{ choice, setChoice, act, setAct, setPhoto }} done={finish} />][scene]
  const three = MIRAI.filter(m => choice.includes(m.id)), home = <Btn go="home" s="はじめに もどる" onClick={go('title')} />
  return <div className={'app v-' + view}><canvas ref={cv} className="stage" aria-hidden="true" />
    {noGL && <p className="nogl"><T s="この {画面|がめん}では 3Dの {絵|え}が {出|で}ません。 ボタンで さいごまで あそべます。" /></p>}
    {ready && view === 'title' && <main className="title"><header>{Sound}</header>
      <h1><small>みらいの</small><ruby>山鉾<rt>やまほこ</rt></ruby><b>ひけ！</b></h1><p className="ed">Opus{'\u2060'}ばん・{'\u2060'}<ruby>見<rt>み</rt></ruby>くらべ<ruby>用<rt>よう</rt></ruby></p>
      <div className="tfoot"><Btn go="start" className="main huge" s="はじめる" onClick={() => setView('intro')} /><div className="row">{at > 0 && <Btn go="continue" s="つづきから" onClick={go('select')} />}<Btn go="adult" onClick={go('adult')}><Ic n="people" /><T s="おとなの {方|かた}へ" /></Btn></div></div></main>}
    {view === 'intro' && <Page title="この ゲームの お{話|はなし}" foot={<><Btn go="back" s="もどる" onClick={go('title')} /><Btn go="begin" className="main" s="はじめる" onClick={fresh} /></>}>
      <div className="lead"><img src="./sarabanji.svg" alt="サラバンジ" width="84" height="84" /><T as="p" long s="{京都|きょうと}の {大|おお}きな {山鉾|やまほこ}。ひとりで {動|うご}かせるかな？" /></div>
      <T as="p" long s="{昔|むかし}、{病気|びょうき}が {広|ひろ}がらない ように いのった お{祭|まつ}りの {車|くるま}だよ。" />
      <ol className="steps">{['{京都|きょうと}へ {行|い}く', '{山鉾|やまほこ}を くんで、かざって、ひく', '{沖縄|おきなわ}の みらいを のせて {走|はし}る'].map((t, i) => <li key={i}><b>{i + 1}</b><T s={t} /></li>)}</ol>
      <T as="p" className="safe" long s="まちがえても だいじょうぶ。{何回|なんかい}でも できるよ。" /></Page>}
    {view === 'adult' && <Page title="おとなの {方|かた}へ" foot={<Btn go="back" className="main" s="もどる" onClick={go('title')} />}>{ADULT.map((a, i) => <section className="note" key={i}><T as="h3" s={a.h} /><T as="p" long s={a.t} /></section>)}</Page>}
    {view === 'select' && <Page title="どこから あそぶ？" foot={home}><div className="sel">{SCENES.map((s, i) => <button type="button" key={s.id} data-go={'scene-' + i} disabled={i > at} onClick={() => { A.unlock(); A.sfx('tap'); start(i) }}><Stamp on={stamps.includes(s.id)} /><T s={s.name} /></button>)}</div></Page>}
    {view === 'play' && <><header className="hud" inert={got || ask ? '' : undefined}><button type="button" data-go="quit" className="round" aria-label="はじめの 画面に もどる" onClick={() => setAsk(true)}><Ic n="home" /></button><div className="where"><T s={SCENES[scene].name} /><div className="dots" role="img" aria-label={`${scene + 1} / ${SCENES.length}`}>{SCENES.map((s, i) => <i key={s.id} className={i < scene ? 'on' : i === scene ? 'now' : ''} />)}</div></div>{'speechSynthesis' in window && <button type="button" data-go="read" className="round" aria-label="文を よみあげる" onClick={() => { if (mute) mt(); A.speak(yomi(window.__say || '')) }}><Ic n="talk" /></button>}{Sound}</header>
      <div key={run + '-' + scene} className="scene" inert={got || ask ? '' : undefined}>{G}</div></>}
    {got && <div className="modal" role="dialog" aria-modal="true"><div className="card"><Stamp on /><p className="count">{stamps.length} / {STAMPS.length}</p><T as="h2" s={STAMPS.find(s => s.id === got).name} /><T as="p" s={STAMPS.find(s => s.id === got).get} /><Btn go="stamp-next" className="main" s={'つぎは「' + SCENES[scene + 1].name + '」'} onClick={() => start(scene + 1)} /></div></div>}
    {ask && <div className="modal" role="dialog" aria-modal="true"><div className="card"><T as="h2" s="はじめに もどる？" /><T as="p" s="この {場面|ばめん}の はじめから つづけられるよ。" /><div className="row"><Btn go="stay" s="あそぶ" onClick={() => setAsk(false)} /><Btn go="leave" className="main" s="もどる" onClick={() => { setAsk(false); setAt(Math.max(at, scene)); setView('title') }} /></div></div></div>}
    {view === 'card' && <Page className="result" title="わたしの みらい{鉾|ほこ}" foot={<Btn go="story" className="main" s="{本当|ほんとう}の お{話|はなし}" onClick={() => { setPg(0); setView('story') }} />}>
      <div className="mycard">{photo ? <img className="photo" src={photo} alt="わたしの みらい鉾" /> : <div className="photo"><Art id="matsuri-k" /></div>}<div className="mine"><T as="h3" s="{残|のこ}したい もの" /><ul>{three.map(m => <li key={m.id} style={{ '--c': m.c }}><Ic n={m.id} s={22} /><T s={m.name} /></li>)}</ul></div>
        {act && <div className="todo"><T as="h3" s="きょう できること" /><T as="p" s={MIRAI.find(m => m.id === act).act} /></div>}</div>
      <T as="p" long className="safe" s="みんなの {鉾|ほこ}と {見|み}せ{合|あ}って みよう。どうして えらんだのかな？" />
      <div className="stamps">{STAMPS.map(s => <div key={s.id}><Stamp on={stamps.includes(s.id)} /><T s={s.name} /></div>)}</div>{all && <T as="p" long className="safe gold" s="6つ そろった！ {金色|きんいろ}の やねと、にじの ぬのが つかえるよ。" />}</Page>}
    {view === 'story' && <Page key={pg} title={STORY[pg].h} foot={<><Btn go="back" s="もどる" onClick={() => (pg ? setPg(pg - 1) : setView('card'))} /><Btn go="next" className="main" s="つぎへ" onClick={() => (pg < STORY.length - 1 ? setPg(pg + 1) : setView('end'))} /></>}><div className="hero"><Art id={STORY[pg].art} /></div>{STORY[pg].t.map((t, i) => <T as="p" long className="big" key={pg + '-' + i} s={t} />)}<p className="count">{pg + 1} / {STORY.length}</p></Page>}
    {view === 'end' && <Page title="もっと {知|し}ろう" foot={<div className="four"><Btn go="replay" className="main" s="もう1{回|かい} あそぶ" onClick={fresh} /><Btn go="book" s="{京都|きょうと}ずかん" onClick={book('end')} />{home}</div>}><T as="h3" s="{出典|しゅってん}・{参考|さんこう}にした もの" /><ul className="src">{SOURCES.slice(src * 4, src * 4 + 4).map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener">{n}</a></li>)}</ul><Btn go="src-next" s={`ほかの {出典|しゅってん}（${src + 1} / 3）`} onClick={() => setSrc((src + 1) % 3)} /></Page>}
    {view === 'book' && <Page title="{京都|きょうと}ずかん" foot={<Btn go="back" className="main" s="もどる" onClick={() => setView(back.current)} />}>{SPOTS.map(s => <section className="note" key={s.id} style={{ '--c': s.color }}>{visited.includes(s.id) ? <><T as="h3" s={s.name} /><T as="p" long s={s.text.replace('あとで {来|く}るから おぼえてね！', 'これを {辻回|つじまわ}しと いうよ。')} /></> : <T as="p" s="まだ {行|い}って いないよ。{町|まち}で さがして みよう。" />}</section>)}</Page>}
  </div>
}
