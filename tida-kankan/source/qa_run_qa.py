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

def run(w, h, results, logs):
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
        ctx = b.new_context(viewport={"width":w,"height":h}, device_scale_factor=2 if w<500 else 1, has_touch=w<500, is_mobile=w<500)
        pg = ctx.new_page()
        pg.on("console", lambda m: logs.append(f"{w}x{h} {m.type}: {m.text}") if m.type in ("error","warning") else None)
        pg.on("pageerror", lambda e: logs.append(f"{w}x{h} PAGEERR {e}"))
        pg.goto(URL); pg.wait_for_timeout(600)
        audit(pg,"01_title",w,h,results)
        click(pg,"はじめる"); audit(pg,"02_intro",w,h,results)
        click(pg,"つぎへ"); audit(pg,"03_howto",w,h,results)
        click(pg,"スタート"); pg.wait_for_timeout(500)
        audit(pg,"04_s1_set",w,h,results)
        # stage 1 step1: set to 7:00
        set_hour(pg,7); pg.wait_for_timeout(300); audit(pg,"05_s1_ask",w,h,results)
        click(pg,"南")  # wrong
        pg.wait_for_timeout(200); audit(pg,"06_s1_wrong",w,h,results)
        click(pg,"東"); pg.wait_for_timeout(300); audit(pg,"07_s1_solved",w,h,results)
        click(pg,"つぎへ")
        set_hour(pg,12); click(pg,"南"); audit(pg,"08_s1b_solved",w,h,results); click(pg,"つぎへ")
        set_hour(pg,17); click(pg,"西"); audit(pg,"09_s1c_solved",w,h,results); click(pg,"つぎへ")
        # stage 2
        pg.wait_for_timeout(300); audit(pg,"10_s2",w,h,results)
        click(pg,"ここだ"); audit(pg,"11_s2_wrong",w,h,results)
        set_hour(pg,12); click(pg,"ここだ"); audit(pg,"12_s2_solved",w,h,results); click(pg,"つぎへ")
        # stage 3
        pg.wait_for_timeout(300); audit(pg,"13_s3_observe",w,h,results)
        click(pg,sel=".sel-summer"); click(pg,sel=".sel-winter"); pg.wait_for_timeout(300); audit(pg,"14_s3_ask",w,h,results)
        click(pg,sel=".sel-summer")  # wrong for Q1
        audit(pg,"15_s3_wrong",w,h,results)
        click(pg,sel=".sel-winter"); audit(pg,"16_s3_q1ok",w,h,results); click(pg,"つぎへ")
        click(pg,sel=".sel-summer"); audit(pg,"17_s3_q2ok",w,h,results); click(pg,"けっかを")
        pg.wait_for_timeout(300); audit(pg,"18_clear",w,h,results)
        click(pg,"おまけステージ"); pg.wait_for_timeout(300); audit(pg,"19_s4_observe",w,h,results)
        for i in range(3): click(pg,sel=".sel-place",nth=i)
        pg.wait_for_timeout(300); audit(pg,"20_s4_ask",w,h,results)
        click(pg,sel=".sel-place",nth=2); audit(pg,"21_s4_ok",w,h,results); click(pg,"けっかを")
        pg.wait_for_timeout(300); audit(pg,"22_clear_bonus",w,h,results)
        click(pg,"資料"); audit(pg,"23_sources",w,h,results)
        click(pg,"もどる"); click(pg,"タイトルへ")
        click(pg,sel="button:has-text('おとなの')"); audit(pg,"24_adult",w,h,results); click(pg,"もどる")
        # game over path
        click(pg,"はじめる"); click(pg,"つぎへ"); click(pg,"スタート"); set_hour(pg,7)
        for _ in range(3):
            click(pg,"南"); pg.wait_for_timeout(250)
        pg.wait_for_timeout(1300); audit(pg,"25_over",w,h,results)
        click(pg,"もういちど"); pg.wait_for_timeout(300); audit(pg,"26_retry",w,h,results)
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
