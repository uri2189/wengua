export const music=new Audio('quiet.wav')
const fx=new Audio('silver.wav')
let ctx,buffer,gain,volume
music.loop=true;music.preload='auto';music.setAttribute('playsinline','')
export function startSound(){
 prepare()
 if(ctx&&!volume)try{
 const src=ctx.createMediaElementSource(music)
 volume=ctx.createGain();src.connect(volume).connect(ctx.destination)
 }catch{}
 music.play().then(()=>{let el=document.querySelector('.audioTip');if(el)el.textContent=''}).catch(e=>{let el=document.querySelector('.audioTip');if(el&&e.name!=='AbortError')el.textContent='轻触香枝重试声音'})
}
export function fade(x){if(volume)volume.gain.value=x;else music.volume=x}
export function stopSound(){music.pause();music.currentTime=0;fade(1)}

const load=fetch('silver.wav').then(r=>r.arrayBuffer()).catch(()=>null)
export function settings(){
 document.body.classList.toggle('still',localStorage.still==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)
 music.muted=fx.muted=localStorage.mute==='1'
 if(ctx&& !music.muted)ctx.resume().catch(()=>{});if(gain)gain.gain.value=music.muted?0:1
}
export function play(a=music){a.play().catch(()=>{})}
async function prepare(){
 try{
 if(ctx){await ctx.resume();return}
 ctx=new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.connect(ctx.destination);settings()
 await ctx.resume();buffer=await ctx.decodeAudioData(await load)
 }catch{}
}
function hit(i,drop=false){
 if(document.hidden)return; if(!buffer||ctx.state!=="running"){fx.currentTime=0;play(fx);return}
 const source=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime
 source.buffer=buffer;source.playbackRate.value=[1.18,.96,1.08,.89,1.24,1.03][i%6]
 source.connect(g).connect(gain)
 g.gain.setValueAtTime(drop?.79:[.52,.55,.61,.58][i%4],t);g.gain.exponentialRampToValueAtTime(.001,t+(drop?1.65:.62))
 source.start(t,drop?0:[0,.107,.204,.407][i%4],drop?.68:.22)
}

export function rattle(node,i){
 prepare();hit(i)
 if(document.body.classList.contains('still'))return
 node.animate([{translate:'0 0'},{translate:'-8% -6%',rotate:'-5deg'},{translate:'8% -4%',rotate:'5deg'},{translate:'0 0'}],240)
 node.querySelector('#money').animate([{translate:'0 0'},{translate:'8% 0'},{translate:'-8% 0'},{translate:'0 0'}],240)
}
export function roll(node,done){
 document.querySelector('#shake').textContent='倾壳落钱'
 if(document.body.classList.contains('still')){hit(0,true);setTimeout(done,350);return}
 node.querySelector('img').animate([{transform:'none'},{transform:'perspective(400px) rotateX(-26deg) translateY(8%)'},{transform:'none'}],520)
 node.querySelectorAll('.coin').forEach((el,i)=>{
 const x=1-i
 el.animate([
 {transform:'translate('+x*92+'%,-146%) rotateX(61deg) scale(.53)',filter:'brightness(.62)'},
 {transform:'translate('+x*62+'%,-108%) rotateX(168deg) scale(.76)',offset:.34},
 {transform:'translate('+x*16+'%,5%) rotateX(358deg)',offset:.64},
 {transform:'translate(0,-18%) rotateX(397deg)',offset:.8},
 {transform:'translate('+(-x*5)+'%,'+[8,0,-7][i]+'%) rotateX(360deg) rotate('+(-x*8)+'deg)'}
 ],{duration:680,delay:i*72,fill:'both'})
 })
 node.querySelector('#money').className='casting'
 setTimeout(()=>hit(0,true),420)
 setTimeout(done,840)
}
