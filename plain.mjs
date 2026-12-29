import {element,diff} from './rules.mjs'
const help=['身边或许有人和你想法相近，可以一起商量','有些助力值得留意，你可以安心接受别人的帮忙','眼前或许有些限制，先把难处说清楚，别急着责怪自己','有些事情需要你亲自协调，一次处理一件就好','这件事可能需要你多花些心力，记得给自己留点余地']
export function plain(k,c,v){
 let text=''
 if(k==='五行分析'){
 const e=c.rows[c.a.shi-1].base.e
 const [m,d]=[c.month,c.day].map(x=>diff(element(x[1]),e))
 text='这里的“世爻”代表你。'+(m===d?'月和日给出的提示相近，'+help[m]+'。':'从这个月来看，'+help[m]+'。再看今天，'+help[d]+'。')
 }
 if(k==='卦意与建议'){
 const ways=['照顾好自己的精力，今天能做多少，就先做多少','遇到突然的变化，先缓一缓，等心里安稳了再回应','如果前面还有看不清的地方，先想好遇到困难能找谁帮忙','找个你信任的人聊一聊，也听听对方是怎么想的','如果觉得累了，停一停也很好，不必今天就做决定','把已经知道的事和心里的担忧分开写下来，看看还缺哪条消息','给自己一点时间，试一小步，看看反馈再继续','挑一件你能做主的小事开始，做完这一件就已经很好了']
 text='这件事对你很重要吧。'+ways[c.a.n&7]+'。'+((c.a.n&7)!==(c.b.n&7)?'往后如果情况变了，也可以记住这句话。'+ways[c.b.n&7]+'。':'不必一下子把所有事都想明白。')
 }
 return text?'<div class=plain>'+text+'</div>':''
}
export function translate(a,c){
 const subject={世:'你自己的处境',应:'对方的处境',妻财:'钱财、回款或你关心的实际收获',兄弟:'同伴和竞争关系',子孙:'孩子、晚辈或让人安心的事',父母:'长辈、文书或学习上的事',官鬼:'工作、责任或压力'}[a.k]
 const targets=a.rows.filter(x=>x.kin===a.k||x.role===a.k)
 let text='“用神”就是这次想仔细看看的部分。选了“'+a.k+'”，我们就把目光放在'+subject+'上。'
 if(!targets.length)return text+'这次卦里没有直接出现对应的爻，能看出的信息有限。先不用失望，这并不意味着你盼望的事没有机会。'
 for(let x of targets){
 text+='\n'+x.id+'是其中一处。'
 if(x.flags.includes('月破'))text+='“月破”像是眼下的条件还不太配合，可以多给自己一点准备的时间。'
 if(x.flags.includes('旬空'))text+='“旬空”提醒我们，有些事还没落定，等到有确切消息再决定也来得及。'
 const influences=a.rows.filter(y=>y.move&&y!==x).map(y=>y.branch)
 if(x.move)influences.push(x.change)
 const effects=influences.map(z=>diff(element(z),element(x.branch)))
 if(effects.includes(1))text+='有变化能带来支持，留心身边愿意帮忙的人。'
 if(effects.includes(2))text+='也有需要调整的地方，遇到阻力时，慢一点也没关系。'
 const z='子丑寅卯辰巳午未申酉戌亥',n=z.indexOf(x.branch)
 const branches=[...influences,c.month[1],c.day[1]]
 if(branches.some(b=>Math.abs(z.indexOf(b)-n)===6))text+='这里的“冲”提示可能有变动，给计划留些余地就好。'
 if(branches.some(b=>(z.indexOf(b)+n)%12===1))text+='“合”表示彼此牵连，可以看看哪些是帮助，哪些让你有些放不开。'
 }
 return text+(a.changes.length?'':'\n这次没有动爻，先按眼前的情况来理解就好。以后的路，依然可以由你慢慢选择。')
}
