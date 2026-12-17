const $=q=>document.querySelector(q),main=$('main'),nav=[...document.querySelectorAll('nav button')]
const names={bike:'Станок',gym:'Силовая',run:'Бег',ski:'Лыжи',test:'Тест',rest:'Отдых'}
const colors={bike:'#e74e16',gym:'#8654d9',run:'#04856a',ski:'#1478c2',test:'#af7200',rest:'#8693a4'}
const paths={bike:'M8 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M23 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M4.5 17 9 9h8l-5 8H5m7 0L7 6H5m1 0h4m9.5 11L16 5h3',gym:'M4 8v8m3-11v14m10-14v14m3-11v8M1 12h3m3 0h10m3 0h3',run:'M15 4a1.5 1.5 0 1 0 0 .1M5 11l3-4 5 1 3 4h4m-7-4-3 7 5 2 1 5m-6-7-3 4H2',ski:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4 0-2-4m14 4h-4l2-4M4 14h4l-2 4m14-4h-4l2 4',test:'M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0',rest:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',cal:'M3 6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2ZM7 2v5m10-5v5M3 10h18',weeks:'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',total:'M1 12h6l4-9 4 18 3-9h5',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6'}
function icon(k,size=20){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="color:'+(colors[k]||'inherit')+'" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'" transform="'+(k==='gym'?'rotate(-40 12 12)':'')+'"/></svg>'}
nav.forEach((b,i)=>b.insertAdjacentHTML('afterbegin',icon(['cal','gym','total'][i],19)))
$('#period').innerHTML=icon('cal')+'Сентябрь 2026 — январь 2027'
$('#weeks').innerHTML=icon('weeks')+'12 недель'
$('#total').innerHTML=icon('total')+Object.values(days).reduce((a,d)=>a+(d[2]!=='rest')+(d[2]==='run'&&!!d[7]),0)+' тренировок'
let selected='2026-12-18',month=11,block=3,complex=1,page=0
const iso=d=>d.toISOString().slice(0,10),date=(i,n)=>new Date(Date.UTC(2026,i,n)),fmt=(d,o)=>d.toLocaleDateString('ru-RU',{...o,timeZone:'UTC'}),cap=x=>x[0].toUpperCase()+x.slice(1)
function calendar(){
 let first=date(month,1),offset=(first.getUTCDay()+6)%7,grid='Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(x=>'<small>'+x+'</small>').join('')
 for(let i=1-offset;i<=date(month+1,0).getUTCDate();i++){
 if(i<1){grid+='<div></div>';continue}
 let key=iso(date(month,i)),d=days[key],k=d?.[2],dual=k==='run'&&d[7],label=(names[k]||'Нет плана')+(dual?' и силовая':'')
 grid+='<button data-key="'+key+'" title="'+label+'" aria-label="'+i+', '+label+'" aria-pressed="'+(key===selected)+'" class="'+((key===selected?'chosen':!d?'empty':'')+(done.has(key)?' done':''))+'">'+i+(d?'<span style="display:flex">'+icon(k,19)+(dual?icon('gym',17):'')+'</span>':'')+'</button>'
 }
 main.innerHTML='<div class="layout"><div><div class="card pad"><div class="row"><h2>'+cap(fmt(first,{month:'long'}))+' '+first.getUTCFullYear()+'</h2><div class="switch"><button aria-label="Предыдущий месяц" '+(month===8?'disabled':'')+' onclick="shiftMonth(-1)">'+icon('prev')+'</button><button aria-label="Следующий месяц" '+(month===12?'disabled':'')+' onclick="shiftMonth(1)">'+icon('next')+'</button></div></div><div class="grid">'+grid+'</div><div class="legend">'+Object.keys(names).map(k=>'<span>'+icon(k,18)+names[k]+'</span>').join('')+'</div></div><a class="sync-link" href="sync.html">На часы с Android · Intervals.icu →</a><div class="note">Даты без значка — без назначений.</div><aside class="card garmin"><div><h3>Смарт-станок · Garmin</h3><small>27 тренировок в формате FIT</small></div><a aria-label="Скачать ZIP для смарт-станка" href="garmin.zip" download="garmin.zip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Скачать ZIP</a><div class="run-archive"><div><h3>Бег · Garmin</h3><small>10 тренировок в формате FIT</small></div><a aria-label="Скачать ZIP с беговыми тренировками" href="running.zip" download="running.zip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Скачать ZIP</a></div><div class="run-archive gym-archive"><div><h3>Силовые · Garmin</h3><small>16 тренировок в формате FIT</small></div><a aria-label="Скачать ZIP с силовыми тренировками" href="strength.zip" download="strength.zip"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Скачать ZIP</a></div>'+transferInfo()+'</aside></div><article aria-live="polite" class="card">'+detail(selected)+'</article></div>'
 document.dispatchEvent(new Event('em-calendar'))
 if(profiles[selected])highlight(0)
 document.querySelectorAll('[data-key]').forEach(btn=>btn.onclick=()=>{selected=btn.dataset.key;calendar();$('.grid .chosen').focus({preventScroll:true});if(innerWidth<=760)$('article').scrollIntoView({behavior:motionPref.matches?'instant':'smooth'})})
}
function shiftMonth(n){month+=n;selected=Object.keys(days).find(k=>k.startsWith(iso(date(month,1)).slice(0,7))&&days[k][2]==='bike');calendar()}
function workout(key,m,w,a){
 const info={
 '2026-12-22':[8,25,10],'2027-01-05':[4,15,10]
 }[key]
 let lines=[]
 if(info){
 let [n,steady,end]=info
 lines=[['15 мин','Разминка · 55–75 Вт'],[n+' циклов','20 с на максимальном каденсе + 1 мин 40 с легко на 55–70 Вт'],[steady+' мин','Ровная езда · 75–85 Вт · 85–90 об/мин'],[end+' мин','Заминка · 50–60 Вт']]
 }else if(key==='2026-12-18'){
 lines=[['15 мин','Разминка · 55–75 Вт'],['42 мин','Ровная езда · 75–85 Вт · 85–90 об/мин'],['10 мин','Заминка · 50–60 Вт']]
 }else if(m===3){
 let n=7
 lines=[['15 мин','Разминка · 55–75 Вт'],['3 цикла',n+' мин темпа на 100–105 Вт + 4 мин легко на 55–70 Вт'],['15 мин','Ровная езда · 75–85 Вт'],['10 мин','Заминка · 50–60 Вт']]
 }else{
 let parts=[]
 if(a.includes('каденс'))parts.push(m===1?'По 2 мин на 90, 95, 100 и 85 об/мин при 75–80 Вт. Пульс ниже 145.':'По 2 мин на 90, 95 и 100 об/мин при 55–60 Вт.')
 if(a.includes('темповое'))parts.push(m===1?(w===2?'5 мин при 95–108 Вт и 3 мин при 70–80 Вт. ЧСС 140–150.':'6 мин при 95–108 Вт и 3 мин при 70–80 Вт.')+' Каденс 85–90 об/мин.':'3 мин при 103–119 Вт и 2 мин при 70–80 Вт. Каденс 80–90 об/мин.')
 if(a.includes('скоростное'))parts.push('30 с на максимальном каденсе при 95–108 Вт, ЧСС 159+. Затем 2 мин при 63–85 Вт и 85–90 об/мин, ЧСС 106–123.')
 if(a.includes('силовое'))parts.push('5 мин на 50–55 об/мин при 90–100 Вт, затем 2 мин на самой лёгкой передаче при 85–90 об/мин.')
 return '<p>'+cap(a.replace(/ +/g,' ').replace('часть ,','часть,').replace(' ,',','))+'</p><p class="muted">Разминка и заминка · '+(m===1?'60–75':'62')+' Вт · 90–105 уд/мин · 85 об/мин</p>'+parts.map(x=>'<p><b>Один цикл</b> · '+x+'</p>').join('')
 }
 return lines.map(([n,x])=>'<div class="step"><b>'+n+'</b><span>'+x+'</span></div>').join('')
}
function guide(indices){return indices.map(i=>'<details><summary>'+tips[i].B+'</summary><p>'+tips[i].C+' '+tips[i].D+'</p></details>').join('')}
function runStages(key){
 const labels={'Warm up':'Разминка','Cool down':'Заминка',Run:'Бег',Hills:'Бег в горку',Walk:'Ходьба'}
 return '<h3>Этапы бега · Garmin</h3><div class="run-stages">'+runs[key].map(([label,min,hr])=>
  '<div><b>'+labels[label]+'</b><span>'+min+' мин</span><small>'+(hr?hr.join('–')+' уд/мин':'Без цели по ЧСС')+'</small></div>').join('')+'</div>'
}
const watchNames={
 "fit/2026-09-12.fit": "09-12 Cadence",
 "fit/2026-09-15.fit": "09-15 Steady",
 "fit/2026-09-17.fit": "09-17 Steady",
 "fit/2026-09-19.fit": "09-19 Cadence",
 "fit/2026-09-22.fit": "09-22 Tempo",
 "fit/2026-09-24.fit": "09-24 Steady",
 "fit/2026-09-26.fit": "09-26 Cadence",
 "fit/2026-09-28.fit": "09-28 Tempo",
 "fit/2026-10-01.fit": "10-01 Steady",
 "fit/2026-10-03.fit": "10-03 Steady",
 "fit/2026-10-06.fit": "10-06 Cadence",
 "fit/2026-10-08.fit": "10-08 Tests",
 "fit/2026-10-10.fit": "10-10 Steady",
 "fit/2026-10-13.fit": "10-13 Cadence",
 "fit/2026-10-17.fit": "10-17 Speed",
 "fit/2026-10-20.fit": "10-20 Low rpm",
 "fit/2026-10-24.fit": "10-24 Speed",
 "fit/2026-10-27.fit": "10-27 Tempo",
 "fit/2026-11-08.fit": "11-08 Steady",
 "fit/2026-11-11.fit": "11-11 Steady",
 "fit/2026-11-13.fit": "11-13 Tests",
 "fit/2026-12-18.fit": "12-18 Aerobic",
 "fit/2026-12-22.fit": "12-22 Speed",
 "fit/2026-12-25.fit": "12-25 Tempo",
 "fit/2027-01-05.fit": "01-05 Speed",
 "fit/2027-01-07.fit": "01-07 FTP",
 "fit/2027-01-10.fit": "01-10 Cad test",
 "running/2026-10-14.fit": "10-14 Run",
 "running/2026-10-18.fit": "10-18 Run",
 "running/2026-10-22.fit": "10-22 Hills",
 "running/2026-10-26.fit": "10-26 Run",
 "running/2026-10-29.fit": "10-29 Hills",
 "running/2026-11-12.fit": "11-12 Run",
 "running/2026-12-20.fit": "12-20 Run",
 "running/2026-12-24.fit": "12-24 Run",
 "running/2026-12-30.fit": "12-30 Run",
 "running/2027-01-06.fit": "01-06 Run",
 "strength/2026-09-13-strength.fit": "09-13 Gym 1",
 "strength/2026-09-20-strength.fit": "09-20 Gym 1",
 "strength/2026-09-23-strength.fit": "09-23 Gym 2",
 "strength/2026-09-27-strength.fit": "09-27 Gym 1",
 "strength/2026-09-30-strength.fit": "09-30 Gym 2",
 "strength/2026-10-04-strength.fit": "10-04 Gym 1",
 "strength/2026-10-11-strength.fit": "10-11 Gym 1",
 "strength/2026-10-21-strength.fit": "10-21 Gym 2",
 "strength/2026-10-25-strength.fit": "10-25 Gym 1",
 "strength/2026-11-09-strength.fit": "11-09 Gym 1",
 "strength/2026-12-19-strength.fit": "12-19 Gym 2",
 "strength/2026-12-23-strength.fit": "12-23 Gym 1",
 "strength/2026-12-26-strength.fit": "12-26 Gym 2",
 "strength/2026-12-30-strength.fit": "12-30 Gym 2",
 "strength/2027-01-02-strength.fit": "01-02 Gym 1",
 "strength/2027-01-08-strength.fit": "01-08 Gym 2"
}
const watchMenu={fit:'Велотренировки → Велотренажер',running:'Бег',strength:'Тренажерный зал → Сил. трен.'}
function transferInfo(key,mode){
 const paths=key?[...(profiles[key]?['fit/'+key+'.fit']:[]),...(runs[key]?['running/'+key+'.fit']:[]),...(days[key][7]?['strength/'+key+'-strength.fit']:[])]:[]
 const matches=paths.map(path=>'<li><b>'+watchMenu[path.split('/')[0]]+'</b><br>'+path.split('/')[1]+' → <strong>'+watchNames[path]+'</strong></li>').join('')
 const target=matches?'<ul class="watch-files">'+matches+'</ul>':'<p>Для станка открой «Велотренировки → Велотренажер», для бега — «Бег», для силовой — «Тренажерный зал → Сил. трен.». На часах дата идёт в порядке месяц-день. Например, 12-15 — это 15 декабря.</p>'
 const start=mode==='gym'?'Выбери дату в списке выше и скачай FIT.':key?'В папке «Загрузки» на компьютере найди скачанный FIT за выбранную дату.':'Скачай ZIP на компьютер, нажми правой кнопкой на архив и выбери «Извлечь всё». Открой распакованную папку и выбери FIT по дате.'
 return `<div class="handoff">
 <b>Forerunner 970 · Windows + USB</b>
 <p>Передай файл прямо на часы. Раздел «Импорт данных» в Garmin Connect предназначен для записанных занятий.</p>
 <details class="transfer"><summary>Как перенести и запустить тренировку</summary>
 <ol>
 <li>${start} ${mode==='gym'?'Если скачала ZIP, сначала распакуй его.':''}</li>
 <li>Подключи часы к компьютеру USB-кабелем с передачей данных. Открой проводник клавишами <b>Win + E</b>.</li>
 <li>Открой <b>Этот компьютер → Forerunner 970 → Внутренняя память (Internal Storage) → Garmin → NewFiles</b>. Скопируй туда выбранный файл <b>.fit</b>.</li>
 <li>Дождись завершения копирования, отключи часы и дай им обработать файл.</li>
 <li>На циферблате нажми верхнюю правую кнопку. Открой <b>Занятия</b> и выбери нужный профиль. ${target}</li>
 <li>Для бега или велосипеда нажми нижнюю левую кнопку и открой <b>Тренировка → Библиотека тренировок</b>. Для силовой выбери занятие из списка в профиле силовых тренировок.</li>
 <li>Найди название тренировки, выбери <b>Начать тренировку</b> и нажми верхнюю правую кнопку для запуска таймера.</li>
 </ol>
 <p><b>Часы только заряжаются?</b> Удерживай среднюю левую кнопку на циферблате. Открой «Настройки часов → Система → Расширенные → Режим USB», выбери MTP и подключи часы заново.</p>
 <p><b>Нет тренировки в списке?</b> Проверь профиль занятия и название. Дата в имени файла не добавляет тренировку в календарь Garmin Connect. Если папки NewFiles нет или часы не приняли файл, запиши план в Garmin Connect через «Тренировки и планирование → Тренировки» и выбери «Отправить на устройство».</p>
 </details>
 <details class="transfer"><summary>Без компьютера · Garmin Connect</summary>
 <p>План с сайта нужно ввести вручную. Скачивать FIT на телефон для этого не нужно.</p>
 <ol>
 <li>В приложении Garmin Connect открой <b>Ещё → Тренировки и планирование → Тренировки</b>.</li>
 <li>Выбери готовую тренировку или нажми «Создать тренировку», выбери вид спорта, перенеси этапы из карточки и сохрани под названием с датой. Бег и силовую сохрани отдельно.</li>
 <li>Открой тренировку, нажми «Отправить на устройство», выбери Forerunner 970 и синхронизируй часы.</li>
 <li>На часах выбери соответствующее занятие и открой сохранённую тренировку в библиотеке тренировок.</li>
 </ol></details></div>`
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[download]')
 if(!link)return
 const group=link.closest('article,.gym-list,.garmin')
 const guide=group?.querySelector('.transfer')
 if(!guide)return
 guide.open=true
 if(guide.getBoundingClientRect().top>window.innerHeight-180)guide.closest('.handoff').scrollIntoView({block:'start'})
 if(group.matches('.gym-list')){
  guide.querySelector('.watch-files')?.remove()
  if(watchNames[link.getAttribute('href')])guide.querySelector('summary').insertAdjacentHTML('afterend','<p class="watch-files">На часах выбери <b>'+watchNames[link.getAttribute('href')]+'</b></p>')

 }
})
function gymLink(key){
 const file=key+'-strength.fit'
 return '<a class="fit-download gym-file" href="strength/'+file+'" download="'+file+'">'+icon('gym',20)+'Силовая · FIT за '+fmt(new Date(key),{day:'numeric',month:'long'})+'</a>'
}
function gymLibrary(m,s){
 const files=Object.keys(days).filter(k=>days[k][0]===m&&days[k][7]===s)
 return '<details class="gym-list"><summary>Скачать FIT для Garmin · Силовая № '+s+'</summary><div>'+files.map(gymLink).join('')+'</div><a href="strength.zip" download>Все 16 силовых тренировок · ZIP</a>'+transferInfo(null,'gym')+'</details>'
}
function skiWatch(plan,hr){
 const duration=plan.match(/(?:\d+ час\s+)?\d+ мин/)?.[0]||'время из плана'
 return `<div class="handoff">
 <b>Forerunner 970 · Лыжные гонки</b>
 <p>Настрой на часах без компьютера и FIT. Сегодня — <b>${duration}</b> при пульсе <b>${hr} уд/мин</b>.</p>
 <details class="transfer"><summary>Как настроить часы и начать</summary>
 <ol>
 <li>На циферблате нажми верхнюю правую кнопку. Открой «Занятия → Зимние виды спорта» и выбери «Лыжные гонки классическим ходом» или «Лыжные гонки коньковым ходом».</li>
 <li>До старта нажми нижнюю левую кнопку. Открой настройки занятия → «Оповещения». Чтобы изменить сигнал, выбери его в списке. Для первого раза выбери «Добавить новый».</li>
 <li>Если доступно оповещение о пульсе, задай диапазон <b>${hr} уд/мин</b>. Для оповещения «Время» укажи <b>${duration}</b>. Перед каждым выходом сверяй время с планом.</li>
 <li>Вернись на экран занятия и нажми START. Если в профиле нет нужного сигнала, следи за временем и пульсом на экране. Через <b>${duration}</b> нажми STOP и выбери «Сохранить».</li>
 </ol></details></div>`
}
function detail(key){
 const d=days[key],day=cap(fmt(new Date(key),{weekday:'long',day:'numeric',month:'long'}))
 if(!d)return '<div class="pad"><h2>'+day+'</h2><p>На эту дату в программе нет назначений.</p></div>'
 let [m,w,k,a,p,h,c,s]=d
 const title=key==='2026-12-18'?'Аэробная тренировка':k==='bike'?(a.includes('ускорени')?'Ускорения и ровная езда':a.includes('каденс')?a.includes('скоростное')?'Каденс и скорость':'Работа над каденсом':a.includes('темп')?'Темповая работа':a.includes('силовое')?'Силовые интервалы':'Ровная езда'):k==='gym'?'Силовая № '+s:k==='rest'?'День отдыха':k==='test'?m===3?w===4&&key.endsWith('07')?'Тест FTP':'Тест на каденс':'Контрольные тесты':k==='ski'?'Лыжи в ровном темпе':s?'Бег и силовая № '+s:a.includes('горку')?'Бег в горку':'Лёгкий бег'
 const time=runs[key]?'Бег · '+runs[key].reduce((sum,r)=>sum+r[1],0)+' мин':durationText(key)
 let html='<div class="date row"><b>'+day+'</b><small>Месяц '+m+' · Неделя '+w+'</small></div><div class="banner '+k+'"><div class="type">'+icon(k,24)+(k==='bike'?'Смарт-станок':names[k])+'</div><h2>'+title+'</h2>'+(time?'<small>'+time+'</small>':'')+'</div><div class="pad body">'
 if(k==='rest')return html+'<p>Сегодня отдых по плану.</p></div>'
 if(k==='bike'||k==='test'||runs[key]){
  html+=runs[key]?runStages(key):chart(key)
  const file=key+'.fit'
  html+='<a class="fit-download" href="'+(runs[key]?'running/':'fit/')+file+'" download="'+file+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>'+(s?'Бег · FIT за ':'Скачать FIT за ')+fmt(new Date(key),{day:'numeric',month:'long'})+'</a>'
 }
 if(profiles[key]||runs[key])html+=`<a class="sync-link" href="sync.html?date=${key}">Отправить ${runs[key]?"бег":"велотренировку"} в Intervals.icu →</a>`
 if(s)html+=gymLink(key)
 if(s||runs[key]||profiles[key])html+=transferInfo(key)
 if(s)html+='<small>Отдых до нажатия LAP. Л и П обозначают левую и правую стороны.'+(m===3?(s===1?' В FIT для приседа и тяги задано 10 повторений, для планки — 30 секунд.':' В FIT для отжиманий задано 12 повторений.'):'')+'</small>'
 if(k==='bike')html+='<h3>План тренировки</h3>'+workout(key,m,w,a)
 else html+='<p>'+a+'</p>'
 if(k!=='gym'&&k!=='run'&&(p||h||c))html+='<div class="metrics">'+[p,h,c].map((x,i)=>x?'<div><small>'+['Мощность, Вт','Пульс, уд/мин','Каденс, об/мин'][i]+'</small><strong>'+x+'</strong></div>':'').join('')+'</div>'
 if(m===3)html+=k==='test'?((key.endsWith('07')?[16,17]:[19,20,21]).concat(24)).map(i=>'<p>'+tests[i]+'</p>').join(''):guide(({bike:key==='2026-12-18'?[7,8]:[7,8,a.includes('ускорени')?9:10],ski:[12]})[k]||[])
 if(k==='ski')html+=skiWatch(a,h)
 if(s)html+='<div class="moves">'+exercises(m,s)+'</div>'
 return html+completion(key)+'</div>'
}
function tabs(n,items,target){return '<div class="tabs">'+items.map((x,i)=>'<button class="'+(n===i+1?'on':'')+'" onclick="'+target+'='+(i+1)+';render()">'+x+'</button>').join('')+'</div>'}
function render(){
 nav.forEach((b,i)=>b.className=i===page?'active':'')
 if(!page)return calendar()
 main.innerHTML='<h2>'+(page===1?'Силовые тренировки':'Зоны нагрузки')+'</h2>'+tabs(block,['Месяц 1','Месяц 2','Месяц 3'],'block')+(page===1?tabs(complex,['Силовая № 1','Силовая № 2'],'complex')+gymLibrary(block,complex)+'<div class="gallery">'+exercises(block,complex)+'</div>':zoneView(block))
}
nav.forEach((b,i)=>b.onclick=()=>{page=i;block=days[selected]?.[0]||block;render();if(innerWidth<=760)main.scrollIntoView();else window.scrollTo(0,0)})
render()
