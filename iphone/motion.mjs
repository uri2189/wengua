let method='ask',stop=()=>{}
export function disarm(){stop()}
export function arm(shell,hint){
 const D=window.DeviceMotionEvent
 const mode=document.createElement('button')
 mode.className='motionMode';hint.after(mode)
 let last=0,gravity,peak,cool=0,timer,alive=true
 function detect(e){
 const a=e.accelerationIncludingGravity||e.acceleration
 if(a?.x==null||document.hidden||document.querySelector('dialog').open)return
 const t=performance.now(),v=[a.x,a.y,a.z]
 if(!last||t-last>400){gravity=v;peak=null;last=t;return}
 let dt=t-last;last=t
 const u=v.map((x,i)=>{gravity[i]+=(x-gravity[i])*dt/(180+dt);return x-gravity[i]})
 if(t<cool||Math.hypot(...u)<4)return
 if(!peak||t-peak.t>500){peak={u,t};return}
 if(t-peak.t>=48&&u.reduce((s,x,i)=>s+x*peak.u[i],0)<-.42*Math.hypot(...u)*Math.hypot(...peak.u)){
 peak=null;cool=t+225;window.wenShake?.()
 }
 }
 function choose(m){
 clearTimeout(timer);window.removeEventListener('devicemotion',detect)
 if(!alive)return
 method=m;last=0
 if(m==='motion'){
 hint.textContent='轻晃手机三下'
 mode.textContent='切换为滑动龟壳'
 window.addEventListener('devicemotion',detect)
 timer=setTimeout(()=>{if(!last)choose('swipe')},2400)
 }else{
 hint.textContent='左右滑动龟壳三次'
 mode.textContent=m==='ask'?'启用手机摇卦':'改用手机摇卦'
 mode.hidden=!D
 }
 }
 mode.onclick=async()=>{
 if(method==='motion')return choose('swipe')
 try{choose(!D.requestPermission||await D.requestPermission()==='granted'?'motion':'swipe')}catch{choose('swipe')}
 }
 let start
 shell.onpointerdown=e=>{start=e.clientX;shell.setPointerCapture(e.pointerId)}
 shell.onpointerup=e=>{if(alive&&method!=='motion'&&Math.abs(e.clientX-start)>36)window.wenShake?.()}
 stop=()=>{alive=false;clearTimeout(timer);window.removeEventListener('devicemotion',detect);mode.hidden=true}
 choose(D?method:'swipe')
}
