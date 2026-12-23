"""でんしくんの ピカピカ大作戦 画面QA（Playwright / Python）
使い方: python3 qa/run_qa.py [index.htmlのパス]   ※ ../lab-common/ が隣にある場所で実行すること
確認: 4サイズで 画面ごとに 横スクロールなし・操作要素44px以上・重なりなし、通しプレイでJSエラー0。
"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
PAGE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'index.html')
URL = 'file://' + os.path.abspath(PAGE)
OUT = os.path.join(HERE, 'shots'); os.makedirs(OUT, exist_ok=True)
SIZES = [(390, 560), (390, 650), (390, 760), (1280, 800)]

AUDIT = """() => {
  const vis = e => { const r=e.getBoundingClientRect(), s=getComputedStyle(e); return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'; };
  const out = [];
  document.querySelectorAll('button, a[href]').forEach(e => {
    if (!vis(e)) return;
    const r = e.getBoundingClientRect();
    const label = (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30);
    if (r.width < 43.5 || r.height < 43.5) out.push('小さい: ' + label + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    const vv = window.visualViewport, W = vv ? vv.width : innerWidth, H = vv ? vv.height : innerHeight;
    if (!e.closest('.reading-scroll') && (r.left < -1 || r.right > W + 1 || r.bottom > H + 1 || r.top < -1)) out.push('画面外: ' + label + ' ' + Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.right)+','+Math.round(r.bottom));
  });
  const de = document.documentElement;
  if (de.scrollWidth > de.clientWidth + 1) out.push('横スクロール: ' + de.scrollWidth + '>' + de.clientWidth);
  return out;
}"""

async def main():
    problems = []; errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
        for (w, h) in SIZES:
            pg = await b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append('console.error: ' + m.text) if m.type == 'error' else None)
            await pg.goto(URL); await pg.wait_for_timeout(500)
            async def audit(name):
                r = await pg.evaluate(AUDIT)
                await pg.screenshot(path=f'{OUT}/{w}x{h}_{name}.png')
                for x in r: problems.append(f'{w}x{h} {name}: {x}')
            await audit('title')
            await pg.get_by_text('おとなの').click(); await pg.wait_for_timeout(200); await audit('adult')
            await pg.locator('nav button').first.click(); await pg.wait_for_timeout(200)
            await pg.get_by_text('はじめる', exact=True).click(); await pg.wait_for_timeout(200); await audit('intro')
            await pg.get_by_text('あそぶ').click(); await pg.wait_for_timeout(500)
            await audit('play1')
            box = await pg.locator('.dk-stage').bounding_box()
            P = lambda x, y: (box['x'] + x / 360 * box['width'], box['y'] + y / 640 * box['height'])
            async def hold(sec):
                x, y = P(180, 565); await pg.mouse.move(x, y); await pg.mouse.down(); await pg.wait_for_timeout(int(sec * 1000)); await pg.mouse.up()
            async def tap(x, y):
                a, c = P(x, y); await pg.mouse.click(a, c)
            async def find(x, y, secs):
                # 長押し → すぐ タップ。光が足りず 取れなかったら もう一度（最大4回）
                for _ in range(4):
                    await hold(secs); await tap(x, y); await pg.wait_for_timeout(1300)
                    if await pg.get_by_text('みつけた').count(): return
                    for t in ('もういちど',):
                        if await pg.get_by_text(t).count(): await pg.get_by_text(t).first.click()
                problems.append(f'{w}x{h}: いきものを みつけられなかった ({x},{y})')
            async def click_text(t, exact=False):
                await pg.get_by_text(t, exact=exact).first.click()
            # --- ステージ1
            await find(110, 235, 2.2); await audit('clear1')
            await click_text('つぎへ'); await pg.wait_for_timeout(300)
            # --- ステージ2：3種類を くらべる
            await audit('play2_select')
            await click_text('ぐるぐる', True); await find(255, 330, 1.8)
            await click_text('つぎへ'); await pg.wait_for_timeout(300)
            # --- ステージ3
            await click_text('ぐるぐる', True); await find(200, 380, 2.8)
            await click_text('つぎへ'); await pg.wait_for_timeout(400)
            # --- ステージ4：ぐるぐるで でんち ぎれ → LED
            await audit('play4_start')
            x, y = P(180, 565); await pg.mouse.move(x, y); await pg.mouse.down(); await pg.wait_for_timeout(6500); await pg.mouse.up()
            await audit('play4_empty')
            await click_text('もういちど'); await pg.wait_for_timeout(200)
            await click_text('LED', True); await hold(2.0); await audit('play4_led')
            x1, y1 = P(180, 565); await pg.mouse.move(x1, y1); await pg.mouse.down(); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'{OUT}/{w}x{h}_led_inside.png'); await pg.mouse.up()
            await find(280, 372, 2.0); await audit('clear4')
            await click_text('ボーナスへ'); await pg.wait_for_timeout(500)
            # --- ボーナス：LEDで であう → ホタルを みつける → でんきゅうと くらべる
            await audit('bonus_start')
            x0, y0 = P(180, 565); await pg.mouse.move(x0, y0); await pg.mouse.down(); await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'{OUT}/{w}x{h}_bonus_lamp_low.png'); await pg.wait_for_timeout(1800)
            await pg.screenshot(path=f'{OUT}/{w}x{h}_bonus_lamp_high.png'); await pg.mouse.up()
            await audit('bonus_led_mid')
            await hold(3.0)
            await audit('bonus_led_hold')
            await pg.locator('.dk-fbtn', has_text='でんきゅう').click(); await pg.wait_for_timeout(300)
            await hold(2.5); await audit('bonus_bulb')
            await click_text('おわり ▶'); await pg.wait_for_timeout(400)
            await audit('menu')
            # メニューから ステージ3 を えらべる
            await pg.locator('.dk-menu-btn', has_text='ステージ 3').click(); await pg.wait_for_timeout(500)
            if not await pg.get_by_text('ステージ 3 / 4').count(): problems.append(f'{w}x{h}: メニューから ステージ3 が はじまらない')
            await audit('stage3_from_menu')
            await hold(1.5)
            await pg.locator('[aria-label="ホームへもどる"]').first.click(); await pg.wait_for_timeout(400)
            if not await pg.get_by_text('すきな ところから').count(): problems.append(f'{w}x{h}: ホームのあとの タイトルに メニューの ボタンが ない')
            await pg.get_by_text('すきな ところから').first.click(); await pg.wait_for_timeout(300)
            await pg.locator('.dk-menu-btn', has_text='ボーナス').click(); await pg.wait_for_timeout(500)
            await audit('bonus_from_menu')
            await pg.close()
        await b.close()
    print('JSエラー:', errs if errs else 'なし')
    print('指摘:', len(problems))
    for x in problems: print(' -', x)
    json.dump({'errors': errs, 'problems': problems}, open(f'{OUT}/result.json', 'w'), ensure_ascii=False, indent=1)
asyncio.run(main())
