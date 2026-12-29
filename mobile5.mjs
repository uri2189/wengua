import {ceremony} from './ritual.mjs'
import {deep} from './deep.mjs'
import {plain} from './plain.mjs'
import {consult as taking} from './local4.mjs'
import {toss} from './random.mjs'
import {record,list,save,backup,restore} from './store2.mjs'
import {music,settings,roll} from './light5.mjs'
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const btn=(id,label,cls='')=>`<button id="${id}" class="${cls}">${label}</button>`
const on=(id,fn)=>{let b=$('#'+id);if(b)b.onclick=fn}
let ritual;let q='',coins=[],t,busy=false,active=false
settings()
function modal(html,cancel=()=>{}){
 dlg.innerHTML=html;dlg.oncancel=e=>{e.preventDefault();dlg.close();cancel()};dlg.showModal()
 on('cancel',()=>{dlg.close();cancel()})
}
function confirmBox(title,yes,no,ok,back){
 modal('<h3>'+title+'</h3>'+btn('cancel',no)+btn('yes',yes,'primary'),back)
 on('yes',()=>{dlg.close();ok()})
}
const icon=path=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="'+path+'"/></svg>'
const muteLabel=()=>icon('M3 9H7L13 4V20L7 15H3Z '+(music.muted?'M16 9L22 15M22 9L16 15':'M16 9Q19 12 16 15M19 6Q25 12 19 18'))
function page(cls,html,left='卦录',go=historyPage){
 main.className=cls
 main.innerHTML='<header>'+btn('back',left)+ '<span></span>'+btn('mute',muteLabel())+btn('options',icon('M2 7H6M10 7H22M2 17H14M18 17H22M6 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0'))+'</header>'+html
 on('back',go);$('#mute').ariaLabel='静音切换';$('#options').ariaLabel='设置'
 on('mute',()=>{localStorage.mute=music.muted?'0':'1';settings();$('#mute').innerHTML=muteLabel()})
 on('options',()=>{if(active)pause();modal('<h3>偏好设置</h3><label><input type=checkbox id=still '+(localStorage.still==='1'?'checked':'')+'> 减少动画</label><p>同时遵循系统减少动态效果设置</p><p>传统文化体验 · 仅供娱乐参考</p>'+btn('cancel','完成','primary'),()=>{if(active)resume()})
 $('#still').onchange=e=>{localStorage.still=e.target.checked?'1':'0';settings()}})
 window.scrollTo(0,0)
}
function home(){
 ritual?.close();coins=[];q='';active=false
 page('room opening',`<div class=title><h1>问卦<em>六<br>爻</em></h1><div class=tag>静心凝神，默念所问</div>
 <input id=q maxlength=160 autocomplete=off placeholder="写下所问之事（选填）"></div>
 <button id=burn aria-label="进入上香"></button>
 <button class="reed ready" style="left:28%" aria-label="插第一根香"><b></b></button><button class="reed ready" style="left:50%" aria-label="插第二根香"><b></b></button><button class="reed ready" style="left:72%" aria-label="插第三根香"><b></b></button>
 <footer>${btn('light','开始问卦','primary')}<div id=status>轻触下方三根香，逐根插入</div></footer>`,icon('M3 4Q8 3 12 6Q16 3 21 4V20Q16 19 12 21Q8 19 3 20ZM12 6V21')+' 卦录')
 on('light',light);on('burn',light);document.querySelectorAll('.ready').forEach((b,i)=>b.onclick=()=>{light();document.querySelectorAll('.altar .reed')[i].click()})
 }
function light(){
 if(active)return
 q=$('#q').value.trim();active=true
 page('room','<div class=altar><button id=skip>跳过</button><div class=audioTip></div><div class=prompt>请逐根轻触下方的香</div><div hidden class=prayer>请双手合十，举过头顶。<br>平复心绪，在心中默念你想问的问题。</div></div>','‹ 返回',home)
 ritual=ceremony(main,finish)
 on('skip',()=>{pause();confirmBox('确定要跳过静心仪式吗？','确定跳过','继续静心',finish,resume)})
}
function pause(){ritual.pause()}
function resume(){ritual.resume()}
function finish(){ritual.close();active=false;casting()}
const num='一二三四五六'
const sum=a=>a.reduce((x,y)=>x+y)
const faces=a=>a.map(x=>x===2?'正':'反').join('')
const line=(v,m=false)=>'<i class="line '+(v%2?'yang':'yin')+(m?' moving':'')+'"></i>'
function casting(){
 let n=coins.length
 page('wood',`<h2>${n?'第'+num[n-1]+'爻':'摇卦'} · ${n}/6</h2>
 <div class=stack>${Array.from({length:6},(_,i)=>{let a=coins[i];if(!a)return '<div>·</div>';let v=sum(a);return '<div><span>'+faces(a)+'</span>'+line(v,v===6||v===9)+'<span>'+['老阴','少阳','少阴','老阳'][v-6]+'</span></div>'}).reverse().join('')}</div>
 <button id=shell aria-label="摇动龟壳"><img draggable=false src=shell.png><div id=money></div></button>
 <div id=hint>${n===6?btn('result','成卦 · 查看解读','primary'):btn('shake','轻触龟壳 · 连摇八响 · 第'+num[n]+'爻')}<p>正面为字，计二　·　反面为纹，计三</p></div>`,'‹ 重起',()=>{if(!busy)confirmBox('放弃本次摇卦？','重新开始','取消',home)})
 function show(a){$('#money').innerHTML=a.map(v=>'<b class="coin c'+v+'"><u></u><small>'+(v===2?'正':'反')+'</small></b>').join('')}
 show(coins.at(-1)||[2,3,2]);if(!n)$('#money').className='inside'
 function showFaces(a){document.querySelectorAll('.coin').forEach((el,i)=>{el.className='coin c'+a[i];el.querySelector('small').textContent=a[i]===2?'正':'反'})}
 function shake(){
 if(busy||n===6)return
 busy=true;if(!n)t=Date.now()
 let a=toss();if(!n)shell.dataset.first='true';setTimeout(()=>showFaces(a),155)
 roll($('#shell'),()=>{coins.push(a);busy=false;casting()})
 }
 let shell=$('#shell'),point
 shell.onpointerdown=e=>{point=[e.clientX,e.clientY];shell.setPointerCapture(e.pointerId)}
 shell.onpointerup=e=>{if(point&&Math.hypot(point[0]-e.clientX,point[1]-e.clientY)>12)shake();point=null}
 on('shell',shake);on('shake',shake);on('result',()=>detail(record({t,q,coins}),false))
}
function detail(r,saved,back=historyPage){
 r=structuredClone(r)
 let {c,analysis}=r
 const diagrams=[c.a,c.b].map((h,j)=>'<section>'+(j?'变卦':'本卦')+'<h2>'+h.name+'</h2>'+c.rows.map((x,i)=>line(h.n>>i,!j&&x.move)).reverse().join('')+'<p>'+h.gong+'宫 · '+h.e+'</p></section>').join('')
 const rows=c.rows.map((x,i)=>`<tr class="${x.move?'red':''}"><td>${'初二三四五上'[i]}<br>${x.god}</td><td>${faces(r.coins[i])}<br>${x.label} ${x.x}${x.move?'动':''}</td>${[x.base,x.next].map(y=>'<td>'+y.kin+' '+y.role+'<br>'+y.na+'</td>').join('')}</tr>`).reverse().join('')
 page('paper',`<h2>卦 象</h2><p>${c.time} · 北京时间 · ${esc(r.version||"旧版")}</p><h3>${esc(r.q)||'心中默问'}</h3>
 <article>${diagrams}</article><strong>月建 ${c.month}　日辰 ${c.day}</strong>
 <div>${btn('jump','查看取用与动变')}</div><table><thead><tr><th>六神</th><th>钱面 / 爻</th><th>本卦</th><th>变卦</th></tr></thead>${rows}</table>
 <aside id=taking><h3>取用与动变</h3><label>用神　<select></select></label><p class=facts></p><div class=interpret></div><div class="plain explain"></div>
 </aside>
 <p>按节交接换月，零时换日。两卦六亲均以本卦宫五行为准，世应按各自卦宫列示。</p>
 ${analysis.map(([k,v])=>'<aside><h3>'+esc(k)+'</h3>'+esc(v)+plain(k,c,v)+'</aside>').join('')}
 <button id=deep class=primary>深度解卦</button><div id=reading aria-live=polite></div><p>传统文化解读，仅供娱乐参考，不保证真实预测。</p>
 
 ${btn('save',saved?'保存修改':'保存卦录','primary')}${saved?btn('del','删除记录'):''}<p id=msg></p>`,saved?'‹ 卦录':'‹ 返回',saved?back:casting)
 on('jump',()=>$('#taking').scrollIntoView({block:'start'}))
 taking($('#taking'),r);deep(r)
 on('save',()=>{if(save([r,...list().filter(x=>x.t!==r.t)])){detail(r,true,back);$('#msg').textContent='已保存至本机';$('#msg').scrollIntoView()}})
 on('del',()=>confirmBox('确定删除这条卦录？','删除','取消',()=>{if(save(list().filter(x=>x.t!==r.t)))back()}))
}
function historyPage(){
 page('paper',`<h2>卦 录</h2><div id=month>${btn('prev','‹')}<input type=month>${btn('next','›')}</div><div id=grid></div><div class=scroll><input type=search placeholder="搜索问题、卦名或备注"><div id=items></div></div><div id=tools>${btn('all','全部日期')}${btn('out','导出')}${btn('in','导入')}<input hidden type=file accept=".json"></div>`,'‹ 问卦',home)
 let month=$('[type=month]'),search=$('[type=search]'),date='',today=new Date(Date.now()+28800000).toISOString().slice(0,10)
 month.value=today.slice(0,7)
 function render(unroll=false){
 let data=list(),m=month.value||today.slice(0,7),d=new Date(m+'-01T00:00:00Z')
 let days=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()
 $('#grid').innerHTML=[...'日一二三四五六'].map(x=>'<span>'+x+'</span>').join('')+'<span></span>'.repeat(d.getUTCDay())+Array.from({length:days},(_,i)=>{
 let k=m+'-'+String(i+1).padStart(2,'0')
 return '<button data-date="'+k+'" class="'+(k===date?'selected ':'')+(data.some(x=>x.c.time.startsWith(k))?'marked':'')+'">'+(i+1)+'</button>'}).join('')
 let filtered=data.filter(x=>x.c.time.startsWith(date)&&[x.q,x.note,x.c.a.name,x.c.b.name].some(s=>s.toLowerCase().includes(search.value.trim().toLowerCase())))
 $('#items').innerHTML='<p>'+(date||'全部日期')+' · '+filtered.length+' 条</p>'+filtered.map((x,i)=>btn('r'+i,esc(x.q)||'心中默问','entry') .replace('</button>','<p>'+x.c.time+'　'+x.c.a.name+' → '+x.c.b.name+'</p></button>')).join('')
 const panel=$('#items')
 if(!filtered.length)panel.innerHTML+='<p>这里还没有相符的卦录。</p>'
 panel.getAnimations().forEach(a=>a.cancel())
 if(unroll&&!document.body.classList.contains('still'))panel.animate([{height:'0px',opacity:.1},{height:panel.scrollHeight+'px',opacity:1}],{duration:850,easing:'cubic-bezier(.2,.65,.3,1)'})
 filtered.forEach((x,i)=>on('r'+i,()=>detail(x,true,()=>{historyPage();$('input[type=month]').value=m;$('input[type=search]').value=search.value;$('input[type=search]').oninput(date)})))
 }
 $('#grid').onclick=e=>{if(e.target.dataset.date){date=e.target.dataset.date;render(true)}}
 search.oninput=e=>{if(typeof e==='string')date=e;render()}
 month.onchange=()=>{date=month.value;render(true)}
 on('prev',()=>{month.stepDown();month.onchange()});on('next',()=>{month.stepUp();month.onchange()})
 on('all',()=>{date='';render()});on('out',backup);on('in',()=>$('[type=file]').click())
 $('[type=file]').onchange=async e=>{try{await restore(e.target.files[0]);render()}catch{alert('无法导入，请选择本应用导出的 JSON 文件。')}e.target.value=''}
 render()
}
home()
if('serviceWorker'in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&document.querySelector('#light')&&!document.querySelector('#q').value)location.reload()});navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})}


