'use strict'
const el=id=>document.getElementById(id)
const now=new Date()
const today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
const scheduled=Object.keys(days).filter(d=>['run','bike','test'].includes(days[d][2])).sort()
const single=new URLSearchParams(location.search).get('date')
const boxes=[]
const groups=new Map()
let busy=false
function refresh(){
 const count=boxes.filter(b=>b.checked).length
 el('send').disabled=busy||!count
 el('send').textContent=busy?'Отправляем…':'Отправить в Intervals.icu · '+count
 for(const [month,group] of groups){
  const list=boxes.filter(b=>b.value.startsWith(month))
  const n=list.filter(b=>b.checked).length
  group.querySelector('summary').textContent=month.slice(5)+'.'+month.slice(0,4)+' · выбрано '+n+' из '+list.length
 }
}
for(const date of scheduled){
 const month=date.slice(0,7)
 if(!groups.has(month)){
  const group=document.createElement('details')
  group.append(document.createElement('summary'))
  el('dates').append(group)
  groups.set(month,group)
 }
 const group=groups.get(month)
 const row=document.createElement('label')
 const box=document.createElement('input')
 box.type='checkbox'
 box.value=date
 box.checked=scheduled.includes(single)?date===single:date>=today
 if(box.checked)group.open=true
 box.onchange=refresh
 boxes.push(box)
 const type=days[date][2]
 const title={run:'Бег',bike:'Станок',test:'Станок · тест'}[type]
 row.append(box,new Date(date+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'})+' · '+title)
 group.append(row)
}
el('future').onclick=()=>{
 boxes.forEach(b=>{b.checked=b.value>=today;if(b.checked)b.closest('details').open=true})
 refresh()
}
el('clear').onclick=()=>{boxes.forEach(b=>b.checked=false);refresh()}
refresh()
async function makeEvent(date){
 const folder=days[date][2]==='run'?'running':'fit'
 const filename=date+'.fit'
 const response=await fetch(folder+'/'+filename,{redirect:'error',cache:'no-cache'})
 if(!response.ok)throw Error('FIT')
 const bytes=new Uint8Array(await response.arrayBuffer())
 if(bytes.length<16||String.fromCharCode(...bytes.slice(8,12))!=='.FIT')throw Error('FIT')
 return {category:'WORKOUT',start_date_local:date+'T00:00:00',filename,
  external_id:'em-plan-'+folder+'-'+date,file_contents_base64:btoa(String.fromCharCode(...bytes))}
}
function report(message,error=false){
 el('result').className=error?'error':''
 el('result').textContent=message
}
window.addEventListener('pagehide',()=>{el('token').value=''})
el('send').onclick=async()=>{
 const dates=boxes.filter(b=>b.checked).map(b=>b.value)
 if(busy||!dates.length)return
 const token=el('token').value.trim()
 if(!/^[!-~]+$/.test(token)){
  report('Вставь личный API Key из настроек Intervals.icu.',true)
  el('token').focus()
  return
 }
 busy=true
 el('token').value=''
 const controls=[...boxes,el('clear'),el('future'),el('token')]
 controls.forEach(c=>c.disabled=true)
 refresh()
 let sent=false
 try{
  report('Загружаем FIT с сайта…')
  const events=await Promise.all(dates.map(makeEvent))
  report('Отправляем выбранные даты…')
  sent=true
  const response=await fetch('https://intervals.icu/api/v1/athlete/0/events/bulk?upsert=true',{
   method:'POST',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(60000),
   headers:{Authorization:'Basic '+btoa('API_KEY:'+token),'Content-Type':'application/json'},
   body:JSON.stringify(events)
  })
  if([401,403].includes(response.status))return report('Доступ отклонён. Проверь ключ Intervals.icu и права на календарь.',true)
  if(!response.ok)return report('Ошибка Intervals.icu ('+response.status+'). Проверь календарь перед повторной отправкой.',true)
  const data=await response.json()
  if(!Array.isArray(data)||data.length!==dates.length||data.some(e=>!e.id||e.error)){
   report('Запрос принят. Проверь все выбранные даты в Intervals.icu — получение всех тренировок не подтверждено.',true)
  }else report('В календаре Intervals.icu подтверждено тренировок — '+data.length+'. Теперь синхронизируй часы по инструкции ниже.')
 }catch{
  report(sent?'Нет подтверждения от Intervals.icu. Проверь интернет и календарь перед повторной отправкой.':'Не удалось загрузить файлы с сайта. Ничего не отправлено. Обнови страницу.',true)
 }finally{
  busy=false
  controls.forEach(c=>c.disabled=false)
  refresh()
 }
}
