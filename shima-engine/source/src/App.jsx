import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { T } from './text.jsx'
import Play from './Play.jsx'
import Engine from './Engine.jsx'
import Boat from './Boat.jsx'
import Diesel from './Diesel.jsx'
import { Pic, PROLOGUE } from './story.jsx'
import * as A from './audio.js'
import ganjuu from './ganjuu.svg'

// 感想の送り先（ラボ一覧のフォームと同じ形。game はゲーム名）
const FEEDBACK = 'https://ittoushouguu.ryukyu-tane.com/?campaign=alpaca-lab-feedback-2026&game=' + encodeURIComponent('ぎゅっ！ポン！しまエンジン')

const FINDS = {
  fire: '速《はや》く おすと、火《ひ》が つく',
  slow: 'ゆっくりだと、熱《ねつ》が にげる',
  half: 'とちゅうで 止《と》めると、つかない',
}
const FINDS2 = {
  good: '下《さ》がり始《はじ》めに 火《ひ》を つけると、よく 回《まわ》る',
  early: '早《はや》すぎると、回《まわ》るのを じゃまする',
  late: 'おそすぎると、力《ちから》が とどかない',
}

const FINDS3 = {
  heat: '焼玉《やきだま》は、初《はじ》めに 外《そと》から 温《あたた》める',
  pon: '熱《あつ》い 玉《たま》に ふれた 燃料《ねんりょう》に、火《ひ》が つく',
  cold: '玉《たま》が 冷《ひ》えると、火《ひ》が つかない',
}

const FINDS4 = {
  heat: '空気《くうき》だけを ぎゅーっと すると、熱《あつ》くなる',
  don: '熱《あつ》い 空気《くうき》に 燃料《ねんりょう》を ふくと、火《ひ》が つく',
  wait: 'ふくのは「ぎゅー」の おわり',
}

function App() {
  const [screen, setScreen] = useState('title')
  const [stack, setStack] = useState([])   // 「もどる」の行き先
  const [bgm, setBgm] = useState(true)
  const [snd, setSnd] = useState(true)
  const [finds, setFinds] = useState([])
  const [answer, setAnswer] = useState(null)
  const [round, setRound] = useState(0)
  const [page, setPage] = useState(0)
  const scroller = useRef(null)
  const [more, setMore] = useState(false)
  const checkMore = () => { const el = scroller.current; setMore(!!el && el.scrollHeight - el.clientHeight - el.scrollTop > 2) }
  useEffect(() => { if (scroller.current) scroller.current.scrollTop = 0 }, [screen, page])
  useEffect(() => {
    checkMore(); const id = setTimeout(checkMore, 200)
    addEventListener('resize', checkMore)
    return () => { clearTimeout(id); removeEventListener('resize', checkMore) }
  })

  const go = s => { if (s === 'title') setStack([]); A.unlock(); A.se('push'); setScreen(s) }
  const open = s => { setStack(v => [...v, screen]); go(s) }
  const goBack = () => { go(stack[stack.length - 1] || 'title'); setStack(v => v.slice(0, -1)) }
  const restart = () => { setRound(x => x + 1); setAnswer(null); go('play') }
  const restart2 = () => { setRound(x => x + 1); setAnswer(null); go('play2') }
  const Sound = () => (
    <div className="sound">
      <button aria-pressed={bgm} aria-label="BGMの オン・オフ" onClick={() => { A.unlock(); A.setBgm(!bgm); setBgm(!bgm) }}>{bgm ? '🎵' : '🔇'}<small>BGM</small></button>
      <button aria-pressed={snd} aria-label="こうか音の オン・オフ" onClick={() => { A.unlock(); A.setSe(!snd); setSnd(!snd) }}>{snd ? '🔔' : '🔕'}<small>SE</small></button>
    </div>
  )

  const restart3 = () => { setRound(x => x + 1); setAnswer(null); go('play3') }
  const restart4 = () => { setRound(x => x + 1); setAnswer(null); go('play4') }
  const found = k => setFinds(f => (f.includes(k) ? f : [...f, k]))

  let body, nav
  if (screen === 'title') {
    body = <div className="center title">
      <h1>ぎゅっ！ポン！<br />しまエンジン</h1>
      <img src={ganjuu} alt="ガンジュー" className="face" />
      <p><T>遊《あそ》ぶ 場面《ばめん》を 選《えら》んでね</T></p>
    </div>
    nav = <>
      <button className="main wide" data-qa="story" onClick={() => { setPage(0); go('prologue') }}><T>お話《はなし》から 始《はじ》める ▶</T></button>
      <button className="main" onClick={() => go('intro')}>① <T>火《ひ》を つくる</T></button>
      <button className="main" onClick={() => go('intro2')}>② <T>火《ひ》で 回《まわ》す</T></button>
      <button className="main" onClick={() => go('intro3')}>③ <T>焼玉《やきだま》の 船《ふね》</T></button>
      <button className="main" onClick={() => go('intro4')}>④ ディーゼル</button>
      <button className="wide" onClick={() => open('adult')}>👪 おとなの<T>方《かた》</T>へ</button>
    </>
  } else if (screen === 'prologue') {
    const p = PROLOGUE[page]
    body = <div className="card">
      <h2><T>{p.head}</T></h2>
      <Pic kind={p.kind} />
      {p.text.map(t => <p key={t}><T>{t}</T></p>)}
      {page === 2 && <p className="note"><T>お話《はなし》は 作《つく》り話《ばなし》。本当《ほんとう》の 停電《ていでん》の 夜《よる》は、火《ひ》を つかわず かい中《ちゅう》電灯《でんとう》を。</T></p>}
    </div>
    nav = <>
      <button onClick={() => go('intro')}>とばす</button>
      <button className="main" data-qa="next" onClick={() => { if (page < 2) { A.se('push'); setPage(page + 1) } else go('intro') }}><T>{page < 2 ? '次《つぎ》へ' : '始《はじ》める ▶'}</T></button>
    </>
  } else if (screen === 'intro') {
    body = <div className="card">
      <h2><T>① このゲームの お話《はなし》</T></h2>
      <Pic kind="fire" />
      <p><T>台風《たいふう》で まっくら。マッチも ない！ おばあに 会《あ》いに 行《い》く ために、まず 火《ひ》を つくろう。</T></p>
      <ol>
        <li><T>ぼうを 指《ゆび》で つかむ</T></li>
        <li><T>下《した》へ 勢《いきお》いよく シュッ！</T></li>
        <li><T>火《ひ》で 明《あ》かりを 3つ つける</T></li>
      </ol>
      <p><T>失敗《しっぱい》しても だいじょうぶ。何回《なんかい》でも 試《ため》せるよ。</T></p>
      <p className="note"><T>本物《ほんもの》の 火《ひ》は、おとなと いっしょにね。</T></p>
    </div>
    nav = <button className="main wide" onClick={restart}><T>始《はじ》める ▶</T></button>
  } else if (screen === 'result') {
    body = <div className="card">
      <h2><T>明《あ》かりが もどった！</T></h2>
      <p><T>どうして 火《ひ》が ついたのかな？</T></p>
      <button className="choice" onClick={() => { setAnswer('a'); A.se('ok') }}><T>空気《くうき》を 速《はや》く おしちぢめて、熱《あつ》くなった</T></button>
      <button className="choice" onClick={() => { setAnswer('b'); A.se('puff') }}><T>ぼうが 火《ひ》を 持《も》っていた</T></button>
      {answer === 'a' && <p className="good" role="status"><T>そのとおり！ 空気《くうき》は、速《はや》く ぎゅっと おすと 熱《あつ》くなるんだ。</T></p>}
      {answer === 'b' && <p className="note" role="status"><T>おしいね。ぼうは 冷《ひ》えたままでも、中《なか》の 空気《くうき》が 熱《あつ》くなるよ。もう一度《いちど》 選《えら》んでみよう。</T></p>}
      <h3><T>見《み》つけたこと</T></h3>
      <ul>{Object.entries(FINDS).map(([k, v]) => <li key={k}>{finds.includes(k) ? <T>{v}</T> : '？？？'}</li>)}</ul>
    </div>
    nav = <button className="main wide" disabled={answer !== 'a'} onClick={() => go('final')}><T>次《つぎ》へ</T></button>
  } else if (screen === 'final') {
    body = <div className="card">
      <h2><T>この「ぎゅっ」は、エンジンにも！</T></h2>
      <p><T>ガンジュー「火《ひ》が ついた！ 次《つぎ》は 海《うみ》を わたるぞ」</T></p>
      <p><T>ディーゼルエンジンも、空気《くうき》を ぎゅっと おしちぢめて 熱《あつ》くする。そこへ 燃料《ねんりょう》を ふきこむと、火《ひ》が つくんだ。</T></p>
      <p><T>大《おお》きな 船《ふね》も、この 仕組《しく》みで 動《うご》いているものが あるよ。</T></p>
    </div>
    nav = <>
      <button className="main wide" onClick={() => go('intro2')}>② <T>火《ひ》で 回《まわ》す ▶</T></button>
      <button onClick={restart}><T>もう一度《いちど》</T></button>
      <button onClick={() => go('title')}>タイトルへ</button>
      <button onClick={() => open('source')}>📚 <T>出典《しゅってん》</T></button>
      <button onClick={() => open('adult')}>👪 おとなの<T>方《かた》</T>へ</button>
      <a className="btn wide" href={FEEDBACK} target="_blank" rel="noopener noreferrer">💬 <T>感想《かんそう》を 送《おく》る</T></a>
    </>
  } else if (screen === 'intro2') {
    body = <div className="card">
      <h2><T>② 火《ひ》で 回《まわ》す</T></h2>
      <Pic kind="row" />
      <p><T>火《ひ》は ついた！ でも おばあの 島《しま》は 海《うみ》の 向《む》こう。火《ひ》の 力《ちから》で 小《ちい》さな 船《ふね》を 進《すす》めよう。</T></p>
      <ol>
        <li><T>ピストンが 上《うえ》に 来《く》るのを 見《み》る</T></li>
        <li><T>下《さ》がり始《はじ》めたら、ポン！と タップ</T></li>
        <li><T>8回《かい》 成功《せいこう》で 小島《こじま》に 着《つ》くよ</T></li>
      </ol>
      <p><T>失敗《しっぱい》しても、車輪《しゃりん》は 回《まわ》り続《つづ》けるよ。</T></p>
    </div>
    nav = <button className="main wide" onClick={restart2}><T>始《はじ》める ▶</T></button>
  } else if (screen === 'result2') {
    body = <div className="card">
      <h2><T>とちゅうの 小島《こじま》に 着《つ》いた！</T></h2>
      <p><T>ピストンの 上《うえ》と下《した》の 動《うご》きは、どうやって 回《まわ》る 動《うご》きに なったかな？</T></p>
      <button className="choice" onClick={() => { setAnswer('a'); A.se('ok') }}><T>ぼうと クランクが、おす力《ちから》を 回《まわ》る力《ちから》に 変《か》えた</T></button>
      <button className="choice" onClick={() => { setAnswer('b'); A.se('puff') }}><T>車輪《しゃりん》が 勝手《かって》に 回《まわ》った</T></button>
      {answer === 'a' && <p className="good" role="status"><T>そのとおり！ 火《ひ》で ふくらんだ 気体《きたい》が ピストンを おして、クランクが 回《まわ》すんだ。</T></p>}
      {answer === 'b' && <p className="note" role="status"><T>おしいね。車輪《しゃりん》は、ピストンに おされて 勢《いきお》いが ついたよ。もう一度《いちど》 選《えら》んでみよう。</T></p>}
      <h3><T>見《み》つけたこと</T></h3>
      <ul>{Object.entries(FINDS2).map(([k, v]) => <li key={k}>{finds.includes(k) ? <T>{v}</T> : '？？？'}</li>)}</ul>
    </div>
    nav = <button className="main wide" disabled={answer !== 'a'} onClick={() => go('final2')}><T>次《つぎ》へ</T></button>
  } else if (screen === 'final2') {
    body = <div className="card">
      <h2><T>エンジンに 近《ちか》づいた！</T></h2>
      <p><T>ガンジュー「あれ？ はまに 古《ふる》い 船《ふね》が あるよ」</T></p>
      <p><T>火《ひ》で ピストンを おして、回《まわ》す。これが エンジンの 大事《だいじ》な 仕組《しく》みだよ。</T></p>
      <p><T>①の「ぎゅっ」と ②の「ポン！」が 合《あ》わさると、ディーゼルエンジンに 近《ちか》づくよ。</T></p>
    </div>
    nav = <>
      <button className="main wide" onClick={() => go('intro3')}>③ <T>むかしの 船《ふね》へ ▶</T></button>
      <button onClick={restart2}><T>もう一度《いちど》</T></button>
      <button onClick={() => go('title')}>タイトルへ</button>
      <button onClick={() => open('source')}>📚 <T>出典《しゅってん》</T></button>
      <button onClick={() => open('adult')}>👪 おとなの<T>方《かた》</T>へ</button>
      <a className="btn wide" href={FEEDBACK} target="_blank" rel="noopener noreferrer">💬 <T>感想《かんそう》を 送《おく》る</T></a>
    </>
  } else if (screen === 'intro3') {
    body = <div className="card">
      <h2><T>③ むかしの 船《ふね》の エンジン</T></h2>
      <Pic kind="pompon" />
      <p><T>小島《こじま》の はまに、古《ふる》い 船《ふね》が ねむっていた。起《お》こせば、おばあの 島《しま》まで 行《い》ける！</T></p>
      <p><T>焼玉《やきだま》は、エンジンの 頭《あたま》の 丸《まる》い 玉《たま》。熱《あつ》くして おくと、燃料《ねんりょう》の きりが ふれる だけで 火《ひ》が つく。マッチの かわりだよ。</T></p>
      <ol>
        <li><T>長《なが》おしで 焼玉《やきだま》を 真《ま》っ赤《か》に する</T></li>
        <li><T>車輪《しゃりん》を 3回《かい》 はじく</T></li>
        <li><T>ピストンが 下《した》に 来《き》たら プシュ！</T></li>
      </ol>
      <p><T>港《みなと》まで ポン！を 8回《かい》。失敗《しっぱい》しても だいじょうぶ。何回《なんかい》でも 温《あたた》め直《なお》せるよ。</T></p>
      <p className="note"><T>本物《ほんもの》の エンジンや 火《ひ》の 道具《どうぐ》は、さわらないでね。</T></p>
    </div>
    nav = <button className="main wide" onClick={restart3}><T>始《はじ》める ▶</T></button>
  } else if (screen === 'result3') {
    body = <div className="card">
      <h2><T>港《みなと》に 着《つ》いた！</T></h2>
      <p><T>走《はし》っている とき、燃料《ねんりょう》に 火《ひ》を つけたのは 何《なに》かな？</T></p>
      <button className="choice" onClick={() => { setAnswer('a'); A.se('ok') }}><T>熱《あつ》くなった 焼玉《やきだま》</T></button>
      <button className="choice" onClick={() => { setAnswer('b'); A.se('puff') }}><T>毎回《まいかい》 すった マッチ</T></button>
      {answer === 'a' && <p className="good" role="status"><T>そのとおり！ 火《ひ》が つくと 玉《たま》は また 熱《あつ》くなって、次《つぎ》の 火《ひ》を つけるんだ。</T></p>}
      {answer === 'b' && <p className="note" role="status"><T>おしいね。マッチは つかって いないよ。赤《あか》かった ものを 思《おも》い出《だ》して、もう一度《いちど》。</T></p>}
      <h3><T>見《み》つけたこと</T></h3>
      <ul>{Object.entries(FINDS3).map(([k, v]) => <li key={k}>{finds.includes(k) ? <T>{v}</T> : '？？？'}</li>)}</ul>
    </div>
    nav = <button className="main wide" disabled={answer !== 'a'} onClick={() => go('final3')}><T>次《つぎ》へ</T></button>
  } else if (screen === 'final3') {
    body = <div className="card">
      <h2><T>おばあに 会《あ》えた！</T></h2>
      <p><T>おばあ「よく 来《き》たねぇ！ でも 発電機《はつでんき》の 燃料《ねんりょう》が 足《た》りないさぁ」</T></p>
      <h3><T>本当《ほんとう》の お話《はなし》：おきなわの ポンポン</T></h3>
      <p><T>おきなわの 水産《すいさん》高校《こうこう》の 実習《じっしゅう》の 船《ふね》も、焼玉《やきだま》エンジンで 走《はし》っていたよ（1951年《ねん》から 1959年《ねん》まで）。</T></p>
      <p><T>2017年《ねん》、地元《じもと》の 人《ひと》たちの 手《て》で、その エンジンが もう一度《いちど》 動《うご》いたんだ。</T></p>
    </div>
    nav = <>
      <button className="main wide" onClick={() => go('intro4')}>④ <T>ディーゼルへ ▶</T></button>
      <button onClick={restart3}><T>もう一度《いちど》</T></button>
      <button onClick={() => go('title')}>タイトルへ</button>
      <button onClick={() => open('source')}>📚 <T>出典《しゅってん》</T></button>
      <button onClick={() => open('adult')}>👪 おとなの<T>方《かた》</T>へ</button>
      <a className="btn wide" href={FEEDBACK} target="_blank" rel="noopener noreferrer">💬 <T>感想《かんそう》を 送《おく》る</T></a>
    </>
  } else if (screen === 'intro4') {
    body = <div className="card">
      <h2><T>④ ディーゼルエンジン</T></h2>
      <Pic kind="big" />
      <p><T>島《しま》じゅうに 明《あ》かりを もどすには、発電機《はつでんき》の 燃料《ねんりょう》が たくさん いる。大《おお》きな 船《ふね》で 運《はこ》ぼう！</T></p>
      <p><T>最後《さいご》は 大《おお》きな 船《ふね》の エンジン！ マッチも 焼玉《やきだま》も 無《な》し。空気《くうき》の「ぎゅーっ」だけで 火《ひ》を つけるよ。</T></p>
      <ol>
        <li><T>すう → ぎゅー → ドン → はく を 指《ゆび》で 2回《かい》</T></li>
        <li><T>回《まわ》りだしたら、ぎゅーの おわりに タップ</T></li>
        <li><T>ドンを 6回《かい》で 出港《しゅっこう》！</T></li>
      </ol>
      <p><T>失敗《しっぱい》しても だいじょうぶ。何回《なんかい》でも 試《ため》せるよ。</T></p>
    </div>
    nav = <button className="main wide" onClick={restart4}><T>始《はじ》める ▶</T></button>
  } else if (screen === 'result4') {
    body = <div className="card">
      <h2><T>大《おお》きな 船《ふね》が 出港《しゅっこう》した！</T></h2>
      <p><T>ディーゼルエンジンは、どうやって 火《ひ》を つけるかな？</T></p>
      <button className="choice" onClick={() => { setAnswer('a'); A.se('ok') }}><T>ぎゅーっと して 熱《あつ》くなった 空気《くうき》に、燃料《ねんりょう》を ふく</T></button>
      <button className="choice" onClick={() => { setAnswer('b'); A.se('puff') }}><T>毎回《まいかい》 火花《ひばな》を とばす</T></button>
      {answer === 'a' && <p className="good" role="status"><T>そのとおり！ ①の ファイヤーピストンと 同《おな》じ 仕組《しく》みだね。</T></p>}
      {answer === 'b' && <p className="note" role="status"><T>おしいね。火花《ひばな》は ガソリンエンジンの やり方《かた》。①の「ぎゅっ」を 思《おも》い出《だ》してね。</T></p>}
      <h3><T>見《み》つけたこと</T></h3>
      <ul>{Object.entries(FINDS4).map(([k, v]) => <li key={k}>{finds.includes(k) ? <T>{v}</T> : '？？？'}</li>)}</ul>
    </div>
    nav = <button className="main wide" disabled={answer !== 'a'} onClick={() => go('final4')}><T>次《つぎ》へ</T></button>
  } else if (screen === 'final4') {
    body = <div className="card">
      <h2><T>島《しま》じゅうに 明《あ》かりが ついた！</T></h2>
      <Pic kind="light" />
      <p><T>おばあ「ありがとうね。来《き》てくれたのが、いちばん うれしいさぁ」</T></p>
      <h3><T>きみが おぼえた エンジンの 力《ちから》</T></h3>
      <ol>
        <li><T>ぎゅっと すると 熱《あつ》い</T></li>
        <li><T>火《ひ》の 力《ちから》で 回《まわ》す</T></li>
        <li><T>熱《あつ》い 焼玉《やきだま》で 火《ひ》を つける</T></li>
        <li><T>熱《あつ》い 空気《くうき》で 火《ひ》を つける（ディーゼル）</T></li>
      </ol>
      <p><T>身《み》の回《まわ》りの トラックや 船《ふね》に、ディーゼルが あるか さがして みよう。</T></p>
    </div>
    nav = <>
      <button className="main" onClick={restart4}><T>もう一度《いちど》</T></button>
      <button onClick={() => go('title')}>タイトルへ</button>
      <button onClick={() => open('source')}>📚 <T>出典《しゅってん》</T></button>
      <button onClick={() => open('adult')}>👪 おとなの<T>方《かた》</T>へ</button>
      <a className="btn wide" href={FEEDBACK} target="_blank" rel="noopener noreferrer">💬 <T>感想《かんそう》を 送《おく》る</T></a>
    </>
  } else if (screen === 'adult') {
    body = <div className="card">
      <h2>👪 おとなの<T>方《かた》</T>へ</h2>
      <p><T>ファイヤーピストンから ディーゼルエンジンまでを たどる ゲームです。①から④の 場面《ばめん》が あります（試《ため》しに 作《つく》った 版《はん》）。</T></p>
      <p><T>エンジンに 興味《きょうみ》を もつ きっかけに したい おきなわの 子《こ》ども向《む》けです。長《なが》い 文《ぶん》を 読《よ》まなくても、指《ゆび》を 動《うご》かして 遊《あそ》べるように しました。</T></p>
      <p><T>台風《たいふう》で 停電《ていでん》した 島《しま》の おばあへ 明《あ》かりを とどける、というお話《はなし》で ①から④を つないでいます（作《つく》り話《ばなし》です）。停電《ていでん》で こわい 思《おも》いを した 子《こ》には、むりに 聞《き》き出《だ》さないでください。本当《ほんとう》の 停電《ていでん》では、火《ひ》ではなく かい中《ちゅう》電灯《でんとう》を つかってください。燃料《ねんりょう》や 発電機《はつでんき》は 子《こ》どもに さわらせないでください。</T></p>
      <h3><T>学《まな》べること</T></h3>
      <p><T>空気《くうき》は おしちぢめられること（小学《しょうがく》4年《ねん》の 理科《りか》に つながります）。速《はや》く おしちぢめると 温度《おんど》が 上《あ》がること（はってんの 内容《ないよう》です）。</T></p>
      <p><T>②では、火《ひ》で 気体《きたい》が ふくらんで ピストンを おすこと、クランクが 回《まわ》る 動《うご》きに 変《か》えることを あつかいます。</T></p>
      <p><T>③の 焼玉《やきだま》エンジンは、ディーゼルの「しんせき」にあたる 仕組《しく》みで、熱《あつ》い 金属《きんぞく》の 面《めん》で 火《ひ》が つきます。ディーゼルの 直接《ちょくせつ》の 祖先《そせん》では ありません。画面《がめん》は 2ストローク型《がた》を もとに かんたんに しています。本物《ほんもの》では 燃料《ねんりょう》は 自動《じどう》で ふんしゃされ、しかけは もっと 複雑《ふくざつ》です。</T></p>
      <p><T>④は 4ストロークの ディーゼルです。すうときは 空気《くうき》だけを 入《い》れ、あっしゅくの おわりに 燃料《ねんりょう》を ふんしゃします。2回《かい》 回《まわ》る ごとに 1回《かい》 燃《も》えます。大《おお》きな 船《ふね》には 2ストロークの ディーゼルも あります。速《はや》さや 弁《べん》の 動《うご》きは かんたんに しています。</T></p>
      <h3><T>声《こえ》かけの 例《れい》</T></h3>
      <ul>
        <li><T>ゆっくりの ときと、何《なに》が ちがった？</T></li>
        <li><T>自転車《じてんしゃ》の 空気《くうき》入《い》れは、温《あたた》かくなるかな？</T></li>
        <li><T>焼玉《やきだま》と ディーゼルは、何《なに》で 火《ひ》を つけていた？</T></li>
        <li><T>身《み》の回《まわ》りで、エンジンは どこに あるかな？</T></li>
      </ul>
      <p className="note"><T>②は かんたんに した モデルで、1回《かい》 回《まわ》る ごとに 火《ひ》を つけます（2ストロークに 近《ちか》い 形《かたち》）。多《おお》くの 車《くるま》の 4ストロークエンジンは、2回《かい》 回《まわ》る ごとに 1回《かい》です。空気《くうき》や 燃料《ねんりょう》の 出《で》入《い》りは 省《はぶ》いています。</T></p>
      <p className="note"><T>画面《がめん》の 温度《おんど》や 速《はや》さは、遊《あそ》びやすく 作《つく》った もので、実験《じっけん》の 数《かず》では ありません。道具《どうぐ》を 自分《じぶん》で 作《つく》って 火《ひ》を おこすことは、させないでください。</T></p>
    </div>
    nav = <>
      <button onClick={() => open('source')}>📚 <T>出典《しゅってん》</T></button>
      <button className="main" onClick={goBack}>もどる</button>
    </>
  } else if (screen === 'source') {
    body = <div className="card refs">
      <h2>📚 <T>出典《しゅってん》・参考《さんこう》文《ぶん》けん</T></h2>
      <p><T>お話《はなし》は 作《つく》り話《ばなし》。音《おと》は このゲームの ために 作《つく》りました。</T></p>
      <div className="links">
      <p><a href="https://www.150.tum.de/en/?p=4613" target="_blank" rel="noopener noreferrer"><T>ミュンヘン工科《こうか》大《だい》</T></a></p>
      <p><a href="https://jsme.or.jp/tsd/ICBTT/conference02/MasanoriOGATA.html" target="_blank" rel="noopener noreferrer"><T>日本《にほん》機械《きかい》学会《がっかい》</T></a></p>
      <p><a href="https://cobby.jp/four-stroke-engine.html" target="_blank" rel="noopener noreferrer"><T>cobby.jp</T></a></p>
      <p><a href="https://sts.kahaku.go.jp/diversity/document/system/pdf/032.pdf" target="_blank" rel="noopener noreferrer"><T>国立《こくりつ》科学《かがく》博物館《はくぶつかん》</T></a></p>
      <p><a href="https://pedia.3rd-in.co.jp/wiki/%E7%84%BC%E7%8E%89%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3" target="_blank" rel="noopener noreferrer"><T>pedia（焼玉《やきだま》）</T></a></p>
      <p><a href="https://www.mlit.go.jp/tagengo-db/common/001556709.pdf" target="_blank" rel="noopener noreferrer"><T>国土《こくど》交通省《こうつうしょう》</T></a></p>
      <p><a href="https://ryukyushimpo.jp/news/entry-450002.html" target="_blank" rel="noopener noreferrer"><T>琉球《りゅうきゅう》新報《しんぽう》</T></a></p>
      </div>
    </div>
    nav = <button className="main wide" onClick={goBack}>もどる</button>
  }

  if (screen.startsWith('play')) return (
    <main className="app play">
      <header>
        <button className="home" aria-label="タイトル画面にもどる" onClick={() => go('title')}>🏠</button>
        <Sound />
      </header>
      {screen === 'play'
        ? <Play key={round} onClear={() => setScreen('result')} onDiscover={found} />
        : screen === 'play4'
          ? <Diesel key={round} onClear={() => setScreen('result4')} onDiscover={found} />
        : screen === 'play2'
          ? <Engine key={round} onClear={() => setScreen('result2')} onDiscover={found} />
          : <Boat key={round} onClear={() => setScreen('result3')} onDiscover={found} />}
    </main>
  )
  return (
    <main className="app">
      <header><span /><Sound /></header>
      <div className="scroll" ref={scroller} onScroll={checkMore}>{body}</div>
      {more && <button className="more" data-qa-more onClick={() => scroller.current.scrollBy({ top: scroller.current.clientHeight * 0.7, behavior: 'smooth' })}>▼ <T>下《した》に 続《つづ》きが あるよ</T></button>}
      <nav>{nav}</nav>
    </main>
  )
}

const sync = () => {
  const v = window.visualViewport
  if (v && Math.abs(v.scale - 1) > 0.01) return
  document.documentElement.style.setProperty('--app-height', Math.round(v ? v.height : innerHeight) + 'px')
}
sync(); addEventListener('resize', sync); window.visualViewport?.addEventListener('resize', sync)
createRoot(document.getElementById('root')).render(<App />)
