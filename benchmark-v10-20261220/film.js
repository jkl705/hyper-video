// Master edit. Every cue, focus pull, pointer and caption follows the WAV clock.
const scenes=[
 ['hook',cover8,'',0],['intro',promise8,'今天学什么',0],
 ['folder',folder8,'项目目录',1],['mess',chat8,'需求访谈',2],
 ['lost',docs8,'项目文档',3],['empty',storage8,'数据存储',4],
 ['git',git8,'版本管理',5],['host',host8,'远程仓库',5],
 ['purple',badUI8,'界面设计',6],['web',sites8,'设计参考',6],['wipe',polish8,'界面检查',6],
 ['go',ready8,'确认开工',6],['unit',tests8,'功能自测',7],
 ['recap',recap8,'收藏备用',8]
].map(([key,fn,tag,n])=>[cue[key],fn,tag,n,key])
// Phrase onset in each recording. Asterisks mark one emphasized phrase.
const phrases={
 hook:[[0,'让 AI 做*笔记软件*'],[1.31,'一刷新'],[1.98,'*笔记没了？*']],
 intro:[[0,'做项目前'],[.75,'怎么让 AI *少做无用功*？'],[2.36,'写完，怎么让它*自己查错*？']],
 folder:[[0,'第一步'],[.49,'新建英文名的*空文件夹*'],[2.35,'减少*路径兼容*问题'],[3.53,'也避免*误改旧文件*']],
 mess:[[0,'第二步'],[.58,'你只说，做个*笔记软件*'],[2.14,'结果*登录、分享*都做好了'],[3.97,'一刷新'],[4.65,'*笔记还是没了*']],
 ask:[[0,'我用 *Grill Me*'],[1.04,'让 AI *反过来问我*'],[2.36,'你想不到的问题'],[3.42,'它会*顺着你的回答*接着问']],
 pick:[[0,'比如我选*自己用*'],[1.32,'它追问，出门了'],[2.37,'要在*手机上接着写*吗？']],
 fork:[[0,'要，就得考虑*同步*'],[1.39,'我只在*这台电脑*写'],[2.72,'它推荐先做*本机自动保存*']],
 scope:[[0,'开工前*多问这一句*'],[1.43,'登录、分享、云同步'],[2.92,'第一版*全省了*']],
 lost:[[0,'第三步'],[.52,'别让决定埋在*聊天记录*里'],[2.39,'换个对话'],[3.12,'AI 又要*从头问*']],
 todo:[[0,'*三份文档*就能接上'],[1.23,'看 *TODO*'],[1.96,'哪项没做，一眼就知道']],
 decision:[[0,'*DECISIONS* 写清为什么选本机'],[2.05,'免得下次又给你加上*云同步*']],
 readme:[[0,'启动和打包命令放进 *README*'],[1.85,'不用再翻聊天记录']],
 empty:[[0,'第四步'],[.49,'写代码前定好*数据存哪儿*'],[2.38,'省得一刷新*全没了*']],
 data:[[0,'只在自己电脑用'],[1.07,'可以存在*本机*'],[2.05,'换台设备也要看'],[3.22,'就考虑*云端同步*']],
 git:[[0,'第五步，初始化 *Git*'],[1.45,'先把三份备忘*存第一版*']],
 rewind:[[0,'以后每测通一个功能'],[1.47,'就*提交一次*'],[2.28,'改崩了'],[2.83,'就退回*上一个存档*']],
 host:[[0,'只存电脑里'],[.93,'*硬盘坏了*怎么办？'],[2.12,'推到*远程仓库*'],[3.23,'换台电脑还能*拉回来*'],[4.72,'新手选*码云*，中文教程多']],
 cloud:[[0,'腾讯工蜂能*微信扫码*登录'],[1.88,'私有项目多'],[2.73,'选*云效 Codeup*'],[3.88,'库数不限，*容量有限*']],
 purple:[[0,'第六步'],[.54,'三个按钮*一样抢眼*'],[1.88,'想写个笔记，还得找半天'],[3.55,'先给 AI 看个*参考*']],
 web:[[0,'做网站看 *StyleKit* 选风格'],[1.77,'*Superdesign* 找布局']],
 app:[[0,'做 App 看 *UI Notes* 的真实截图'],[2.16,'*Sleek* 的整套模板']],
 wipe:[[0,'再让 *UI UX Pro Max*'],[1.86,'检查主按钮'],[2.74,'现在你一眼就知道'],[3.93,'*点哪儿写笔记*']],
 go:[[0,'六项备齐'],[.78,'*存好这一版*'],[1.78,'现在才真正*开始写代码*']],
 unit:[[0,'*第七步*'],[.53,'每写完一个功能'],[1.67,'就让 AI 补上*单元测试*'],[3.25,'比如*自动保存*'],[4.19,'内容没变'],[4.85,'就不该*重复写入*']],
 suite:[[0,'*单测都过了*'],[.95,'一刷新'],[1.51,'*周五*又变回了*周四*！'],[2.98,'所以还得让 AI'],[3.98,'自动跑*完整测试*'],[5.36,'*修好重跑*，再报结果']],
 recap:[[0,'这*七步*'],[.59,'开工前帮你少做*没用的功能*'],[2.74,'每次改完，让 AI *自测*'],[4.24,'别把*查错*的活留给自己']]
}
function subs8(t){
 const c=C.findLast(c=>c.start<=t),a=t-c.start
 let pair=phrases[c.scene].findLast(([s])=>s<=a)
 if(a>c.spoken+.14&&c.scene!=='recap')return
 if(a>c.spoken+.14)pair=[c.spoken+.14,'开工和自测指令见*置顶评论*']
 const parts=pair[1].split('*')
 const size=parts.join('').length>13?48:56
 g.save();g.font='800 '+size+'px '+family
 const widths=parts.map(s=>g.measureText(s).width),w=widths.reduce((x,y)=>x+y)
 const width=Math.min(716,w),z=width/w,boxw=width+76
 const u=E((a-pair[0])/.145)
 g.translate(510,1368+7*(1-u))
 shade(()=>rect(-boxw/2,-57,boxw,114,'#101b3bf7',22,'#ffffff50',2),28,13,'#0a164a40')
 g.scale(z,1)
 let x=-w/2
 parts.forEach((s,j)=>{
  L(s,x,-2,size,j%2===1?(c.scene==='git'||c.scene==='hook'||c.scene==='recap'?yellow:'#a8bcff'):white,2000,800)
  x+=widths[j]
 })
 g.restore()
}
const paintCache=new Map()
function wash8(kind){
 if(!paintCache.has(kind)){
  const bg=document.createElement('canvas')
  bg.width=canvas.width;bg.height=canvas.height
  const front=g
  g=filmContext(bg)
  {
   rect(0,0,W,H,grad(0,0,W,H,'#edf2f8','#e8eff5','#f2f5f9'))
   if(kind==='light'){
    for(let x=18;x<W;x+=42)for(let y=20;y<H;y+=42)dot(x,y,1.8,'#20345729')
   }else{
    for(const [x,y,r] of [[797,810,631],[278,1443,527]]){
     let cloud=g.createRadialGradient(x,y,25,x,y,r)
     cloud.addColorStop(0,'#1e55ff40');cloud.addColorStop(1,'#7c9bff00')
     rect(0,0,W,H,cloud)
    }
   }
  }
  g=front;paintCache.set(kind,bg)
 }
 g.drawImage(paintCache.get(kind),0,0,W,H)
}
function backdrop8(key,t){
 const kind=['intro','recap','go','unit','lost'].includes(key)?'mist':'light'
 wash8(kind)
 if(kind==='light')return
 for(let j=0;j<35;j++){
  const x=(j*501.23+65+19*Math.cos(j+1.2*t))%1075
  const y=(j*157.5+3570-t*(21+j%4*7)+1920*3)%1920
  dot(x,y,1+j%3,'#295bf261')
 }
}
function banner8(i,t){
 const [start,fn,tag,n,key]=scenes[i]
 if(i===0)return
 const a=t-start,tone=blue,b=E((a+.19)/.45)
 const value=n===0?'新项目':n===8?'可收藏':'0'+n
 const label=n===0?'操作预览':n===8?'项目清单':'项目流程'
 if(key!=='mess')at(64,228+24*(1-b),0,1,()=>{
  ln(0,0,66,0,tone,5);L(key==='go'&&a>2.28?'开始开发':tag,91,0,46,tone,524,800)
 },b)
 at(707,173,0,.86,()=>{
  shade(()=>rect(0,0,341,151,'#ffffffec',27),42,16,'#214af51c')
  dot(31,40,7,blue);L(label,51,39,35,ink,269,700)
  if(n<=7&&n>0){
   L(value,21,98,67,ink,100,900);L('/ 07',132,102,40,gray,121,700)
  }else L(value,27,96,47,blue,270,900)
  const progress=n===0?ramp(a,0,3):n===8?1:key==='go'?6/7:(n-1+b)/7
  rect(24,131,292,8,line,5)
  if(progress>0)rect(24,131,292*progress,8,n>7||t>cue.recap-1.56?green:blue,5)
 })
}

// A continuous wipe leads into and out of the version stack.
const buffers=[]
function buffer8(index,f=1){
 if(!buffers[index]){
  const el=document.createElement('canvas')
  el.width=Math.round(canvas.width*f);el.height=Math.round(canvas.height*f)
  buffers[index]=filmContext(el)
 }
 return buffers[index]
}
function take8(i,t){
 const [start,fn,tag,n,key]=scenes[i],a=Math.max(0,t-start)
 backdrop8(key,t)
 const drift=key==='go'||key==='unit'||key==='recap'||key==='hook'?0:Math.sin(Math.min(P,a*.66))*.013
 const paint=()=>at(522,910,0,1+drift,()=>{g.translate(-522,-910);fn(a)})
 // Only the artwork is inset. Background fills the vertical screen.
 at(84,160,0,.78,()=>{
 if(key==='mess')workspace8(key,a,paint)
 else paint()
 banner8(i,t)
 })
}
function snap8(i,t,index){
 const front=g
 g=buffer8(index)
 try{take8(i,t);return g.canvas}finally{g=front}
}
function depth8(img,amount){
 if(amount<.04)return img
 const layer=buffer8(2),k=1+amount*9
 const w=Math.round(canvas.width/k),h=Math.round(canvas.height/k)
 layer.save();layer.resetTransform();layer.imageSmoothingQuality='high';layer.drawImage(img,0,0,w,h);layer.restore()
 const v=buffer8(3)
 v.save();v.resetTransform();v.imageSmoothingQuality='medium';v.drawImage(layer.canvas,0,0,w,h,0,0,canvas.width,canvas.height);v.restore()
 return v.canvas
}
function camera8(frame,z=1,x=0,y=0,r=0,alpha=1){
 at(540+x,960+y,r,z,()=>g.drawImage(frame,-540,-960,W,H),alpha)
}
function crosscut8(i,t,q){
 const before=snap8(i-1,t,0),after=snap8(i,t,1)
 const u=S(q),bump=Math.sin(P*q),key=scenes[i][4]
 if(['git','host','intro'].includes(key)){
  const fall=key==='host',sign=fall?-1:1
  const h=-280+u*2480,edge=fall?h:H-h
  camera8(before,1+u*.044,0,-29*u*sign)
  g.save()
  g.beginPath()
  g.moveTo(-70,edge+43*bump)
  g.lineTo(1150,edge-43*bump)
  g.lineTo(1150,fall?-310:2320);g.lineTo(-100,fall?-310:2320);g.closePath()
  g.clip()
  camera8(after,1+.04*(1-u),0,27*(1-u)*sign)
  fade(bump,()=>rect(0,edge-123,W,291,grad(0,edge-123,0,edge+168,'#238bff00','#c2e6ffb9','#88b4ff00')))
  g.restore()
 }else if(['mess','empty','web','go'].includes(key)){
  const s=key==='empty'?-1:1
  wash8('light')
  camera8(before,1-.087*bump,-u*W*s,82*bump,bump*.041*s)
  camera8(after,1+.12*bump,(1-u)*W*s,-62*bump,-.045*bump*s)
  at((s>0?1-u:u)*W,950,-.038*s*bump,1,()=>{
   rect(-36*bump,-980,72*bump,1980,blue)
   rect(43*bump,-980,16*bump,1980,white)
  })
 }else{
  const blend=S((q-.26)/.48)
  wash8(key==='recap'?'mist':'light')
  if(blend<1)camera8(depth8(before,bump*bump),1+u*.065,0,-44*u)
  if(blend>0)camera8(depth8(after,bump*bump),1+.065*(1-u),0,44*(1-u),0,blend)
 }
}
function render(t){
 time=Math.min(t,cue.recap+4.2)
 const i=scenes.findLastIndex(([s])=>s<=time)
 const cut=i>0&&time-scenes[i][0]<.39?i:i+1
 const key=scenes[cut]?.[4]
 const half=['git','host','intro'].includes(key)?.388:['mess','empty','web','go'].includes(key)?.294:.31
 if(key!=='unit'&&cut<scenes.length&&Math.abs(time-scenes[cut][0])<half)crosscut8(cut,time,.5+(time-scenes[cut][0])/(2*half))
 else take8(i,time)
 subs8(t)
}
window.seek=t=>{
 if(!Number.isFinite(Number(t)))return
 last=Math.max(0,Math.min(D,Number(t)))
 if(window.previewReady)render(last)
}
window.__timelines={main:{duration:()=>D,totalDuration:()=>D,seek:window.seek,pause(){return this},play(){return this},time(t){if(t!=null)window.seek(t);return this}}}
document.fonts.ready.then(()=>{
 render(last);window.previewReady=true;parent.postMessage('ready','*')
})
