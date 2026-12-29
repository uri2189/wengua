import assert from 'node:assert/strict'
import lunar from './lunar.js'
import {calendar,chart,hex} from './rules.mjs'
import {read} from './book2.mjs'
import {webcrypto} from 'node:crypto'
import {toss} from './random.mjs'
globalThis.Solar=lunar.Solar
const time=s=>Date.parse(s+'+08:00')
assert.equal(calendar(time('2024-02-04T16:26:52')).month,'乙丑')
assert.equal(calendar(time('2024-02-04T16:26:53')).month,'丙寅')
let t=time('2026-12-27T23:59:59')
assert.equal(calendar(t).day,'乙亥')
assert.equal(calendar(t+1000).day,'丙子')
assert.equal(calendar(time('2024-02-29T12:01:00')).time,'2024-02-29 12:01:00')
assert.equal(new Set(Array.from({length:64},(_,n)=>hex(n).name)).size,64)
const raw=[[2,2,2],[2,2,3],[2,3,3],[3,3,3]]
const c=chart([0,1,2,3,1,2].map(i=>raw[i]),t)
assert.equal(c.a.n,26);assert.equal(c.b.n,19)
assert.deepEqual(c.rows.map(r=>r.move),[true,false,false,true,false,false])
assert.throws(()=>chart(raw,t))
const pure=chart(Array(6).fill(raw[3]),t)
assert.equal(pure.a.name,'乾为天');assert.equal(pure.b.name,'坤为地')
assert.deepEqual(pure.rows.map(r=>r.base.na),['甲子水','甲寅木','甲辰土','壬午火','壬申金','壬戌土'])
assert.equal(pure.rows[0].god,'青龙')
for(let i=0;i<64;i++){
 let h=chart(Array.from({length:6},(_,j)=>raw[i>>j&1?1:2]),t)
 assert.equal(h.a.n,i);assert.deepEqual(h.a,h.b)
 assert.equal(Math.abs(h.a.shi-h.a.ying),3)
 assert(!JSON.stringify(read(h)).includes('undefined'))
}
for(let i=0;i<6;i++){let a=toss();assert(a.length===3&&a.every(x=>[2,3].includes(x)))}
console.log('历法、六次投掷、动爻与六十四卦测试通过')
import {inspect,empty,link,suggest} from './focus.mjs'
assert.equal(empty('甲子'),'戌亥')
assert.equal(empty('乙亥'),'申酉')
assert.equal(empty('癸亥'),'子丑')
assert.equal(link('子','午'),'克、六冲')
assert.equal(link('卯','戌'),'克、六合')
assert.equal(suggest('我的答案水母能不能大卖'),'妻财')
const a=inspect(pure,'销量')
assert.equal(a.broken,'午')
assert.equal(a.rows[3].flags,'月破')
assert.equal(a.rows[4].flags,'旬空')
assert.equal(a.changes.length,6)
assert.match(a.changes[0],/回头克/)
console.log('用神、旬空、月破、动变及冲合通过')

import {analyseRequest} from './backend.mjs'
import {record} from './store2.mjs'
let facts={t,coins:Array(6).fill(raw[3])}
let sale=record({...facts,q:'会大卖吗'}),job=record({...facts,q:'工作好吗'})
assert.notDeepEqual(sale.report,job.report)
assert.equal(sale.focus,'妻财')
assert.equal(job.focus,'官鬼')
assert.equal(sale.report.length,6)
assert.equal(sale.report[3][1].split('\n').length,6)
const testModel=x=>async()=>Response.json({choices:[{message:{content:JSON.stringify({notes:Array(6).fill(x)})}}]})
assert.equal((await analyseRequest(sale,testModel('可先小批试卖'))).notes.length,6)
await assert.rejects(analyseRequest(sale,testModel('初爻月破')))
assert.notEqual(record({...facts,q:'工作',t:t+1000}).c.day,job.c.day)
assert.notEqual(record({...facts,q:'工作',t:time('2024-02-04T16:26:52')}).c.month,record({...facts,q:'工作',t:time('2024-02-04T16:26:53')}).c.month)
console.log('分类、六动、跨日交节、模型格式及冲突拒绝通过')
