const { chromium } = require('@playwright/test')
;(async()=>{
  const browser = await chromium.launch({ headless: true })
  try {
    for(const [w,h] of [[390,560],[390,650],[390,760],[1280,800]]) {
      const page = await browser.newPage({ viewport:{width:w,height:h} })
      const errors=[]
      page.on('pageerror',e=>errors.push(String(e)))
      await page.goto('http://localhost:8765/jidai-tanken/?qa=1',{waitUntil:'networkidle'})
      await page.locator('#start-btn').click()
      if(!(await page.locator('#screen-intro').count()))throw Error('missing intro '+w+'x'+h)
      await page.locator('#intro-go').click()
      await page.waitForTimeout(1300)
      console.log('DEBUG screens', await page.locator('[data-screen]').evaluateAll(xs=>xs.map(x=>({id:x.id,html:x.outerHTML.slice(0,400)}))))
      console.log('DEBUG errors', errors)
      await page.locator('#gl').waitFor({timeout:5000})
      await page.waitForTimeout(800)
      const gl=await page.locator('#gl').evaluate(c=>({width:c.width,height:c.height}))
      if(!gl.width||!gl.height)throw Error('no 3D rendering '+w+'x'+h)
      if(errors.length)throw Error(w+'x'+h+': '+errors.join('; '))
      console.log('PASS',w+'x'+h,gl)
      await page.close()
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
