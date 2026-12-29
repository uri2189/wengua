import {list,save} from './store2.mjs'
export function deep(r){
 const btn=document.querySelector('#deep'),out=document.querySelector('#reading'),sel=document.querySelector('#taking select')
 const show=()=>{out.textContent=r.ai||'';btn.textContent=r.ai?'重新深度解卦':'深度解卦'}
 show();sel.addEventListener('change',()=>{r.ai='';show()})
 btn.onclick=async()=>{
 if(!r.q.trim()){out.textContent='请在起卦前填写具体问题。';return}
 const url=location.hostname.endsWith('.github.io')?localStorage.getItem('wen-backend'):'/api/read'
 if(!url){out.textContent='尚未连接深度解卦服务。下方可设置自己的服务地址。';return}
 if(!confirm('本次问题、起卦时间、钱面和用神将发送至 '+new URL(url,location.href).origin+'，由服务端复算排盘后交给 DeepSeek 分析。成功后保存到本机卦录，可能产生费用。确定继续？'))return
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),55000)
 btn.disabled=sel.disabled=true;out.textContent='正在解读…'
 try{
 const {q,t,coins,focus}=r
 const res=await fetch(url,{method:'POST',redirect:'error',signal:ctrl.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({q,t,coins,focus})})
 if(!res.ok)throw Error()
 const {notes}=await res.json()
 if(!Array.isArray(notes)||notes.length!==6||notes.some(x=>typeof x!=='string'||!x.trim()||x.length>500))throw Error()
 if(!out.isConnected)return
 r.ai=notes.map((v,i)=>r.report[i][0]+'\n'+v).join('\n\n')
 show();if(save([r,...list().filter(x=>x.t!==r.t)]))out.textContent+='\n已保存到卦录'
 }catch{out.textContent=(r.ai||'')+'\n深度解卦暂不可用，原有解读和记录已保留。'}
 finally{clearTimeout(timer);btn.disabled=sel.disabled=false}
 }
 if(location.hostname.endsWith('.github.io')){
 const box=document.createElement('details')
 box.innerHTML='<summary>深度解卦服务设置</summary><input type=url placeholder="自己的 HTTPS 服务地址"><button>保存地址</button><small>请勿填写 API 密钥</small>'
 const input=box.querySelector('input');input.value=localStorage.getItem('wen-backend')||''
 box.querySelector('button').onclick=()=>{try{if(!input.value)localStorage.removeItem('wen-backend');else{let u=new URL(input.value);if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error();localStorage.setItem('wen-backend',u.href)}box.open=false}catch{alert('请使用无凭据的 HTTPS 服务地址')}}
 out.after(box)
 }
}
