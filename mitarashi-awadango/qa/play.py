import asyncio, sys, pathlib
from playwright.async_api import async_playwright
URL = (pathlib.Path(__file__).resolve().parents[1]/'source/dist/index.html').as_uri()
OUT = pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/qa'); OUT.mkdir(parents=True, exist_ok=True)

CHECK = """() => { const bad=[]; const W=innerWidth,H=innerHeight;
 document.querySelectorAll('button,a.btn').forEach(e=>{ if(e.closest('.reading .scroll'))return; const r=e.getBoundingClientRect(); if(!r.width||getComputedStyle(e).visibility==='hidden')return;
  if(r.width<43.5||r.height<43.5) bad.push('small '+e.textContent.slice(0,12)+' '+Math.round(r.width)+'x'+Math.round(r.height));
  if(r.left<-1||r.right>W+1||r.top<-1||r.bottom>H+1) bad.push('off '+e.textContent.slice(0,12));
  const c=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); if(!document.querySelector('.modal') && !e.contains(c)) bad.push('covered '+e.textContent.slice(0,12));});
 const s=document.querySelector('.stage3d:not(.off)'); if(s && s.getBoundingClientRect().height<170) bad.push('canvas low '+s.getBoundingClientRect().height);
 if(document.documentElement.scrollWidth>W) bad.push('hscroll');
 document.querySelectorAll('p,h2,button').forEach(e=>{ if(/《|》/.test(e.textContent)) bad.push('raw ruby '+e.textContent.slice(0,20))});
 const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); for(let n;(n=tw.nextNode());){ if(!n.parentElement.closest('script,style,noscript') && /[一-龯々]/.test(n.textContent) && !n.parentElement.closest('ruby')) bad.push('no ruby '+n.textContent.slice(0,24)) }
 document.querySelectorAll('.panel').forEach(e=>{ if(e.scrollHeight>e.clientHeight+2) bad.push('panel cut') });
 return bad }"""

async def run(w,h,b):
    ctx = await b.new_context(viewport={'width':w,'height':h}, has_touch=True)
    p = await ctx.new_page(); errs=[]; ng=[]
    p.on('pageerror', lambda e: errs.append(str(e)))
    p.on('console', lambda m: m.type=='error' and errs.append(m.text))
    async def shot(n):
        await p.wait_for_timeout(500)
        ng.extend(f'{n}: {x}' for x in await p.evaluate(CHECK))
        await p.screenshot(path=str(OUT/f'{w}x{h}_{n}.png'))
    p.on('pageerror', lambda e: print('PAGEERR', e, flush=True))
    async def btn(t): await p.locator('button, a.btn').filter(has_text=t).first.click(timeout=15000)
    await p.goto(URL); await shot('00title')
    await btn('おとなの'); await shot('01adult'); await btn('もどる')
    await btn('はじめる')
    for i in range(3): await shot(f'02story{i+1}'); await btn('つぎ')
    await shot('02story4'); await btn('おだんご')
    await shot('10pond')
    b1 = p.locator('.panel button').first
    await b1.hover(); await p.mouse.down(); await p.wait_for_timeout(800); await p.mouse.up(); await p.wait_for_timeout(600); await p.screenshot(path=str(OUT/f'{w}x{h}_lift.png'))
    await p.locator('button:has-text("ぽこ！")').wait_for(timeout=15000)
    # はやすぎる タップは やりなおし
    await p.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(e=>e.textContent.includes('ぽこ！'));b.click();setTimeout(()=>b.click(),100)}"); await p.wait_for_timeout(300); assert 'はやかった' in await p.inner_text('.say')
    await btn('ぽこ！'); await p.wait_for_timeout(900)
    for i in range(4): await btn('ぽこ！')
    await p.wait_for_timeout(700); await shot('11pond_done'); await btn('作'); await shot('12mission'); await btn('スタート')
    async def cook(tag, take_turns, tare):
        await shot(tag+'20knead'); await btn('あらう')
        cv = await p.locator('canvas').bounding_box(); cx=cv['x']+cv['width']/2; cy=cv['y']+cv['height']/2
        await p.mouse.move(cx-50,cy); await p.mouse.down()
        for i in range(4): await p.mouse.move(cx+50,cy+20,steps=4); await p.mouse.move(cx-50,cy-20,steps=4)
        await p.mouse.up()
        for i in range(10):
            try: await p.locator('button:has-text("こねる")').click(timeout=1000)
            except Exception: break
        await p.locator('button:has-text("まるめる")').wait_for()
        await shot(tag+'21round')
        for i in range(5):
            if await p.locator('button:has-text("まるめる")').count(): await btn('まるめる')
        await shot(tag+'22rounded'); await btn('ゆでる')
        await shot(tag+'30boil'); await p.wait_for_timeout(5500); await shot(tag+'31float')
        for i in range(5):
            await btn('すくう'); await p.wait_for_timeout(150)
            if i==0: await p.screenshot(path=str(OUT/f'{w}x{h}_{tag}ladle.png'))
        await p.locator('button:has-text("くしに")').wait_for(); await p.wait_for_timeout(300); await shot(tag+'32scooped'); await btn('くしに')
        for i in range(5): await btn('1こ さす'); await p.wait_for_timeout(120)
        await p.wait_for_timeout(1000); await shot(tag+'40skewer'); await btn('やく')
        await shot(tag+'50grill')
        assert await p.locator('button:has-text("とる")').is_disabled()
        for i in range(take_turns): await btn('まわす')
        await shot(tag+'51baking'); await btn('とる'); await shot(tag+'52took'); await btn('たれを')
        await shot(tag+'60tare'); await p.click(f'[data-tare={tare}]')
        for n,(k,_) in enumerate([(2,0),(3,0),(1,0),(2,0)]):
            if n==1:
                await p.click('[data-act=add]'); await btn('これで'); assert 'たりない' in await p.inner_text('.say'); await btn('へらす')
            for i in range(k):
                await p.click('[data-act=add]'); await p.wait_for_timeout(300)
                if i==0 and n in (0,1): await p.screenshot(path=str(OUT/f'{w}x{h}_{tag}tool{n}.png'))
            if n==1: await p.wait_for_timeout(100); await shot(tag+'61measure')
            await btn('これで')
        await shot(tag+'62mix')
        for i in range(5):
            if await p.locator('button:has-text("まぜる")').count(): await btn('まぜる')
        await shot(tag+'63mixed'); await btn('かける'); await shot(tag+'64heat')
        await p.click('[data-fire=high]'); assert 'こげて' in await p.inner_text('.say'); await p.click('[data-fire=mid]')
        for i in range(3): await btn('まぜる')
        await shot(tag+'65cook')
        for i in range(8):
            if await p.locator('button:has-text("まぜる")').count(): await btn('まぜる')
        await shot(tag+'66paint')
        for i in range(5):
            await btn('ぬる'); await p.wait_for_timeout(150)
            if i==1: await p.screenshot(path=str(OUT/f'{w}x{h}_{tag}brush.png'))
        await p.locator('button:has-text("どうぞ")').wait_for()
        await shot(tag+'67sauced'); await btn('どうぞ')
        await shot(tag+'70serve'); await btn('はい'); await p.wait_for_timeout(1200); await shot(tag+'71given')
        return await p.inner_text('.mine')
    assert (await cook('a', 7, 'kokuto'))=='⭐⭐⭐'
    await btn('つぎの'); await shot('b_mission'); await btn('スタート')
    assert (await cook('b', 4, 'kokuto'))=='⭐⭐☆'
    await btn('つぎの'); await btn('スタート'); await cook('c', 9, 'amakara'); await btn('しめる'); await shot('80ending')
    await btn('カード'); await shot('81cards'); await btn('もどる'); await btn('もう一度')
    await p.click('[aria-label=タイトル画面にもどる]'); await shot('90home'); await btn('つづける')
    await p.click('[aria-label=タイトル画面にもどる]'); await p.locator('.modal button').nth(1).click(); await shot('91title_again')
    print(f'{w}x{h}', 'errors:', errs, 'NG:', ng)
    await ctx.close()

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for s in [tuple(map(int,a.split('x'))) for a in (sys.argv[2:] or ['390x650'])]:
            await run(*s,b)
        await b.close()
asyncio.run(main())
