import asyncio
from playwright.async_api import async_playwright

URL = "file://" + __import__("os").path.abspath("dist/index.html")
SH = "shots/"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width":390,"height":844}, device_scale_factor=2)
        page = await ctx.new_page()
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: errs.append("console:"+m.text) if m.type=="error" else None)
        await page.goto(URL); await page.wait_for_timeout(400)
        clk = lambda sel: page.locator(sel).first.click(force=True)
        await clk("text=はじめる"); await page.wait_for_timeout(500)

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
            await page.screenshot(path=SH+f"card{i}.png")
            await clk("text=つぎへ")
            target = "text=むらを みわたす" if last else "text=つぎの つじへ！"
            await page.wait_for_selector(target, timeout=8000)
            if i in (3,4): await page.screenshot(path=SH+f"map{i}.png")
            await clk(target); await page.wait_for_timeout(450)

        import os; os.makedirs(SH, exist_ok=True)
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
        await page.screenshot(path=SH+"s4_start.png")
        await drag([(100,200),(160,200)]); print("s4 hint:", await page.inner_text(".bubble"))
        await tool("しっくい")
        cp = zig(await pts_of("maskCrack"), 1)
        await drag(cp[:len(cp)//2]); await page.screenshot(path=SH+"s4_half.png")
        await drag(cp[len(cp)//2:]); await drag(cp[::-1])
        print("s4", await page.evaluate("window.__ishi.done")); await finish_cards(4)
        # 5 finale
        await page.screenshot(path=SH+"s5_start.png")
        await dirt(); print("s5 phase after dirt:", await page.evaluate("window.__ishi.phase"))
        await page.screenshot(path=SH+"s5_find.png")
        await drag([(150,110),(151,110)])  # 石: ミス
        await drag([(150,314),(151,314)])  # 富: 正解
        print("s5 phase:", await page.evaluate("window.__ishi.phase"), "mist", await page.evaluate("window.__ishi.mistakes"))
        await tool("のみ")
        await drag(zig(await pts_of("maskWrongOne"))); await drag(zig(await pts_of("maskWrongOne"))[::-1])
        await page.screenshot(path=SH+"s5_scraped.png")
        await tool("すみふで"); await drag(zig(await pts_of("maskRightOne"))); await drag(zig(await pts_of("maskRightOne"))[::-1])
        print("s5", await page.evaluate("window.__ishi.done"))
        await page.wait_for_timeout(300); await page.screenshot(path=SH+"s5_done.png")
        await finish_cards(5, last=True)
        await page.wait_for_timeout(500); await page.screenshot(path=SH+"ending.png")
        print("errors:", errs)
        await b.close()
asyncio.run(main())
