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
 g.gain.setValueAtTime(drop?.85:[.58,.78,.54,.69][i%4],t);g.gain.exponentialRampToValueAtTime(.001,t+(drop?.43:.33))
 source.start(t,0,drop?.7:.32)
}
export function roll(node,done){
 prepare()
 const reduced=document.body.classList.contains('still'),hint=document.querySelector('#shake')
 const coins=[...node.querySelectorAll('.coin')]
 const say=s=>hint.textContent=s
 if(reduced){hit(0,true);setTimeout(done,400);return}
 say('铜钱入壳')
 const body=[0,0,-1,1,-.87,1,-1,.82,-.76,.62,0,0,0]
 node.animate(body.map((v,i)=>({transform:'translateX(-50%) translate('+v*14+'%,'+(i===11?8:i===10?-13:-Math.abs(v)*9)+'%) rotate('+(i===11?4:v*10)+'deg)'})),{duration:1440,easing:'linear'})
 node.querySelector('img').animate([{transform:'none'},{offset:.79,transform:'none'},{transform:'perspective(400px) rotateX(-24deg) translateY(8%)'},{transform:'none'}],1440)
 coins.forEach((coin,j)=>{
 let frames=body.map((v,i)=>{
 let x=(1-j)*92-v*(20+j*4),y=-146+Math.sin(i*3+j)*6
 return {offset:i*190/3200,transform:'translate('+x+'%,'+y+'%) rotate('+(-v*24+j*13)+'deg) rotateX(61deg) scale(.53)',filter:'brightness(.66)'}
 })
 if(!node.dataset.first)frames[0]={offset:0,transform:'none'}
 const delay=j*78
 for(const [ms,y,r,k] of [[2450,-125,175,.7],[2650,5,365,.94],[2790,-27,395,1],[2930,3,361,1],[3030,[8,0,-7][j],360,1]]){
 frames.push({offset:(ms+delay)/3200,transform:'translate('+(1-j)*(ms<2600?50:ms<2800?20:-5)+'%,'+y+'%) rotateX('+r+'deg) rotate('+(j-1)*(ms<2800?40:8)+'deg) scale('+k+')',filter:'brightness('+(ms===2650?1.45:1)+')'})
 }
 coin.animate(frames,{duration:2040,fill:'forwards'})
 })
 node.querySelector('#money').className='casting'
 for(let i=0;i<8;i++)setTimeout(()=>{say('摇卦中　·　'+(i+1));hit(i);},226+i*120)
 setTimeout(()=>say('倾壳落钱'),1310)
 for(let i=0;i<3;i++)setTimeout(()=>hit(i,true),1670+i*54)
 setTimeout(done,2040)
}

