/* ===== 音(かんたんなビープ) ===== */
let AC = null; let SOUND = true;
export const setSoundOn = v => { SOUND = v; };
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

