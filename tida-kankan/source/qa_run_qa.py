import sys, json
from playwright.sync_api import sync_playwright

URL = "http://localhost:8765/tida-kankan/index.html"
SIZES = [(390,560),(390,650),(390,760),(1280,800)]
AUDIT = """
async (selectors)=>{
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const vv=window.visualViewport;
 const b={left:0,top:0,width:vv?vv.width:innerWidth,height:vv?vv.height:innerHeight};
 const app=document.querySelector('#app').getBoundingClientRect();
 const label=el=>el.getAttribute('aria-label')||el.textContent.trim().slice(0,40)||el.className;
 const targets=[...document.querySelectorAll(selectors)].filter(el=>{const r=el.getBoundingClientRect(),st=getComputedStyle(el);return r.width>0&&r.height>0&&st.visibility!=='hidden'&&st.display!=='none'&&!el.disabled});
 const issues=[];
 const clipped0=el=>{const sc=el.closest('.reading-scroll');if(!sc)return false;const a=el.getBoundingClientRect(),c=sc.getBoundingClientRect();return a.top<c.top-1||a.bottom>c.bottom+1};
 const E=targets.map(el=>({el,r:el.getBoundingClientRect()}));
 for(const {el,r} of E){
  const t=label(el);
  if(el.closest('.reading-scroll')&&!(r.left<app.left-1||r.right>app.right+1)){}else if(r.left<app.left-1||r.top<-1||r.right>app.right+1||r.bottom>b.height+1)issues.push('viewport: '+t+' '+Math.round(r.top)+'-'+Math.round(r.bottom)+' of '+b.height);
  if(r.width<44||r.height<44)issues.push('<44px: '+t+' '+Math.round(r.width)+'x'+Math.round(r.height));
  if(clipped0(el))continue; const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  if(!hit||!el.contains(hit))issues.push('blocked: '+t+' by '+(hit?label(hit):'none'));
 }
 const clippedX=el=>{const sc=el.closest('.reading-scroll');if(!sc)return false;const a=el.getBoundingClientRect(),c=sc.getBoundingClientRect();return a.top<c.top-1||a.bottom>c.bottom+1};
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){ if(clipped0(E[i].el)||clipped0(E[j].el))continue;
  const a=E[i],c=E[j]; if(a.el.contains(c.el)||c.el.contains(a.el))continue;
  if(Math.min(a.r.right,c.r.right)-Math.max(a.r.left,c.r.left)>1&&Math.min(a.r.bottom,c.r.bottom)-Math.max(a.r.top,c.r.top)>1)issues.push('overlap: '+label(a.el)+' / '+label(c.el));
 }
 const sw=document.documentElement.scrollWidth>innerWidth+1||document.body.scrollWidth>innerWidth+1; if(sw)issues.push('horizontal scroll');
 // text overflow check inside visible text containers
 document.querySelectorAll('.mission,.chip,.btn,.hud h2,.time-label').forEach(el=>{const r=el.getBoundingClientRect(); if(r.width>0&&(el.scrollWidth>el.clientWidth+1)) issues.push('h-overflow: '+label(el))});
 return issues;
}
"""
SEL = "button, a[href], input[type=range]"

TEXTS=[]
COLLECT = '''()=>{
 const bare=[],ruby=[],aria=[];
 const walker=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);
 let n; while(n=walker.nextNode()){
  const p=n.parentElement; if(!p)continue;
  if(p.closest('rt'))continue;
  const t=n.textContent; if(!t.trim())continue;
  if(p.closest('ruby'))ruby.push(t); else bare.push(t);
 }
 document.querySelectorAll('[aria-label],[title]').forEach(e=>{aria.push(e.getAttribute('aria-label')||'');aria.push(e.getAttribute('title')||'')});
 return {bare,ruby,aria};
}'''
def audit(pg, name, w, h, results, shot=True):
    TEXTS.append((name, pg.evaluate(COLLECT)))
    iss = pg.evaluate(AUDIT, SEL)
    # mission vertical overflow (scroll needed) is INFO
    info = pg.evaluate("()=>{const m=document.querySelector('.mission');return m&&m.scrollHeight>m.clientHeight+1?'mission scrolls':null}")
    results.append((f"{w}x{h}", name, iss, info))
    if shot: pg.screenshot(path=f"/tmp/qa_{w}x{h}_{name}.png")

def set_hour(pg, v):
    pg.evaluate("""(v)=>{const el=document.querySelector('input[type=range]');const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(el,String(v));el.dispatchEvent(new Event('input',{bubbles:true}));}""", v)
    pg.wait_for_timeout(120)

def click(pg, text=None, sel=None, nth=0):
    if text:
        pg.get_by_role("button", name=text).nth(nth).click()
    else:
        pg.locator(sel).nth(nth).click()
    pg.wait_for_timeout(150)

def assert_story(pg, page):
    screen = pg.locator("#screen-intro")
    assert screen.is_visible(), "story screen missing"
    assert screen.get_attribute("data-story-page") == str(page), "wrong story page"
    assert pg.locator("#screen-intro canvas").count() == 1, "story 3D canvas missing"
    assert pg.locator("#story-next").is_visible(), "story next missing"

FAST = "(()=>{const pn=performance.now.bind(performance);let v=pn(),last=v;window.__speed=1;performance.now=()=>{const r=pn();v+=(r-last)*window.__speed;last=r;return v;};})();"

def bot_play(pg, careful=True, maxsec=120):
    import time, math
    pg.evaluate("window.__speed=6")
    t_end=time.time()+maxsec
    while time.time()<t_end:
        sn=pg.evaluate("window.__tida&&window.__tida.snap()")
        if not sn: pg.wait_for_timeout(200); continue
        if sn["done"]:
            pg.evaluate("window.__speed=1"); return sn
        tgt=sn["shade"]["px"] if sn["shade"] else None
        its=sn["items"]
        if its and sn["heat"]>(75 if careful else 55):
            px,pz=sn["player"]["x"],sn["player"]["z"]
            its=sorted(its,key=lambda i:math.hypot(i["x"]-px,i["z"]-pz)); tgt=its[0]["px"]
        if tgt: pg.mouse.click(tgt[0],tgt[1])
        pg.wait_for_timeout(120)
    return None

def run(w, h, results, logs):
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
        ctx = b.new_context(viewport={"width":w,"height":h}, device_scale_factor=2 if w<500 else 1, has_touch=w<500, is_mobile=w<500)
        ctx.add_init_script(FAST)
        pg = ctx.new_page()
        pg.on("console", lambda m: logs.append(f"{w}x{h} {m.type}: {m.text}") if m.type in ("error","warning") else None)
        pg.on("pageerror", lambda e: logs.append(f"{w}x{h} PAGEERR {e}"))
        pg.goto(URL+"?qa=1"); pg.wait_for_timeout(600)
        audit(pg,"01_title",w,h,results)
        click(pg,"はじめる")
        for story_page in range(1, 5):
            assert_story(pg, story_page)
            audit(pg,f"02_story_{story_page}",w,h,results)
            if story_page < 4: click(pg,sel="#story-next")
        click(pg,sel="#story-prev"); assert_story(pg,3)
        click(pg,sel="#story-next"); assert_story(pg,4)
        click(pg,sel="#story-next")
        assert pg.locator("#screen-howto").is_visible(), "story did not lead to howto"
        audit(pg,"03_howto",w,h,results)
        click(pg,"もどる")
        click(pg,sel="#story-replay"); assert_story(pg,1)
        audit(pg,"03a_story_replay",w,h,results)
        click(pg,sel="#story-next"); assert_story(pg,2)
        click(pg,sel="#story-skip")
        assert pg.locator("#screen-title").is_visible(), "replay skip did not return to title"
        click(pg,sel="#story-replay")
        for story_page in range(1, 5):
            assert_story(pg,story_page); click(pg,sel="#story-next")
        assert pg.locator("#screen-title").is_visible(), "replay finish did not return to title"
        click(pg,"はじめる"); assert_story(pg,1); click(pg,sel="#story-skip")
        assert pg.locator("#screen-howto").is_visible(), "initial story skip did not lead to howto"
        audit(pg,"03b_story_skip",w,h,results)
        click(pg,"スタート"); pg.wait_for_timeout(600)
        audit(pg,"04_s1_ready",w,h,results)
        click(pg,"スタート"); pg.wait_for_timeout(1200)
        audit(pg,"05_s1_play",w,h,results)
        click(pg,"ひとやすみ"); pg.wait_for_timeout(300); audit(pg,"06_s1_paused",w,h,results)
        click(pg,"つづける")
        for n,(careful,names) in enumerate([(True,("07_s1_result","08_s2_ready")),(True,("09_s2_result","10_s3_ready")),(False,("11_s3_result",None))],start=1):
            sn=bot_play(pg,careful)
            if not sn or sn["done"]!="clear": logs.append(f"{w}x{h} stage{n} bot ended: {sn and sn['done']}")
            pg.wait_for_timeout(700); audit(pg,names[0],w,h,results)
            if names[1]:
                click(pg,"つぎへ"); pg.wait_for_timeout(500); audit(pg,names[1],w,h,results)
                click(pg,"スタート"); pg.wait_for_timeout(400)
        click(pg,"けっかを"); pg.wait_for_timeout(300); audit(pg,"12_clear",w,h,results)
        click(pg,"おまけステージ"); pg.wait_for_timeout(500); audit(pg,"13_s4_ready",w,h,results)
        click(pg,"スタート"); pg.wait_for_timeout(400)
        sn=bot_play(pg,False)
        if not sn or sn["done"]!="clear": logs.append(f"{w}x{h} stage4 bot ended: {sn and sn['done']}")
        pg.wait_for_timeout(700); audit(pg,"14_s4_result",w,h,results)
        click(pg,"けっかを"); pg.wait_for_timeout(300); audit(pg,"15_clear_bonus",w,h,results)
        click(pg,"資料"); audit(pg,"16_sources",w,h,results)
        click(pg,"もどる"); click(pg,"タイトルへ")
        click(pg,sel="button:has-text('おとなの')"); audit(pg,"17_adult",w,h,results); click(pg,"もどる")
        # ゲームオーバー（うごかずに ひなたに いる）
        click(pg,"はじめる"); click(pg,sel="#story-skip"); click(pg,"スタート"); click(pg,"スタート")
        pg.evaluate("window.__speed=6")
        # かげから でて、ひなたに たつ
        for _ in range(100):
            sn=pg.evaluate("window.__tida.snap()")
            if sn["done"]: break
            if sn["shaded"] and sn["shade"]:
                pg.mouse.click(*[v for v in [pg.locator('.scene-box').bounding_box()['x']+20, pg.locator('.scene-box').bounding_box()['y']+pg.locator('.scene-box').bounding_box()['height']-20]])
            pg.wait_for_timeout(150)
        pg.evaluate("window.__speed=1"); pg.wait_for_timeout(1500); audit(pg,"18_over",w,h,results)
        click(pg,"もういちど"); pg.wait_for_timeout(300); audit(pg,"19_retry_ready",w,h,results)
        b.close()

if __name__ == "__main__":
    results=[]; logs=[]
    sizes = SIZES if len(sys.argv)<2 else [tuple(map(int,a.split("x"))) for a in sys.argv[1:]]
    for (w,h) in sizes:
        try: run(w,h,results,logs)
        except Exception as e: logs.append(f"{w}x{h} TEST-EXC {e}")
    bad=0
    for size,name,iss,info in results:
        if iss or info:
            print(size,name,iss,info or "")
            if iss: bad+=1
    print("screens checked:",len(results),"NG screens:",bad)
    import re
    from jamdict import Jamdict
    jam=Jamdict(); cache={}
    def grade(c):
        if c not in cache:
            r=jam.lookup(c); g=None
            for ch in r.chars:
                if ch.literal==c: g=ch.grade
            cache[c]=int(g) if g not in (None,'') else None
        return cache[c]
    K=re.compile(r"[\u3400-\u9fff々]")
    ng=[]; rubied_hi=set(); bare_ok=set()
    for name,d in TEXTS:
        for t in d["bare"]+d["aria"]:
            for c in K.findall(t):
                g=grade(c)
                if g is None or g>5: ng.append((name,c,g,t[:30]))
                else: bare_ok.add(c)
        for t in d["ruby"]:
            for c in K.findall(t):
                g=grade(c)
                if g is None or g>5: rubied_hi.add(c)
    print("KANJI NG (grade>5 not in ruby):",sorted(set((c,g) for _,c,g,_ in ng)), ng[:6])
    print("ruby-covered grade>5 kanji:",''.join(sorted(rubied_hi)))
    print("LOGS:",[l for l in logs if "ReadPixels" not in l][:20])
