import sys, os, time
from playwright.sync_api import sync_playwright
URL=os.environ.get('QA_URL','http://localhost:8765/fossa-magna-3d/index.html')
SHOTS=os.environ.get('QA_SHOTS','/tmp/tsukuro-shots'); os.makedirs(SHOTS,exist_ok=True)
AUDIT="""()=>{const out=[];const vw=innerWidth,vh=innerHeight;
for(const e of document.querySelectorAll('button,a,[role=button]')){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!(r.width>0&&r.height>0)||s.visibility=='hidden'||e.offsetParent===null)continue;
const t=(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,24);
if(r.width<44||r.height<44)out.push('small '+Math.round(r.width)+'x'+Math.round(r.height)+' '+t);
if(r.left<-1||r.right>vw+1||r.top<-1||r.bottom>vh+1)out.push('offscreen '+t);}
return out}"""
bad=[]
def run(w,h,tag):
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_context(viewport={'width':w,'height':h}).new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'budoux' not in m.text and 'ERR_' not in m.text else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        pg.goto(URL); time.sleep(1)
        def snap(n):
            pg.screenshot(path=f'{SHOTS}/{tag}_{n}.png'); a=pg.evaluate(AUDIT)
            if a: bad.append((tag,n,a))
        snap('01title'); pg.click('#start-btn'); time.sleep(.4); snap('02intro')
        pg.click('#screen-intro [data-go=screen-title]'); pg.click('#screen-title [data-go=screen-adult]'); time.sleep(.3); snap('03adult')
        pg.click('#screen-adult [data-go=screen-title]'); pg.click('#start-btn'); pg.click('#intro-go'); time.sleep(.8); snap('04pull')
        fr=pg.locator('.frame').bounding_box(); cx=fr['x']+fr['width']/2; cy=fr['y']+fr['height']/2
        for i in range(6):
            pg.click('.hud .gbtn'); time.sleep(.9)
            if i in (1,2,4): snap(f'03m_map{i}')
        time.sleep(.8); snap('03n_map_done'); time.sleep(3.2)
        snap('04pull2')
        for i in range(5):
            pg.click('.hud .gbtn'); time.sleep(.5)
            if i==2: snap('04b_away_mid')
        time.sleep(.5); snap('04c_away_done'); time.sleep(3.2)
        snap('05doors_start')
        for i in range(5):
            pg.click('.hud .gbtn'); time.sleep(.5)
            if i==1: snap('05b_doors_crack')
            if i==3: snap('05c_doors_mid')
        time.sleep(.5); snap('05d_doors_done'); time.sleep(3.4)
        # fill: click on columns
        fb=pg.locator('.frame').bounding_box()
        def colx(c): return fb['x']+fb['width']*(0.5+(-2+(c+.5)*(4/6))/12.0)
        yy=fb['y']+fb['height']*0.42
        snap('06fill_start')
        for i in range(40):
            if pg.locator('.reveal').count(): break
            if i==3: pg.click('.hud .tgl.warn')
            if i==10: snap('06b_fill_mid')
            pg.mouse.click(colx(i%6),yy); time.sleep(.3)
        time.sleep(.7); snap('07reveal'); time.sleep(2.6)
        for i in range(6):
            pg.click('.hud .gbtn'); time.sleep(.35)
            if i==2: snap('08push_mid')
        time.sleep(1.5); snap('09arrive'); pg.click('.arrive'); time.sleep(.6)
        for i in range(3): pg.locator('.dcard').nth(i).click(); time.sleep(.2)

        snap('10book'); pg.click('.row .gbtn'); time.sleep(.8); snap('11tanken0')
        def walk(sec):
            pg.keyboard.down('ArrowRight'); time.sleep(sec); pg.keyboard.up('ArrowRight'); time.sleep(.2)
        pg.locator('.gbtn:not(.warn)').first.click(); time.sleep(2.4); snap('12sign')
        pg.click('.pbox svg g.hot'); time.sleep(5.2)
        walk(1.6); pg.click('.gbtn.warn'); time.sleep(.4); snap('13wall')
        for k in range(3): pg.locator('.pbox svg rect.hot').nth(k).click(force=True); time.sleep(.3)
        time.sleep(4.6)
        bb=pg.locator('.mv').nth(1).bounding_box()
        pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2); pg.mouse.down(); time.sleep(2.8); pg.mouse.up(); time.sleep(.3)
        pg.click('.gbtn.warn'); time.sleep(.4)
        for k in range(3): pg.locator('.pbox svg g.hot').nth(k).click(force=True); time.sleep(.3)
        time.sleep(4.8); snap('14flood'); time.sleep(5.0); snap('15arrive'); pg.click('.arrive'); time.sleep(.6); snap('16end')
        pg.click('.ending .gbtn.sub'); time.sleep(.5); snap('17story'); b.close()
    if errs: bad.append((tag,'errors',errs[:3]))
for w,h in [(390,760),(390,650),(390,560),(1280,800)]: run(w,h,f'{w}x{h}')
for x in bad: print('ISSUE',x)
print('done',len(bad))
