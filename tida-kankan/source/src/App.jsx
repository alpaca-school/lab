import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Scene from "./Scene.jsx";
import { R } from "./ruby.jsx";
import { audio } from "./audio.js";
import { PLACES, DECL, sunAt, shadowCm, formatClock } from "./sun.js";
import { CFG, starsOf } from "./game.js";
import {
  TITLE, INTRO, HOWTO, ADULT, SOURCES, SOURCE_NOTE, STAGES, SEASONS, CLEAR, OVER, HINTS
} from "./content.js";

function SoundButton({ muted, onToggle }) {
  return (
    <button
      className="icon-btn sound-btn"
      type="button"
      aria-pressed={muted}
      aria-label={muted ? "音をオンにする" : "音をオフにする"}
      onClick={onToggle}
    >
      <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
    </button>
  );
}

function TopBar({ left, muted, onToggle }) {
  return (
    <header className="topbar">
      <span className="eyebrow">{left}</span>
      <SoundButton muted={muted} onToggle={onToggle} />
    </header>
  );
}

export default function App() {
  const [screen, setScreen] = useState("title");
  const [storyPage, setStoryPage] = useState(0);
  const [storyReplay, setStoryReplay] = useState(false);
  const storyHeading = useRef(null);
  const storyCopy = useRef(null);
  const [from, setFrom] = useState("title");
  const [muted, setMuted] = useState(false);
  const [stage, setStage] = useState(1);
  const [phase, setPhase] = useState("ready"); // ready / play / result
  const [paused, setPaused] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [hud, setHud] = useState({ hour: CFG.startHour, alt: 20, heat: 100, got: 0, shaded: true });
  const [res, setRes] = useState(null);
  const overTimer = useRef(null);

  // iPhone などで、見えている高さに合わせる
  useEffect(() => {
    const sync = () => {
      const vv = window.visualViewport;
      if (vv && Math.abs((vv.scale || 1) - 1) > 0.01) return;
      const h = vv ? vv.height : window.innerHeight;
      if (h) document.documentElement.style.setProperty("--app-height", Math.round(h) + "px");
    };
    sync();
    window.addEventListener("resize", sync, { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(sync, 120), { passive: true });
    if (window.visualViewport) window.visualViewport.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("resize", sync);
      if (window.visualViewport) window.visualViewport.removeEventListener("resize", sync);
    };
  }, []);

  const def = STAGES[stage];
  const lat = PLACES[def.place].lat;

  // 画面を押したときの共通処理。iPhone では、ここで音が使えるようになる。
  const press = (fn, sound = "tap") => (e) => {
    audio.unlock();
    audio.startBgm();
    if (sound) audio.sfx(sound);
    fn(e);
  };

  const toggleMute = () => {
    const m = !muted;
    audio.unlock();
    audio.setMuted(m);
    setMuted(m);
    if (!m) {
      audio.startBgm();
      audio.sfx("tap");
    }
  };

  const go = (name) => {
    if (name === "sources" || name === "adult") setFrom(screen);
    setScreen(name);
  };

  // お話の入口は初回と再読で共通。再読を終えるとタイトルに戻る。
  const openStory = (replay = false) => {
    setStoryPage(0);
    setStoryReplay(replay);
    go("intro");
  };
  const finishStory = () => go(storyReplay ? "title" : "howto");
  const currentStory = INTRO.pages[storyPage];

  useEffect(() => {
    if (screen !== "intro") return;
    if (storyCopy.current) storyCopy.current.scrollTop = 0;
    storyHeading.current?.focus({ preventScroll: true });
  }, [screen, storyPage]);

  const startStage = (n) => {
    if (overTimer.current) clearTimeout(overTimer.current);
    setStage(n);
    setPhase("ready");
    setPaused(false);
    setRes(null);
    setHud({ hour: CFG.startHour, alt: 20, heat: 100, got: 0, shaded: true });
    setResetKey((k) => k + 1);
    setScreen("play");
  };

  useEffect(() => () => overTimer.current && clearTimeout(overTimer.current), []);

  // 太陽の高さに合わせて、BGM のあかるさを変える
  useEffect(() => {
    if (screen === "play") audio.setMood(hud.alt);
  }, [hud.alt, screen]);

  const onEvent = useCallback((name) => audio.sfx(name), []);
  const onEnd = useCallback(({ kind, got }) => {
    if (kind === "over") {
      audio.sfx("ng");
      overTimer.current = setTimeout(() => {
        audio.sfx("over");
        setScreen("over");
      }, 900);
    } else {
      audio.sfx("ok");
      setRes({ got });
      setPhase("result");
    }
  }, []);

  const next = () => {
    if (stage < 3) startStage(stage + 1);
    else {
      audio.sfx("clear");
      setScreen(stage === 3 ? "clear" : "clearBonus");
    }
  };

  // ---- 画面 ----
  const topLeft = {
    title: "アルパカすく〜るラボ",
    intro: "はじめに",
    howto: "あそびかた",
    adult: "保護者・先生・まわりの おとなへ",
    sources: "しりょう",
    clear: "クリア",
    clearBonus: "クリア",
    over: "ゲームオーバー"
  };

  const Title = (
    <section id="screen-title" className="screen title-screen active" data-screen>
      <div className="safe-top" />
      <TopBar left={TITLE.eyebrow} muted={muted} onToggle={toggleMute} />
      <div className="title-content">
        <h1>{TITLE.name}</h1>
        <p className="lead">{TITLE.lead}</p>
        <div className="title-art" aria-hidden="true">
          <span className="title-sun">☀</span>
          <span className="title-kage" />
        </div>
        <button className="btn btn-primary btn-wide" id="start-btn" type="button" onClick={press(() => openStory(false), "step")}>
          はじめる
        </button>
        <div className="title-grid">
          <button id="story-replay" className="btn btn-secondary" type="button" onClick={press(() => openStory(true))}>
            <R t="お話《はなし》を 読《よ》む" />
          </button>
          <button className="btn btn-secondary" type="button" onClick={press(() => go("howto"))}>
            あそびかた
          </button>
          <button className="btn btn-secondary" type="button" onClick={press(() => go("sources"))}>
            <R t="資料《しりょう》" />
          </button>
          <button className="btn btn-secondary" type="button" onClick={press(() => go("adult"))}>
            👪 <R t="おとなの方《かた》へ" />
          </button>
        </div>
      </div>
    </section>
  );

  const Intro = (
    <section id="screen-intro" className="screen story-screen active" data-screen data-story-page={storyPage + 1}>
      <div className="safe-top" />
      <TopBar left={<R t="このゲームの お話《はなし》" />} muted={muted} onToggle={toggleMute} />
      <div className="scene-box story-art">
        <Scene lat={PLACES.naha.lat} season="equinox" seed={STAGES[1].seed}
          running={false} resetKey={0} freezeHour={currentStory.hour}
          storyPage={storyPage} />
        <span className="story-counter" aria-label={`おはなし ${storyPage + 1} / ${INTRO.pages.length}`}>
          {storyPage + 1} / {INTRO.pages.length}
        </span>
      </div>
      <article className="story-copy" ref={storyCopy}>
        <h2 ref={storyHeading} tabIndex={-1}><R t={currentStory.title} /></h2>
        <p className="story-text"><R t={currentStory.text} /></p>
        {storyPage === INTRO.pages.length - 1 && <p className="story-safe"><R t={INTRO.safe} /></p>}
      </article>
      <nav className="nav nav-sticky story-nav" aria-label="おはなしの ボタン">
        <button id="story-prev" className="btn btn-secondary" type="button"
          onClick={press(() => storyPage === 0 ? go("title") : setStoryPage(n => n - 1))}>◀ もどる</button>
        <button id="story-skip" className="btn btn-secondary" type="button"
          onClick={press(finishStory)}>スキップ</button>
        <button id="story-next" className="btn btn-primary" type="button"
          onClick={press(() => storyPage === INTRO.pages.length - 1 ? finishStory() : setStoryPage(n => n + 1), "step")}>
          {storyPage === INTRO.pages.length - 1 ? (storyReplay ? "おしまい" : "あそびかたへ") : "つぎへ ▶"}
        </button>
      </nav>
    </section>
  );

  const Howto = (
    <section id="screen-howto" className="screen reading-screen active" data-screen>
      <div className="safe-top" />
      <TopBar left={topLeft.howto} muted={muted} onToggle={toggleMute} />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <h2 tabIndex={-1}>🎮 あそびかた</h2>
          <ul className="howto-list">
            {HOWTO.map((h, i) => (
              <li key={i}>
                <span className="howto-icon" aria-hidden="true">{h.icon}</span>
                <span className="story-text"><R t={h.text} /></span>
              </li>
            ))}
          </ul>
          <p className="story-text"><R t="あつがりの「ガンジュー」が、きみの なかまだよ。" /></p>
        </article>
      </div>
      <nav className="nav nav-sticky safe-bottom" aria-label="あそびかたページの ボタン">
        <button className="btn btn-secondary" type="button" onClick={press(() => go("title"))}>◀ もどる</button>
        <button className="btn btn-primary" type="button" onClick={press(() => startStage(1), "step")}>スタート ▶</button>
      </nav>
    </section>
  );

  const Adult = (
    <section id="screen-adult" className="screen reading-screen active" data-screen>
      <div className="safe-top" />
      <TopBar left={topLeft.adult} muted={muted} onToggle={toggleMute} />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <h2 tabIndex={-1}>👪 <R t="おとなの方《かた》へ" /></h2>
          {["origin", "learn", "numbers", "time", "talk", "note"].map((k) => (
            <p key={k} className="story-text adult-p"><R t={ADULT[k]} /></p>
          ))}
        </article>
      </div>
      <nav className="nav nav-sticky safe-bottom" aria-label="おとなの方へページの ボタン">
        <button className="btn btn-primary nav-one" type="button" onClick={press(() => go(from === "adult" ? "title" : from))}>◀ もどる</button>
      </nav>
    </section>
  );

  const Sources = (
    <section id="screen-sources" className="screen reading-screen active" data-screen>
      <div className="safe-top" />
      <TopBar left={topLeft.sources} muted={muted} onToggle={toggleMute} />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <h2 tabIndex={-1}>📚 <R t="資料《しりょう》（出典《しゅってん》）" /></h2>
          <p className="story-text"><R t="この ゲームの 数字《すうじ》や ことがらは、つぎの 資料《しりょう》で たしかめた ものだけ 使《つか》って います。" /></p>
          <ul className="source-list">
            {SOURCES.map((s, i) => (
              <li key={i}>
                <strong><R t={s.title} /></strong>
                <span><R t={s.use} /></span>
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a>
              </li>
            ))}
          </ul>
          <aside className="note-card"><p><R t={SOURCE_NOTE} /></p></aside>
        </article>
      </div>
      <nav className="nav nav-sticky safe-bottom" aria-label="資料ページの ボタン">
        <button className="btn btn-primary nav-one" type="button" onClick={press(() => go(from === "sources" ? "title" : from))}>◀ もどる</button>
      </nav>
    </section>
  );

  // ---- ゲーム画面 ----
  const clock = formatClock(hud.hour);
  const stageLabel = stage === 4 ? "おまけ" : `ステージ ${stage} / 3`;
  const noon = sunAt(lat, DECL[def.season], 12).alt;
  const noonCm = shadowCm(noon);
  const running = phase === "play" && !paused;
  const hot = !hud.shaded && hud.heat < 45;
  const heatPct = Math.round(hud.heat);
  const progress = Math.max(0, Math.min(1, (hud.hour - CFG.startHour) / (CFG.endHour - CFG.startHour)));
  const noonOf = (id) => Math.round(sunAt(PLACES.naha.lat, DECL[id], 12).alt);
  let missionText = HINTS.calm;
  if (paused) missionText = HINTS.paused;
  else if (hot) missionText = HINTS.hot;
  const stars = res ? starsOf(res.got) : 0;

  const Play = (
    <section id="screen-play" className="screen play-screen active" data-screen>
      <div className="safe-top" />
      <header className="hud">
        <div className="hud-title">
          <span className="eyebrow">{stageLabel}</span>
          <h2><R t={def.name} /></h2>
        </div>
        <SoundButton muted={muted} onToggle={toggleMute} />
      </header>

      <div className="scene-box">
        <Scene
          lat={lat}
          season={def.season}
          seed={def.seed}
          running={running}
          resetKey={resetKey}
          freezeHour={phase === "result" ? 12 : null}
          showAll={phase === "result" && stage >= 2}
          onHud={setHud}
          onEnd={onEnd}
          onEvent={onEvent}
        />
        <div className="chips chips-left" aria-live="off">
          <span className="chip"><R t={clock.ampm} /> {clock.text}</span>
          <span className="chip">
            {hud.alt >= 0 ? <>たいようの <R t="高《たか》さ" /> {Math.round(hud.alt)}°</> : <>たいようは <R t="出《で》" /> て いない</>}
          </span>
        </div>
        <div className="chips chips-right">
          <span className={"chip chip-heat" + (hud.heat < 35 ? " is-low" : "")}>
            <span className="gauge-label">げんき</span>
            <span className="gauge" role="progressbar" aria-label="げんき" aria-valuemin={0} aria-valuemax={100} aria-valuenow={heatPct}>
              <span className="gauge-fill" style={{ width: heatPct + "%" }} />
            </span>
          </span>
          <span className="chip"><span aria-hidden="true">💧</span> {hud.got} / {CFG.items}</span>
          <span className="chip"><R t={PLACES[def.place].label} />・<R t={SEASONS[def.season]} /></span>
        </div>

        {phase === "ready" && (
          <div className="overlay" role="status">
            <h3><R t={def.name} /></h3>
            <p><R t={def.intro} /></p>
            <p className="goal"><R t="ねらい：夕方《ゆうがた》まで げんきを なくさず、💧を 5つ あつめよう。" /></p>
          </div>
        )}
        {phase === "result" && res && (
          <div className="overlay" role="status">
            <h3>🌇 <R t="ステージ クリア！" /></h3>
            <p className="stars" aria-label={`ほし ${stars}こ。💧 ${res.got}こ`}>
              <span aria-hidden="true">{"★".repeat(stars)}{"☆".repeat(3 - stars)}</span> <span aria-hidden="true">💧</span> {res.got} / {CFG.items}
            </p>
            <p>
              <R t="お昼《ひる》の たいようの 高《たか》さ" /> {Math.round(noon)}°。1mの ぼうの かげは{" "}
              {noonCm == null || noonCm < 1 ? <R t="ほぼ 0cm" /> : <>{Math.round(noonCm)}cm</>}。
            </p>
            {stage === 3 && (
              <p>
                <R t="那覇《なは》の お昼《ひる》：夏《なつ》" /> {noonOf("summer")}°・<R t="春《はる》と 秋《あき》" /> {noonOf("equinox")}°・<R t="冬《ふゆ》" /> {noonOf("winter")}°
              </p>
            )}
            <p><R t={def.result} /></p>
          </div>
        )}
      </div>

      <div className="panel safe-bottom-controls">
        {phase === "ready" && (
          <div className="opt-row one">
            <button className="btn btn-primary opt next-btn" type="button" onClick={press(() => setPhase("play"), "step")}>
              スタート ▶
            </button>
          </div>
        )}

        {phase === "play" && (
          <>
            <div className={"mission" + (hot ? " mission-bad" : "")} role="status" aria-live="polite">
              <p className="mission-text"><R t={missionText} /></p>
            </div>
            <div className="slider-row">
              <span className="time-label" aria-live="off"><R t={clock.ampm} /> {clock.text}</span>
              <div className="timebar" role="progressbar" aria-label="1日の すすみ" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
                <span className="timebar-fill" style={{ width: progress * 100 + "%" }} />
                <span className="timebar-sun" aria-hidden="true" style={{ left: `calc(${progress * 100}% - 10px)` }}>☀</span>
              </div>
              <button
                className="btn btn-secondary play-btn"
                type="button"
                aria-pressed={paused}
                aria-label={paused ? "つづける" : "ひとやすみ"}
                onClick={press(() => setPaused((v) => !v))}
              >
                <span aria-hidden="true">{paused ? "▶" : "⏸"}</span>
              </button>
            </div>
          </>
        )}

        {phase === "result" && (
          <div className="opt-row two">
            <button className="btn btn-secondary opt" type="button" onClick={press(() => startStage(stage))}>
              もういちど
            </button>
            <button className="btn btn-primary opt next-btn" type="button" onClick={press(next, "step")}>
              {stage < 3 ? "つぎへ ▶" : <R t="けっかを 見《み》る ▶" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );

  const renderClear = (bonus) => {
    const c = bonus ? CLEAR.bonus : CLEAR.main;
    return (
      <section id={bonus ? "screen-clear-bonus" : "screen-clear"} className="screen reading-screen active" data-screen>
        <div className="safe-top" />
        <TopBar left={topLeft.clear} muted={muted} onToggle={toggleMute} />
        <div className="reading-scroll" data-reading-scroll>
          <article className="reading-card result-card">
            <div className="result-art" aria-hidden="true">🏅</div>
            <h2 tabIndex={-1}><R t={c.title} /></h2>
            <p className="badge-name"><R t={c.badge} /></p>
            <p className="story-text"><R t={c.text} /></p>
            <nav className="nav nav-final" aria-label="クリアのあとの ボタン">
              {!bonus && (
                <button className="btn btn-primary wide2" type="button" onClick={press(() => startStage(4), "step")}>
                  おまけステージ ▶
                </button>
              )}
              <button className="btn btn-secondary" type="button" onClick={press(() => startStage(1))}>もういちど</button>
              <button className="btn btn-secondary" type="button" onClick={press(() => go("sources"))}><R t="資料《しりょう》" /></button>
              <button className="btn btn-secondary wide2" type="button" onClick={press(() => go("title"))}>タイトルへ</button>
              <a className="btn btn-secondary btn-link wide2" href="../">ラボ<R t="一覧《いちらん》" /></a>
            </nav>
          </article>
        </div>
      </section>
    );
  };

  const Over = (
    <section id="screen-over" className="screen reading-screen active" data-screen>
      <div className="safe-top" />
      <TopBar left={topLeft.over} muted={muted} onToggle={toggleMute} />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card result-card">
          <div className="result-art" aria-hidden="true">🌙</div>
          <h2 tabIndex={-1}><R t={OVER.title} /></h2>
          <p className="story-text"><R t={OVER.text} /></p>
          <nav className="nav nav-final" aria-label="ゲームオーバーのあとの ボタン">
            <button className="btn btn-primary wide2" type="button" onClick={press(() => startStage(stage), "step")}>
              もういちど ▶
            </button>
            <button className="btn btn-secondary" type="button" onClick={press(() => go("title"))}>タイトルへ</button>
            <button className="btn btn-secondary" type="button" onClick={press(() => go("howto"))}>あそびかた</button>
          </nav>
        </article>
      </div>
    </section>
  );

  return (
    <main id="app" className="app-shell">
      {screen === "title" && Title}
      {screen === "intro" && Intro}
      {screen === "howto" && Howto}
      {screen === "adult" && Adult}
      {screen === "sources" && Sources}
      {screen === "play" && Play}
      {screen === "clear" && renderClear(false)}
      {screen === "clearBonus" && renderClear(true)}
      {screen === "over" && Over}
    </main>
  );
}
