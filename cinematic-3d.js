(()=>{
const canvas=$('look'), ctx=canvas.getContext('2d')
let angle=-.35
function draw(a,green){
 angle=a
 const c=ctx
 c.setTransform(3,0,0,3,540,540)
 const bg=c.createRadialGradient(0,-25,5,0,0,229)
 bg.addColorStop(0,green?'#519584':'#915337')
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
 for(const [y,x,w,d,z=0] of rows){
 const ring=[]
 for(let i=0;i<=64;i++){
 const t=i*Math.PI/32, u=x*side+w*Math.sin(t),v=z+d*Math.cos(t)
 const depth=v*Math.cos(a)-u*Math.sin(a)
 ring.push([u*Math.cos(a)+v*Math.sin(a),y+depth*.09,depth])
 if(last&&i){
 const ps=[last[i-1],last[i],ring[i],ring[i-1]]
 const light=(32+14*Math.cos(t+a+.85)+3*Math.sin(t*12)+10*Math.pow(Math.abs(Math.sin(t+a)),12))*shade
 faces.push([ps.reduce((s,p)=>s+p[2],0),ps,'hsl('+(green?'163,46%,':'19,78%,')+light+'%)'])
 }
 }
 last=ring
 }
 }
 tube([[-74,0,25,20],[-63,0,65,28],[-25,0,62,35],[73,0,66,35],[89,0,58,31]])
 tube([[88,0,59,32],[103,0,58,31]],1,.72)
 for(const s of [-1,1]){
 tube([[-63,54,10,12],[-51,64,22,27],[15,83,20,21],[83,100,16,16]],s,.92)
 tube([[82,100,16,16],[99,104,13,14]],s,.62)
 }
 if(green)tube([[-111,0,28,23],[-76,0,27,22],[-69,0,34,24]])
 else{
 tube([[-126,0,9,9,-16],[-114,0,37,28,-16],[-81,0,43,36,-17],[-61,0,34,28,-12]])
 tube([[28,0,29,8,32],[62,0,47,10,32],[79,0,46,9,32]],1,.86)
 for(const s of [-1,1])tube([[-66,14,2,2,30],[-6,17,1.6,2,40]],s,2)
 }
 faces.sort((x,y)=>x[0]-y[0])
 for(const [,points,color] of faces){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y)
 c.closePath();c.fillStyle=c.strokeStyle=color;c.fill();c.stroke()
 }
}
window.frame=draw
const refresh=()=>draw(angle,$('product').selectedIndex===1)
let start
canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(canvas.hasPointerCapture(e.pointerId)){angle+=(e.clientX-start)*.02;start=e.clientX;refresh()}
}
$('rotate').onclick=()=>{angle+=Math.PI/4;refresh()}
$('product').addEventListener('change',refresh)
refresh()
})()
