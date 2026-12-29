(()=>{
 $('chat').onsubmit=e=>{
  e.preventDefault()
  const q=$('query').value.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632)
  const price=/هاينك|اخضر|أخضر/.test(q)?75000:/هود/.test(q)?60000:Number($('product').value)
  const name=price===60000?'الهودي':'الهاينك'
  const budget=/ميزاني|عندي|معي/.test(q)
  const value=Number(q.replace(/(\d),(?=\d{3}\b)/g,"$1").match(/[0-9]+(?:[.,٫][0-9]+)?/)?.[0]??1)
  const funds=value*(/ألف|الف/.test(q)?1000:1)
  const stock=available(price)
  const n=budget?Math.min(stock,Math.floor(funds/price)):value
  $('offer').hidden=true
  let reply='جرّب سؤالًا عن السعر أو المخزون أو الحجز.'
  if(budget){
   reply=Number.isSafeInteger(funds)&&n>0?
    'ضمن ميزانيتك والمتاح تجريبياً، يمكنك حجز '+n+' درزن من '+name+' ويتبقى '+(funds-n*price).toLocaleString('en-US')+' د.ع.':
    'تحقق من المبلغ وتوفر درزن واحد على الأقل.'
  }else if(/قارن|الفرق/.test(q))reply='الهودي أوفر بـ 15,000 د.ع للدرزن. المتاح التجريبي '+available(60000)+' هودي و'+available(75000)+' هاينك.'
  else if(/حجز|احجز|طلب/.test(q))reply='اختر الموديل والكمية واضغط حجز تجريبي. يمكنك إلغاؤه من السجل المحلي.'
  else if(/مفرد|جملة/.test(q))reply='البيع بالجملة فقط بالدرزن.'
  else if(/لون|ألوان|صور/.test(q))reply='الألوان والصور الفعلية تحتاج تأكيد المتجر.'
  else if(/سعر|بكم|شكد|كم|هود|هاينك|مخزون|متوفر|موجود|درزن|درازن/.test(q))
   reply=Number.isInteger(n)&&n>0&&n<=10000?
    name+' × '+n+' = '+(price*n).toLocaleString('en-US')+' د.ع. المتاح تجريبياً '+stock+' درزن.'+(n>stock?' الكمية المطلوبة تتجاوز الرصيد.':''):
    'أدخل عدد درازن صحيحاً من 1 إلى 10000.'
  else if(/سلام/.test(q))reply='وعليكم السلام، نورتنا!'
  if((budget||/درزن|درازن|سعر|شكد|بكم/.test(q))&&Number.isSafeInteger(n)&&n>0&&n<=stock){
   $('offer').hidden=false
   $('offer').onclick=()=>{
    $('product').value=String(price)
    $('qty').value=String(n)
    $('product').dispatchEvent(new Event('input'))
    $('product').dispatchEvent(new Event('change'))
    $('reserve').scrollIntoView({block:'center'})
    $('offer').hidden=true
   }
  }
  $('answer').textContent=reply
 }
})()
