import { useEffect, useState } from 'react';
import Stage from './Stage.jsx';
import { Title, Intro, Adult, Sources, CardScreen, MapScreen, Ending } from './Screens.jsx';
import { STAGES } from './data.js';
import { initAudio, setMutedSfx, sfx, bgm } from './sfx.js';

// 読み物の画面（お話・おとなの方へ・出典）から もどる先を覚える
export default function App() {
  const [screen, setScreen] = useState('title');
  const [backTo, setBackTo] = useState('title');
  const [introSeen, setIntroSeen] = useState(false);
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const [stars, setStars] = useState(STAGES.map(() => 0));
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMutedSfx(muted);
    bgm.setMuted(muted);
  }, [muted]);

  // 画面を離れたら BGM を止める（タイマーを残さない）
  useEffect(() => () => bgm.stop(), []);
  // 第2版 §32.2：ブラウザ下部UIを含む「見えている高さ」を --app-height に反映（ピンチズーム中は更新しない）
  useEffect(() => {
    const sync = () => {
      const vv = window.visualViewport;
      if (vv && Math.abs((vv.scale || 1) - 1) > 0.01) return;
      const h = vv ? vv.height : window.innerHeight;
      if (h) document.documentElement.style.setProperty('--app-height', Math.round(h) + 'px');
    };
    sync();
    const t = setTimeout(sync, 120);
    window.addEventListener('resize', sync, { passive: true });
    window.addEventListener('orientationchange', sync, { passive: true });
    window.visualViewport?.addEventListener('resize', sync, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', sync);
      window.removeEventListener('orientationchange', sync);
      window.visualViewport?.removeEventListener('resize', sync);
    };
  }, []);

  const begin = () => {
    initAudio();
    sfx.tap();
    bgm.start();
    setStars(STAGES.map(() => 0));
    setI(0);
    setRun((r) => r + 1);
    setScreen('stage');
  };

  // 「はじめる」：最初の1回は「お話」を先に出す
  const start = () => {
    initAudio();
    if (!introSeen) {
      sfx.tap();
      setScreen('intro');
    } else begin();
  };

  const introGo = () => {
    setIntroSeen(true);
    begin();
  };

  const toTitle = () => {
    bgm.stop();
    setScreen('title');
  };

  const openAdult = (from) => {
    initAudio();
    sfx.tap();
    setBackTo(from);
    setScreen('adult');
  };

  const stageDone = (s) => {
    setStars((a) => a.map((v, k) => (k === i ? s : v)));
    setScreen('card');
  };

  const cardNext = () => setScreen('map');

  const mapNext = () => {
    if (i >= STAGES.length - 1) {
      bgm.stop();
      setScreen('ending');
    } else {
      setI(i + 1);
      setScreen('stage');
    }
  };

  return (
    <div className="app">
      {screen === 'title' && (
        <Title onStart={start} onAdult={() => openAdult('title')} muted={muted} onMute={setMuted} />
      )}
      {screen === 'intro' && <Intro onBack={() => setScreen('title')} onGo={introGo} />}
      {screen === 'adult' && (
        <Adult
          onBack={() => setScreen(backTo)}
          onSources={() => {
            setBackTo((b) => b);
            setScreen('sources');
          }}
        />
      )}
      {screen === 'sources' && <Sources onBack={() => setScreen('adult')} />}
      {screen === 'stage' && (
        <Stage
          key={`s${run}-${i}`}
          index={i}
          stage={STAGES[i]}
          fixed={i}
          onDone={stageDone}
          muted={muted}
          onMute={setMuted}
          onHome={toTitle}
        />
      )}
      {screen === 'card' && <CardScreen key={`c${i}`} stageIndex={i} onNext={cardNext} />}
      {screen === 'map' && <MapScreen key={`m${i}`} from={i} to={i + 1} stars={stars} onNext={mapNext} />}
      {screen === 'ending' && (
        <Ending
          stars={stars}
          onAgain={begin}
          onSources={() => {
            setBackTo('ending');
            setScreen('sources2');
          }}
          onAdult={() => openAdult('ending')}
        />
      )}
      {screen === 'sources2' && <Sources onBack={() => setScreen('ending')} />}
    </div>
  );
}
