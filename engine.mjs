import {element,diff} from './rules.mjs'
import {suggest,inspect,link} from './focus.mjs'
export const version='纳甲 2.0.1'
export function analyse(c,q,k=suggest(q)){
 const a=inspect(c,q,k),rows=a.rows,m=c.month[1],d=c.day[1],targets=rows.filter(x=>x.role===k||x.kin===k)
 const topic={妻财:['经营与财物','关注实际所得和回款','先小批量试卖，单独记录付款、退款和净收益'],官鬼:['工作与职责','关注岗位和约束','向负责人确认职责、考核和下一步时间'],父母:['文书、学业或长辈','关注所问文书或长辈','先核实有关材料和当事人的具体需要'],子孙:['子女或照护','关注被照护的一方','先听听对方的需要，再商量一件能做的小事'],兄弟:['同伴与协作','关注平辈和分工','把责任、资源和期限说清楚'],世:['自身处境','以自己为参照','先试一个可以撤回的小步骤，记下实际变化'],应:['对方处境','以对方为参照','直接问清对方的期待和能给出的承诺']}[k]
 const source=(x,y)=>x===y?'同位':link(x.branch,y.branch)
 const label=x=>x.id+x.kin+x.branch+element(x.branch)
 const season='寅卯'.includes(m)?'木':'巳午'.includes(m)?'火':'申酉'.includes(m)?'金':'亥子'.includes(m)?'水':'土'
 let help=[],limits=[]
 for(const x of targets){
 for(const [title,b] of [['月建',m],['日辰',d],...rows.filter(y=>y.move&&y!==x).map(y=>[y.id,y.branch]),...(x.move?[['变支',x.change]]:[])]){
 const n=diff(element(b),element(x.branch))
 if(n<=1)help.push(title+b+(n?'生':'同气于')+x.id)
 if(n===2)limits.push(title+b+'克'+x.id)
 }
 if(x.flags)limits.push(x.id+x.flags)
 }
 const verdict=!targets.length?'用神未现，现有信息不足。':limits.length&&help.length?'支持和制约同时存在，先看现实条件是否落实。':limits.length?'有制约，先解决看得见的阻力。':help.length?'可见助力，仍需实际反馈。':'直接证据有限，暂不定吉凶。'
 return [
 ['一 · 问事与取用',topic[0]+'，'+(suggest(q)===k?'按问题初选':'手动选取')+k+'，'+topic[1]+'。'+(!targets.length?'未见明爻，未推伏神。':targets.length>1?'同类爻并列看，不强定主次。':'')],
 ['二 · 旺衰与日月',targets.map(x=>label(x)+'，月令'+season+'，属'+'旺相死囚休'[diff(season,element(x.branch))]+'。月'+m+'对它为'+link(m,x.branch)+'，日'+d+'对它为'+link(d,x.branch)+'。'+x.flags).join('\n')+'\n旺、相为得令或得生，休、囚、死为季节力量减弱的术语，不指人的生死。仅按月令五行看季节旺衰，辰戌丑未按土。旬空、冲合不直接定成败。'],
 ['三 · 世应与用神','世爻对应爻的关系为'+source(rows[c.a.shi-1],rows[c.a.ying-1])+'。'+targets.map(x=>x.id+'为用，世对用为'+source(rows[c.a.shi-1],x)+'，应对用为'+source(rows[c.a.ying-1],x)+'。').join('')],
 ['四 · 逐爻动变',a.changes.map((s,i)=>{let y=rows.filter(x=>x.move)[i];return s+targets.filter(x=>x!==y).map(x=>'本动爻对'+x.id+'为'+source(y,x)+'。').join('')}).join('\n')||'六爻皆静，无变支作用。'],
 ['五 · 两面看','支持：'+(help.join('、')||'未见明确生扶')+'。制约：'+(limits.join('、')||'未见直接冲克或空破')+'。若条件落实，可小步推进；若出现反复，先缩小投入。'],
 ['六 · 参考与建议',verdict+topic[2]+'。']]
}
