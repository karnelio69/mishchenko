// Shoulder, hip, knee, ankle, elbow, hand, head and optional opposite limbs.
const up=[50,34,49,59,50,78,49,96,55,49,52,63,51,23],
squat=[54,50,41,72,62,75,56,96,63,63,64,49,59,40],
bend=[67,51,43,60,54,76,51,96,68,66,65,81,78,48],
lunge=[51,48,50,73,71,74,71,96,52,63,53,78,52,37,42,92,21,96],
flat=[30,92,57,92,72,73,84,96,45,95,60,95,18,91],
plank=[74,77,49,84,29,89,10,95,74,96,91,96,86,74],
push=[74,63,49,75,30,85,11,95,74,79,75,96,86,59],
low=[74,86,48,90,29,93,10,95,59,81,71,96,86,85],
press=[51,36,51,60,52,79,52,96,66,45,66,29,51,25],
high=[51,36,51,60,52,79,52,96,56,21,56,6,49,25],
jump=[50,24,49,49,50,68,49,86,61,15,72,6,50,13],
sit=a=>[...a.slice(0,4),72,61,72,96,...a.slice(8)],
arms=[29,91,56,92,55,70,76,70,30,75,30,60,17,91],
quad=[65,63,38,63,38,95,17,95,65,79,65,96,77,61]
const forms=[
[up,squat,'Положи гриф на верх спины. Отведи таз назад, согни колени по направлению носков и встань, опираясь на всю стопу.'],
[up,bend,'Слегка согни колени. Отводи таз назад, веди вес вдоль ног и сохраняй спину ровной. Вернись в стойку.'],
[up,lunge,'Держи гантели вдоль тела. Шагни вперёд и опусти заднее колено к полу. Оттолкнись передней стопой.'],
[flat,[30,92,54,79,74,73,84,96,45,95,60,95,18,91],'Ляг на спину, согни колени. Прижми стопы к полу и подними таз до прямой линии от плеч до колен. Плавно опусти.'],
[plank,null,'Поставь локти под плечи. Удерживай корпус от головы до пяток на одной линии и дыши ровно.'],
[flat,[37,75,57,92,72,73,84,96,52,75,66,73,30,66],'Лёжа на спине, согни ноги. На выдохе потянись руками к коленям и приподними корпус. Плавно вернись.'],
[push,low,'Ладони чуть шире плеч. Сгибай локти, опуская корпус целиком, затем оттолкнись от пола.'],
[bend,[67,51,43,60,54,76,51,96,53,47,56,61,78,48],'Наклонись от таза. Подтяни гантель к поясу, веди локоть назад. Опусти вес без разворота корпуса.'],
[press,high,'Удерживай корпус ровно. Выжми гантели от плеч вверх и подконтрольно верни к плечам.'],
[flat,[35,79,57,92,72,73,84,96,46,71,57,64,25,72],'Приподними лопатки и направь плечо к противоположному колену. Вернись в центр и смени сторону.'],
[[50,34,49,59,50,78,49,96,61,47,61,33,51,23],squat,'Держи гантель у груди. Опускай таз между бёдрами, сохраняя пятки на полу. Плавно встань.'],
[[70,65,50,80,30,95,12,85,70,80,70,96,81,59],[74,85,51,90,30,95,12,85,60,81,71,96,86,84],'Опирайся на ладони и колени. Сохраняй прямую линию от плеч до колен при опускании и подъёме.'],
[squat,jump,'Из приседа оттолкнись обеими стопами. Приземлись мягко на слегка согнутые ноги.'],
[push,jump,'Из стойки присядь, поставь ладони на пол и перейди в упор лёжа. Верни стопы к рукам и выпрыгни.'],
[up,squat,'Отведи таз назад, согни колени и приседай с опорой на всю стопу. Вернись в стойку.'],
[up,lunge,'Сделай шаг назад, опусти заднее колено к полу. С опорой на переднюю стопу вернись в стойку.'],
[up,[50,28,49,53,50,72,49,90,55,43,52,57,51,17],'Поднимись на носки без раскачивания, задержись вверху и плавно опусти пятки.'],
[[67,40,47,60,32,77,15,95,72,55,77,71,76,33],[73,59,49,73,32,84,15,95,59,56,77,71,84,54],'Упрись ладонями в устойчивую опору. Опусти грудь к опоре и выпрями руки, сохраняя корпус прямым.'],
[sit(press),sit(high),'Сядь устойчиво, стопы на полу. Выжми гантели от плеч вверх без прогиба в пояснице. Плавно опусти.'],
[[74,77,49,84,29,89,10,95,74,96,91,96,86,74,29,89,10,95,74,61,74,45],null,'Ляг на бок, локоть под плечом. Подними таз и удерживай прямую линию от плеча до стоп. Повтори на другом боку.'],
[arms,[29,91,56,92,76,89,97,88,17,85,4,82,17,91,55,70,76,70,30,75,30,60],'Прижми поясницу к полу. Опускай противоположные руку и ногу, удерживая вторую пару на месте. Вернись и смени сторону.'],
[quad,[...quad,22,63,3,63,81,63,98,63],'Из положения на четвереньках вытяни руку и противоположную ногу. Сохраняй таз ровным, затем смени сторону.']]
const ids=[[[0,1,2,3,4,5],[6,7,8,9,4,5]],[[10,1,2,3,12,5],[11,7,8,13,9,5]],[[10,1,15,3,4,16],[17,7,18,19,20,21]]]
function pose(a,n){
 const line=(nums,color,width)=>'<polyline points="'+nums.map(i=>a[i*2]+','+a[i*2+1]).join(' ')+'" stroke="'+color+'" stroke-width="'+width+'"/>'
 const weight=[0,1,2,7,8,10,18].includes(n)?'<circle cx="'+(n===0?a[0]:a[10])+'" cy="'+(n===0?a[1]:a[11])+'" r="5" fill="#192638" stroke="white"/>':''
 return '<path stroke="#445568" d="M4 99H98"/>'+(n===17?'<path fill="#465566" d="M71 72h26v26H71z"/>':n===18?'<path d="M34 65h24v34H34z" fill="#465566"/>':'')+
 (a.length>14?line([1,7,8],'#8493a7',6):'')+(a.length>18?line([0,9,10],'#b6806b',5):'')+
 (n===16?'<path d="M'+a[6]+' '+a[7]+' L57 97" stroke="#86b7de" stroke-width="4"/>':'')+line([1,2,3],'#86b7de',7)+line([1,0],'#fc542a',11)+line([0,4,5],'#e7a581',5)+'<circle cx="'+a[12]+'" cy="'+a[13]+'" r="6.8" fill="#c7d7e6"/>'+weight
}
// Joint positions in the side view. Solve each two-segment limb from its contacts.
function joint([x,y],[u,v],length,side=1){
 const dx=u-x,dy=v-y,r=Math.hypot(dx,dy)||.01
 const f=side*Math.sqrt(Math.max(0,length*length-r*r/4))/r
 return [(x+u)/2+dy*f,(y+v)/2-dx*f]
}
function samplePose(n,phase){
 const {sin,cos,PI}=Math
 const wave=x=>(1-cos(2*PI*x))/2
 const u=wave(phase)
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 const at=(a,len,angle)=>[a[0]+len*cos(angle),a[1]+len*sin(angle)]
 const points=(a,b,c,d,e,f,h,...others)=>[a,b,c,d,e,f,h,...others].flat()
 const [a,b]=forms[n]
 if(!b)return a
 if([0,10,14,12,13].includes(n)){
  const stand=[51,34,51,58,51,77,51,96,55,48,54,63,51,23]
  const crouch=[53,51,40,72,61,75,53,96,66,54,78,50,59,41]
  const air=[51,24,51,48,51,67,51,86,62,15,73,6,51,13]
  const tuck=[67,66,44,58,61,76,45,96,70,81,74,96,78,67]
  const jumpFrames=[[0,stand],[.26,crouch],[.42,air],[.56,air],[.73,crouch],[1,stand]]
  const burpee=[[0,stand],[.14,crouch],[.24,tuck],[.37,push],[.49,push],[.62,tuck],[.72,crouch],[.82,air],[.92,crouch],[1,stand]]
  if(n===12||n===13){
   const frames=n===12?jumpFrames:burpee
   const j=frames.findIndex(([t],i)=>i&&phase<=t)
   const [start,q]=frames[j-1],[end,r]=frames[j]
   const v=mix(q,r,wave(.5*(phase-start)/(end-start)))
   if(n===12||start<.14||start>=.72)v.splice(4,2,...joint(v.slice(2,4),v.slice(6,8),19.6))
   return v
  }
  const v=mix(stand,crouch,u)
  v.splice(6,2,51,96)
  v.splice(4,2,...joint(v.slice(2,4),[51,96],19.1))
  const [x,y]=v
  if(n===0)v.splice(8,4,x+3,y+13,x-3,y+2)
  if(n===10)v.splice(8,4,x+10,y+13,x+10,y-1)
  return v
 }
 if(n===1){
  const hip=[50-10*u,58+4*u],foot=[51,96],shoulder=at(hip,25,-1.54+1.15*u)
  const hand=[56+4*u,shoulder[1]+29]
  return points(shoulder,hip,joint(hip,foot,19.5),foot,joint(shoulder,hand,15),hand,at(shoulder,11,-1.54+1.15*u))
 }
 if(n===2||n===15){
  const reach=Math.min(1,u*2),depth=Math.max(0,u*2-1)
  const hips=[(n===2?27:73)+(n===2?1:-1)*reach*23,58+reach*8+depth*8]
  const toeLift=4*sin(PI*reach)
  const front=[n===2?27+46*reach:73,96-(n===2?toeLift:0)]
  const back=[n===15?73-46*reach:27,96-(n===15?toeLift:0)]
  const [x,y]=hips
  return points([x+1,y-25],hips,joint(hips,front,19.5),front,[x+5,y-11],[x+5,y+4],[x+1,y-36],joint(hips,back,19.5),back)
 }
 if(n===3){
  const hip=at([30,92],27,-.49*u)
  return points([30,92],hip,joint(hip,[84,96],22),[84,96],[45,95],[60,95],[18,91])
 }
 if(n===5||n===9){
  const tilt=.73*(n===9?wave(2*phase):u)
  const shoulder=at([57,92],27,PI+tilt)
  const turn=n===9?sin(2*PI*phase)*9:0
  return points(shoulder,[57,92],[72,73],[84,96],at(shoulder,15,-.14*u-turn*.015),at(shoulder,30,-.18*u-turn*.018),at(shoulder,11,PI+tilt))
 }
 if([6,11,17].includes(n)){
  const support=n===11?[30,95]:n===17?[15,95]:[11,95]
  const hand=n===17?[77,71]:[74,96]
  const shoulder=at(support,n===11?50:n===17?76:70,n===17?-.79+.30*u:n===11?-.64+.44*u:-.47+.34*u)
  const hip=mix(support,shoulder,n===11?.53:.63)
  const knee=n===11?support:mix(support,shoulder,.285)
  return points(shoulder,hip,knee,n===11?[12,85]:support,joint(shoulder,hand,16.5,-1),hand,at(shoulder,11,-.46+.33*u))
 }
 if(n===7){
  const hand=[65-10*u,81-20*u],v=a.slice()
  v.splice(8,4,...joint([67,51],hand,15.2,-1),...hand)
  return v
 }
 if(n===8||n===18){
  const v=mix(a,b,u)
  const hand=[67-11*u,29-22*u]
  v.splice(8,4,...joint([51,36],hand,15,-1),...hand)
  return v
 }
 if(n===16)return mix(a,b,u)
 if(n===20||n===21){
  const t=wave((2*phase)%1),alt=phase>=.5
  const base=n===20?arms:quad
  let leg,arm
  if(n===20){
   const knee=at([56,92],22,-1.62+1.52*t)
   leg=[...knee,...at(knee,21,-.055*t)]
   const elbow=at([29,91],15,-1.54-1.27*t)
   arm=[...elbow,...at(elbow,15,-1.54-1.27*t)]
  }else{
   const knee=at([38,63],29,PI/2+PI/2*t)
   leg=[...knee,...at(knee,19,PI)]
   const elbow=at([65,63],16,PI/2*(1-t))
   arm=[...elbow,...at(elbow,16,PI/2*(1-t))]
  }
  const v=[...base,...base.slice(4,12)]
  v.splice(alt?14:4,4,...leg)
  v.splice(alt?8:18,4,...arm)
  return v
 }
 return mix(a,b,u)
}
let activeDemo=null
function showDemo(button){
 const id=Number(button.dataset.demo),svg=button.querySelector('svg')
 if(activeDemo&&activeDemo.button!==button){
  activeDemo.button.innerHTML=activeDemo.original
  activeDemo.button.setAttribute('aria-label','Показать движение · '+activeDemo.button.dataset.title)
  activeDemo=null
 }
 if(!activeDemo){
  activeDemo={button,original:button.innerHTML,elapsed:0,run:false}
  svg.setAttribute('viewBox','-13 -6 131 112')
 }
 const state=activeDemo
 state.run=!state.run
 const label=state.run?'Пауза':'Продолжить'
 button.setAttribute('aria-label',label+' · '+button.dataset.title)
 button.querySelector('span').textContent=(state.run?'Ⅱ  ':'▶  ')+label
 cancelAnimationFrame(state.raf)
 if(!state.run)return
 const duration=id===13?7000:[9,20,21].includes(id)?8400:4400
 let last=performance.now(),painted=-100
 function draw(now){
  if(activeDemo!==state||!button.isConnected||!state.run)return
  state.elapsed+=Math.min(70,now-last)
  last=now
  if(now-painted>=32){
   svg.innerHTML=pose(samplePose(id,(state.elapsed%duration)/duration),id)
   painted=now
  }
  state.raf=requestAnimationFrame(draw)
 }
 draw(last)
}
function move(id,title,dose){
 const [a,b,t]=forms[id]
 const diagram='<svg aria-hidden="true" viewBox="0 -5 '+(b?220:105)+' 110" fill="none" stroke-linecap="round" stroke-linejoin="round">'+pose(a,id)+(b?'<path stroke="#8794a5" stroke-width="2" d="M102 57h12m-5-5 5 5-5 5"/><g transform="translate(118 0)">'+pose(b,id)+'</g>':'')+'</svg>'
 const frame=b?'<button class="demo" data-demo="'+id+'" data-title="'+title+'" aria-label="Показать движение · '+title+'" onclick="showDemo(this)">'+diagram+'<span>▶  Показать движение</span></button>':'<div class="demo">'+diagram+'<span>Удержание позы</span></div>'
 return '<div class="move"><h3>'+title+'</h3><b>'+dose+'</b>'+frame+'<p>'+t+'</p></div>'
}
function exercises(m,s){
 return sets[m-1][s-1].map(([name,k,r],j)=>m===2&&s===2&&j===3?[13,14,12,4].map((id,i)=>move(id,['Бёрпи','Приседания','Присед-прыжок','Планка'][i],'5 кругов · '+(i+1)+'/4 · '+['20 раз','20 раз','30 раз','40 сек'][i])).join(''):move(ids[m-1][s-1][j],name,k+' × '+r)).join('')
}

