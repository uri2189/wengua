import {chart} from './rules.mjs'
export function record({t,coins,q,note=''}) {
 if(!Number.isSafeInteger(t)||t<0||t>4102444799999||typeof q!=='string'||typeof note!=='string'||q.length>160||note.length>2000)throw Error('记录格式不正确')
 let c=chart(coins,t)
 return {t,q,coins,note,c,version:'纳甲 2.0.1'}
}
export const list=()=>JSON.parse(localStorage.getItem('wen1')||'[]')
export function save(items){
 try{localStorage.setItem('wen1',JSON.stringify(items.sort((a,b)=>b.t-a.t)));return true}
 catch{alert('保存失败，请检查浏览器存储空间或权限。');return false}
}
export function backup(){
 const link=document.createElement('a')
 link.download='问卦记录.json'
 link.href=URL.createObjectURL(new Blob([JSON.stringify(list())],{type:'application/json'}))
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
export async function restore(file){
 if(!file)return
 if(file.size>16000000)throw Error()
 let items=list(),ids=new Set(items.map(r=>r.t)),n=0
 for(let x of JSON.parse(await file.text()).map(record))if(!ids.has(x.t)){items.push(x);ids.add(x.t);n++}
 if(save(items))alert('已导入 '+n+' 条，重复时间已跳过。')
}

