import {diff,element} from './rules.mjs'
const z='子丑寅卯辰巳午未申酉戌亥'
export const choices=['世','应','妻财','子孙','官鬼','父母','兄弟']
export function suggest(q){
 for(const [re,k] of [[/大卖|销量|卖出|利润|收入|生意|销售|订单|求财|回款/,'妻财'],[/工作|升职|职位|事业|求职/,'官鬼'],[/合同|考试|文书|学业|父母/,'父母'],[/孩子|子女|宠物/,'子孙'],[/同事|朋友|兄弟/,'兄弟'],[/对方|客户/,'应']])if(re.test(q))return k
 return '世'
}
export function empty(day){
 let n=z.indexOf(day[1])-'甲乙丙丁戊己庚辛壬癸'.indexOf(day[0])
 return z[(n+22)%12]+z[(n+23)%12]
}
export function link(a,b){
 const n=z.indexOf(a),m=z.indexOf(b)
 return ['同类','生','克','受克于','受生于'][diff(element(a),element(b))]+(Math.abs(n-m)===6?'、六冲':(n+m)%12===1?'、六合':'')
}
export function inspect(c,q,k=suggest(q)){
 const month=c.month[1],day=c.day[1],vacant=empty(c.day),broken=z[(z.indexOf(month)+6)%12]
 const tags=b=>[b.na[1]===broken?'月破':'',vacant.includes(b.na[1])?'旬空':'',link(day,b.na[1]).includes('六冲')?'日冲':''].filter(Boolean).join(' ')
 const rows=c.rows.map(({base:b,next:n,move},i)=>({id:'初二三四五上'[i]+'爻',kin:b.kin,branch:b.na[1],role:b.role,flags:tags(b),move,change:move?n.na[1]:'',changeFlags:move?tags(n):''}))
 const targets=rows.filter(x=>x.kin===k||x.role===k)
 const lines=targets.map(x=>{
 let s=x.id+x.kin+x.branch+element(x.branch)+' '+x.flags
 s+='。月'+month+'对用神为'+link(month,x.branch)+'，日'+day+'对用神为'+link(day,x.branch)+'。'
 for(const r of rows)if(r.move&&x!==r)s+=r.id+r.branch+'对用神为'+link(r.branch,x.branch)+'。'
 return s
 })
 if(!targets.length)lines.push('本卦未见'+k+'明现。未排伏神，不能据此推定事情不成。')
 const changes=rows.filter(x=>x.move).map(x=>x.id+' '+x.branch+'化'+x.change+' '+x.changeFlags+'，变支对本爻为'+link(x.change,x.branch).replace(/^生/,'回头生').replace(/^克/,'回头克')+'。')
 let advice=/大卖|销量|销售|卖出|订单|回款/.test(q)?'把“大卖”拆成销量和利润两个目标。先写下渠道、周期、目标付费单量和每单净收益。用相同预算测试两个卖点，观察曝光→点击→付款→退款，区分没人看到、看了没买和卖出不赚钱。': '把所问之事写成一个能观察的结果，并列出会改变判断的现实证据。'
 if(q.includes('答案水母'))advice+=' 对“答案水母”，先说明它是什么、谁会买、为什么买。可对比直接演示使用过程与展示买家使用场景两种内容，以真实付款和反馈验证需求。'
 return {k,vacant,broken,rows,lines,changes,advice}
}
