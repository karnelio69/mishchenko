const $=q=>document.querySelector(q),main=$('main'),nav=[...document.querySelectorAll('nav button')]
const names={bike:'Станок',gym:'Силовая',run:'Бег',ski:'Лыжи',test:'Тест',rest:'Отдых'}
const colors={bike:'#fa5027',gym:'#8653d9',run:'#119a78',ski:'#258cda',test:'#c28915',rest:'#8693a4'}
const paths={bike:'M8 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M23 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M4.5 17 9 9h8l-5 8H5m7 0L7 6H5m1 0h4m9.5 11L16 5h3',gym:'M4 8v8m3-11v14m10-14v14m3-11v8M1 12h3m3 0h10m3 0h3',run:'M15 4a1.5 1.5 0 1 0 0 .1M5 11l3-4 5 1 3 4h4m-7-4-3 7 5 2 1 5m-6-7-3 4H2',ski:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4 0-2-4m14 4h-4l2-4M4 14h4l-2 4m14-4h-4l2 4',test:'M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0',rest:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',cal:'M3 6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2ZM7 2v5m10-5v5M3 10h18',weeks:'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',total:'M1 12h6l4-9 4 18 3-9h5',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6'}
function icon(k,size=20){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="color:'+(colors[k]||'inherit')+'" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'" transform="'+(k==='gym'?'rotate(-40 12 12)':'')+'"/></svg>'}
$('#period').innerHTML=icon('cal')+'Сентябрь 2026 — январь 2027'
$('#weeks').innerHTML=icon('weeks')+'12 недель'
$('#total').innerHTML=icon('total')+Object.values(days).reduce((a,d)=>a+(d[2]!=='rest')+(d[2]==='run'&&!!d[7]),0)+' тренировок'
let selected='2026-12-15',month=11,block=3,complex=1,page=0
const iso=d=>d.toISOString().slice(0,10),date=(i,n)=>new Date(Date.UTC(2026,i,n)),fmt=(d,o)=>d.toLocaleDateString('ru-RU',{...o,timeZone:'UTC'}),cap=x=>x[0].toUpperCase()+x.slice(1)
function calendar(){
 let first=date(month,1),offset=(first.getUTCDay()+6)%7,grid='Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(x=>'<small>'+x+'</small>').join('')
 for(let i=1-offset;i<=date(month+1,0).getUTCDate();i++){
 if(i<1){grid+='<div></div>';continue}
 let key=iso(date(month,i)),d=days[key],k=d?.[2],dual=k==='run'&&d[7],label=(names[k]||'Нет плана')+(dual?' и силовая':'')
 grid+='<button data-key="'+key+'" title="'+label+'" aria-label="'+i+', '+label+'" aria-pressed="'+(key===selected)+'" class="'+(key===selected?'chosen':!d?'empty':'')+'">'+i+(d?'<span style="display:flex">'+icon(k,19)+(dual?icon('gym',17):'')+'</span>':'')+'</button>'
 }
 main.innerHTML='<div class="layout"><div><div class="card pad"><div class="row"><h2>'+cap(fmt(first,{month:'long'}))+' '+first.getUTCFullYear()+'</h2><div class="switch"><button aria-label="Предыдущий месяц" '+(month===8?'disabled':'')+' onclick="shiftMonth(-1)">'+icon('prev')+'</button><button aria-label="Следующий месяц" '+(month===12?'disabled':'')+' onclick="shiftMonth(1)">'+icon('next')+'</button></div></div><div class="grid">'+grid+'</div><div class="legend">'+Object.keys(names).map(k=>'<span>'+icon(k,18)+names[k]+'</span>').join('')+'</div></div><div class="note">Даты без значка — без назначений.</div><aside class="card garmin"><div><h3>Смарт-станок · Garmin</h3><small>28 тренировок в формате FIT</small></div><a href="garmin.zip" download="garmin.zip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Скачать ZIP</a><details><summary>Как загрузить тренировку</summary><p>Распакуй архив и выбери файл по дате. Если устройство поддерживает импорт тренировок по USB, скопируй FIT в папку Garmin/NewFiles, безопасно отключи устройство и открой список велотренировок. Дата в имени файла не добавляет тренировку в календарь Garmin Connect.</p></details></aside></div><article aria-live="polite" class="card">'+detail(selected)+'</article></div>'
 document.querySelectorAll('[data-key]').forEach(btn=>btn.onclick=()=>{selected=btn.dataset.key;calendar();$('[aria-pressed=true]').focus({preventScroll:true});if(innerWidth<=760)$('article').scrollIntoView({behavior:'smooth'})})
}
function shiftMonth(n){month+=n;selected=Object.keys(days).find(k=>k.startsWith(iso(date(month,1)).slice(0,7))&&days[k][2]==='bike');calendar()}
function workout(key,m,w,a){
 const info={
 '2026-12-15':[6,25,15],'2026-12-22':[8,25,10],'2027-01-05':[4,15,10]
 }[key]
 let lines=[],bars=[]
 if(info){
 let [n,steady,end]=info
 lines=[['15 мин','Разминка · 55–75 Вт'],[n+' циклов','20 с на максимальном каденсе + 1 мин 40 с легко на 55–70 Вт'],[steady+' мин','Ровная езда · 75–85 Вт · 85–90 об/мин'],[end+' мин','Заминка · 50–60 Вт']]
 bars=[[15,35],...Array(n).fill([[1,100],[1.67,28]]).flat(),[steady,55],[end,25]]
 }else if(m===3){
 let n=w===1?5:7
 lines=[['15 мин','Разминка · 55–75 Вт'],['3 цикла',n+' мин темпа на 100–105 Вт + 4 мин легко на 55–70 Вт'],['15 мин','Ровная езда · 75–85 Вт'],['10 мин','Заминка · 50–60 Вт']]
 bars=[[15,35],...Array(3).fill([[n,80],[4,28]]).flat(),[15,55],[10,25]]
 }else{
 let parts=[]
 if(a.includes('каденс'))parts.push(m===1?'По 2 мин на 90, 95, 100 и 85 об/мин при 75–80 Вт. Пульс ниже 145.':'По 2 мин на 90, 95 и 100 об/мин при 55–60 Вт.')
 if(a.includes('темповое'))parts.push(m===1?(w===2?'5 мин при 95–108 Вт и 3 мин при 70–80 Вт. ЧСС 140–150.':'6 мин при 95–108 Вт и 3 мин при 70–80 Вт.')+' Каденс 85–90 об/мин.':'3 мин при 103–119 Вт и 2 мин при 70–80 Вт. Каденс 80–90 об/мин.')
 if(a.includes('скоростное'))parts.push('30 с на максимальном каденсе при 95–108 Вт, ЧСС 159+. Затем 2 мин при 63–85 Вт и 85–90 об/мин, ЧСС 106–123.')
 if(a.includes('силовое'))parts.push('5 мин на 50–55 об/мин при 90–100 Вт, затем 2 мин на самой лёгкой передаче при 85–90 об/мин.')
 return '<p>'+cap(a.replace(/ +/g,' ').replace('часть ,','часть,').replace(' ,',','))+'</p><p class="muted">Разминка и заминка · '+(m===1?'60–75':'62')+' Вт · 90–105 уд/мин · 85 об/мин</p>'+parts.map(x=>'<p><b>Один цикл</b> · '+x+'</p>').join('')
 }
 return '<div class="bars" role="img" aria-label="Профиль интенсивности">'+bars.map(([x,y])=>'<i style="flex:'+x+';height:'+y+'%;background:'+(y>60?'#fa5027':y>40?'#ff9b63':'#b8c5d6')+'"></i>').join('')+'</div>'+lines.map(([n,x])=>'<div class="step"><b>'+n+'</b><span>'+x+'</span></div>').join('')
}
function guide(indices){return indices.map(i=>'<details><summary>'+tips[i].B+'</summary><p>'+tips[i].C+' '+tips[i].D+'</p></details>').join('')}
function detail(key){
 const d=days[key],day=cap(fmt(new Date(key),{weekday:'long',day:'numeric',month:'long'}))
 if(!d)return '<div class="pad"><h2>'+day+'</h2><p>На эту дату в программе нет назначений.</p></div>'
 let [m,w,k,a,p,h,c,s]=d
 const title=k==='bike'?(a.includes('ускорени')?'Ускорения и ровная езда':a.includes('каденс')?a.includes('скоростное')?'Каденс и скорость':'Работа над каденсом':a.includes('темп')?'Темповая работа':a.includes('силовое')?'Силовые интервалы':'Ровная езда'):k==='gym'?'Силовая № '+s:k==='rest'?'День отдыха':k==='test'?m===3?w===4&&key.endsWith('07')?'Тест FTP':'Тест на каденс':'Контрольные тесты':k==='ski'?'Лыжи в ровном темпе':s?'Бег и силовая № '+s:a.includes('горку')?'Бег в горку':'Лёгкий бег'
 let time=({'2026-12-15':67,'2026-12-18':67,'2026-12-22':66,'2026-12-25':73,'2027-01-05':48})[key]
 let html='<div class="date row"><b>'+day+'</b><small>Месяц '+m+' · Неделя '+w+'</small></div><div class="banner '+(['bike','test'].includes(k)?'':'other')+'"><div class="type">'+icon(k,24)+(k==='bike'?'Смарт-станок':names[k])+'</div><h2>'+title+'</h2>'+(time?'<small>'+time+' мин</small>':'')+'</div><div class="pad body">'
 if(k==='rest')return html+'<p>Сегодня отдых по плану.</p></div>'
 if(k==='bike'||k==='test'){
  const file=key+'.fit'
  html+='<a class="fit-download" href="fit/'+file+'" download="'+file+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Скачать FIT за '+fmt(new Date(key),{day:'numeric',month:'long'})+'</a>'
 }
 if(k==='bike')html+='<h3>План тренировки</h3>'+workout(key,m,w,a)
 else html+='<p>'+a+'</p>'
 if(k!=='gym'&&(p||h||c))html+='<div class="metrics">'+[p,h,c].map((x,i)=>x?'<div><small>'+['Мощность, Вт','Пульс, уд/мин','Каденс, об/мин'][i]+'</small><strong>'+x+'</strong></div>':'').join('')+'</div>'
 if(m===3)html+=k==='test'?((key.endsWith('07')?[16,17]:[19,20,21]).concat(24)).map(i=>'<p>'+tests[i]+'</p>').join(''):guide(({bike:[7,8,a.includes('ускорени')?9:10],run:[14],ski:[12,13]})[k]||[])
 if(s)html+='<div class="moves">'+exercises(m,s)+'</div>'
 return html+'</div>'
}
function tabs(n,items,target){return '<div class="tabs">'+items.map((x,i)=>'<button class="'+(n===i+1?'on':'')+'" onclick="'+target+'='+(i+1)+';render()">'+x+'</button>').join('')+'</div>'}
function render(){
 nav.forEach((b,i)=>b.className=i===page?'active':'')
 if(!page)return calendar()
 main.innerHTML='<h2>'+(page===1?'Силовые тренировки':'Зоны нагрузки')+'</h2>'+tabs(block,['Месяц 1','Месяц 2','Месяц 3'],'block')+(page===1?tabs(complex,['Силовая № 1','Силовая № 2'],'complex')+'<div class="gallery">'+exercises(block,complex)+'</div>':'<div class="card pad body"><table><tr><th>Зона</th><th>Пульс, уд/мин</th><th>Мощность, Вт</th></tr>'+zones[block-1].map(([z,h,p],i)=>'<tr style="--zone:'+['#93a5b8','#3396ee','#22ae8d','#fc9439','#fe5029'][i]+'"><td>'+z+'</td><td>'+h+'</td><td>'+p+'</td></tr>').join('')+'</table>'+(block===3?'<p>Расчётный FTP · 127 Вт</p>'+guide([7,8,9,10,12,14,22,23]):block===2?'<p>В исходном плане диапазон 56–62 Вт не отнесён к зоне.</p>':'')+'</div>')
}
nav.forEach((b,i)=>b.onclick=()=>{page=i;block=days[selected]?.[0]||block;render();if(innerWidth<=760)main.scrollIntoView()})
render()
