const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../cinematic-preview.html'),'utf8');
function setup(){const elements={};const document={getElementById(id){return elements[id]??=( {value:id==='qty'?'1':id==='product'?'60000':'',textContent:'',addEventListener(){}} )}};const context=vm.createContext({document});vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);return {elements,context};}
for(const [qty,price,expected] of [[1,60000,60000],[3,75000,225000],[0,60000,null],[1.5,60000,null],[10001,60000,null],[10000,75000,750000000]])test('quote '+qty+' / '+price,()=>{const {elements,context}=setup();elements.qty.value=String(qty);elements.product.value=String(price);assert.equal(vm.runInContext('calc()',context),expected);});
test('preview never claims submission',()=>{const {elements}=setup();elements.preview.onclick();assert.match(elements.status.textContent,/معاينة فقط/);});
test('reduced motion supported',()=>assert.match(html,/prefers-reduced-motion/));
