/* Run against a local static server rooted at the QA branch, never against main by default.
   BASE_URL=http://127.0.0.1:8000 node radio-wave-road/qa/browser.test.cjs
   Requires Playwright/Chromium in the test environment. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.BASE_URL||'http://127.0.0.1:8000';
const sizes=[[375,560],[390,560],[390,625],[390,650],[390,760],[390,780],[430,932],[1280,800]];
async function audit(page,name,need){
 const result=await page.evaluate(({need})=>{
  const viewport=window.visualViewport||{width:innerWidth,height:innerHeight,offsetTop:0,offsetLeft:0};
  const visible=Array.from(document.querySelectorAll('button,input[type=range]')).filter(e=>{const s=getComputedStyle(e);return !e.disabled&&s.display!=='none'&&s.visibility!=='hidden'&&e.getClientRects().length});
  const problems=[];
  for(const e of visible){const r=e.getBoundingClientRect();const label=e.getAttribute('aria-label')||e.innerText;
   if(r.width<44||r.height<44)problems.push(label+': touch target '+r.width+'x'+r.height);
   if(r.left<viewport.offsetLeft-.5||r.right>viewport.offsetLeft+viewport.width+.5)problems.push(label+': horizontal clipping');
   if(need&& (r.top<viewport.offsetTop-.5||r.bottom>viewport.offsetTop+viewport.height+.5))problems.push(label+': outside vertical viewport');
   if(r.top>=viewport.offsetTop&&r.bottom<=viewport.offsetTop+viewport.height){const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(hit!==e&&!e.contains(hit))problems.push(label+': center blocked')}
  }
  for(let i=0;i<visible.length;i++)for(let j=i+1;j<visible.length;j++){const a=visible[i].getBoundingClientRect(),b=visible[j].getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>.5&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.5)problems.push('overlap '+visible[i].innerText+' / '+visible[j].innerText)}
  if(document.documentElement.scrollWidth>innerWidth+1)problems.push('horizontal overflow');
  return {count:visible.length,problems};
 },{need});assert.ok(result.count>0,name+': no controls found');assert.deepEqual(result.problems,[],name);
}
async function run(){
 const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 let failures=0;
 for(const [width,height] of sizes){
  const page=await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500,deviceScaleFactor:1});const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  try{
   await page.goto(base+'/radio-wave-road/',{waitUntil:'domcontentloaded'});
   await page.getByRole('button',{name:'はじめる ▶',exact:true}).waitFor();
   await audit(page,'title',true);
   await page.getByRole('button',{name:/おとな/}).click();
   await page.getByRole('heading',{name:/おとな/}).waitFor();
   await audit(page,'adult',false);await page.getByRole('button',{name:'もどる',exact:true}).click();
   await page.getByRole('button',{name:'はじめる ▶',exact:true}).click();await audit(page,'intro',true);
   await page.getByRole('button',{name:/お話|おはなし/}).click();await audit(page,'story',true);
   await page.getByRole('button',{name:'スキップ'}).click();
   await page.getByRole('slider',{name:'短い棒の長さ'}).waitFor();await audit(page,'play',true);
   const length=page.getByRole('slider',{name:'短い棒の長さ'}),spacing=page.getByRole('slider',{name:'棒の間隔'});
   await length.fill('1.8');await spacing.fill('1.8');
   await page.getByRole('button',{name:/左/}).click();await page.getByRole('button',{name:'できた！'}).click();
   await page.getByRole('heading',{name:'もうすこし！'}).waitFor();await audit(page,'low result',true);
   await page.getByRole('button',{name:'つづけて ためす'}).click();
   await page.getByRole('button',{name:/右/}).click();await page.getByRole('button',{name:'音を消す'}).click();
   await page.getByRole('button',{name:'音を出す'}).waitFor();await page.getByRole('button',{name:'できた！'}).click();
   assert.match(await page.locator('.stars').innerText(),/★★★/);await audit(page,'high result',true);
   await page.getByRole('button',{name:'もういちど あそぶ'}).click();assert.equal(await length.inputValue(),'1.4');
   assert.deepEqual(errors,[]);console.log('PASS',width,height);
  }catch(e){failures++;console.error('FAIL',width,height,e.message);await page.screenshot({path:'radio-wave-road-'+width+'x'+height+'.png',fullPage:true}).catch(()=>{})}
  await page.close();
 }
 await browser.close();if(failures)process.exitCode=1;
}
run().catch(e=>{console.error(e);process.exitCode=1});
