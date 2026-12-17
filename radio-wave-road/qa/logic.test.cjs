const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path'),Babel=require(process.env.BABEL_STANDALONE||'@babel/standalone');
const html=fs.readFileSync(process.env.GAME_HTML||path.join(__dirname,'../index.html'),'utf8');
const raw=html.match(/<script type="text\/babel">([\s\S]*?)<\/script>/)[1];
const compiled=Babel.transform(raw,{presets:['react'],sourceType:'script',filename:'radio-wave-road.jsx'}).code;

let plays=0,disconnects=0,timers=new Set(),gain;
class AudioContext {
 constructor(){this.state='running';this.currentTime=0;this.destination={}}
 createGain(){let value=1;return {gain:{get value(){return value},set value(v){value=v},setValueAtTime(v){value=v},cancelScheduledValues(){},exponentialRampToValueAtTime(){}},connect(dest){if(dest===audio.destination)gain=this;return this},disconnect(){disconnects++}}}
 createOscillator(){return {frequency:{},connect(dest){return dest},start(){plays++},stop(){},disconnect(){disconnects++}}}
}
let audio;
class MockAudio extends AudioContext{constructor(){super();audio=this}}
let hookValues=[],hookIndex=0;
const fakeReact={createElement:(tag,props,...children)=>({tag,props,children}),Fragment:'fragment',useEffect:()=>{},useRef:()=>({}),useState:v=>[hookIndex<hookValues.length?hookValues[hookIndex++]:v,()=>{}]};
const ctx={React:fakeReact,ReactDOM:{createRoot:()=>({render(){}})},document:{hidden:false,getElementById:()=>({})},window:{AudioContext:MockAudio},setInterval:cb=>{timers.add(cb);return cb},clearInterval:id=>timers.delete(id),console};
vm.createContext(ctx);vm.runInContext(compiled,ctx);
const check=(expr)=>vm.runInContext(expr,ctx);
assert.equal(check('measure({length:1.8,spacing:1.8,direction:"right"}).stars'),3);
assert.equal(check('measure({length:1.8,spacing:1.8,direction:"left"}).stars'),1);
assert.ok(check('measure({length:1.7,spacing:1.8,direction:"right"}).receive < measure({length:1.8,spacing:1.8,direction:"right"}).receive'));
assert.ok(check('measure({length:2.5,spacing:1.8,direction:"right"}).receive < measure({length:1.8,spacing:1.8,direction:"right"}).receive'));
assert.ok(check('measure({length:1.8,spacing:.6,direction:"right"}).receive < measure({length:1.8,spacing:1.8,direction:"right"}).receive'));
assert.equal(check('measure({length:1.8,spacing:1.8,direction:"right"}).success'),true);
assert.equal(check('measure({length:1.8,spacing:1.8,direction:"left"}).success'),false);
check('beginAudio()');assert.equal(plays,1);assert.equal(timers.size,1);check('setAudioMute(true)');assert.equal(gain.gain.value,0);assert.equal(timers.size,0);
check('tone(); beginAudio(); bgmStart()');assert.equal(plays,1);assert.equal(timers.size,0);
check('setAudioMute(false)');assert.equal(gain.gain.value,1);assert.equal(plays,2);assert.equal(timers.size,1);check('endAudio()');assert.equal(timers.size,0);
const ruby=check('T({children:"{電波|でんぱ}の {道|みち}"})');assert.equal(ruby.children[0][1].tag,'ruby');assert.equal(ruby.children[0][1].children[1].tag,'rt');assert.equal(ruby.children[0][1].children[1].children[0],'でんぱ');
const treeText=node=>node==null?'':Array.isArray(node)?node.map(treeText).join(' '):typeof node==='object'?(typeof node.tag==='function'&&node.tag.name==='Scene'?'':typeof node.tag==='function'?treeText(node.tag({...node.props,children:node.children.length===1?node.children[0]:node.children})):treeText(node.children)):String(node);
function screenText(screen,params){hookIndex=0;hookValues=[screen,0,params,false,'play'];return treeText(check('App()'))}
assert.match(screenText('title',{length:1.4,spacing:1.2,direction:'right'}),/おとなの/);
assert.match(screenText('intro',{length:1.4,spacing:1.2,direction:'right'}),/すぐに あそぶ/);
assert.match(screenText('clear',{length:1.8,spacing:1.8,direction:'left'}),/もうすこし/);
assert.match(screenText('clear',{length:1.8,spacing:1.8,direction:'right'}),/とどいた/);
assert.ok(html.includes('noindex,nofollow'));assert.ok(html.includes('viewport-fit=cover'));assert.ok(!html.includes('dangerouslySetInnerHTML'));
assert.ok(html.includes('useEffect(()=>{\n  let stop=false,renderer'));
assert.ok(html.includes('geometries.forEach(g=>g.dispose())'));
console.log('PASS: JSX compilation, 7 model assertions, mute/ongoing master gain/BGM lifecycle, ruby DOM structure, renderer lifecycle static checks, publication flags');
