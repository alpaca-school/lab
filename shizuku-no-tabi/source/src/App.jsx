import React from 'react';
import { STAGES, STAMPS, ORBS } from './stages.js';
import { createGame } from './engine.js';
import { setSoundOn, unlockAudio, setBgmMood } from './sfx.js';

const h = React.createElement;
const LAB_URL = 'https://lab.alpaca-school.okinawa/';

/* ===== 保存（このブラウザの中だけ。個人情報は集めない） ===== */
function loadSave(){ try{ return JSON.parse(localStorage.getItem('shizuku-save')||'{}'); }catch(e){ return {}; } }
function store(v){ try{ localStorage.setItem('shizuku-save',JSON.stringify(v)); }catch(e){} }

/* ===== ルビ付きテキスト：漢字《かな》 → <ruby>。長文はBudouXで折り返す ===== */
function T({text,tag,className,budoux,id}){
  const ref = React.useRef(null);
  React.useLayoutEffect(()=>{
    if(window.LabCore) window.LabCore.renderRubyText(ref.current,text,{budoux:!!budoux});
    else if(ref.current) ref.current.textContent=String(text).replace(/《[^》]*》/g,'');
  },[text,budoux]);
  return h(tag||'span',{ref,className,id});
}


/* 「つづきが あるよ」の合図：読む画面で下にまだ文章があるときだけ出す（見切れ防止） */
function MoreCue(){
  const ref = React.useRef(null);
  const [on,setOn] = React.useState(false);
  React.useEffect(()=>{
    const sc = ref.current && ref.current.previousElementSibling;
    if(!sc) return;
    const upd = ()=>setOn(sc.scrollHeight-(sc.scrollTop+sc.clientHeight)>1);
    upd(); sc.addEventListener('scroll',upd,{passive:true}); window.addEventListener('resize',upd);
    const t=setInterval(upd,400);
    return ()=>{ sc.removeEventListener('scroll',upd); window.removeEventListener('resize',upd); clearInterval(t); };
  },[]);
  return h('div',{ref,className:'more'+(on?' show':'')},'▼ したに つづきが あるよ');
}


function Scroll({children}){
  return h(React.Fragment,null,h('div',{className:'reading-scroll','data-reading-scroll':true},children),h(MoreCue));
}

/* ===== 画面の枠 ===== */
function Screen({cls,children}){ return h('section',{className:'screen active '+(cls||'')},h('div',{className:'safe-top'}),children); }

function HomeIcon(){
  return h('svg',{viewBox:'0 0 24 24','aria-hidden':'true'},h('path',{d:'M12 3.2 3 10.5v10.3h6v-6h6v6h6V10.5L12 3.2Zm7 15.6h-2v-6h-10v6H5v-7.3l7-5.7 7 5.7v7.3Z'}));
}
function HomeBtn({onClick}){
  return h('button',{className:'btn btn-secondary icon-home',type:'button','aria-label':'タイトルへ戻る',title:'ホーム',onClick},h(HomeIcon));
}

/* ===== 📖 せつめい（モーダル） ===== */
function Help({onClose}){
  const closeRef = React.useRef(null);
  React.useEffect(()=>{ closeRef.current&&closeRef.current.focus(); },[]);
  return h('div',{className:'lab-story-dialog',role:'dialog','aria-modal':'true','aria-labelledby':'help-title'},
    h('div',{className:'lab-story-card'},
      h('div',{className:'lab-story-head'},h('h2',{id:'help-title'},'📖 せつめい')),
      h('div',{className:'lab-story-scroll'},
        h(T,{tag:'p',className:'story-text',budoux:true,text:'ポタ（雨《あめ》つぶ）を 指《ゆび》で ひだり みぎに うごかそう。\n画面《がめん》を タップすると、近《ちか》くの なかまを あつめて 大《おお》きく なれるよ。'}),
        h(T,{tag:'p',className:'story-text',budoux:true,text:'★を とると、ガンジューが 水《みず》の ひみつを 教《おし》えて くれるよ。'}),
        h(T,{tag:'p',className:'story-text',budoux:true,text:'泥岩《でいがん》の 上《うえ》では、大《おお》きな ポタが 割《わ》って 進《すす》めるよ（ゲームの 中《なか》の きまりです）。'}),
        h(T,{tag:'p',className:'story-text',budoux:true,text:'まちがえても だいじょうぶ。何回《なんかい》でも ためせるよ。'})),
      h('div',{className:'lab-story-foot'},
        h('button',{ref:closeRef,className:'btn btn-primary btn-wide',style:{width:'100%'},type:'button',onClick:onClose},'とじる')))); }

/* ===== タイトル ===== */
function Title({go,onHelp}){
  return h(Screen,{cls:'title-screen'},
    h('div',{className:'sz-top'},
      h('a',{className:'btn btn-secondary btn-link sz-labl',style:{width:'auto'},href:LAB_URL},h(T,{text:'← 🔬 ラボ 一覧《いちらん》'})),
      h('div',{style:{display:'flex',gap:6}},
        h('button',{className:'btn btn-secondary',type:'button',onClick:()=>go('intro')},'🦙 お話'),
        h('button',{className:'btn btn-secondary',type:'button',onClick:onHelp},'📖 せつめい'))),
    h('div',{className:'title-content'},
      h('p',{className:'eyebrow'},h(T,{text:'アルパカすく〜るラボ（試作《しさく》）'})),
      h('h1',{style:{fontSize:'clamp(34px,10vw,50px)'}},'しずくのたび'),
      h(T,{tag:'p',className:'lead',budoux:true,text:'雨《あめ》つぶ「ポタ」になって、沖縄《おきなわ》の 地面《じめん》の 下《した》を 旅《たび》しよう。'}),
      h('div',{className:'demo-object','aria-hidden':'true'},'💧'),
      h('button',{className:'btn btn-primary btn-wide',type:'button',onClick:()=>go('intro')},'はじめる'),
      h('button',{className:'btn btn-secondary btn-wide',style:{marginTop:12},type:'button',onClick:()=>go('select')},'ステージを えらぶ'),
      h('button',{className:'btn btn-secondary btn-wide',style:{marginTop:12},type:'button',onClick:()=>go('adult')},h(T,{text:'👪 おとなの 方《かた》へ'})),
      h(T,{tag:'p',className:'microcopy',text:'試作版《ばん》です。配置《はいち》や 数字《すうじ》は 仮設定《かりせってい》です。'})));
}

/* ===== お話（第2版 §13.4・§36）：3ページの紙芝居。とばせる／タイトルから読み返せる ===== */
const STORY = [
  {title:'空《そら》から ぽとん',  emoji:'☁️💧', text:'空《そら》の 上《うえ》の 雲《くも》から、雨《あめ》つぶの 子《こ》ども「ポタ」が ぽとんと おちて きた。\n「ぼくは これから どこへ いくのかな？」'},
  {title:'ガンジューと であう',    emoji:'🦙',   text:'地面《じめん》の 上《うえ》で、アルパカの ガンジューが 手《て》を ふって いる。\n「ポタ、水《みず》は ぐるぐる めぐる もの。いっしょに 旅《たび》して、水《みず》の ひみつを さがそう！」'}
];
function Intro({go}){
  const [p,setP] = React.useState(0);
  const last = p===STORY.length, pg = STORY[p];
  return h(Screen,{cls:'reading-screen'},
    h(Scroll,null,
      h('article',{className:'reading-card'},
        h('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8}},
          h('p',{className:'eyebrow',style:{margin:0}},'お話 '+(p+1)+' / '+(STORY.length+1)),
          !last && h('button',{className:'btn btn-secondary',type:'button',style:{minHeight:44,padding:'4px 12px',fontSize:13},onClick:()=>go('play0')},h(T,{text:'とばして はじめる'}))),
        last ? h(React.Fragment,null,
          h('h2',{tabIndex:-1,style:{marginTop:10}},h(T,{text:'📖 あそびかた'})),
          h('ol',{className:'intro-steps'},
            h('li',null,h(T,{text:'ゆびを ひだり みぎに うごかして おちる'})),
            h('li',null,h(T,{text:'タップで なかまを あつめて 大《おお》きく なる'})),
            h('li',null,h(T,{text:'★を とって 水《みず》の ひみつを 知《し》る'}))),
          h(T,{tag:'p',className:'story-text',budoux:true,text:'まちがえても だいじょうぶ。何回《なんかい》でも ためせるよ。'}))
        : h(React.Fragment,null,
          h('div',{style:{fontSize:56,textAlign:'center',margin:'6px 0'},'aria-hidden':'true'},pg.emoji),
          h('h2',{tabIndex:-1},h(T,{text:pg.title})),
          h(T,{tag:'p',className:'story-text',budoux:true,text:pg.text})))),
    h('nav',{className:'nav nav-sticky safe-bottom','aria-label':'お話ページの操作'},
      h('button',{className:'btn btn-secondary',type:'button',onClick:()=>p===0?go('title'):setP(p-1)},h(T,{text:'◀ 戻《もど》る'})),
      last ? h('button',{className:'btn btn-primary',type:'button',onClick:()=>go('play0')},'はじめる ▶')
           : h('button',{className:'btn btn-primary',type:'button',onClick:()=>setP(p+1)},h(T,{text:'つぎへ ▶'}))));
}

/* ===== おとなの方へ（確認できた事実だけを書く） ===== */
function Adult({go}){
  return h(Screen,{cls:'reading-screen'},
    h(Scroll,null,
      h('article',{className:'reading-card'},
        h('p',{className:'eyebrow'},h(T,{text:'保護者《ほごしゃ》や 先生《せんせい》、まわりの おとなへ'})),
        h('h2',{tabIndex:-1},h(T,{text:'👪 おとなの 方《かた》へ'})),
        h(T,{tag:'p',className:'story-text',budoux:true,text:'このゲームは、「雨《あめ》つぶに なって 沖縄《おきなわ》の 地下水《ちかすい》を 旅《たび》する」という 依頼《いらい》から 作《つく》った 試作版《しさくばん》です。'}),
        h('p',{className:'story-text',style:{marginTop:12}},h(T,{budoux:true,text:'学《まな》べること：水《みず》の じゅんかん（雨《あめ》→ 地面《じめん》・ 川《かわ》→ 海《うみ》→ 雲《くも》）。森《もり》の 土《つち》の 水《みず》を ためる はたらき。石灰岩《せっかいがん》と 泥岩《でいがん》で 水《みず》の 通《とお》りやすさが ちがい、わき 水《みず》や どうくつと かんけいが あること。'})),
        h('p',{className:'story-text',style:{marginTop:12}},h(T,{budoux:true,text:'話《はな》して みよう：「ポタは どこを 通《とお》った？」「泥岩《でいがん》の 上《うえ》で 水《みず》は どうなった？」「海《うみ》の 水《みず》は そのあと どうなる？」'})),
        h('aside',{className:'note-card'},
          h('strong',null,h(T,{text:'仮設定《かりせってい》について'})),
          h(T,{tag:'p',budoux:true,text:'ステージの 地層《ちそう》の 配置《はいち》、ポタの 大《おお》きさ、泥岩《でいがん》を 割《わ》る きまりは、あそびやすくする ための 仮設定《かりせってい》で、実際《じっさい》の 地形《ちけい》や 地層《ちそう》の 再現《さいげん》では ありません。特定《とくてい》の 洞窟《どうくつ》や わき 水《みず》の 名前《なまえ》は、確認《かくにん》できて いないため 使《つか》って いません。'})),
        h('p',{className:'sz-small',style:{marginTop:10}},h(T,{budoux:true,text:'個人情報《こじんじょうほう》は 集《あつ》めません。記録《きろく》（スタンプ・ずかん）は、この 端末《たんまつ》の ブラウザ 内《ない》だけに 保存《ほぞん》されます。'})))),
    h('nav',{className:'nav nav-sticky safe-bottom','aria-label':'おとなの方へページの操作',style:{gridTemplateColumns:'1fr'}},
      h('button',{className:'btn btn-primary',type:'button',onClick:()=>go('title')},h(T,{text:'◀ 戻《もど》る'}))));
}

/* ===== ずかん ===== */
function Zukan({save,go}){
  const nS = STAMPS.filter(s=>save.stamps&&save.stamps[s.id]).length;
  return h(Screen,{cls:'reading-screen'},
    h(Scroll,null,
      h('article',{className:'reading-card'},
        h('h2',{tabIndex:-1},'📖 ずかん'),
        h('b',null,'スタンプ '+nS+' / '+STAMPS.length),
        h('div',{className:'sz-stamps'},STAMPS.map(s=>h('span',{key:s.id,title:s.title},(save.stamps&&save.stamps[s.id])?s.stamp:'❔'))),
        h('div',{className:'sz-list'},ORBS.map(o=>{ const ok=save.orbs&&save.orbs[o.id];
          return h('div',{key:o.id},ok?h('b',null,h(T,{text:'★ '+o.title})):h('b',null,'★ ???'),h('br'),ok?h(T,{text:o.text,budoux:true}):'まだ みつけていないよ'); })))),
    h('nav',{className:'nav nav-sticky safe-bottom','aria-label':'ずかんの操作'},
      h('button',{className:'btn btn-secondary',type:'button',onClick:()=>go('select')},h(T,{text:'◀ 戻《もど》る'})),
      h(HomeBtn,{onClick:()=>go('title')})));
}

/* ===== ステージ選択 ===== */
function Select({save,start,go}){
  const nS = Object.keys(save.stamps||{}).length, nO = Object.keys(save.orbs||{}).length;
  return h(Screen,{cls:'reading-screen'},
    h(Scroll,null,
      h('article',{className:'reading-card'},
        h('h2',{tabIndex:-1},'どこへ いく？'),
        STAGES.map(s=>h('button',{key:s.id,type:'button',className:'sz-stage',onClick:()=>start(s)},
          h('span',{className:'em','aria-hidden':'true'},s.emoji),
          h('span',null,h('b',null,h(T,{text:s.name})),h('small',null,h(T,{text:s.sub})),
            h('span',{className:'sz-stamps','aria-hidden':'true'},s.goals.map(g=>(save.stamps&&save.stamps[g.id])?g.stamp:'▫️').join(' '))))),
        h('button',{className:'btn btn-secondary',type:'button',style:{width:'100%',marginTop:14},onClick:()=>go('zukan')},'📖 ずかん  スタンプ'+nS+'/'+STAMPS.length+'  ★'+nO+'/'+ORBS.length))),
    h('nav',{className:'nav nav-sticky safe-bottom','aria-label':'ステージ選択の操作'},
      h('button',{className:'btn btn-secondary',type:'button',onClick:()=>go('title')},h(T,{text:'◀ 戻《もど》る'})),
      h(HomeBtn,{onClick:()=>go('title')})));
}

/* ===== あそぶ画面 ===== */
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
  return h('section',{className:'screen active sz-play'},
    h('canvas',{ref:cvs,'aria-label':'ゲームの画面。ゆびを ひだり みぎに うごかして あそぶ'}),
    h('div',{className:'sz-hud'},
      h('button',{className:'sz-iconbtn',type:'button','aria-label':'ステージ選択へ戻る',onClick:onExit},'⬅'),
      h('div',{className:'sz-name'},h(T,{text:stage.hud||stage.name})),
      h('div',{className:'sz-pill'},'💧×'+hud.size),
      h('div',{className:'sz-pill'},'★ '+hud.orbs+'/3'),
      h('button',{className:'sz-iconbtn',type:'button','aria-pressed':!sound,'aria-label':sound?'音をオフにする':'音をオンにする',onClick:()=>setSound(!sound)},sound?'🔊':'🔇')),
    hint && !banner && h('div',{className:'sz-hint'},'👆 ゆびを ひだり みぎ',
      hint2 && h('small',null,rise?'タップで ふわっと のぼる':'タップで なかまを あつめる')),
    banner && h('button',{type:'button',className:'sz-banner',onClick:()=>gameRef.current&&gameRef.current.dismiss()},
      h('div',{className:'al','aria-hidden':'true'},'🦙'),
      h('div',null,h('b',null,h(T,{text:'ガンジュー「はっけん！ '+banner.title+'」'})),h('span',null,h(T,{text:banner.text,budoux:true})),h('i',null,'タップで つづける'))));
}

/* ===== 結果（長文ページ） ===== */
function Result({stage,result,start,go}){
  const {g,info}=result; const idx=STAGES.findIndex(s=>s.id===stage.id), next=STAGES[idx+1];
  return h(Screen,{cls:'reading-screen'},
    h(Scroll,null,
      h('article',{className:'reading-card'},
        h('div',{className:'sz-stampbig','aria-hidden':'true'},g.stamp),
        h('p',{className:'eyebrow'},'ステージ '+(idx+1)+' / '+STAGES.length),
        h('h2',{tabIndex:-1},h(T,{text:g.title})),
        h(T,{tag:'p',className:'story-text',budoux:true,text:g.msg}),
        h('p',{className:'sz-small',style:{marginTop:8}},'💧 おおきさ '+info.size+'　★ '+info.orbs+'/3'),
        h('button',{className:'btn btn-secondary',type:'button',style:{width:'100%',marginTop:12},onClick:()=>go('select')},'ステージを えらぶ'),
        g.more && h('aside',{className:'note-card'},h('strong',null,h(T,{text:'本当《ほんとう》の お 話《はなし》'})),h(T,{tag:'p',budoux:true,text:g.more})))),
    h('nav',{className:'nav nav-sticky safe-bottom','aria-label':'結果ページの操作'},
      h('button',{className:'btn btn-secondary',type:'button',onClick:()=>start(stage)},'🔁 もういちど'),
      next ? h('button',{className:'btn btn-primary',type:'button',onClick:()=>start(next)},'つぎへ ▶')
           : h('button',{className:'btn btn-primary',type:'button',onClick:()=>go('final')},h(T,{text:'もっと 知《し》る ▶'}))));
}

/* ===== 最後のページ：出典・参考文献（実際に使ったものだけ） ===== */
const SOURCES = [
  ['林野庁「水源かん養機能」（森林土壌はスポンジに例えられ、雨をいったん蓄えて川へゆっくり送る）','https://www.rinya.maff.go.jp/j/suigen/suigen/con_1.html'],
  ['林野庁「令和4年度 森林・林業白書」特集（森林は降水を樹冠や下草等で受け止める）','https://www.rinya.maff.go.jp/j/kikaku/hakusyo/r4hakusyo_h/all/tokusyu1_1.html'],
  ['林野庁「水源の森百選」（沖縄本島の主要ダムと取水）','https://www.rinya.maff.go.jp/j/suigen/hyakusen/attach/pdf/index-100.pdf'],
  ['内閣官房「日本の地下水」抜粋 沖縄島（琉球層群の石灰岩が有力な帯水層）','https://www.cas.go.jp/jp/seisaku/gmpp/pdf/guide/reports/report/10_05.pdf'],
  ['全国地質調査業協会連合会 技術フォーラム2022「琉球石灰岩中の空洞・流入粘土の物理探査事例」（雨水は石灰岩に浸透し泥岩上面を流れる）','https://www.zenchiren.or.jp/forum/pdf/2022/2022_057.pdf'],
  ['日本地下水学会（島尻層群泥岩と琉球石灰岩の境界付近の湧泉）','https://jagh.jp/wp-content/uploads/2024/01/nihon_10_11.pdf'],
  ['科学技術振興機構 サイエンスウィンドウ（酸性になった雨水・地下水が石灰岩を溶かして鍾乳洞ができる）','https://scienceportal.jst.go.jp/gateway/sciencewindow/20190109_w10/'],
  ['内閣官房「水循環について」（太陽のエネルギーで蒸発→雲→雨→川→海）','https://www.cas.go.jp/jp/seisaku/mizu_junkan/about/index.html']
];
function Final({go,start}){
  return h(Screen,{cls:'reading-screen'},
    h(Scroll,null,
      h('article',{className:'reading-card'},
        h('p',{className:'eyebrow'},h(T,{text:'もっと 知《し》ろう'})),
        h('h2',{tabIndex:-1},h(T,{text:'ポタの 旅《たび》は つづくよ'})),
        h(T,{tag:'p',className:'story-text',budoux:true,text:'水《みず》は 森《もり》や 石灰岩《せっかいがん》を 通《とお》り、川《かわ》や わき 水《みず》に なり、海《うみ》へ。そして 太陽《たいよう》の 力《ちから》で 雲《くも》に なって、また 雨《あめ》に なるよ。いろいろな ルートで あそんで、ずかんを うめて みよう。'}),
        h('section',{className:'source-card sz-src','aria-labelledby':'source-title'},
          h('h3',{id:'source-title'},'📚 出典・参考文献'),
          h('p',null,h(T,{text:'このゲームで 使《つか》った 説明《せつめい》の 根拠《こんきょ》です（ステージの 配置《はいち》や 数字《すうじ》は ゲーム 用《よう》の 仮設定《かりせってい》です）。'})),
          h('ul',null,SOURCES.map(([t,u])=>h('li',{key:u},t,h('a',{className:'sz-link',href:u,target:'_blank',rel:'noopener noreferrer'},u))))),
        h('nav',{className:'nav nav-final','aria-label':'最終ページの操作'},
          h('button',{className:'btn btn-secondary',type:'button',onClick:()=>go('select')},h(T,{text:'◀ 戻《もど》る'})),
          h(HomeBtn,{onClick:()=>go('title')}),
          h('button',{className:'btn btn-primary',type:'button',onClick:()=>start(STAGES[0])},h(T,{text:'もう 一度《いちど》'})),
          h('a',{className:'btn btn-secondary btn-link',href:LAB_URL},h(T,{text:'ラボ 一覧《いちらん》'}))))));
}

export default function App(){
  const [screen,setScreen] = React.useState('title');
  const [stage,setStage] = React.useState(null);
  const [run,setRun] = React.useState(0);
  const [result,setResult] = React.useState(null);
  const [save,setSave] = React.useState(loadSave);
  const [sound,setSoundS] = React.useState(true);
  const [help,setHelp] = React.useState(false);
  const setSound = v=>{ setSoundOn(v); setSoundS(v); };
  const saveRef = React.useRef(save); saveRef.current=save;
  const known = React.useMemo(()=>new Set(Object.keys(save.orbs||{})),[screen,stage]);
  const update = fn=>{ const n=fn(JSON.parse(JSON.stringify(saveRef.current))); saveRef.current=n; setSave(n); store(n); };
  const onOrb = id=>update(s=>{ s.orbs=s.orbs||{}; s.orbs[id]=1; return s; });
  const onEnd = (g,info)=>{ update(s=>{ s.stamps=s.stamps||{}; s.stamps[g.id]=1; return s; }); setResult({g,info}); setScreen('result'); };
  const start = s=>{ setResult(null); setStage(s); setRun(r=>r+1); setScreen('play'); };
  const go = id=>{ if(id==='play0') start(STAGES[0]); else setScreen(id); };

  const [unlocked,setUnlocked] = React.useState(false);
  React.useEffect(()=>{ const f=()=>{ unlockAudio(); setUnlocked(true); }; document.addEventListener('pointerdown',f,{once:true,capture:true}); return ()=>document.removeEventListener('pointerdown',f,true); },[]);
  React.useEffect(()=>{ if(!unlocked) return;
    const mood = screen==='play' && stage ? (stage.id===1?'forest':stage.id===2?'cave':'sky') : 'calm';
    setBgmMood(mood); },[unlocked,screen,stage,sound]);
  React.useEffect(()=>{ const sc=document.querySelector('[data-reading-scroll]'); if(sc) sc.scrollTop=0;
    const hd=document.querySelector('h1,h2[tabindex="-1"]'); if(hd&&hd.focus) hd.focus({preventScroll:true}); },[screen]);

  let view;
  if(screen==='play') view = h(Play,{key:'run'+run,stage,known,onOrb,onEnd,onExit:()=>setScreen('select'),sound,setSound});
  else if(screen==='zukan') view = h(Zukan,{save,go});
  else if(screen==='result') view = h(Result,{stage,result,start,go});
  else if(screen==='select') view = h(Select,{save,start,go});
  else if(screen==='intro') view = h(Intro,{go});
  else if(screen==='adult') view = h(Adult,{go});
  else if(screen==='final') view = h(Final,{go,start});
  else view = h(Title,{go,onHelp:()=>setHelp(true)});
  return h(React.Fragment,null,h('div',{style:{display:'contents'},inert:help?'':undefined,'aria-hidden':help?'true':undefined},view),help&&h(Help,{onClose:()=>setHelp(false)}));
}
