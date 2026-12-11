# lab_mobile_qa.py（Obsidian正本 v1.0）の判定（CHECK_JS・SETTLE_JS・TARGETS）をそのまま使い、
# 移動が必要な場面だけ自動プレイで進める。使い方: python3 qa_deigo.py <lab_mobile_qa.pyのパス> <out> [--wide] [sizes]
import sys, json, os, time, importlib.util
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright

tool, OUT = sys.argv[1], sys.argv[2]
WIDE = '--wide' in sys.argv
rest = [a for a in sys.argv[3:] if a != '--wide']
spec = importlib.util.spec_from_file_location('lmq', tool); lmq = importlib.util.module_from_spec(spec); spec.loader.exec_module(lmq)
SIZES = (rest[0] if rest else lmq.DEFAULT_SIZES).split(',')
URL = 'file:///home/claude/qabuild/index.html?debug'
os.makedirs(OUT, exist_ok=True)

def run(size):
    W, H = map(int, size.split('x'))
    res = {'size': size, 'wide': WIDE, 'errors': [], 'screens': []}
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=2, is_mobile=W < 600, has_touch=W < 600)
        pg.on('pageerror', lambda e: res['errors'].append(str(e)))
        pg.on('console', lambda m: m.type == 'error' and res['errors'].append(m.text))
        if WIDE:
            pg.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='body *{letter-spacing:.07em!important}';document.head.appendChild(s)})""")
        pg.goto(URL); pg.wait_for_timeout(2500)
        def check(name):
            pg.evaluate(lmq.SETTLE_JS, 3000)
            r = pg.evaluate(lmq.CHECK_JS, [name, lmq.TARGETS, '[data-qa-more]'])
            shot = os.path.join(OUT, f"{size}{'-wide' if WIDE else ''}-{name}.png"); pg.screenshot(path=shot); r['screenshot'] = shot
            raw = pg.evaluate("()=>document.body.innerText.includes('《')")
            if raw: r['ng'].append('ルビ記号《》が そのまま 表示されている: ' + pg.evaluate("()=>{const t=document.body.innerText;const i=t.indexOf('《');return t.slice(Math.max(0,i-15),i+15)}"))
            res['screens'].append(r)
        def st(e): return pg.evaluate(f'() => {{ const s = window.__g.get(); return {e} }}')
        def adv(n=40):
            for _ in range(n):
                if pg.locator('.dlg').count(): pg.locator('.dlg').click(force=True); pg.wait_for_timeout(150)
                else: break
        def tp(x, z): pg.evaluate(f'() => {{ window.__g.rt.pos = [{x},0,{z}] }}'); pg.wait_for_timeout(350)
        def opt(t=None, i=None):
            L = pg.locator('.cpanel .opt')
            if i is not None: L.nth(i).click(force=True); pg.wait_for_timeout(300); return
            for j in range(L.count()):
                if t in L.nth(j).evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt').forEach(x=>x.remove());return c.textContent}"): L.nth(j).click(force=True); pg.wait_for_timeout(300); return
            raise Exception('選択肢なし: ' + t)
        def abtn(): pg.locator('.abtn').click(force=True); pg.wait_for_timeout(300)
        try:
            check('title')
            pg.locator('.title .sub').nth(0).click(); pg.wait_for_timeout(400); check('adult'); pg.locator('.title .big').click(); pg.wait_for_timeout(400); pg.locator('.title .sub').nth(1).click(); pg.wait_for_timeout(400); check('src'); pg.locator('.title .big').click(); pg.wait_for_timeout(400); pg.locator('.title .big').click(); pg.wait_for_timeout(400); check('story'); pg.locator('.title .big').click(); pg.wait_for_timeout(500); check('dialog'); adv(); pg.wait_for_timeout(300); adv()
            tp(-10, 9.8); check('night-roam'); abtn(); pg.wait_for_timeout(2300); adv()
            tp(-8, 8.4); check('morning-room'); abtn(); pg.wait_for_timeout(2400); adv()
            pg.evaluate("() => { const g = window.__g; g.set(s => ({ task: { ...s.task, jump: 4 }, g: { ...s.g, sero: 80 } })) }")
            check('morning-tasks')
            tp(-4.8, 9.3); abtn(); pg.wait_for_timeout(800); adv(); tp(0, 6); abtn(); pg.wait_for_timeout(1500); adv(); pg.wait_for_timeout(1500)
            check('domino'); pg.locator('.center-btn .big').click(force=True); pg.wait_for_timeout(3200); adv(); pg.wait_for_timeout(400); adv()
            check('town')
            tp(8.5, -5.2); abtn(); adv(); check('cause'); opt('ストレス'); pg.wait_for_timeout(1300); check('chain'); opt(i=0); check('action'); opt('聞く'); adv()
            check('listen')
            GOODS = ['うんうん、それで？', 'そうなんだ…', 'それは つらいね', 'うん、聞いてるよ', 'そっか、そっか', 'いいね、やって見よう']
            for _ in range(6):
                L = pg.locator('.lopts .opt')
                for j in range(L.count()):
                    if L.nth(j).evaluate("e=>{const c=e.cloneNode(true);c.querySelectorAll('rt').forEach(x=>x.remove());return c.textContent}").strip() in GOODS: L.nth(j).click(force=True); break
                pg.wait_for_timeout(300)
            pg.wait_for_timeout(900); adv()
            tp(9.5, 6.3); abtn(); adv(); opt('ねぶそく'); pg.wait_for_timeout(300); opt(i=0); opt('ごきげん'); adv()
            pg.wait_for_timeout(2500); check('smile')
            t0 = time.time()
            while pg.locator('.mini.smile').count() and time.time() - t0 < 30:
                sp = pg.locator('.spike.spike')
                for j in range(sp.count()):
                    try: sp.nth(j).dispatch_event('pointerdown', timeout=500)
                    except Exception: pass
                pg.wait_for_timeout(250)
            pg.wait_for_timeout(800); adv()
            tp(-8, -6); abtn(); adv(); opt('一人'); pg.wait_for_timeout(300); opt(i=0); opt('May'); adv(); pg.wait_for_timeout(500); check('help')
            for (x, z) in [[-11.5, -6], [-5, -12], [-12, -11], [-4, -6.5], [-9.5, -14]]: tp(x, z)
            tp(-8, -6); abtn(); pg.wait_for_timeout(500); adv(); pg.wait_for_timeout(300); adv()
            check('threats'); opt(i=0); adv(); pg.wait_for_timeout(1500); check('run')
            t0 = time.time(); k = 0
            while st('s.sub') == 'run' and time.time() - t0 < 60:
                k += 1
                if pg.locator('.lanes button').count() == 2:
                    try: pg.locator('.lanes button').nth(k % 2).dispatch_event('pointerdown', timeout=1500)
                    except Exception: pass
                pg.wait_for_timeout(700)
            adv(); check('quiz'); opt(i=0); adv(); pg.wait_for_timeout(500); adv()
            pg.wait_for_timeout(5000); adv(); pg.wait_for_timeout(5000); adv()
            check('why'); opt('思い'); check('formula'); opt(i=0); check('thought'); opt(i=0); opt(i=1); adv()
            check('mine'); opt('えがお'); pg.wait_for_timeout(6500); adv(); pg.wait_for_timeout(1000); adv()
            check('future'); opt(i=2); adv(); check('promise'); opt(i=0); pg.wait_for_timeout(1500)
            check('result')
            pg.locator('.result').evaluate('e => e.scrollTo(0, e.scrollHeight)'); pg.wait_for_timeout(400); check('result-bottom')
        except Exception as e:
            pg.screenshot(path=os.path.join(OUT,'fail.png')); res['errors'].append(str(e)[:600]); res['errors'].append(pg.inner_text('body')[:300])
            res['errors'].append('手順が進めない: ' + str(e).splitlines()[0])
        b.close()
    return res

with ThreadPoolExecutor(3) as ex:
    reports = list(ex.map(run, SIZES))
json.dump(reports, open(os.path.join(OUT, 'report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
bad = 0
for r in reports:
    n = sum(len(s['ng']) for s in r['screens']) + len(r['errors']); bad += n
    print(f"■ {r['size']}{' (wide)' if r['wide'] else ''}：NG {n}件／画面 {len(r['screens'])}")
    for e in r['errors']: print('  NG JS/進行:', e)
    for s in r['screens']:
        for x in s['ng']: print(f"  NG [{s['screen']}] {x}")
        for x in s['info']: print(f"  INFO [{s['screen']}] {x}")
print('結果:', '合格' if bad == 0 else f'不合格（NG {bad}件）')
