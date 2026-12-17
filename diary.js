(()=>{
 const endpoint=document.querySelector('meta[name=diary-endpoint]')?.content
 if(!endpoint)return
 let code='',session=null,version=0
 const panel=document.createElement('details')
 panel.className='wrap diary'
 main.before(panel)
 panel.innerHTML=`<summary>Дневник · Результаты с часов</summary>
 <div class="card pad">
 <div data-login><label>Личный код дневника <input placeholder="Вставьте свой код доступа" type="password" autocomplete="off" maxlength="64"></label>
 <button data-action="read">Открыть</button></div>
 <div data-user hidden><b></b> <button data-action="read">Обновить</button> <button data-action="exit">Выйти</button></div>
 <div data-connect hidden>
 <p>Разрешить перенос результатов из Intervals.icu в дневник каждые 30 минут? Тренер увидит время, дистанцию, пульс, мощность и каденс за дни плана. Ключ будет храниться в защищённом хранилище Supabase до отключения. Сохранённые результаты останутся после отключения.</p>
 <label>API Key из <a href="https://intervals.icu/settings" target="_blank" rel="noreferrer">настроек Intervals.icu</a> <input type="password" autocomplete="off"></label>
 <button data-action="link">Разрешить и подключить</button></div>
 <div data-linked hidden><button data-action="refresh">Импортировать из Intervals.icu</button><button data-action="unlink">Отключить импорт</button></div>
 <p role="status"></p></div>`
 const find=s=>panel.querySelector(s),status=find('[role=status]')
 const unit=(n,u)=>n?Math.round(n)+' '+u:''
 function paint(){
  main.querySelectorAll('.watch-result').forEach(e=>e.remove())
  const target=main.querySelector('article .complete')
  if(!session||!target)return
  const rows=session.results.filter(r=>r.day===selected)
  const section=document.createElement('section')
  section.className='watch-result'
  const title=document.createElement('h3')
  title.textContent='Результаты с часов'
  section.append(title)
  const sports=days[selected][2]==='run'&&days[selected][7]?['run','gym']:[days[selected][2]==='test'?'bike':days[selected][2]]
  for(const sport of sports){
   const list=rows.filter(r=>r.sport===sport)
   if(!list.length){
    const p=document.createElement('p')
    p.textContent=names[sport]+' · Пока нет записи'
    section.append(p)
   }
   for(const r of list){
    const p=document.createElement('p'),label=document.createElement('b')
    label.textContent=names[sport]+' · '+r.started.slice(0,5)
    const duration=[Math.floor(r.seconds/3600),Math.floor(r.seconds/60)%60,r.seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
    p.append(label,document.createElement('br'),[duration,r.metres?(r.metres/1000).toFixed(2).replace('.',',')+' км':'',unit(r.bpm,'уд/мин в среднем'),unit(r.peak,'уд/мин макс.'),unit(r.watts,'Вт'),unit(r.rpm,'об/мин')].filter(Boolean).join(' · '))
    section.append(p)
   }
  }
  target.before(section)
 }
 function update(){
  find('[data-login]').hidden=!!session
  find('[data-user]').hidden=!session
  find('[data-user] b').textContent=session?.role==='coach'?'Тренер':'Евгения'
  find('[data-connect]').hidden=session?.role!=='athlete'||session.linked
  find('[data-linked]').hidden=session?.role!=='athlete'||!session.linked
  paint()
 }
 function close(){
  version++;session=null;code='';status.textContent=''
  panel.querySelectorAll('input').forEach(i=>i.value='')
  update()
 }
 window.addEventListener('pagehide',close)
 document.addEventListener('em-calendar',paint)
 panel.onclick=async e=>{
  const action=e.target.dataset.action
  if(!action)return
  if(action==='exit')return close()
  if(action==='unlink'&&!confirm('Остановить синхронизацию и удалить ключ Intervals.icu из хранилища?'))return
  const current=++version
  const input=find('[data-login] input'),secret=find('[data-connect] input')
  const access=code||input.value.trim(),key=action==='link'?secret.value.trim():undefined
  input.value='';secret.value=''
  const button=e.target
  button.disabled=true
  status.textContent='Загружаем…'
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(45000),body:JSON.stringify({code:access,key,action})})
   const data=await response.json()
   if(current!==version)return
   if(!response.ok){
    if(response.status===403)close()
    status.textContent=({403:'Проверь код доступа.',400:'Проверь ключ Intervals.icu.',422:'Не найдены занятия по датам и видам спорта плана. Ключ не сохранён.',502:'Intervals.icu не вернул данные. Проверь доступ к занятиям и API Key.'})[response.status]||'Дневник временно недоступен.'
    return
   }
   code=access;session=data;update()
   status.textContent='Записей в дневнике — '+data.results.length+'. Выбери дату в календаре.'
  }catch{if(current===version)status.textContent='Не удалось связаться с дневником. Повтори позже.'}
  finally{button.disabled=false}
 }
})()
