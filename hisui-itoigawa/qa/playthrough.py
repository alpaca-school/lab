import sys, os, time
from playwright.sync_api import sync_playwright
URL=os.environ.get('QA_URL','http://localhost:8765/hisui-itoigawa/index.html')
SHOTS=os.environ.get('QA_SHOTS','/tmp/hisui-qa-shots')
os.makedirs(SHOTS,exist_ok=True)
AUDIT="""()=>{const out=[];const vw=innerWidth,vh=innerHeight;
const els=[...document.querySelectorAll('button,a,[role=button],g.stone')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!='hidden'&&!e.closest('[inert]')&&e.offsetParent!==null||e.tagName=='g'&&r.width>0});
for(const e of els){const r=e.getBoundingClientRect();const t=(e.getAttribute('aria-label')||e.textContent||e.className.baseVal||e.className).trim().slice(0,24);
 if(r.width<44||r.height<44)out.push('small '+Math.round(r.width)+'x'+Math.round(r.height)+' '+t);
 if(r.left<-1||r.right>vw+1||r.top<-1||r.bottom>vh+1)out.push('offscreen '+t+' '+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.right)+','+Math.round(r.bottom));}
// horizontal overflow in reading screens
document.querySelectorAll('.reading-scroll,.reading-card').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)out.push('hscroll '+e.className)});
return out}"""
FAIL=False
def run(w,h,tag):
    res={}
    with sync_playwright() as p:
        b=p.chromium.launch(); ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=False)
        pg=ctx.new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        pg.goto(URL); time.sleep(1)
        def snap(n):
            pg.screenshot(path=f'{SHOTS}/{tag}_{n}.png'); res[n]=pg.evaluate(AUDIT)
        snap('01title')
        pg.click('#start-btn'); time.sleep(.5); snap('02intro')
        pg.click('#screen-intro [data-go=screen-title]'); pg.click('#screen-title [data-go=screen-adult]'); time.sleep(.3); snap('03adult')
        pg.click('#screen-adult [data-go=screen-title]'); pg.click('#start-btn'); pg.click('#intro-go'); time.sleep(1.2); snap('04climb')
        pg.mouse.move(w/2-60,h/2); pg.mouse.down(); pg.mouse.move(w/2+60,h/2,steps=5); pg.mouse.up(); time.sleep(1)
        pg.evaluate('window.__dbg.setPos(2000)'); time.sleep(1); snap('05climb_mid')
        pg.evaluate('window.__dbg.setPos(4450)'); time.sleep(3.5); snap('06rift')
        pg.evaluate('window.__dbg.setWx(2500)'); time.sleep(1.5); snap('06b_arrive'); pg.click('.arrive'); time.sleep(1.5); snap('07river'); time.sleep(6)
        snap('08bank')
        ks=pg.evaluate("window.__bank.stones.map(s=>s.k)")
        jades=[i for i,k in enumerate(ks) if k in('jw','jg','jl')]; others=[i for i,k in enumerate(ks) if k not in('jw','jg','jl')]
        st=pg.locator('g.stone')
        st.nth(others[0]).click(force=True); time.sleep(.5); snap('09sheet')
        pg.click('text=みずで ぬらす'); pg.click('text=もってみる'); time.sleep(.5)
        pg.click('text=ちがう'); time.sleep(.4); pg.click('text=つぎの いしへ'); time.sleep(.3)
        for j in jades:
            st.nth(j).click(force=True); time.sleep(.3)
            pg.get_by_role('button',name='ヒスイだ！').click(); time.sleep(.4); pg.click('text=つぎの いしへ'); time.sleep(.3)
        time.sleep(7.5); snap('10ending')
        pg.click('text=もっと しる'); time.sleep(.5); snap('11story')
        pg.click('text=もっと知る'); time.sleep(.5); snap('12final')
        pg.screenshot(path=f'{SHOTS}/{tag}_12final_full.png',full_page=True)
        pg.click('#again-btn'); time.sleep(1); snap('13again')
        pg.click('.homebtn'); time.sleep(.4); snap('14home')
        b.close()
    ng=0
    for k,v in res.items():
        if v: print(tag,k,v); ng+=len(v)
    real=[e for e in errs if 'ERR_TUNNEL' not in e and 'unpkg' not in e and 'Failed to load resource' not in e]
    bad=[(k,x) for k,v in res.items() for x in v if not (x.startswith('offscreen') and (k in('12final','08bank','09sheet')))]
    print(tag,'NG',ng,'errs',errs)
    global FAIL
    if real or bad: FAIL=True; print(tag,'** 要確認 **',real,bad)
for w,h,t in [(390,760,'m760'),(390,650,'m650'),(390,560,'m560'),(1280,800,'w1280')]:
    run(w,h,t)

sys.exit(1 if FAIL else 0)
