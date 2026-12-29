const branches='子丑寅卯辰巳午未申酉戌亥'
const unknown='未计算'
const value=x=>x||unknown
const pos=i=>'初二三四五上'[i]+'爻'
export function facts({c,coins}){
 const day=c.day||'',g='甲乙丙丁戊己庚辛壬癸'.indexOf(day[0]),z=branches.indexOf(day[1])
 const empty=g<0||z<0||g%2!==z%2?unknown:branches[(z-g+22)%12]+branches[(z-g+23)%12]
 const moving=c.rows.flatMap((x,i)=>x.move?[pos(i)]:[])
 const moves=c.rows.length!==6||c.rows.some(x=>typeof x.move!=='boolean')?unknown:moving.join('、')||'无'
 const changed=moves!=='无'&&moves!==unknown
 const name=h=>h?.name?h.name+'（'+value(h.gong)+'宫 · '+value(h.e)+'）':unknown
 const rules='北京时间按节气交节时刻换月，零时换日。正面为字计2，反面为纹计3，6老阴、7少阳、8少阴、9老阳，老阴老阳动而反转。两卦六亲均按本卦宫五行定，世按各自八宫卦序安，应与世隔三位。'
 const rows=Array.from({length:6},(_,i)=>{
 const x=c.rows[i]||{},a=coins?.[i]
 const side=(h,b)=>!b?unknown:[Number.isInteger(h?.n)?((h.n>>i)&1?'阳':'阴'):unknown,value(b.na),value(b.kin),b.role===''?'非世应':value(b.role)].join(' ')
 return {pos:pos(i),god:value(x.god),faces:a?.length===3&&a.every(n=>n===2||n===3)?a.map(n=>n===2?'正':'反').join(''):unknown,type:value(x.label)+' '+value(x.x)+' '+(x.move===true?'动':x.move===false?'静':unknown),base:side(c.a,x.base),next:changed?side(c.b,x.next):moves}
 })
 return {empty,moves,changed,rules,rows,base:name(c.a),next:changed?name(c.b):moves}
}
export function copyText(r){
 const f=facts(r),c=r.c
 return `请作为熟悉传统六爻纳甲体系的分析者，
依据以下排盘信息，针对我的具体问题进行解卦。

【所问之事】
${r.q?.trim()||'无'}

【起卦信息】
起卦时间：${c.time?c.time+' 北京时间（UTC+08:00）':unknown}
月建：${value(c.month)}
日辰：${value(c.day)}
旬空：${f.empty}
排盘规则：${f.rules}

【卦象】
本卦：${f.base}
变卦：${f.next}
动爻：${f.moves}

【完整六爻排盘】
${f.rows.map(x=>x.pos+'｜六神：'+x.god+'｜铜钱：'+x.faces+'｜'+x.type+'｜本卦：'+x.base+'｜变卦：'+x.next).join('\n')}

【分析要求】
1. 根据问题确定用神，并解释取用依据。
2. 分析用神、世爻、应爻及相关爻的旺衰。
3. 结合月建、日辰、旬空、月破、生克、刑冲合害等关系进行分析。
4. 分析每个动爻及变爻对问事的影响。
5. 分别说明有利因素、不利因素及矛盾之处。
6. 综合给出判断、适用条件和不确定性，并提供具体的现实建议。
7. 不得凭空补充卦象或改变原始排盘。
   若信息缺失或规则存在分歧，须明确指出。
   不要一味给吉祥话，也不要套用通用结论。
   解读仅作为传统文化参考，不作预测保证。`
}
