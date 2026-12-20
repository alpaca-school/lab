import React from 'react';
import { STAGES, STAMPS, ORBS } from './stages.js';
import { createGame } from './engine.js';
import { setSoundOn } from './sfx.js';

const h = React.createElement;

/* ===== React UI ===== */
function loadSave(){ try{ return JSON.parse(localStorage.getItem('shizuku-save')||'{}'); }catch(e){ return {}; } }
function store(v){ try{ localStorage.setItem('shizuku-save',JSON.stringify(v)); }catch(e){} }

function Zukan({save,onClose}){
  return h('div',{className:'screen'},
    h('h1',{style:{fontSize:26}},'📖 ずかん'),
    h('div',{className:'list'},
      h('div',null,h('b',null,'スタンプ '+STAMPS.filter(s=>save.stamps&&save.stamps[s.id]).length+' / '+STAMPS.length),h('br'),
        STAMPS.map(s=>h('span',{key:s.id,className:'stamps',title:s.title},(save.stamps&&save.stamps[s.id])?s.stamp:'❔'))),
      ORBS.map(o=>{ const ok=save.orbs&&save.orbs[o.id]; return h('div',{key:o.id},h('b',null,ok?('★ '+o.title):'★ ???'),h('br'),ok?o.text:'まだ みつけていないよ'); })),
    h('button',{className:'btn',onClick:onClose},'もどる'));
}

function Play({stage,known,onOrb,onEnd,onExit,sound,setSound}){
  const cvs = React.useRef(null), gameRef = React.useRef(null);
  const [hud,setHud] = React.useState({size:1,orbs:0});
  const [banner,setBanner] = React.useState(null);
  const [hint,setHint] = React.useState(true);
  const [hint2,setHint2] = React.useState(false);
  React.useEffect(()=>{
    setHint(true); setHint2(false);
    const g = createGame(cvs.current, stage, {
      onHud:setHud, onOrb, onEnd, onBanner:setBanner, onDrag:()=>setHint(false) }, known);
    gameRef.current = g; window.__game = g;
    const t1=setTimeout(()=>setHint2(true),3500), t2=setTimeout(()=>setHint(false),9000);
    return ()=>{ g.stop(); clearTimeout(t1); clearTimeout(t2); };
  },[stage]);
  const rise = stage.mode==='rise';
  return h('div',{className:'app'},
    h('canvas',{ref:cvs}),
    h('div',{className:'hud'},
      h('button',{className:'btn sub small',style:{pointerEvents:'auto'},onClick:onExit},'⬅'),
      h('div',{className:'name'},stage.name),
      h('div',{className:'pill'},'💧×'+hud.size),
      h('div',{className:'pill'},'★ '+hud.orbs+'/3'),
      h('button',{className:'btn sub small',style:{pointerEvents:'auto'},onClick:()=>setSound(!sound)},sound?'🔊':'🔇')),
    hint && !banner && h('div',{className:'hint'},'👆 ゆびを ひだり みぎ',
      hint2 && h('small',null,rise?'タップで ふわっと のぼる':'タップで なかまを あつめる')),
    banner && h('div',{className:'banner',onClick:()=>gameRef.current&&gameRef.current.dismiss()},
      h('div',{className:'al'},'🦙'),
      h('div',null,h('b',null,'ガンジュー「はっけん! '+banner.title+'」'),h('span',null,banner.text),h('i',null,'タップで つづける'))));
}

export default function App(){
  const [screen,setScreen] = React.useState('title');
  const [stage,setStage] = React.useState(null);
  const [run,setRun] = React.useState(0);
  const [result,setResult] = React.useState(null);
  const [save,setSave] = React.useState(loadSave);
  const [sound,setSoundS] = React.useState(true);
  const setSound = v=>{ setSoundOn(v); setSoundS(v); };
  const saveRef = React.useRef(save); saveRef.current=save;
  const known = React.useMemo(()=>new Set(Object.keys(save.orbs||{})),[screen,stage]);
  const update = fn=>{ const n=fn(JSON.parse(JSON.stringify(saveRef.current))); saveRef.current=n; setSave(n); store(n); };
  const onOrb = id=>update(s=>{ s.orbs=s.orbs||{}; s.orbs[id]=1; return s; });
  const onEnd = (g,info)=>{ update(s=>{ s.stamps=s.stamps||{}; s.stamps[g.id]=1; return s; }); setResult({g,info}); setScreen('result'); };
  const start = s=>{ setResult(null); setStage(s); setRun(r=>r+1); setScreen('play'); };
  const nStamps = Object.keys(save.stamps||{}).length, nOrbs = Object.keys(save.orbs||{}).length;

  if(screen==='play') return h(Play,{key:'run'+run,stage,known,onOrb,onEnd,onExit:()=>setScreen('select'),sound,setSound});
  if(screen==='zukan') return h('div',{className:'app'},h(Zukan,{save,onClose:()=>setScreen('select')}));
  if(screen==='result'){ const {g,info}=result; const idx=STAGES.findIndex(s=>s.id===stage.id), next=STAGES[idx+1];
    return h('div',{className:'app'},h('div',{className:'screen'},
      h('div',{className:'stampbig'},g.stamp), h('h1',{style:{fontSize:28}},g.title), h('p',null,g.msg),
      h('p',null,'💧 おおきさ '+info.size+'　★ '+info.orbs+'/3'),
      h('button',{className:'btn',onClick:()=>start(stage)},'🔁 もういちど'),
      next && h('button',{className:'btn',onClick:()=>start(next)},'つぎへ ▶'),
      h('button',{className:'btn sub',onClick:()=>setScreen('select')},'えらぶ へ'))); }
  if(screen==='select') return h('div',{className:'app'},h('div',{className:'screen'},
    h('h1',{style:{fontSize:26}},'どこへ いく?'),
    STAGES.map(s=>h('button',{key:s.id,className:'card',onClick:()=>start(s)},
      h('span',{className:'em'},s.emoji),
      h('span',null,h('b',null,s.name),h('small',null,s.sub),h('br'),
        h('small',{className:'stamps'},s.goals.map(g=>(save.stamps&&save.stamps[g.id])?g.stamp:'▫️').join(' '))))),
    h('button',{className:'btn sub',onClick:()=>setScreen('zukan')},'📖 ずかん  スタンプ'+nStamps+'/'+STAMPS.length+' ★'+nOrbs+'/'+ORBS.length),
    h('button',{className:'btn sub small',onClick:()=>setScreen('title')},'タイトルへ')));
  return h('div',{className:'app'},h('div',{className:'screen'},
    h('div',{style:{fontSize:70}},'💧'),
    h('h1',null,'しずくのたび'),
    h('p',null,'雨つぶ「ポタ」になって、沖縄の地面の下を旅しよう。'),
    h('button',{className:'btn',style:{fontSize:22,padding:'16px 40px'},onClick:()=>start(STAGES[0])},'▶ はじめる'),
    h('button',{className:'btn sub',onClick:()=>setScreen('select')},'ステージを えらぶ'),
    h('p',{className:'note'},'試作版です。地層の配置や数字は、あそびやすくするための「仮設定」です。')));
}

