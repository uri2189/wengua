import {analyse,version} from './engine.mjs'
import {inspect,choices,suggest} from './focus.mjs'
import {chart} from './rules.mjs'
import {read} from './book2.mjs'
export function record({t,coins,q,note='',context='',ai='',focus}) {
 if(!Number.isSafeInteger(t)||t<0||t>4102444799999||typeof q!=='string'||typeof note!=='string'||q.length>160||note.length>2000)throw Error('记录格式不正确')
 let c=chart(coins,t)
 if(typeof context!=='string'||context.length>500||typeof ai!=='string'||ai.length>15000)throw Error()
 if(!choices.includes(focus))focus=suggest(q)
 return {t,q,coins,note,c,version,report:analyse(c,q,focus),analysis:read(c),context,ai,focus,rules:inspect(c,q,focus)}
}
export const list=()=>JSON.parse(localStorage.getItem('wen1')||'[]')
export function save(items){
 try{localStorage.setItem('wen1',JSON.stringify(items.sort((a,b)=>b.t-a.t)));return true}
 catch{alert('保存失败，请检查浏览器存储空间或权限。');return false}
}
export function backup(){
 let a=document.createElement('a');a.download='问卦记录.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(list())],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
export async function restore(file){
 if(!file)return
 if(file.size>16000000)throw Error()
 let items=list(),ids=new Set(items.map(r=>r.t)),n=0
 for(let x of JSON.parse(await file.text()).map(record))if(!ids.has(x.t)){items.push(x);ids.add(x.t);n++}
 if(save(items))alert('已导入 '+n+' 条，重复时间已跳过。')
}

