import { W, MEDIUM, BREAK_SIZE, MAX_SIZE } from './stages.js';
import { SFX, beep, getAC } from './sfx.js';

/* ===== ゲーム本体(canvas) ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

export function createGame(canvas, S0, cb, known){
  const ctx = canvas.getContext('2d');
  const S = {...S0, bars:S0.bars.map(b=>({...b,broken:false}))};
  let cw=1,ch=1,scale=1,viewH=640,dpr=1;
  const rise = S.mode==='rise';
  const d = {x:S.start[0], y:S.start[1], vx:0, vy:rise?-120:0, size:1, r:11, blink:0, face:'smile'};
  const friends = S.friends.map(([x,y],i)=>({x,y,vx:0,vy:0,alive:true,ph:i*1.7}));
  const orbs = S.orbs.map(o=>({...o,got:false}));
  const parts = []; const trail = [];
  const ptr = {down:false,x:180,t:0,sx:0,sy:0,moved:0};
  let stuckT=0, lastY=d.y; let cam = {y:0}; let time=0, tapCd=0, magnet=0, shake=0, ended=false, endTimer=0, endGoal=null;
  let banner=null, bannerT=0, hintCool=0, toast=null, toastT=0, orbCount=0, running=true, raf=0, last=performance.now();
  const rnd = mulberry(S.id*977);
  // 背景のかざり
  const decor = S.zones.map(z=>{
    const n = Math.floor((z.x2-z.x1)*(z.y2-z.y1)/ (z.type==='air'?1e9:1800));
    return Array.from({length:n},()=>({x:z.x1+rnd()*(z.x2-z.x1), y:z.y1+rnd()*(z.y2-z.y1), r:2+rnd()*5, a:rnd()}));
  });
  const rain = Array.from({length:40},()=>({x:rnd()*W,y:rnd()*700,s:300+rnd()*200}));

  const radius = ()=> 11 + (d.size-1)*2.6;
  function medium(x,y){ for(const z of S.zones){ if(x>=z.x1&&x<=z.x2&&y>=z.y1&&y<z.y2) return z; } return S.zones[0]; }
  function burst(x,y,n,color,sp){ for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(sp||120)*(0.3+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,life:0.6+Math.random()*0.5,max:1,c:color,r:2+Math.random()*3});}}

  function resize(){
    const r = canvas.getBoundingClientRect(); dpr=Math.min(2,window.devicePixelRatio||1);
    cw=r.width||360; ch=r.height||640; canvas.width=Math.round(cw*dpr); canvas.height=Math.round(ch*dpr);
    scale=cw/W; viewH=ch/scale;
  }

  function collide(s){
    if(s.broken) return false;
    const dx=s.x2-s.x1, dy=s.y2-s.y1, len2=dx*dx+dy*dy||1;
    let t=((d.x-s.x1)*dx+(d.y-s.y1)*dy)/len2; t=Math.max(0,Math.min(1,t));
    const px=s.x1+t*dx, py=s.y1+t*dy;
    let nx=d.x-px, ny=d.y-py; let dist=Math.hypot(nx,ny); const minD=d.r+s.th/2;
    if(dist>=minD) return false;
    if(s.type==='mud'){
      if(d.size>=BREAK_SIZE){ s.broken=true; shake=0.5; SFX.brk(); burst(px,py,40,'#b79a82',260); burst(px,py,20,'#7ec8ff',200); showToast('ばきっ!'); return false; }
      if(hintCool<=0){ showToast('もっと なかまを あつめよう！'); hintCool=3; }
    }
    if(dist<0.001){ nx=0; ny=-1; dist=1; } else { nx/=dist; ny/=dist; }
    d.x+=nx*(minD-dist); d.y+=ny*(minD-dist);
    const vn=d.vx*nx+d.vy*ny; if(vn<0){ d.vx-=vn*nx; d.vy-=vn*ny; }
    if(ny<-0.15){ // 上にのっている → ななめにすべる
      const L=Math.sqrt(len2); let tx=dx/L, ty=dy/L; if(ty<0){tx=-tx;ty=-ty;}
      if(Math.abs(ty)<0.04){ tx = (d.x<W/2)?1:-1; ty=0.04; }
      const m=MEDIUM[medium(d.x,d.y).type]||MEDIUM.air;
      const sp=d.vx*tx+d.vy*ty; const use=Math.max(sp,m.slide);
      d.vx=tx*use; d.vy=ty*use;
    }
    return true;
  }

  function showToast(t){ toast=t; toastT=1.6; }

  function doTap(){
    if(ended) return;
    if(banner){ if(bannerT>0.5) closeBanner(); return; }
    if(rise) return;
    if(tapCd<=0){ magnet=0.6; tapCd=0.9; SFX.tap(); burst(d.x,d.y,10,'#bfe8ff',90); }
  }
  function closeBanner(){ banner=null; cb.onBanner&&cb.onBanner(null); }

  function step(dt){
    time+=dt;
    if(hintCool>0) hintCool-=dt; if(toastT>0) toastT-=dt; if(tapCd>0) tapCd-=dt; if(magnet>0) magnet-=dt; if(shake>0) shake-=dt;
    if(banner){ bannerT+=dt; if(bannerT>7) closeBanner(); }
    const ts = banner?0.2:1; dt*=ts;
    d.r=radius(); d.blink-=dt; if(d.blink<-3) d.blink=0.15;
    if(ended){ endTimer+=dt/ts; d.vx*=0.9; d.vy*=0.92; d.y+=d.vy*dt; if(endTimer>1.1&&endGoal){ const g=endGoal; endGoal=null; cb.onEnd(g,{size:d.size,orbs:orbCount}); } updateParts(dt); return; }
    const z = medium(d.x,d.y), m = MEDIUM[z.type]||MEDIUM.air;
    // 指に向かって横にうごく
    let want=0; if(ptr.down) want=Math.max(-m.side*(rise?1:1),Math.min(m.side,(ptr.x-d.x)*5));
    d.vx += (want-d.vx)*Math.min(1,dt*8);
    if(rise){
      d.vy += 280*dt; if(d.vy>200) d.vy=200; if(d.vy<-340) d.vy=-340;
    } else {
      d.vy += (m.fall-d.vy)*Math.min(1,dt*6);
    }
    d.x+=d.vx*dt; d.y+=d.vy*dt;
    if(d.x<d.r){d.x=d.r; if(d.vx<0)d.vx=0;} if(d.x>W-d.r){d.x=W-d.r; if(d.vx>0)d.vx=0;}
    if(rise&&d.y>S.H-d.r){d.y=S.H-d.r; if(d.vy>0)d.vy=0;}
    for(let i=0;i<3;i++){ let any=false; for(const s of S.bars){ if(collide(s)) any=true; } if(!any) break; }
    if(d.x<d.r){d.x=d.r;} if(d.x>W-d.r){d.x=W-d.r;}
    // なかま
    for(const f of friends){ if(!f.alive) continue;
      const dx=d.x-f.x, dy=d.y-f.y, dist=Math.hypot(dx,dy);
      const pull = magnet>0 ? 150 : 55;
      if(dist<pull && dist>1){ const sp=(magnet>0?340:120); f.x+=dx/dist*sp*dt; f.y+=dy/dist*sp*dt; }
      if(dist<d.r+9){ f.alive=false; if(d.size<MAX_SIZE){ d.size++; cb.onHud({size:d.size,orbs:orbCount}); }
        SFX.get(); burst(f.x,f.y,8,'#e6f6ff',100); d.face='happy'; setTimeout(()=>{d.face='smile'},500); }
    }
    for(const o of orbs){ if(o.got) continue;
      const dx=d.x-o.x, dy=d.y-o.y, dist=Math.hypot(dx,dy);
      if(dist<80&&dist>1){ o.x+=dx/dist*90*dt; o.y+=dy/dist*90*dt; }
      if(dist<d.r+18){ o.got=true; orbCount++; SFX.orb(); burst(o.x,o.y,24,'#ffe066',200); cb.onHud({size:d.size,orbs:orbCount});
        const isNew=!known.has(o.id); cb.onOrb(o.id);
        if(isNew){ banner=o; bannerT=0; cb.onBanner({id:o.id,title:o.title,text:o.text}); } else showToast('★ みつけた！');
      }
    }
    // ゴール
    for(const g of S.goals){ if(d.x>=g.x1&&d.x<=g.x2&&d.y>=g.y1&&d.y<=g.y2){ ended=true; endTimer=0; endGoal=g; SFX.goal(); burst(d.x,d.y,50,'#ffffff',280); burst(d.x,d.y,30,'#ffe066',220); d.face='happy'; break; } }
    if(!rise){ if(Math.abs(d.y-lastY)<8){ stuckT+=dt/ts; } else { stuckT=0; lastY=d.y; }
      if(stuckT>3){ stuckT=0; lastY=d.y; if(d.size>1){ d.size--; cb.onHud({size:d.size,orbs:orbCount}); } d.y+=d.r*1.6; burst(d.x,d.y,16,'#bfe8ff',120); showToast('ちいさく なって すりぬけた!'); } }
    trail.push({x:d.x,y:d.y,r:d.r}); if(trail.length>14) trail.shift();
    // カメラ
    const target = rise ? d.y-viewH*0.62 : d.y-viewH*0.32;
    cam.y += (target-cam.y)*Math.min(1,dt*7/ts*ts); cam.y=Math.max(0,Math.min(S.H-viewH,cam.y));
    updateParts(dt);
  }
  function updateParts(dt){ for(const p of parts){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=260*dt; p.life-=dt; } for(let i=parts.length-1;i>=0;i--) if(parts[i].life<=0) parts.splice(i,1); }

  /* ---- 描画 ---- */
  function drawDrop(x,y,r,vy,face,color,blinkOn){
    const st=Math.max(-0.25,Math.min(0.3,vy/900)); const sy=1+st, sx=1-st*0.6;
    ctx.save(); ctx.translate(x,y); ctx.scale(sx,sy);
    ctx.beginPath(); ctx.moveTo(0,-r*1.5);
    ctx.bezierCurveTo(r*0.2,-r*1.05,r*1.0,-r*0.4,r,0); ctx.arc(0,0,r,0,Math.PI,false);
    ctx.bezierCurveTo(-r*1.0,-r*0.4,-r*0.2,-r*1.05,0,-r*1.5); ctx.closePath();
    const g=ctx.createRadialGradient(-r*0.3,-r*0.3,r*0.1,0,0,r*1.2); g.addColorStop(0,'#f2fbff'); g.addColorStop(0.5,color||'#6cc7ff'); g.addColorStop(1,'#2f8fd8');
    ctx.fillStyle=g; ctx.fill(); ctx.lineWidth=Math.max(1.5,r*0.1); ctx.strokeStyle='#1d6fb4'; ctx.stroke();
    // かお
    if(face){ ctx.fillStyle='#143'; const ey=-r*0.05, ex=r*0.35;
      if(blinkOn){ ctx.fillRect(-ex-r*0.15,ey,r*0.3,r*0.07); ctx.fillRect(ex-r*0.15,ey,r*0.3,r*0.07); }
      else { ctx.beginPath(); ctx.arc(-ex,ey,r*0.14,0,6.3); ctx.arc(ex,ey,r*0.14,0,6.3); ctx.fill(); }
      ctx.beginPath(); ctx.strokeStyle='#143'; ctx.lineWidth=Math.max(1.5,r*0.08);
      if(face==='happy'){ ctx.arc(0,r*0.22,r*0.3,0.1,Math.PI-0.1); ctx.stroke(); } else { ctx.arc(0,r*0.18,r*0.18,0.2,Math.PI-0.2); ctx.stroke(); }
      ctx.fillStyle='#ff9fb455'; ctx.beginPath(); ctx.arc(-r*0.6,r*0.2,r*0.14,0,6.3); ctx.arc(r*0.6,r*0.2,r*0.14,0,6.3); ctx.fill(); }
    ctx.restore();
  }
  function barColor(t){ return {leaf:['#2e9d4a','#7be08f'],root:['#5a3520','#8a5a3a'],rock:['#454b55','#79818e'],lime:['#cfc5a8','#fffaf0'],mud:['#6b5546','#a58c78']}[t]||['#555','#999']; }

  function draw(){
    ctx.setTransform(dpr*scale,0,0,dpr*scale,0,0);
    const sx = shake>0?(Math.random()-0.5)*8*shake:0, sy2=shake>0?(Math.random()-0.5)*8*shake:0;
    ctx.fillStyle=S.base; ctx.fillRect(0,0,W,viewH);
    ctx.save(); ctx.translate(sx,-cam.y+sy2);
    const y0=cam.y-40, y1=cam.y+viewH+40;
    // ゾーン
    S.zones.forEach((z,zi)=>{ if(z.y2<y0||z.y1>y1) return;
      if(z.type==='air'){ const g=ctx.createLinearGradient(0,z.y1,0,z.y2); g.addColorStop(0,'#7fc6ff'); g.addColorStop(1,z.c); ctx.fillStyle=g; }
      else if(z.type==='cave'){ const g=ctx.createLinearGradient(0,z.y1,0,z.y2); g.addColorStop(0,'#3a4f66'); g.addColorStop(1,'#17232f'); ctx.fillStyle=g; }
      else ctx.fillStyle=z.c;
      ctx.fillRect(z.x1,z.y1,z.x2-z.x1,z.y2-z.y1);
      const col = z.type==='soil'?'#6a3f27':z.type==='lime'?'#d6caa8':z.type==='cave'?'#ffffff12':z.type==='river'||z.type==='water'?'#ffffff25':null;
      if(col){ ctx.fillStyle=col; for(const p of decor[zi]){ if(p.y<y0||p.y>y1) continue;
        if(z.type==='lime'){ ctx.beginPath(); ctx.ellipse(p.x,p.y,p.r*1.2,p.r*0.7,0,0,6.3); ctx.fill(); }
        else if(z.type==='river'||z.type==='water'){ const w=Math.sin(time*2+p.a*9)*3; ctx.fillRect(p.x+w,p.y,p.r*4,1.5); }
        else { ctx.beginPath(); ctx.arc(p.x,p.y,p.r*0.6,0,6.3); ctx.fill(); } } }
    });
    // 洞窟のつらら
    if(S.id===2){ ctx.fillStyle='#4d6580'; for(let x=10;x<360;x+=34){ const hh=18+((x*7)%24); ctx.beginPath(); ctx.moveTo(x-8,560); ctx.lineTo(x+8,560); ctx.lineTo(x,560+hh); ctx.fill(); }
      // 泥岩のおび
      const mb=S.bars.find(b=>b.type==='mud'); ctx.globalAlpha=mb&&mb.broken?0.3:1; ctx.fillStyle='#7a6757'; ctx.fillRect(0,1190,300,150);
      ctx.fillStyle='#6b5546'; for(let i=0;i<14;i++){ ctx.fillRect(10+i*21,1215+(i%3)*30,14,3); } ctx.globalAlpha=1;
      ctx.fillStyle='#fff8'; ctx.font='bold 11px sans-serif'; ctx.fillText('でいがん (みずを とおしにくい)',10,1322); }
    if(S.id===1){ ctx.fillStyle='#fff8'; ctx.font='bold 11px sans-serif'; ctx.fillText('かたい いわ',10,812); ctx.fillText('つち',326,350); }
    if(S.id===3){ // 太陽
      ctx.fillStyle='#ffe066'; ctx.beginPath(); ctx.arc(300,60+0,34,0,6.3); ctx.fill(); ctx.strokeStyle='#ffe066aa'; ctx.lineWidth=4;
      for(let i=0;i<12;i++){ const a=i/12*6.283+time*0.3; ctx.beginPath(); ctx.moveTo(300+Math.cos(a)*42,60+Math.sin(a)*42); ctx.lineTo(300+Math.cos(a)*56,60+Math.sin(a)*56); ctx.stroke(); }
      ctx.fillStyle='#ffffffdd'; for(const [cx,cy,cr] of [[60,60,34],[110,80,40],[170,50,36],[230,90,30],[20,100,28]]){ ctx.beginPath(); ctx.arc(cx,cy,cr,0,6.3); ctx.fill(); }
      ctx.fillStyle='#ffffff88'; ctx.font='bold 13px sans-serif'; ctx.fillText('☁ ここが くも',130,150);
    }
    // 雨
    if(S.id===1&&cam.y<420){ ctx.strokeStyle='#ffffffaa'; ctx.lineWidth=1.5; for(const r of rain){ const yy=((r.y+time*r.s)%340); ctx.beginPath(); ctx.moveTo(r.x,yy); ctx.lineTo(r.x-3,yy+12); ctx.stroke(); } }
    // ゴール
    for(const g of S.goals){ if(g.y2<y0||g.y1>y1) continue; const a=0.18+0.1*Math.sin(time*3);
      ctx.fillStyle='rgba(255,240,140,'+a+')'; ctx.fillRect(g.x1,g.y1,g.x2-g.x1,Math.min(140,g.y2-g.y1));
      ctx.fillStyle='#fff'; ctx.font='bold 15px sans-serif'; ctx.textAlign='center'; ctx.fillText(g.label,(g.x1+g.x2)/2,g.y1+(g.y1<=0?110:28)); ctx.textAlign='left'; }
    // かべ・足場
    ctx.lineCap='round';
    for(const s of S.bars){ if(s.broken) continue; if(Math.max(s.y1,s.y2)<y0||Math.min(s.y1,s.y2)>y1) continue;
      const [c1,c2]=barColor(s.type); ctx.strokeStyle=c1; ctx.lineWidth=s.th; ctx.beginPath(); ctx.moveTo(s.x1,s.y1); ctx.lineTo(s.x2,s.y2); ctx.stroke();
      ctx.strokeStyle=c2; ctx.lineWidth=s.th*0.35; ctx.beginPath(); ctx.moveTo(s.x1,s.y1-s.th*0.2); ctx.lineTo(s.x2,s.y2-s.th*0.2); ctx.stroke();
      if(s.type==='mud'){ ctx.strokeStyle='#3a2c22'; ctx.lineWidth=2; ctx.setLineDash([6,8]); ctx.beginPath(); ctx.moveTo(s.x1,s.y1); ctx.lineTo(s.x2,s.y2); ctx.stroke(); ctx.setLineDash([]); } }
    // なかま
    for(const f of friends){ if(!f.alive||f.y<y0||f.y>y1) continue; drawDrop(f.x,f.y+Math.sin(time*3+f.ph)*2.5,8,0,'smile',rise?'#ffffff':'#8fd6ff',false); }
    // ★
    for(const o of orbs){ if(o.got||o.y<y0||o.y>y1) continue; const p=1+0.12*Math.sin(time*5);
      ctx.save(); ctx.translate(o.x,o.y); ctx.scale(p,p); const gl=ctx.createRadialGradient(0,0,2,0,0,26); gl.addColorStop(0,'#fff6a0'); gl.addColorStop(1,'#ffe06600'); ctx.fillStyle=gl; ctx.beginPath(); ctx.arc(0,0,26,0,6.3); ctx.fill();
      ctx.fillStyle='#ffd23f'; ctx.strokeStyle='#c98a00'; ctx.lineWidth=2; ctx.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?7:15; ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    // あと
    for(let i=0;i<trail.length;i++){ const t=trail[i]; ctx.globalAlpha=i/trail.length*0.25; ctx.fillStyle='#bfe8ff'; ctx.beginPath(); ctx.arc(t.x,t.y,t.r*(0.4+i/trail.length*0.5),0,6.3); ctx.fill(); } ctx.globalAlpha=1;
    // しずく
    drawDrop(d.x,d.y,d.r,d.vy,d.face,'#6cc7ff',d.blink>0);
    if(tapCd>0&&!rise){ ctx.strokeStyle='#ffffff99'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(d.x,d.y,d.r+8,-Math.PI/2,-Math.PI/2+6.283*(1-tapCd/0.9)); ctx.stroke(); }
    if(magnet>0){ ctx.strokeStyle='#ffffff'; ctx.globalAlpha=magnet/0.6*0.7; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(d.x,d.y,150*(1-magnet/0.6)+d.r,0,6.3); ctx.stroke(); ctx.globalAlpha=1; }
    for(const p of parts){ ctx.globalAlpha=Math.max(0,Math.min(1,p.life*1.5)); ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.3); ctx.fill(); } ctx.globalAlpha=1;
    ctx.restore();
    if(toastT>0){ ctx.globalAlpha=Math.min(1,toastT*2); ctx.fillStyle='#fff'; ctx.strokeStyle='#0008'; ctx.lineWidth=4; ctx.font='bold 18px sans-serif'; ctx.textAlign='center'; ctx.strokeText(toast,W/2,120); ctx.fillText(toast,W/2,120); ctx.textAlign='left'; ctx.globalAlpha=1; }
    if(banner){ ctx.fillStyle='#0003'; ctx.fillRect(0,0,W,viewH); }
  }

  function loop(now){
    if(!running) return; const dt=Math.min(0.033,(now-last)/1000); last=now;
    step(dt); draw(); raf=requestAnimationFrame(loop);
  }
  // 入力
  function lx(e){ const r=canvas.getBoundingClientRect(); return (e.clientX-r.left)/r.width*W; }
  canvas.addEventListener('pointerdown',e=>{ try{canvas.setPointerCapture(e.pointerId);}catch(_){} ptr.down=true; ptr.x=lx(e); ptr.t=performance.now(); ptr.sx=e.clientX; ptr.sy=e.clientY; ptr.moved=0;
    { const ac=getAC(); if(ac&&ac.state==='suspended') ac.resume(); } beep(1,0.01,'sine',0.0001);
    if(rise&&!ended){ if(banner){ if(bannerT>0.5) closeBanner(); } else if(tapCd<=0){ d.vy=-300; tapCd=0.14; SFX.puff(); burst(d.x,d.y+d.r,5,'#ffffffcc',60); } } });
  canvas.addEventListener('pointermove',e=>{ if(!ptr.down) return; ptr.x=lx(e); ptr.moved=Math.max(ptr.moved,Math.hypot(e.clientX-ptr.sx,e.clientY-ptr.sy)); if(ptr.moved>10) cb.onDrag&&cb.onDrag(); });
  const up=e=>{ if(!ptr.down) return; ptr.down=false; if(!rise&&performance.now()-ptr.t<300&&ptr.moved<12) doTap(); };
  canvas.addEventListener('pointerup',up); canvas.addEventListener('pointercancel',()=>{ptr.down=false;});
  window.addEventListener('resize',resize); resize();
  cb.onHud({size:d.size,orbs:0});
  raf=requestAnimationFrame(loop);
  return { stop(){running=false;cancelAnimationFrame(raf);window.removeEventListener('resize',resize);},
           dismiss(){ if(banner&&bannerT>0.4) closeBanner(); },
           _debug:{d,friends,orbs,S,step,draw,ptr,get cam(){return cam}} };
}

