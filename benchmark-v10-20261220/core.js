// Animated editorial canvas. Every motion is a pure function of the narration clock.
const {duration:D,cues:C}=score,canvas=document.querySelector('canvas'),W=1080,H=1920
const nested=window.parent!==window && !!window.frameElement?.closest('#frame')
const scalePx=nested?.75:1
canvas.width=W*scalePx;canvas.height=H*scalePx
function filmContext(el){
 const ctx=el.getContext('2d',{alpha:false,willReadFrequently:nested})
 ctx.scale(scalePx,scalePx)
 return ctx
}
let g=filmContext(canvas)
const P=Math.PI,T=P*2,cl=x=>Math.min(1,Math.max(x,0)),S=x=>cl(x)**2*(3-2*cl(x)),E=x=>1-(1-cl(x))**4,B=x=>1+2.42*(cl(x)-1)**3+1.42*(cl(x)-1)**2
const ink='#0a1326',blue='#083aff',cobalt='#0028cc',red='#ee4136',gray='#637185',white='#fff',milk=white,sky='#a4c7ff',yellow='#ffe34a',line='#ccd5e1',pale='#e5edff',green='#059c70'
const family='"Noto Sans SC","Microsoft YaHei","PingFang SC",sans-serif'
let last=0,time=0
const at=(x,y,rot,z,fn,a=1)=>{if(a<=0||!z)return;g.save();g.globalAlpha*=cl(a);g.translate(x,y);g.rotate(rot);g.scale(z,z);fn();g.restore()}
const fade=(a,f)=>at(0,0,0,1,f,a)
function rect(x,y,w,h,col,r=0,edge=null,l=2){g.beginPath();g.roundRect(x,y,w,h,r);if(col){g.fillStyle=col;g.fill()}if(edge){g.lineWidth=l;g.strokeStyle=edge;g.stroke()}}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()}
function path(points,col,w=4,fill=false){g.beginPath();for(let i=0;i<points.length;i+=2)g[i?'lineTo':'moveTo'](points[i],points[i+1]);g.lineJoin=g.lineCap='round'
 if(fill){g.closePath();g.fillStyle=col;g.fill()}else{g.strokeStyle=col;g.lineWidth=w;g.stroke()}}
function ln(x,y,X,Y,c=ink,w=3){path([x,y,X,Y],c,w)}
function arc(x,y,r,start,end,col,w=4){g.beginPath();g.arc(x,y,r,start,end);g.lineWidth=w;g.strokeStyle=col;g.stroke()}
function grad(x,y,X,Y,...cols){let a=g.createLinearGradient(x,y,X,Y);cols.forEach((v,i)=>a.addColorStop(i/(cols.length-1),v));return a}
function shade(draw,b=30,dy=21,col='#24203338'){g.save();g.shadowBlur=nested?Math.min(6,b*.36):b;g.shadowOffsetY=dy*scalePx;g.shadowOffsetX=-dy*.32*scalePx;g.shadowColor=col;draw();g.restore()}
function text(s,x,y,size,color=ink,max=850,align='center',weight=900,font=family){
 g.font=weight+' '+size+'px '+font+',sans-serif';g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y+(font===family?size*.014:0),max)
}
const mid=(str,y,sz,col,max)=>text(str,510,y,sz,col,max)
function mono(str,x,y,sz=40,col=ink,align='left',max=865){text(str,x,y,sz,col,max,align,700,'Consolas,"Microsoft YaHei"')}
function clip(x,y,w,h,fn){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()}
function burst(x,y,p,col=blue,n=21,r=360){if(p<=0||p>=1)return
 for(let j=0;j<n;j++){let a=j*2.399+1,rad=r*(.45+.65*Math.cos(j)**2)*E(p)
 at(x+Math.sin(a)*rad,y+Math.cos(a)*rad+p*p*95,j+p*5,1-p,()=>rect(-5,-17,10,38,j%3?col:ink,2))}
}
function ring(x,y,p,c=blue,r=590){if(p<=0||p>=1)return;fade(1-p,()=>arc(x,y,r*E(p),0,T,c,16*(1-p)+1))}
function check(x,y,p,col=blue,z=1){if(p<=0)return
 at(x,y,0,z,()=>{let t=cl(p*3);ln(-26,0,-26+23*t,19*t,col,12);if(p>1/3)ln(-3,19,-3+43*cl((p-.33)*1.5),19-52*cl((p-.33)*1.5),col,12)})}
function cursor(x,y,p=0){at(x,y,-.22,1-p*.23,()=>{shade(()=>path([0,0,5,105,30,78,51,125,75,113,53,69,98,66],ink,1,true),10,8)
path([12,19,15,82,33,61,56,111,62,106,39,61,71,57],milk,2,true)})}
const cue=Object.fromEntries(C.map(({scene,start})=>[scene,start]))
const L=(s,x,y,size=52,c=ink,max=880,weight=800)=>text(s,x,y,size,c,max,'left',weight)
const R=(s,x,y,size=46,c=gray,max=580,weight=700)=>text(s,x,y,size,c,max,'right',weight)
const ramp=(a,t=0,d=.45)=>S((a-t)/d)
function panel(x,y,w,h,col=white,r=24,stroke=line){
 shade(()=>rect(x,y,w,h,col,r),25,14,'#15306714')
 if(stroke)rect(x,y,w,h,null,r,stroke,2.5)
}
function tick(x,y,p=1,r=34,c=green){
 if(p<=0)return
 dot(x,y,r,c);check(x-r*.09,y+r*.07,p,white,r/47)
}
function pointer(x,y,press=0,z=1){
 at(x,y,-.23,z*(1-press*.19),()=>shade(()=>{
  path([0,0,6,88,28,69,49,110,69,100,47,60,85,56],ink,0,true)
  path([0,0,6,88,28,69,49,110,69,100,47,60,85,56,0,0],white,5)
 },10,8,'#0e1d3538'))
}
function bot(x,y,z=1,c=blue){
 at(x,y,-.12,z,()=>{
  rect(-48,-48,96,96,c,33)
  for(const d of [-1,1])rect(d*14-6,-18,12,36,c===yellow?ink:white,6)
 })
}
function title8(upper,lower,a,dark=false){
 const show=(s,y,c,k)=>{
  const u=E((a+.12-k*.07)/.53)
  clip(44,y-72,970,136,()=>at(61,y+118*(1-u),0,1,()=>L(s,0,0,110,c,898,900),cl(u*1.6)))
 }
 show(upper,368,dark?white:ink,0);show(lower,492,dark?yellow:blue,1)
}
