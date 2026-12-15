import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Scene from "./Scene.jsx";
import { R } from "./ruby.jsx";
import { audio } from "./audio.js";
import { PLACES, DECL, sunAt, shadowCm, formatClock } from "./sun.js";
import {
  TITLE, INTRO, HOWTO, ADULT, SOURCES, SOURCE_NOTE, STAGES, SEASONS, CLEAR, OVER
} from "./content.js";

const HOUR_MIN = 4.5;
const HOUR_MAX = 19.5;
const SEASON_IDS = ["summer", "equinox", "winter"];
const PLACE_IDS = ["naha", "tokyo", "tropic"];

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

function Lives({ lives }) {
  return (
    <span className="lives" role="img" aria-label={`のこりの ☀ は ${lives}こ`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < lives ? "sun-on" : "sun-off"} aria-hidden="true">
          {i < lives ? "☀" : "●"}
        </span>
      ))}
    </span>
  );
}

export default function App() {
  const [screen, setScreen] = useState("title");
  const [from, setFrom] = useState("title");
  const [muted, setMuted] = useState(false);
  const [stage, setStage] = useState(1);
  const [si, setSi] = useState(0);
  const [lives, setLives] = useState(3);
  const [hour, setHour] = useState(9);
  const [season, setSeason] = useState("equinox");
  const [place, setPlace] = useState("naha");
  const [vSeason, setVSeason] = useState([]);
  const [vPlace, setVPlace] = useState([]);
  const [msg, setMsg] = useState(null);
  const [solved, setSolved] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [celebrate, setCelebrate] = useState(0);
  const [wrong, setWrong] = useState(0);
  const overTimer = useRef(null);
  const lastTick = useRef(0);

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
  const step = def.steps[si];
  const lat = PLACES[place].lat;
  const sun = useMemo(() => sunAt(lat, DECL[season], hour), [lat, season, hour]);
  const cm = shadowCm(sun.alt);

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

  const startStage = (n) => {
    const s = STAGES[n];
    if (overTimer.current) clearTimeout(overTimer.current);
    setStage(n);
    setSi(0);
    setLives(3);
    setHour(s.init.hour);
    setSeason(s.init.season);
    setPlace(s.init.place);
    setVSeason([]);
    setVPlace([]);
    setMsg(null);
    setSolved(false);
    setPlaying(false);
    setScreen("play");
  };

  useEffect(() => () => overTimer.current && clearTimeout(overTimer.current), []);

  // 自動で時間をすすめる
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setHour((h) => {
        const nh = h + 0.06;
        if (nh >= HOUR_MAX) {
          setPlaying(false);
          return HOUR_MAX;
        }
        return nh;
      });
    }, 50);
    return () => clearInterval(id);
  }, [playing]);

  // まちがいのヒントは、しばらくしたら消す
  useEffect(() => {
    if (!msg || msg.kind !== "bad") return undefined;
    const id = setTimeout(() => setMsg(null), 5000);
    return () => clearTimeout(id);
  }, [msg]);

  // 太陽の高さに合わせて、BGM のあかるさを変える
  useEffect(() => {
    if (screen === "play") audio.setMood(sun.alt);
  }, [sun.alt, screen]);

  // ---- ミッションの状態 ----
  const visitedList = def.visit ? (def.visit.type === "season" ? vSeason : vPlace) : [];
  const allVisited = def.visit ? def.visit.need.every((n) => visitedList.includes(n)) : true;
  const inRange = step.kind === "time" ? Math.abs(hour - step.target) <= step.tol : false;
  let phase;
  if (solved) phase = "solved";
  else if (step.kind === "time") phase = inRange ? "ask" : "set";
  else if (step.kind === "find") phase = "find";
  else phase = allVisited ? "ask" : "observe";

  let missionText = "";
  if (step.kind === "time") missionText = phase === "ask" ? step.ask : step.set;
  else if (step.kind === "find") missionText = step.text;
  else missionText = phase === "ask" ? step.ask : def.observe;

  const miss = useCallback(
    (text) => {
      audio.sfx("ng");
      setWrong((w) => w + 1);
      const nl = lives - 1;
      setLives(nl);
      setPlaying(false);
      if (nl <= 0) {
        setMsg({ kind: "bad", text: "あれれ… ☀が なくなっちゃった。" });
        overTimer.current = setTimeout(() => {
          audio.sfx("over");
          setScreen("over");
        }, 900);
      } else {
        setMsg({ kind: "bad", text });
      }
    },
    [lives]
  );

  const succeed = (text) => {
    audio.sfx("ok");
    setCelebrate((c) => c + 1);
    setSolved(true);
    setPlaying(false);
    setMsg({ kind: "good", text });
  };

  const answer = (v) => {
    if (solved || lives <= 0) return;
    if (v === step.ans) succeed(step.good);
    else miss(step.hint);
  };

  const onPickSelector = (kind, id) => {
    if (solved || lives <= 0) return;
    if (kind === "season") {
      setSeason(id);
      if (!allVisited) setVSeason((v) => (v.includes(id) ? v : [...v, id]));
      else answer(id);
    } else {
      setPlace(id);
      if (!allVisited) setVPlace((v) => (v.includes(id) ? v : [...v, id]));
      else answer(id);
    }
  };

  const onFind = () => {
    if (solved || lives <= 0) return;
    if (Math.abs(hour - step.target) <= step.tol) succeed(step.good);
    else miss(hour < step.target ? step.hintEarly : step.hintLate);
  };

  const next = () => {
    setMsg(null);
    setSolved(false);
    if (si + 1 < def.steps.length) {
      setSi(si + 1);
      return;
    }
    if (stage === 1) startStage(2);
    else if (stage === 2) startStage(3);
    else {
      audio.sfx("clear");
      setScreen(stage === 3 ? "clear" : "clearBonus");
    }
  };

  const onSlider = (e) => {
    const v = parseFloat(e.target.value);
    setHour(v);
    setPlaying(false);
    const now = performance.now();
    if (now - lastTick.current > 90) {
      lastTick.current = now;
      audio.sfx("tick");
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
        <button className="btn btn-primary btn-wide" id="start-btn" type="button" onClick={press(() => go("intro"), "step")}>
          はじめる
        </button>
        <div className="title-grid">
          <button className="btn btn-secondary" type="button" onClick={press(() => go("howto"))}>
            あそびかた
          </button>
          <button className="btn btn-secondary" type="button" onClick={press(() => go("sources"))}>
            <R t="資料《しりょう》" />
          </button>
        </div>
        <button className="btn btn-secondary btn-wide" type="button" onClick={press(() => go("adult"))}>
          👪 <R t="おとなの方《かた》へ" />
        </button>
      </div>
    </section>
  );

  const Intro = (
    <section id="screen-intro" className="screen reading-screen active" data-screen>
      <div className="safe-top" />
      <TopBar left={topLeft.intro} muted={muted} onToggle={toggleMute} />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <h2 tabIndex={-1}>📖 このゲームの お話</h2>
          <p className="story-text"><R t={INTRO.text} /></p>
          <ol className="intro-steps">
            {INTRO.steps.map((t, i) => (
              <li key={i}><R t={t} /></li>
            ))}
          </ol>
          <p className="story-text"><R t={INTRO.safe} /></p>
        </article>
      </div>
      <nav className="nav nav-sticky safe-bottom" aria-label="お話ページの ボタン">
        <button className="btn btn-secondary" type="button" onClick={press(() => go("title"))}>◀ もどる</button>
        <button className="btn btn-primary" type="button" onClick={press(() => go("howto"), "step")}>つぎへ ▶</button>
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
          <p className="story-text"><R t="かげの さきに いる くろい 子《こ》が「かげまる」だよ。" /></p>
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
  const clock = formatClock(hour);
  const altText =
    sun.alt >= 0 ? (
      <>たいようの <R t="高《たか》さ" /> {Math.round(sun.alt)}°</>
    ) : (
      <>たいようは <R t="出《で》" /> て いないよ</>
    );
  const cmText =
    cm == null ? (
      <>かげは とても ながい</>
    ) : cm >= 300 ? (
      <>ぼう1mの かげ 3m いじょう</>
    ) : (
      <>ぼう1mの かげ {Math.round(cm)}cm</>
    );
  const stageLabel = stage === 4 ? "おまけ" : `ステージ ${stage} / 3`;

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
          season={season}
          hour={hour}
          showAll={def.showAll}
          celebrate={celebrate}
          wrong={wrong}
        />
        <div className="chips chips-left" aria-live="off">
          <span className="chip">{altText}</span>
          <span className="chip">{cmText}</span>
        </div>
        <div className="chips chips-right">
          <span className="chip"><Lives lives={lives} /></span>
          <span className="chip"><R t={PLACES[place].label} />・<R t={SEASONS[season]} /></span>
        </div>
      </div>

      <div className="panel safe-bottom-controls">
        <div className={"mission" + (msg ? " mission-" + msg.kind : "")} role="status" aria-live="polite">
          <p className="mission-text">
            <R t={msg ? msg.text : missionText} />
          </p>
        </div>

        {def.ui.slider && !solved && (
          <div className="slider-row">
            <span className="time-label" aria-live="off">
              <R t={clock.ampm} /> {clock.text}
            </span>
            <div className="slider-wrap">
              {step.kind === "time" && (
                <span
                  className="target-flag"
                  aria-hidden="true"
                  style={{ left: `calc(14px + (100% - 28px) * ${(step.target - HOUR_MIN) / (HOUR_MAX - HOUR_MIN)})` }}
                >
                  ▼
                </span>
              )}
              <input
                className="slider"
                type="range"
                min={HOUR_MIN}
                max={HOUR_MAX}
                step={0.25}
                value={hour}
                onChange={onSlider}
                aria-label="時間を うごかす スライダー"
              />
            </div>
            <button
              className="btn btn-secondary play-btn"
              type="button"
              aria-pressed={playing}
              aria-label={playing ? "とめる" : "じどうで うごかす"}
              onClick={press(() => {
                if (hour >= HOUR_MAX - 0.1) setHour(HOUR_MIN);
                setPlaying((p) => !p);
              })}
            >
              <span aria-hidden="true">{playing ? "⏸" : "▶"}</span>
            </button>
          </div>
        )}

        {step.kind === "time" && !solved && (
          <div className="opt-row">
            {step.opts.map((o) => (
              <button
                key={o.v}
                className="btn btn-primary opt"
                type="button"
                disabled={phase !== "ask"}
                onClick={press(() => answer(o.v))}
              >
                <R t={o.label} />
              </button>
            ))}
          </div>
        )}

        {step.kind === "find" && phase !== "solved" && (
          <div className="opt-row one">
            <button className="btn btn-primary opt" type="button" onClick={press(onFind, "step")}>
              <R t={step.btn} />
            </button>
          </div>
        )}

        {step.kind === "pick" && def.ui.season && !solved && (
          <div className="opt-row">
            {SEASON_IDS.map((id) => (
              <button
                key={id}
                className={"btn opt sel sel-" + id + (season === id ? " is-on" : "")}
                type="button"
                aria-pressed={season === id}
                disabled={solved}
                onClick={press(() => onPickSelector("season", id))}
              >
                <R t={SEASONS[id]} />
              </button>
            ))}
          </div>
        )}

        {step.kind === "pick" && def.ui.place && !solved && (
          <div className="opt-row">
            {PLACE_IDS.map((id) => (
              <button
                key={id}
                className={"btn opt sel sel-place" + (place === id ? " is-on" : "")}
                type="button"
                aria-pressed={place === id}
                disabled={solved}
                onClick={press(() => onPickSelector("place", id))}
              >
                <R t={PLACES[id].label} />
              </button>
            ))}
          </div>
        )}

        {solved && (
          <div className="opt-row one">
            <button className="btn btn-primary opt next-btn" type="button" onClick={press(next, "step")}>
              {si + 1 < def.steps.length || stage < 3 ? "つぎへ ▶" : "けっかを 見《み》る ▶"}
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
