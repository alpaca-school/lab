import asyncio, importlib.util, json
from playwright.async_api import async_playwright

import os, sys, subprocess, time
# ラボ共通CSS（../lab-common/）を読むため、ラボのルートから配信して開く。
# 使い方: python3 tools/playtest_5stages.py <ラボのルート> [幅 高さ]   （先に lab_publish.py で index.html を置く）
LAB = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.abspath("../..")
VW = int(sys.argv[2]) if len(sys.argv) > 2 else 390
VH = int(sys.argv[3]) if len(sys.argv) > 3 else 844
PORT = 8765
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1", "-d", LAB], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
URL = f"http://127.0.0.1:{PORT}/ishigando-naoshi-tabi/"
SH = f"shots/{VW}x{VH}{'-wide' if os.environ.get('LAB_WIDE') == '1' else ''}/"

os.makedirs(SH, exist_ok=True)
QA = None
if os.environ.get("LAB_MOBILE_QA"):
    spec = importlib.util.spec_from_file_location("lab_mobile_qa", os.environ["LAB_MOBILE_QA"])
    QA = importlib.util.module_from_spec(spec); spec.loader.exec_module(QA)
QA_RESULTS = []
# 見切れチェッカー v1.1 の補正（任意）：スクロール箱の縁で半分隠れた物は、「見えている部分」で重なり・中心タップを調べる。
# 元のチェッカーは隠れた部分まで数えるため、出典のような長いリストで誤NGになる。LAB_QA_PATCH=0 で元のまま実行できる。
if QA and os.environ.get("LAB_QA_PATCH", "1") == "1":
    js = QA.CHECK_JS
    o1 = "  const ts = [...document.querySelectorAll(TARGETS)]"
    n1 = """  const vis = (el, r) => { let sc = el.parentElement, x = {l: r.left, t: r.top, r: r.right, b: r.bottom};
    while (sc) { if (['auto','scroll'].includes(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight + 1) { const q = sc.getBoundingClientRect(); x = {l: Math.max(x.l, q.left), t: Math.max(x.t, q.top), r: Math.min(x.r, q.right), b: Math.min(x.b, q.bottom)}; } sc = sc.parentElement; }
    return x; };
""" + o1
    o2 = "      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);"
    n2 = """      const vq = vis(el, r);
      if (vq.r - vq.l < 1 || vq.b - vq.t < 1) { info.push(`スクロールの外に隠れている「${l}」`); return; }
      const hit = document.elementFromPoint((vq.l + vq.r) / 2, (vq.t + vq.b) / 2);"""
    o3 = "const a = ts[i].getBoundingClientRect(), b = ts[j].getBoundingClientRect();"
    n3 = "const a0 = ts[i].getBoundingClientRect(), b0 = ts[j].getBoundingClientRect(), qa = vis(ts[i], a0), qb = vis(ts[j], b0); const a = {left: qa.l, right: qa.r, top: qa.t, bottom: qa.b}, b = {left: qb.l, right: qb.r, top: qb.t, bottom: qb.b};"
    for o in (o1, o2, o3): assert o in js, o
    QA.CHECK_JS = js.replace(o1, n1, 1).replace(o2, n2, 1).replace(o3, n3, 1)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width":VW,"height":VH}, device_scale_factor=2)
        page = await ctx.new_page()
        if os.environ.get("LAB_WIDE") == "1":  # iOSの字幅の広さを想定した負荷テスト（lab_mobile_qa の --wide と同じ）
            await page.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='body *{letter-spacing:.07em!important}';document.head.appendChild(s)})")
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: errs.append("console:"+m.text) if m.type=="error" else None)
        await page.goto(URL); await page.wait_for_timeout(400)
        async def shot(name):
            await page.screenshot(path=SH+name+".png")
            if QA:
                await page.evaluate(QA.SETTLE_JS, 3000)
                r = await page.evaluate(QA.CHECK_JS, [name, QA.TARGETS, ".more.show"])
                QA_RESULTS.append(r)
        clk = lambda sel: page.locator(sel).first.click(force=True)
        await shot("title")
        # おとなの方へ → 出典 → もどる（§13.4 / §17）
        await clk(".sub-btn"); await page.wait_for_selector(".reading", timeout=4000); await shot("adult")
        await clk(".nav-btn:not(.primary)"); await page.wait_for_selector(".sources", timeout=4000); await shot("sources")
        await clk(".nav-btn.primary"); await page.wait_for_selector(".reading", timeout=4000)
        await clk(".nav-btn.primary"); await page.wait_for_selector(".big-btn", timeout=4000); await page.wait_for_timeout(300)
        await clk(".big-btn"); await page.wait_for_timeout(400)
        # お話の画面（§13.4）→ はじめる ▶
        await page.wait_for_selector(".reading", timeout=4000)
        await shot("intro")
        await clk(".nav-btn.primary"); await page.wait_for_selector("canvas.stone", timeout=4000); await page.wait_for_timeout(300)

        async def box():
            return await page.evaluate("(()=>{const r=document.querySelector('canvas.stone').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()")
        async def drag(points):
            l,t,w,h = await box(); first=True
            for n,(x,y) in enumerate(points):
                if n%12==0 and await page.evaluate("!document.querySelector('canvas.stone')||window.__ishi.done"): break
                await page.mouse.move(l+x*w/300, t+y*h/420)
                if first: await page.mouse.down(); first=False
            await page.mouse.up()
        async def tool(name): await page.locator(f".tool:has-text('{name}')").first.click(force=True)
        async def pts_of(attr):
            return await page.evaluate(f"(()=>{{const m=window.__ishi.{attr};const a=[];for(let k=0;k<m.n;k++)a.push([m.pts[2*k],m.pts[2*k+1]]);return a}})()")
        def zig(pts, skip=2):
            rows={}
            for x,y in pts: rows.setdefault(y,[]).append(x)
            seq=[]; flip=False
            for y in sorted(rows):
                xs=sorted(rows[y]); xs=xs[::-1] if flip else xs; flip=not flip
                seq += [(x,y) for x in xs[::skip]]
            return seq
        async def dirt():
            pts=[]
            for y in range(30,400,14):
                xs = range(60,245,14) if (y//14)%2==0 else range(244,59,-14)
                pts += [(x,y) for x in xs]
            await tool("みず"); await drag(pts)
            await tool("たわし")
            for k in range(3):
                await drag(pts if k%2==0 else pts[::-1])
                if await page.evaluate("window.__ishi.done || window.__ishi.phase!=='dirt'"): break
        async def finish_cards(i, last=False):
            await page.wait_for_selector(".card", timeout=8000)
            await shot(f"card{i}")
            await clk(".card .big-btn")
            target = "text=むらを みわたす" if last else "text=つぎの いしへ！"
            await page.wait_for_selector(target, timeout=8000)
            if i in (3,4): await shot(f"map{i}")
            await clk(target); await page.wait_for_timeout(450)

        # 1 dirt
        await dirt(); print("s1", await page.evaluate("window.__ishi.done")); await finish_cards(1)
        # 2 faded
        await tool("すみふで"); await drag(zig(await pts_of("maskAll"))); await drag(zig(await pts_of("maskAll"))[::-1])
        print("s2", await page.evaluate("window.__ishi.done")); await finish_cards(2)
        # 3 wrong(右)
        await drag([(150,110),(151,110)]); await tool("のみ")
        await drag(zig(await pts_of("maskWrongOne"))); await drag(zig(await pts_of("maskWrongOne"))[::-1])
        await tool("すみふで"); await drag(zig(await pts_of("maskRightOne"))); await drag(zig(await pts_of("maskRightOne"))[::-1])
        print("s3", await page.evaluate("window.__ishi.done")); await finish_cards(3)
        # 4 crack
        await shot("s4_start")
        await drag([(100,200),(160,200)]); print("s4 hint:", await page.inner_text(".bubble"))
        await tool("しっくい")
        cp = zig(await pts_of("maskCrack"), 1)
        await drag(cp[:len(cp)//2]); await shot("s4_half")
        await drag(cp[len(cp)//2:]); await drag(cp[::-1])
        print("s4", await page.evaluate("window.__ishi.done")); await finish_cards(4)
        # 5 finale
        await shot("s5_start")
        await dirt(); print("s5 phase after dirt:", await page.evaluate("window.__ishi.phase"))
        await shot("s5_find")
        await drag([(150,110),(151,110)])  # 石: ミス
        await drag([(150,314),(151,314)])  # 富: 正解
        print("s5 phase:", await page.evaluate("window.__ishi.phase"), "mist", await page.evaluate("window.__ishi.mistakes"))
        await tool("のみ")
        await drag(zig(await pts_of("maskWrongOne"))); await drag(zig(await pts_of("maskWrongOne"))[::-1])
        await shot("s5_scraped")
        await tool("すみふで"); await drag(zig(await pts_of("maskRightOne"))); await drag(zig(await pts_of("maskRightOne"))[::-1])
        print("s5", await page.evaluate("window.__ishi.done"))
        await page.wait_for_timeout(300); await shot("s5_done")
        await finish_cards(5, last=True)
        await page.wait_for_timeout(500); await shot("ending")
        print("errors:", errs)
        if QA:
            ng = sum(len(r["ng"]) for r in QA_RESULTS)
            print(f"QA {VW}x{VH}: 画面{len(QA_RESULTS)} NG {ng}")
            for r in QA_RESULTS:
                for x in r["ng"]: print("  NG", r["screen"], x)
                for x in r["info"]: print("  INFO", r["screen"], x)
        srv.terminate()
        await b.close()
asyncio.run(main())
