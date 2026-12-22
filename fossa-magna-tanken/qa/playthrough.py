import sys, os, time
from playwright.sync_api import sync_playwright
URL=os.environ.get('QA_URL','http://localhost:8765/fossa-magna-tanken/index.html')
SHOTS=os.environ.get('QA_SHOTS','/tmp/tanken-shots'); os.makedirs(SHOTS,exist_ok=True)
AUDIT="""()=>{const out=[];const vw=innerWidth,vh=innerHeight;
for(const e of document.querySelectorAll('button,a,[role=button]')){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!(r.width>0&&r.height>0)||s.visibility=='hidden'||e.offsetParent===null)continue;
const t=(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,24);
if(r.width<44||r.height<44)out.push('small '+Math.round(r.width)+'x'+Math.round(r.height)+' '+t);
if(r.left<-1||r.right>vw+1||r.top<-1||r.bottom>vh+1)out.push('offscreen '+t);}
return out}"""
bad=[]
def run(w,h,tag):
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_context(viewport={'width':w,'height':h}).new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'budoux' not in m.text and 'ERR_' not in m.text else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        pg.goto(URL); time.sleep(1)
        def snap(n):
            pg.screenshot(path=f'{SHOTS}/{tag}_{n}.png'); a=pg.evaluate(AUDIT)
            if a: bad.append((tag,n,a))
        snap('01title'); pg.click('#start-btn'); time.sleep(.4); snap('02intro')
        pg.click('#screen-intro [data-go=screen-title]'); pg.click('#screen-title [data-go=screen-adult]'); time.sleep(.3); snap('03adult')
        pg.click('#screen-adult [data-go=screen-title]'); pg.click('#start-btn'); pg.click('#intro-go'); time.sleep(.8); snap('04pull')
        def walk(sec):
            pg.keyboard.down('ArrowRight'); time.sleep(sec); pg.keyboard.up('ArrowRight'); time.sleep(.2)
        snap('04walk0')
        fb=pg.locator('.frame').bounding_box()
        pg.mouse.click(fb['x']+fb['width']*300/360, fb['y']+fb['height']*320/640); time.sleep(2.2); snap('05walk1'); snap('06sign')
        pg.click('.pbox svg g.hot'); time.sleep(.5); snap('06b_sign_read'); time.sleep(2.4); snap('06c_reveal1'); time.sleep(2.6)
        walk(1.6); snap('07nearwall'); pg.click('.gbtn.warn'); time.sleep(.4); snap('08wall')
        for sel in ['0','1','2']:
            pg.locator('.pbox svg rect.hot').nth(int(sel)).click(force=True); time.sleep(.3)
        snap('08b_wall_done'); time.sleep(2.2); snap('08c_reveal2'); time.sleep(2.4)
        # hold-button walk (touch-like) to the rock
        bb=pg.locator('.mv').nth(1).bounding_box()
        pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2); pg.mouse.down(); time.sleep(2.8); pg.mouse.up(); time.sleep(.3); snap('09rockwalk')
        pg.click('.gbtn.warn'); time.sleep(.4); snap('10rock')
        for i in range(3): pg.locator('.pbox svg g.hot').nth(i).click(force=True); time.sleep(.3)
        snap('10b_rock_done'); time.sleep(2.6); snap('11reveal3'); time.sleep(2.2); snap('11b_flood'); time.sleep(5.0); snap('12arrive'); pg.click('.arrive'); time.sleep(.5); snap('13end')
        pg.click('.ending .gbtn.sub'); time.sleep(.5); snap('14story'); b.close()
    if errs: bad.append((tag,'errors',errs[:3]))
for w,h in [(390,760),(390,650),(390,560),(1280,800)]: run(w,h,f'{w}x{h}')
for x in bad: print('ISSUE',x)
print('done',len(bad))

