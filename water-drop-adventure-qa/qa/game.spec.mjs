import {test,expect} from '@playwright/test';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const path='water-drop-adventure-qa/index.html';
const bytes=readFileSync(path);
const blob=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
if(blob!==execFileSync('git',['rev-parse','HEAD:'+path],{encoding:'utf8'}).trim())throw Error('checkout mismatch');
for(const [width,height] of [[390,560],[390,650],[390,760],[1280,800]]) test('water cycle '+width+'x'+height,async({page})=>{
 await page.setViewportSize({width,height});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const loc=id=>page.locator('#'+id);
 await page.goto('http://127.0.0.1:8765/'+path);
 expect(await page.locator('meta[name=robots]').getAttribute('content')).toBe('noindex');
 await expect(loc('start')).toBeEnabled();
 await page.locator('#title .help').click();await expect(loc('dialog')).toBeVisible();await loc('close').click();
 await loc('start').click();
 async function audit(id){const r=await page.locator('#'+id+' button:visible, #'+id+' input:visible').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return [e.id||e.className,r.width,r.height]}));expect(r.length).toBeGreaterThan(0);for(const [id,w,h] of r){expect(w,id).toBeGreaterThanOrEqual(44);expect(h,id).toBeGreaterThanOrEqual(44)}}
 await audit('play');await expect(loc('next')).toBeDisabled();
 await loc('run').click();await expect(loc('percent')).toHaveText('30 / 100',{timeout:8000});await expect(loc('run')).toBeEnabled();await expect(loc('next')).toBeDisabled();
 await expect(loc('weakCheck')).toHaveText('✓');await loc('weakHeat').click();await loc('run').click();await expect(loc('run')).toBeEnabled({timeout:8000});await expect(loc('next')).toBeDisabled();await loc('strongHeat').click();await expect(loc('strongHeat')).toHaveAttribute('aria-pressed','true');await loc('run').click();await expect(loc('next')).toBeEnabled({timeout:8000});await expect(loc('percent')).toHaveText('80 / 100');await expect(loc('strongCheck')).toHaveText('✓');await loc('next').click();
 await audit('rain');await loc('cool').click();await expect(loc('fall')).toBeDisabled();await loc('warm').click();await loc('cool').click();await loc('fall').click();await loc('toGround').click();
 await audit('ground');await loc('sand').click();await expect(loc('finish')).toBeDisabled();await expect(loc('underNum')).toHaveText('70 / 100');await loc('hard').click();await expect(loc('underNum')).toHaveText('20 / 100');await loc('finish').click();await expect(loc('result')).toBeVisible();
 await loc('retry').click();await expect(loc('stars')).toHaveText('☆ 0 / 3');await expect(loc('next')).toBeDisabled();
 await loc('sound').click();await expect(loc('sound')).toHaveAttribute('aria-pressed','true');
 expect(errors).toEqual([]);
});