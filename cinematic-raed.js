(()=>{
 $('chat').onsubmit=e=>{
  e.preventDefault()
  const q=$('query').value.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632)
  const price=/هاينك|اخضر|أخضر/.test(q)?75000:/هود/.test(q)?60000:Number($('product').value)
  const name=price===60000?'الهودي':'الهاينك'
  const n=Number(q.match(/[0-9]+(?:[.,٫][0-9]+)?/)?.[0]??1)
  const stock=available(price)
  let reply='جرّب سؤالًا عن السعر أو المخزون أو الحجز.'
  if(/حجز|احجز|طلب/.test(q))reply='اختر الموديل والكمية واضغط حجز تجريبي. يمكنك إلغاؤه من السجل المحلي.'
  else if(/مفرد|جملة/.test(q))reply='البيع بالجملة فقط بالدرزن.'
  else if(/لون|ألوان|صور/.test(q))reply='الألوان والصور الفعلية تحتاج تأكيد المتجر.'
  else if(/سعر|بكم|شكد|كم|هود|هاينك|مخزون|متوفر|موجود|درزن|درازن/.test(q))
   reply=Number.isInteger(n)&&n>0&&n<=10000?
    name+' × '+n+' = '+(price*n).toLocaleString('en-US')+' د.ع. المتاح تجريبياً '+stock+' درزن.'+(n>stock?' الكمية المطلوبة تتجاوز الرصيد.':''):
    'أدخل عدد درازن صحيحاً من 1 إلى 10000.'
  else if(/سلام/.test(q))reply='وعليكم السلام، نورتنا!'
  $('answer').textContent=reply
 }
})()
