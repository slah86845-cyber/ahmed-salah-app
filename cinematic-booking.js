(()=>{'use strict';const card=document.querySelector('#preview')?.closest('section');if(!card)return;const form=document.createElement('form');const title=document.createElement('h3');title.textContent='مسودة طلب التاجر';form.append(title);const fields=[['customer','اسم التاجر','text'],['phone','رقم الهاتف','tel'],['city','المحافظة والمدينة','text'],['shop','اسم المحل','text'],['color','اللون المطلوب','text']];for(const [id,label,type] of fields){const l=document.createElement('label');l.textContent=label;const input=document.createElement('input');input.name=id;input.type=type;input.required=true;input.maxLength=100;l.append(input);form.append(l)}const submit=document.createElement('button');submit.type='submit';submit.textContent='تجهيز مسودة الطلب';const out=document.createElement('pre');out.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';out.setAttribute('aria-live','polite');form.append(submit,out);const details=document.createElement('details');details.innerHTML='<summary>مسودة بيانات التاجر</summary>';details.append(form);card.after(details);form.onsubmit=e=>{e.preventDefault();const qty=Number(document.getElementById('qty').value),product=document.getElementById('product');const price=Number(product.value);if(!Number.isSafeInteger(qty)||qty<1||qty>10000||![60000,75000].includes(price)){out.textContent='الكمية أو السعر غير صالح';return}const d=new FormData(form);if(!/^(?:\+?964|0)7[0-9]{9}$/.test(String(d.get('phone')).replace(/\s/g,''))){out.textContent='أدخل رقم هاتف عراقي صالح';return}out.textContent=['مسودة محلية — غير مرسلة',...fields.map(([id,label])=>label+': '+String(d.get(id)).trim()),'الموديل: '+product.selectedOptions[0].textContent,'الدرازن: '+qty,'المجموع: '+(qty*price).toLocaleString('en-US')+' د.ع','المخزون: يحتاج تأكيد المتجر'].join('\n');};})();
;(()=>{
 const initial={60000:24,75000:12}
 const key='asm.studio.reservations.v1'
 let rows=[]
 function available(price){
  return initial[price]-rows.reduce((n,r)=>n+(r.price===price?r.qty:0),0)
 }
 window.available=available
 function update(){
  const price=Number($('product').value)
  const stock=available(price)
  $('stock').textContent=stock+' درزن متاح'
  $('reserve').disabled=!calc()||Number($('qty').value)>stock
  $('orders').replaceChildren()
  for(const r of rows){
   const line=document.createElement('div'),cancel=document.createElement('button')
   line.className='row'
   line.textContent=(r.price===60000?'هودي':'هاينك')+' × '+r.qty+' • '+(r.qty*r.price).toLocaleString('en-US')+' د.ع'
   cancel.textContent='إلغاء الحجز'
   cancel.onclick=()=>commit(r.id)
   line.append(cancel)
   $('orders').append(line)
  }
 }
 function read(){
  rows=JSON.parse(localStorage.getItem(key)||'[]')
  if(!Array.isArray(rows)||rows.some(r=>!Number.isSafeInteger(r.qty)||r.qty<1||!initial[r.price]||!Number.isInteger(r.id)))throw Error()
 }
 function failure(){
  $('status').textContent='تعذر الوصول لسجل التجربة. تحقق من التخزين المحلي.'
  $('reserve').disabled=true
 }
 async function commit(id){
  const price=Number($('product').value),qty=Number($('qty').value)
  function save(){
   read()
   if(id)rows=rows.filter(r=>r.id!==id)
   else{
    if(!initial[price]||!Number.isSafeInteger(qty)||qty<1||qty>available(price)){
     update()
     $('status').textContent='الكمية غير متاحة'
     return
    }
    rows.push({price,qty,id:Math.max(Date.now(),...rows.map(r=>r.id+1))})
   }
   localStorage.setItem(key,JSON.stringify(rows))
   update()
   $('status').textContent=id?'أُلغي الحجز التجريبي':'تم الحجز على هذا الجهاز فقط'
  }
  try{if(navigator.locks)await navigator.locks.request(key,save);else save()}
  catch{failure()}
 }
 function sync(){try{read();update()}catch{failure()}}
 window.addEventListener('storage',sync)
 for(const id of ['qty','product'])$(id).addEventListener('input',sync)
 $('reserve').onclick=()=>commit()
 sync()
})()
