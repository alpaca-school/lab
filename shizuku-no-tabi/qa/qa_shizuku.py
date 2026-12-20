"""しずくのたび 自動プレイQA (Playwright + Chrome)
使い方: python3 qa/qa_shizuku.py [index.html のパス] [出力フォルダ]
- 3ステージを自動プレイ(仲間・★に向かって指を動かす)し、クリアまで到達するか、JSエラーが出ないかを確認する
- 画面サイズ 390x844 / 375x667 / 360x640 で横スクロールの有無も見る
- Chrome は executable_path を環境に合わせて変更(playwright の chromium でも可)
"""
import sys, os, json
from playwright.sync_api import sync_playwright
HTML = os.path.abspath(sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','index.html'))
OUT = sys.argv[2] if len(sys.argv)>2 else '/tmp/shizuku-qa'
os.makedirs(OUT, exist_ok=True)
BOT = """()=>{const g=window.__game._debug; const d=g.d; window.__bot=setInterval(()=>{
  g.ptr.down=true; const rise=g.S.mode==='rise'; let best=null,bd=1e9;
  for(const f of g.friends){ if(!f.alive) continue; const dy=(rise? d.y-f.y : f.y-d.y); if(dy<-5||dy>260) continue; const dd=Math.abs(f.x-d.x)+dy*0.3; if(dd<bd){bd=dd;best=f;} }
  for(const o of g.orbs){ if(o.got) continue; const dy=(rise? d.y-o.y : o.y-d.y); if(dy<-5||dy>300) continue; const dd=Math.abs(o.x-d.x)+dy*0.2-60; if(dd<bd){bd=dd;best=o;} }
  g.ptr.x = best? best.x : 180;
  if(rise && d.vy>-60) d.vy=-300;
  if(document.querySelector('.sz-banner')) window.__game.dismiss();
},50);}"""
launch = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']) if os.path.exists('/usr/bin/google-chrome') else {}
res = {'errors': [], 'stages': {}, 'sizes': {}}
with sync_playwright() as p:
    b = p.chromium.launch(**launch)
    for (w,h) in [(390,844),(375,667),(360,640)]:
        pg = b.new_context(viewport={'width':w,'height':h}, has_touch=True).new_page()
        pg.on('pageerror', lambda e: res['errors'].append(str(e)))
        pg.on('console', lambda m: res['errors'].append(m.text) if m.type=='error' else None)
        pg.goto('file://'+HTML); pg.wait_for_timeout(300)
        hs = pg.evaluate("()=>document.documentElement.scrollWidth>document.documentElement.clientWidth")
        res['sizes'][f'{w}x{h}'] = {'horizontal_scroll': hs}
        if (w,h)==(390,844):
            pg.screenshot(path=f'{OUT}/title.png')
            for sid in (1,2,3):
                pg.goto('file://'+HTML); pg.wait_for_timeout(200)
                pg.click('text=ステージを えらぶ >> nth=0'); pg.click('.sz-stage >> nth=%d'%(sid-1)); pg.wait_for_timeout(500)
                pg.screenshot(path=f'{OUT}/s{sid}_start.png')
                pg.evaluate(BOT)
                done=False
                for i in range(15):
                    pg.wait_for_timeout(2000)
                    if pg.query_selector('.sz-stampbig'): done=True; break
                pg.screenshot(path=f'{OUT}/s{sid}_end.png')
                res['stages'][sid] = {'cleared': done, 'result': pg.inner_text('.reading-card h2') if done else None}
        else:
            pg.click('text=ステージを えらぶ >> nth=0'); pg.click('.sz-stage >> nth=0'); pg.wait_for_timeout(800)
            res['sizes'][f'{w}x{h}']['hud_overflow'] = pg.evaluate("()=>{const e=document.querySelector('.sz-hud');return e.scrollWidth>e.clientWidth+1}")
            pg.screenshot(path=f'{OUT}/s1_{w}x{h}.png')
        pg.context.close()
    b.close()
print(json.dumps(res, ensure_ascii=False, indent=1))
sys.exit(0 if all(v['cleared'] for v in res['stages'].values()) and not res['errors'] else 1)
