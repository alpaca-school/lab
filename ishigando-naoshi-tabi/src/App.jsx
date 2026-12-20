import { useEffect, useState } from 'react';
import Stage from './Stage.jsx';
import { Title, CardScreen, MapScreen, Ending } from './Screens.jsx';
import { STAGES } from './data.js';
import { initAudio, setMutedSfx, sfx } from './sfx.js';

export default function App() {
  const [screen, setScreen] = useState('title');
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const [stars, setStars] = useState(STAGES.map(() => 0));
  const [muted, setMuted] = useState(false);

  useEffect(() => setMutedSfx(muted), [muted]);

  const start = () => {
    initAudio();
    sfx.tap();
    setStars(STAGES.map(() => 0));
    setI(0);
    setRun((r) => r + 1);
    setScreen('stage');
  };

  const stageDone = (s) => {
    setStars((a) => a.map((v, k) => (k === i ? s : v)));
    setScreen('card');
  };

  const cardNext = () => setScreen('map');

  const mapNext = () => {
    if (i >= STAGES.length - 1) {
      setScreen('ending');
    } else {
      setI(i + 1);
      setScreen('stage');
    }
  };

  return (
    <div className="app">
      {screen === 'title' && <Title onStart={start} muted={muted} onMute={setMuted} />}
      {screen === 'stage' && (
        <Stage key={`s${run}-${i}`} index={i} stage={STAGES[i]} fixed={i} onDone={stageDone} muted={muted} onMute={setMuted} />
      )}
      {screen === 'card' && <CardScreen key={`c${i}`} stageIndex={i} onNext={cardNext} />}
      {screen === 'map' && <MapScreen key={`m${i}`} from={i} to={i + 1} stars={stars} onNext={mapNext} />}
      {screen === 'ending' && <Ending stars={stars} onAgain={start} />}
    </div>
  );
}
