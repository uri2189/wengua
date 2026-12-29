import {startSound,fade,stopSound,music} from './light5.mjs'
export function ceremony(main,end){
 let played=0,elapsed=0,last=performance.now(),count=0,frame,paused=false,closed=false,flying=null
 const get=s=>main.querySelector(s)
 const area=get('.altar'),msg=get('.prayer'),tip=get('.prompt')
 const sticks=[0,1,2].map(i=>{
 const btn=document.createElement('button')
 btn.className='reed';btn.ariaLabel='点燃第'+'一二三'[i]+'根香'
 btn.innerHTML='<b><i></i><em></em></b><span></span>'
 area.append(btn)
 const x=28+i*22
 btn.style.left=x+'%'
 btn.onclick=()=>{
 if(paused||closed||flying||btn.disabled)return
 if(music.paused)startSound()
 btn.disabled=true;btn.classList.add('ember')
 flying={btn,x,i,t:0}
 }
 return btn
 })
 function tick(now){
 if(paused||closed)return
 const dt=now-last;last=now
 played+=dt;if(count<3)fade(Math.min(1,played/2300));if(flying){
 const f=flying;f.t+=dt
 const p=Math.min(1,f.t/(document.body.classList.contains('still')?1:1050))
 const h=p*p*(3-2*p)
 f.btn.style.left=f.x+(50+(count-1)*7-f.x)*h+'%'
 f.btn.style.top=98-43.4*h-9*Math.sin(Math.PI*p)+'%'
 f.btn.style.transform='translate(-50%,-100%) rotate('+(19*(1-h)+(count-1)*2*h)+'deg)'
 if(p===1){
 flying=null;count++
 tip.textContent=count===3?'':'请轻触下一根香　·　'+count+' / 3'
 if(count===3){area.dataset.phase='burn';msg.hidden=false;performance.mark('incense-start')}
 }
 }else if(count===3){
 elapsed+=dt
 const p=Math.min(1,elapsed/30000)
 area.style.setProperty('--length',100*(1-p)+'%')
 area.style.setProperty('--ash',Math.min(p*50,5+elapsed%3000/360)+'px')
 area.style.setProperty('--dust',p)
 msg.style.opacity=Math.max(0,Math.min(1,elapsed/2200,(12000-elapsed)/3300))
 fade(Math.min(1,played/2300)*Math.max(0,Math.min(1,(30000-elapsed)/6000))**2)
 if(elapsed>=30000&&!area.classList.contains('spent')){
 area.classList.add('spent');area.dataset.phase='spent';stopSound();performance.mark('incense-end')
 }
 if(elapsed>=31700){end();return}
 }
 frame=requestAnimationFrame(tick)
 }
 function pause(){paused=true;cancelAnimationFrame(frame);music.pause();area.classList.add('hold')}
 function resume(){if(closed||document.hidden)return;paused=false;last=performance.now();area.classList.remove('hold');if(elapsed<30000)startSound();cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)}
 const visibility=()=>document.hidden||document.querySelector('dialog').open?pause():resume()
 document.addEventListener('visibilitychange',visibility)
 window.addEventListener('pagehide',pause)
 window.addEventListener('pageshow',visibility)
 music.currentTime=0;resume();fade(0)
 return {pause,resume,close(){closed=true;pause();stopSound();document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',pause);window.removeEventListener('pageshow',visibility)}}
}
