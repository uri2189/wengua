const {chromium}=require('playwright'),assert=require('assert')
;(async()=>{
let b=await chromium.launch({channel:'msedge'}),p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
try{
p.setDefaultTimeout(5500);p.on('pageerror',console.error)
let click=s=>p.click(s)
await p.goto('http://127.0.0.1:8791/');await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>1))
await click('#light');await click('#back');assert(await p.evaluate(async()=>(await import('./light5.mjs')).music.paused))
await click('#light');await click('#skip');await click('#yes');await p.waitForSelector('#shell')
assert(await p.evaluate(async()=>(await import('./light5.mjs')).music.paused))
await p.reload()
await p.fill('#q','新产品能大卖吗');await click('#light')
await click('#skip');await click('#cancel')
for(let i=0;i<3;i++){
await p.locator('.reed').nth(i).click();await p.waitForTimeout(1200)
assert.equal(await p.locator('.ember').count(),i+1)
if(i<2)assert.equal(await p.locator('[data-phase=burn]').count(),0)
}
await p.waitForTimeout(2600);await p.screenshot({path:'altar-test.png'})
console.log(await p.evaluate(async()=>{let {music}=await import('./light5.mjs');return [music.currentTime,music.paused,music.error?.message]}))
await click('#mute');assert(await p.evaluate(async()=>(await import('./light5.mjs')).music.muted));await click('#mute')
await p.waitForSelector('#shell',{timeout:35000})
console.log('ms',await p.evaluate(()=>performance.getEntriesByName('incense-end')[0].startTime-performance.getEntriesByName('incense-start')[0].startTime))
for(let i=1;i<=6;i++){await click('#shell');await p.waitForSelector('h2:text("'+i+'/6")')}
await click('#result');await p.waitForSelector('#taking select')
console.log(await p.locator('.interpret').innerText())
p.on('dialog',d=>d.accept())
await click('#deep');await p.waitForSelector('#reading:text("暂不可用")')
await p.route('**/api/read',r=>r.fulfill({json:{notes:Array(6).fill('测试解读')}}))
await click('#deep');await p.waitForSelector('#reading:text("已保存")')
await p.context().setOffline(true);await p.reload();await click('#back');await click('.entry');await p.waitForSelector('#reading:text("测试解读")');console.log('offline ok')
}finally{await b.close()}
})()

