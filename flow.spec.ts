import {test,expect} from '@playwright/test'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
test('single-file RTL preview works offline; changes schedule and downloads calendar',async ({page,context})=>{
 await context.setOffline(true)
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message))
 await page.setViewportSize({width:320,height:780})
 await page.goto(pathToFileURL(resolve('dist/Shamsi-Repeat-Preview.html')).href)
 await expect(page.locator('html')).toHaveAttribute('dir','rtl')
 await expect(page.locator('ol li')).toHaveCount(6)
 await page.getByLabel('سال',{exact:true}).fill('۱۴۰۴')
 await expect(page.getByText('آخرین روز ماه',{exact:true})).toBeVisible()
 await page.getByRole('radio',{name:'از آن ماه بگذر'}).check()
 await expect(page.getByText('آخرین روز ماه',{exact:true})).toHaveCount(0)
 await expect(page.locator('ol li').nth(1)).toContainText('فروردین')
 await page.getByLabel('روز',{exact:true}).fill('۳۲')
 await expect(page.getByRole('button')).toBeDisabled()
 await page.getByLabel('روز',{exact:true}).fill('۳۰')
 const pending=page.waitForEvent('download')
 await page.getByRole('button').click()
 const file=await pending
 expect(file.suggestedFilename()).toBe('shamsi-repeat.ics')
 const {readFile}=await import('node:fs/promises')
 const actual=await readFile((await file.path())!,'utf8')
 expect(actual.match(/DTSTART;VALUE=DATE:/g)).toHaveLength(6)
 expect(actual).toContain('SUMMARY:جلسهٔ ماهانه')
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320)
 expect(errors).toEqual([])
})
