/* ===== 音(かんたんなビープ) ===== */
let AC = null; let SOUND = true;
export const setSoundOn = v => { SOUND = v; if(!v) stopBgm(); else if(MOOD) startBgm(MOOD); };
function ensureAC(){ AC = AC || new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); return AC; }
/* iPhone対策：本物のタップの中で呼ぶ。音のロック解除 */
export function unlockAudio(){ try{ ensureAC(); }catch(e){} }
export const getAC = () => AC;
export function beep(f, d, type, vol, slide){
  if(!SOUND) return;
  try{
    AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type||'sine'; o.frequency.value = f;
    if(slide) o.frequency.linearRampToValueAtTime(slide, AC.currentTime+d);
    g.gain.value = vol||0.08; g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime+d);
    o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime+d);
  }catch(e){}
}
export const SFX = {
  get:()=>beep(700,0.12,'sine',0.08,1000), orb:()=>{beep(880,0.15,'triangle',0.1,1320);setTimeout(()=>beep(1320,0.2,'triangle',0.08),90)},
  tap:()=>beep(300,0.15,'sine',0.07,520), brk:()=>beep(160,0.35,'sawtooth',0.1,50), goal:()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,0.25,'triangle',0.1),i*110))},
  puff:()=>beep(420,0.1,'sine',0.05,640), hit:()=>beep(200,0.05,'sine',0.03) };


/* ===== BGM（合成音。音声ファイルなし）。琉球音階（ド・ミ・ファ・ソ・シ）でゆったり ===== */
const SCALE = [0,4,5,7,11];           // 琉球音階
const MOODS = {
  calm:   { root:60, bpm:64, vol:0.045, pad:[0,7], oct:[0,12], dens:0.55, echo:0.35, wave:'sine' },
  forest: { root:62, bpm:76, vol:0.045, pad:[0,7], oct:[0,12], dens:0.7,  echo:0.25, wave:'triangle' },
  cave:   { root:55, bpm:58, vol:0.05,  pad:[0,5], oct:[0,12], dens:0.4,  echo:0.55, wave:'sine' },
  sky:    { root:67, bpm:88, vol:0.04,  pad:[0,7], oct:[12,24],dens:0.75, echo:0.3,  wave:'triangle' }
};
let MOOD = null, timer = null, nextT = 0, step = 0, master = null, delay = null, lastDeg = 2;
const mtof = m => 440*Math.pow(2,(m-69)/12);
function note(m, t, dur, vol, wave){
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = wave; o.frequency.value = mtof(m);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t+0.04); g.gain.exponentialRampToValueAtTime(0.0001, t+dur);
  o.connect(g); g.connect(master); if(delay) g.connect(delay);
  o.start(t); o.stop(t+dur+0.05);
}
function schedule(){
  const M = MOODS[MOOD]; if(!M || !AC) return;
  const beat = 60/M.bpm/2;                  // 8分音符
  while(nextT < AC.currentTime + 0.4){
    const bar = Math.floor(step/8), pos = step%8;
    if(pos===0){ const chord = bar%2===0 ? M.pad : [M.pad[0]+5, M.pad[1]+5];
      chord.forEach(c=>note(M.root-12+c, nextT, beat*7.5, 0.5, 'sine')); }
    if(Math.random() < M.dens && pos%2===0 || (pos%2===1 && Math.random()<M.dens*0.35)){
      lastDeg = Math.max(0, Math.min(SCALE.length*2-1, lastDeg + [-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));
      const deg = lastDeg%SCALE.length, oct = Math.floor(lastDeg/SCALE.length)*12;
      note(M.root + M.oct[0] + SCALE[deg] + oct, nextT, beat*2.4, 0.7, M.wave);
    }
    nextT += beat; step++;
  }
}
export function startBgm(mood){
  MOOD = mood;
  if(!SOUND) return;
  try{
    ensureAC();
    if(timer){ clearInterval(timer); timer=null; }
    if(master){ try{ master.disconnect(); }catch(e){} }
    const M = MOODS[mood];
    master = AC.createGain(); master.gain.value = M.vol; master.connect(AC.destination);
    delay = AC.createDelay(1.0); delay.delayTime.value = 0.42;
    const fb = AC.createGain(); fb.gain.value = M.echo; const wet = AC.createGain(); wet.gain.value = 0.5;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
    nextT = AC.currentTime + 0.1; step = 0;
    timer = setInterval(schedule, 120); schedule();
  }catch(e){}
}
export function stopBgm(){
  if(timer){ clearInterval(timer); timer=null; }
  if(master){ const m=master; master=null; try{ m.gain.setTargetAtTime(0.0001, AC.currentTime, 0.15); setTimeout(()=>{ try{m.disconnect();}catch(e){} },800); }catch(e){} }
}
export function setBgmMood(mood){ if(mood!==MOOD || !timer) startBgm(mood); }
if(typeof document!=='undefined') document.addEventListener('visibilitychange',()=>{
  if(!AC) return;
  if(document.hidden){ stopBgm(); } else if(MOOD && SOUND){ startBgm(MOOD); } });
