(()=>{
const canvas=$('look'), ctx=canvas.getContext('2d')
let angle=-.24
const grain=document.createElement('canvas')
grain.width=grain.height=96
const fabric=grain.getContext('2d')
for(let y=0;y<96;y+=3)for(let x=0;x<96;x+=3){
 fabric.fillStyle=(x+y)%6?'#ffffff12':'#00000022'
 fabric.fillRect(x,y,1,2)
}
const weave=ctx.createPattern(grain,'repeat')
function draw(a,green){
 angle=a
 const c=ctx
 c.setTransform(3,0,0,3,540,540)
 const bg=c.createRadialGradient(0,-25,5,0,0,229)
 bg.addColorStop(0,green?'#519584':'#754931')
 bg.addColorStop(1,'#090c12')
 c.fillStyle=bg;c.fillRect(-180,-180,360,360)
 c.strokeStyle='#ffffff33';c.lineWidth=.6
 for(const r of [143,150]){
 c.beginPath();c.arc(0,0,r,0,7);c.stroke()
 }
 c.fillStyle='#07091188';c.beginPath();c.ellipse(0,137,89,7,0,0,7);c.fill()
 const faces=[]
 function tube(rows,side=1,shade=1){
 let last
 const sections=[rows[0]]
 for(let j=1;j<rows.length;j++){
  const count=Math.ceil(Math.abs(rows[j][0]-rows[j-1][0])/18)
  for(let k=1;k<=count;k++)sections.push(Array.from({length:5},(_,i)=>
   ((rows[j-1][i]||0)*(count-k)+(rows[j][i]||0)*k)/count))
 }
 for(const [y,x,w,d,z=0] of sections){
 const ring=[]
 for(let i=0;i<=64;i++){
 const t=i*Math.PI/32, fold=w>15?Math.sin(t*9+y*.028)*1.3+Math.cos(t*5-y*.12)*1.1:0
 const u=x*side+(w+fold)*Math.sin(t),v=z+(d+fold)*Math.cos(t)
 const depth=v*Math.cos(a)-u*Math.sin(a)
 ring.push([u*Math.cos(a)+v*Math.sin(a),y+depth*.09,depth])
 if(last&&i){
 const ps=[last[i-1],last[i],ring[i],ring[i-1]]
 const light=(30+13*Math.cos(t+a+.85)+fold*1.6+2*Math.cos(y*.18+t*4)+10*Math.pow(Math.abs(Math.sin(t+a)),12))*shade
 faces.push([ps.reduce((s,p)=>s+p[2],0),ps,'hsl('+(green?'163,46%,':'18,60%,')+light+'%)'])
 }
 }
 last=ring
 }
 }
 tube([[-74,0,25,20],[-68,0,47,24],[-56,0,65,28],[-25,0,62,35],[42,0,61,35],[67,0,67,36],[76,0,64,34],[80,0,66,35],[89,0,58,31]])
 tube([[88,0,59,32],[103,0,58,31]],1,.72)
 for(const s of [-1,1]){
 tube([[-63,54,10,12],[-56,61,18,20],[-44,65,23,25],[15,83,20,21],[55,94,21,21],[62,96,18,18],[71,98,21,21],[83,100,16,16]],s,.92)
 tube([[82,100,16,16],[99,104,13,14]],s,.62)
 }
 if(green)tube([[-111,0,28,23],[-76,0,27,22],[-69,0,34,24]])
 else{
 tube([[-126,0,1,1,-16],[-123,0,22,17,-16],[-114,0,37,28,-16],[-81,0,43,36,-17],[-61,0,34,28,-12]])
 tube([[-116,0,3,3,11],[-110,0,19,6,14],[-97,0,28,8,16],[-83,0,26,9,18],[-67,0,9,5,23]],1,.23)
 tube([[28,0,29,8,32],[62,0,47,10,32],[79,0,46,9,32]],1,.86)
 for(const s of [-1,1])tube([[-66,14,2,2,30],[-34,16,1.3,2,39],[-9+s*5,19,1.3,2,41]],s,2)
 }
 faces.sort((x,y)=>x[0]-y[0])
 for(const [,points,color] of faces){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y)
 c.closePath();c.fillStyle=c.strokeStyle=color;c.fill();c.stroke()
 }
 c.fillStyle=weave;c.fillRect(-180,-180,360,360)
}
window.frame=draw
const refresh=()=>draw(angle,$('product').selectedIndex===1)
let start
canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId)}
let pending=false
canvas.onpointermove=e=>{
 if(canvas.hasPointerCapture(e.pointerId)){angle+=(e.clientX-start)*.02;start=e.clientX;if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;refresh()})}}
}
$('rotate').onclick=()=>{angle+=Math.PI/4;refresh()}
$('product').addEventListener('change',refresh)
refresh()
})()
