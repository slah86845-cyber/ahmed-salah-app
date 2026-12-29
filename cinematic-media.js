(()=>{'use strict';const root=document.querySelector('.hero');if(!root)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const controls=document.createElement('div');controls.style.cssText='position:relative;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:18px';const motion=document.createElement('button');motion.type='button';motion.textContent='إيقاف الحركة';let paused=reduced.matches;function apply(){root.querySelectorAll('.orbit,.garment').forEach(e=>e.style.animationPlayState=paused?'paused':'running');motion.textContent=paused?'تشغيل الحركة':'إيقاف الحركة';motion.setAttribute('aria-pressed',String(paused));}motion.onclick=()=>{paused=!paused;apply()};reduced.addEventListener?.('change',e=>{paused=e.matches;apply()});const pick=document.createElement('input');pick.type='file';pick.accept='video/mp4,video/webm,image/jpeg,image/png,image/webp,image/gif';pick.hidden=true;const button=document.createElement('button');button.type='button';button.textContent='معاينة وسائط المنتج';button.onclick=()=>pick.click();const area=document.createElement('div');area.style.cssText='position:relative;margin-top:16px';const status=document.createElement('p');status.setAttribute('role','status');let url=null;function clear(){area.replaceChildren();if(url)URL.revokeObjectURL(url);url=null;}pick.onchange=()=>{const f=pick.files[0];if(!f)return;if(!/^(video\/(mp4|webm)|image\/(jpeg|png|webp|gif))$/.test(f.type)||f.size>100*1024*1024){status.textContent='اختر صورة أو فيديو مدعوماً بحجم أقل من 100 ميغابايت';return;}clear();url=URL.createObjectURL(f);const el=document.createElement(f.type.startsWith('video/')?'video':'img');el.style.cssText='width:100%;max-height:420px;object-fit:contain;border-radius:18px';if(el.tagName==='VIDEO'){el.controls=true;el.playsInline=true;el.preload='metadata';}else el.alt='معاينة صورة المنتج';el.onerror=()=>{status.textContent='تعذر تشغيل الوسائط';clear()};el.src=url;area.append(el);status.textContent='معاينة محلية فقط — لا يتم رفع الملف أو نشره.';};const remove=document.createElement('button');remove.type='button';remove.textContent='إزالة الوسائط';remove.onclick=()=>{clear();pick.value='';status.textContent='تمت إزالة المعاينة.'};controls.append(motion,button,remove,pick);document.getElementById('media').append(controls,area,status);apply();})();
;(()=>{
 const film=$('film')
 function toggle(show){
  $("animated").hidden=true; $("gif").textContent="صورة متحركة"
  film.hidden=!show
  $('look').hidden=show
  $('rotate').hidden=show
  $('play').textContent=show?'العودة للمجسم':'▶ فيلم الموديل HD'
  if(show){
   film.src=$('product').selectedIndex?'green.mp4':'hoodie.mp4'
   film.play().catch(()=>{if(!film.hidden)$('status').textContent='استخدم زر التشغيل أو افتح النسخة المستضافة للفيديو'})
  }else film.pause()
 }
 $('play').onclick=()=>toggle(film.hidden)
 $('product').addEventListener('change',()=>{
  toggle(false)
  $('name').textContent=$('product').selectedIndex?'هاينك الكارت الأخضر':'هودي رجالي'
  document.querySelector('strong').textContent='STUDIO / 0'+($('product').selectedIndex+1)
 })
})()
;(()=>{
 function animation(){
  const show=$('animated').hidden
  if(!$('film').hidden)$('play').click()
  $('animated').hidden=!show
  $('look').hidden=$('rotate').hidden=show
  $('gif').textContent=show?'إيقاف الصورة':'صورة متحركة'
  if(show)$('animated').src=$('product').selectedIndex?'green.webp':'hoodie.webp'
 }
 $('gif').onclick=animation
 $('film').onerror=()=>{if(!$('film').hidden)animation()}
})()
;(()=>{
 let promptEvent
 if(location.pathname==='/studio/'&&'serviceWorker' in navigator){
  navigator.serviceWorker.register('./studio-sw.js').catch(()=>{
   $('help').textContent+=' تعذّر تفعيل وضع عدم الاتصال.'
  })
 }
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault()
  promptEvent=event
 })
 $('install').onclick=async()=>{
  if(location.pathname!=='/studio/'&&location.protocol!=='file:'){
   location.href='/studio/'
   return
  }
  if(promptEvent){
   await promptEvent.prompt()
   promptEvent=null
  }else $('help').hidden=!$('help').hidden
 }
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('install').hidden=true
})()
