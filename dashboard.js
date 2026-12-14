const motionPref=matchMedia('(prefers-reduced-motion: reduce)')
const hero=document.querySelector('.hero')
hero.insertAdjacentHTML('afterbegin','<div class="scenes" aria-hidden="true"><video muted loop playsinline preload="none" tabindex="-1"></video></div><button class="motion" type="button"></button>')
const pause=hero.querySelector('.motion'),film=hero.querySelector('video')
film.muted=true
let playing=!motionPref.matches&&!navigator.connection?.saveData,visible=false
function buttonState(){
 pause.setAttribute('aria-label',playing?'Приостановить видео':'Включить видео')
 pause.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="'+(playing?'M5 4h3v12H5zM12 4h3v12h-3z':'M6 3l11 7-11 7z')+'"/></svg>'
}
function syncMotion(){
 buttonState()
 if(!playing||!visible||document.hidden){film.pause();return}
 if(!film.hasAttribute('src'))film.src='peloton.mp4'
 film.play().catch(err=>{if(err.name!=='AbortError'){playing=false;buttonState()}})
}
film.onplaying=()=>film.classList.add('ready')
film.onerror=()=>{film.classList.remove('ready');pause.hidden=true}
pause.onclick=()=>{playing=!playing;syncMotion()}
motionPref.onchange=()=>{playing=!motionPref.matches;syncMotion()}
document.addEventListener('visibilitychange',syncMotion)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncMotion()}).observe(hero)
buttonState()
const planDates=Object.keys(days).filter(k=>days[k][2]!=='rest')
let done=new Set(),persistent=true
try{done=new Set(JSON.parse(localStorage.getItem('em-days-v1')||'[]').filter(x=>planDates.includes(x)))}catch{persistent=false}
function progress(){
 const pct=Math.round(done.size/planDates.length*100)
 document.querySelector('.progress').innerHTML='<div><small>Выполнено</small><strong>'+done.size+' из '+planDates.length+' дней</strong></div><b style="--pct:'+pct+'%">'+pct+'%</b>'
}
function completion(key){
 return '<div class="complete"><button aria-pressed="'+done.has(key)+'" onclick="toggleDone(this)"><span>✓</span>'+(done.has(key)?'День выполнен':'Отметить день выполненным')+'</button><small>'+(persistent?'Прогресс сохранится в этом браузере':'Прогресс доступен только на этой странице')+'</small></div>'
}
function toggleDone(el){
 if(done.has(selected))done.delete(selected);else done.add(selected)
 try{localStorage.setItem('em-days-v1',JSON.stringify([...done]))}catch{persistent=false}
 progress()
 document.querySelector('.grid .chosen').classList.toggle('done',done.has(selected))
 el.parentElement.outerHTML=completion(selected)
 document.querySelector('.complete button').focus({preventScroll:true})
}
progress()
const words={'Warm up':'Разминка','Cool down':'Заминка','Max rpm':'Максимальный каденс','FTP 20 min':'Тест FTP','Rest':'Отдых','Rest: LAP':'Отдых','Lowest gear':'Лёгкая передача','Easy':'Восстановление','Warm up Z1-Z2':'Разминка Z1–Z2','Steady':'Ровная езда','80% effort':'Усилие 80%','Z2 test':'Тест Z2','Tempo':'Темп','Warm up: LAP':'Разминка'}
function lengthText(s){return !s?'до Lap':(s>=60?Math.floor(s/60)+' мин ':'')+(s%60?s%60+' с':'')}
function durationText(key){
 let row=profiles[key]
 return row?lengthText(row.reduce((n,r)=>n+r[0],0))+(row.some(r=>!r[0])?' + Lap':''):''
}
function spanText(arr){return [...new Set(arr)].join('–')}
function intervalText([sec,name,p,c]){
 let power=Array.isArray(p)?spanText(p)+' Вт':p?'Z'+p:''
 return [words[name]||'Каденс',lengthText(sec),power,c.length?spanText(c)+' об/мин':''].filter(Boolean).join(' · ')
}
function chart(key){
 const steps=profiles[key]
 const bars=steps.map((s,i)=>{
 const [t,n,p,c]=s
 const peak=/Max|FTP|80%/.test(n)
 const y=peak?100:/Warm|Cool|Rest|Easy|Lowest/.test(n)?30:c.length&&/rpm/.test(n)&&c[0]>70?40+(c[0]-80)*1.8:Array.isArray(p)?p[1]*.77:55
 const hue=peak?'#ff602c':y>70?'#ffaf41':y>40?'#2db4ff':'#637993'
 return '<button aria-label="'+intervalText(s)+'" data-interval="'+i+'" style="--y:'+y+'%;--hue:'+hue+';flex:'+(t||60)+'" onfocus="highlight('+i+')" onclick="highlight('+i+')" onpointerenter="highlight('+i+')"></button>'
 }).join('')
 return '<div class="profile"><div class="row"><h3>Профиль тренировки</h3><small id="counter">1 / '+steps.length+'</small></div><div class="track">'+bars+'</div><div class="readout"><button aria-label="Предыдущий этап" onclick="highlight(activeStep-1)">'+icon('prev',16)+'</button><span id="reading">'+intervalText(steps[0])+'</span><button aria-label="Следующий этап" onclick="highlight(activeStep+1)">'+icon('next',16)+'</button></div></div>'
}
let activeStep=0
function highlight(i){
 const steps=profiles[selected]
 activeStep=(i+steps.length)%steps.length
 $('#counter').textContent=(activeStep+1)+' / '+steps.length
 $('#reading').textContent=intervalText(steps[activeStep])
 document.querySelectorAll('.track button').forEach((el,j)=>el.classList.toggle('lit',j===activeStep))
}
function zoneView(m){
 return '<div class="card pad body"><div class="zone-grid"><b>Зона</b><b>Мощность</b><b>Пульс</b>'+zones[m-1].map(([z,h,p],i)=>'<strong style="color:var(--z'+i+')">'+z+'</strong><div><b>'+p+' Вт</b><div class="meter"><i style="width:'+(100*parseInt(p.split(/[-– ]/).pop())/152)+'%;background:var(--z'+i+')"></i></div></div><span>'+h+' уд/мин</span>').join('')+'</div>'+(m===3?'<h3>FTP · 127 Вт</h3>'+guide([7,8,9,10,12,14,22,23]):m===2?'<p>В исходном плане диапазон 56–62 Вт не отнесён к зоне.</p>':'')+'</div>'
}
