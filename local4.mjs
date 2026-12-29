import {analyse} from './engine.mjs'
import {translate} from './plain.mjs'
import {choices,suggest,inspect} from './focus.mjs'
export function consult(root,r){
 const select=root.querySelector('select')
 let auto=suggest(r.q)
 for(const k of choices)select.add(new Option(k+(k===auto?' · 问题匹配':''),k))
 select.value=choices.includes(r.focus)?r.focus:auto
 function draw(){
 r.focus=select.value
 const a=r.rules=inspect(r.c,r.q,r.focus)
 root.querySelector('.facts').textContent='旬空 '+a.vacant+'　月破 '+a.broken
 root.querySelector('.interpret').textContent=a.lines.concat(a.changes.length?a.changes:['六爻皆静，无动变关系。'],['月破指月支相冲，旬空依日柱所属旬计算。标记不等于失效，冲合也不单独决定吉凶。']).join('\n')
 r.report=analyse(r.c,r.q,r.focus)
 root.querySelector('.interpret').textContent=r.report.map(([k,v])=>k+'\n'+v).join('\n\n')
 root.querySelector('.explain').textContent=translate(a,r.c)
 document.querySelectorAll('tbody tr').forEach((tr,i)=>{
 const x=a.rows[5-i]
 tr.cells[2].dataset.tag=[x.kin===a.k||x.role===a.k?'用神':'',x.flags].filter(Boolean).join(' ')
 tr.cells[3].dataset.tag=x.changeFlags
 })
 }
 draw()
 select.onchange=draw
}
