import { CFG, newState, step, shadeCenter, starsOf } from "./src/game.js";
import { sunAt, DECL, PLACES } from "./src/sun.js";
const stages = [[1,"naha","equinox",11],[2,"naha","summer",23],[3,"naha","winter",37],[4,"tropic","summer",41]];
function run(lat, season, seed, mode){
  const S = newState(seed, lat, season); const dt=1/30; let t=0;
  while(!S.done){
    const {alt,az}=sunAt(lat,DECL[season],S.hour); const c=shadeCenter(alt,az)||{x:0,z:0};
    const rem=S.items.filter(i=>!i.got);
    let tgt=c;
    if(mode==="greedy"&&rem.length&&S.heat>60){ rem.sort((a,b)=>Math.hypot(a.x-S.px,a.z-S.pz)-Math.hypot(b.x-S.px,b.z-S.pz)); tgt=rem[0]; }
    if(mode==="careful"&&rem.length&&S.heat>85){ rem.sort((a,b)=>Math.hypot(a.x-S.px,a.z-S.pz)-Math.hypot(b.x-S.px,b.z-S.pz)); tgt=rem[0]; }
    if(mode==="idle"){ tgt={x:S.px,z:S.pz}; }
    S.tx=tgt.x; S.tz=tgt.z; step(S,dt,lat,season,null); t+=dt;
  }
  return `${S.done} got=${S.got} stars=${S.done==="clear"?starsOf(S.got):0} heat=${S.heat.toFixed(0)} hour=${S.hour.toFixed(1)}`;
}
for(const [n,pl,se,seed] of stages){
  const lat=PLACES[pl].lat;
  console.log("stage",n, pl, se);
  const a0=sunAt(lat,DECL[se],CFG.startHour), a12=sunAt(lat,DECL[se],12);
  console.log("  start alt",a0.alt.toFixed(1),"noon alt",a12.alt.toFixed(1));
  for(const m of ["follow","careful","greedy","idle"]) console.log("  ",m,run(lat,se,seed,m));
}
