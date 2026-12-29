const names=[
'坤为地 地雷复 地水师 地泽临 地山谦 地火明夷 地风升 地天泰',
'雷地豫 震为雷 雷水解 雷泽归妹 雷山小过 雷火丰 雷风恒 雷天大壮',
'水地比 水雷屯 坎为水 水泽节 水山蹇 水火既济 水风井 水天需',
'泽地萃 泽雷随 泽水困 兑为泽 泽山咸 泽火革 泽风大过 泽天夬',
'山地剥 山雷颐 山水蒙 山泽损 艮为山 山火贲 山风蛊 山天大畜',
'火地晋 火雷噬嗑 火水未济 火泽睽 火山旅 离为火 火风鼎 火天大有',
'风地观 风雷益 风水涣 风泽中孚 风山渐 风火家人 巽为风 风天小畜',
'天地否 天雷无妄 天水讼 天泽履 天山遁 天火同人 天风姤 乾为天'].flatMap(x=>x.split(' '))
const stems=['乙癸','庚庚','戊戊','丁丁','丙丙','己己','辛辛','甲壬']
const branches=['未巳卯丑亥酉','子寅辰午申戌','寅辰午申戌子','巳卯丑亥酉未','辰午申戌子寅','卯丑亥酉未巳','丑亥酉未巳卯','子寅辰午申戌']
export const element=z=>'水土木木土火火土金金土水'['子丑寅卯辰巳午未申酉戌亥'.indexOf(z)]
export const diff=(a,b)=>('木火土金水'.indexOf(b)-'木火土金水'.indexOf(a)+5)%5
// bit 0 为初爻。游魂返四，归魂复内卦。
export function hex(n){
 for(let p=0;p<8;p++){
 let k=[0,1,3,7,15,31,23,16].indexOf(n^(p*9))
 if(k<0)continue
 let shi=[6,1,2,3,4,5,4,3][k],gong='坤震坎兑艮离巽乾'[p],e='土木水金土火木金'[p]
 return {n,name:names[n],gong,e,shi,ying:(shi+2)%6+1}
 }
}
export function calendar(t){
 let d=new Date(t+28800000),s=d.toISOString().slice(0,19).replace('T',' ')
 let l=globalThis.Solar.fromYmdHms(...s.match(/\d+/g).map(Number)).getLunar()
 return {time:s,month:l.getMonthInGanZhiExact(),day:l.getDayInGanZhi()}
}
export function chart(coins,t){
 if(!Array.isArray(coins)||coins.length!==6||!coins.every(a=>Array.isArray(a)&&a.length===3&&a.every(v=>v===2||v===3)))throw Error('铜钱数据异常')
 let c=calendar(t),v=coins.map(a=>a.reduce((x,y)=>x+y)),bits=f=>v.reduce((x,y,i)=>x|(Number(f(y))<<i),0)
 let a=hex(bits(x=>x%2)),b=hex(bits(x=>x===6||x===7))
 let start=[0,0,1,1,2,3,4,4,5,5]['甲乙丙丁戊己庚辛壬癸'.indexOf(c.day[0])]
 function assign(h,i){
 let j=+(i>=3),g=(h.n>>(3*j))&7,z=branches[g][i],e=element(z)
 return {na:stems[g][j]+z+e,e,kin:['兄弟','子孙','妻财','官鬼','父母'][diff(a.e,e)],role:h.shi===i+1?'世':h.ying===i+1?'应':''}
 }
 let rows=v.map((x,i)=>({x,label:['老阴','少阳','少阴','老阳'][x-6],move:x===6||x===9,god:['青龙','朱雀','勾陈','螣蛇','白虎','玄武'][(start+i)%6],base:assign(a,i),next:assign(b,i)}))
 return {...c,a,b,rows}
}
