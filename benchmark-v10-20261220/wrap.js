// Each of the three files grows out of the same directory, with its own worked example.
function docs8(a){
 const names=['TODO.md','DECISIONS.md','README.md']
 const label=['记进度','记理由','记启动方法']
 const open=[cue.todo,cue.decision,cue.readme].map(t=>t-cue.lost)
 const k=open.map(t=>ramp(a,t-.32,.61))
 const show=ramp(a,1.44,.52)*(1-ramp(a,open[0]-.61,.37))
 const selected=k.map((v,i)=>v-(k[i+1]||0))
 if(k[0]<1){
  at(0,-74*k[0],0,1,()=>title8('换个对话','还得重讲？',a),cl(1-2*k[0]))
 }
 if(k[0]>0){
  const idx=open.findLastIndex(t=>a>=t-.04)
  const i=Math.max(0,idx)
  const b=a-open[i]+.26
  at(0,70*(1-k[0]),0,1,()=>{
   title8(['进度账本','决策备忘','启动说明'][i],['还差哪一步？','记住选择理由','不翻聊天记录'][i],b)
  },cl(2*k[0]-1))
 }
 if(show>0)at(0,68*(1-show),0,1,()=>{
  panel(65,1145,933,212,ink,30,ink)
  bot(181,1251,.96)
  L('新对话又问',271,1204,51,white,673)
  L('要做云同步吗？',271,1294,58,yellow,683)
 },show)
 for(let j=0;j<3;j++){
  const active=selected[j],b=a-open[j],enter=E((a-.075-j*.232)/.54)
  const y=637+j*187-52*show-51*k[0]-34*j*k[0]+397*selected.slice(0,j).reduce((s,v)=>s+v,0)
  const x=62+13*Math.sin(P*active)+850*(1-enter)
  at(x,y,0,1,()=>{
   const h=147+392*active
   panel(0,0,936,h,white,25,active>.12?blue:line)
   fade(active,()=>{rect(0,0,936,141,blue,24);rect(0,83,936,58,blue)})
   const c=active>.5?white:blue
   at(78,73,0,1,()=>{
    path([-32,-41,9,-41,32,-17,32,41,-32,41],c,0,true)
    path([9,-41,9,-17,32,-17],sky,0,true)
    for(let i=0;i<3;i++)ln(-17,-5+13*i,16-(i===2?11:0),-5+13*i,active>.5?blue:white,4)
   })
   L(names[j],142,69,60,active>.5?white:ink,487,900)
   R(label[j],896,70,46,c,233,750)
   if(active>0)clip(0,141,934,h-143,()=>{
    if(j===0){
     ;['确定使用场景','定好本机保存','实现自动保存'].forEach((s,n)=>{
      const done=n===2?0:ramp(b,.31+.72*n,.24),Y=216+117*n
      rect(66,Y-31,62,62,done?blue:white,12,done?blue:line,4)
      check(95,Y+1,done,white,.67)
      L(s,174,Y,57,done?gray:ink,615)
      if(done)ln(165,Y+5,165+done*(s.length*59+24),Y,ink,5)
     })
     const d=ramp(b,.39,.59)
     fade(1-ramp(b,1.46,.36),()=>pointer(103+230*(1-d),337-99*(1-d),Math.sin(P*ramp(b,.96,.28)),.83))
     ring(98,330,(b-1.02)/.42,blue,97)
    }else if(j===1){
     L('决定',61,251,47,gray);L('暂不做云同步',217,247,62)
     ln(62,335,863,335,line,3)
     const high=E((b-.58)/.6)
     if(high)rect(210,433,high*516,43,yellow)
     L('理由',61,437,47,gray);L('只在这台电脑写',217,434,62,ink,646)
    }else{
     ;['启动','打包'].forEach((s,n)=>{
      const y=238+134*n,u=E((b-.07-n*.78)/.48)
      L(s,61,y,52,gray)
      rect(218,y-53,650,111,pale,17)
      if(u)clip(218,y-60,650*u,124,()=>mono(n?'npm run build':'npm run dev',259,y,55,blue,'left',574))
     })
     R('按项目实际命令填写',862,478,40,gray,575)
    }
   })
  },enter)
 }
}

function ready8(a){
 const start=ramp(a,1.89,.65),press=ramp(a,1.94,.29)
 at(0,-71*start,0,1,()=>title8('六项准备就绪','存好这一版',a),1-start)
 const names=['英文目录','第一版需求','项目文档','存储方案','Git 存档','界面风格']
 if(start<1)at(-1137*start,0,0,1,()=>{
  panel(64,635,936,534)
  names.forEach((s,j)=>{
   const x=141+438*(j%2),y=737+161*Math.floor(j/2),u=B((a-.23-.24*j)/.34)
   if(j>1)ln(x-28,y-82,x+356,y-82,line,3)
   L(s,x+57,y,51,ink,303)
   if(u>0)at(x,y,0,u,()=>tick(0,0,1,35,blue))
   else dot(x,y,29,line)
  })
 })
 if(start>0)development(a+cue.go-cue.unit,start)
 at(531,1320+185*start,0,1-.06*Math.sin(press*P),()=>{
  rect(-463,-86,926,172,blue,25)
  text('存好版本，确认开工',-25,0,67,white,718)
  path([351,-25,381,0,351,25],white,10)
 },1-start)
 const move=E((a-1.19)/.7)
 fade(ramp(a,1.11,.19)-ramp(a,2.22,.27),()=>pointer(822+249*(1-move),1341+250*(1-move),Math.sin(press*P)))
 ring(829,1347,(a-1.97)/.49,white,139)
}

// Keep one active task on screen from implementation through the last run.
function development(a,enter=1){
 const all=cue.suite-cue.unit, fix=cue.recap-cue.unit-1.67
 const step=ramp(a,-.18,.56)+ramp(a,all-.26,.57)
 const passed=ramp(a,fix,.24),done=ramp(a,-.96,.42)
 at(0,101*(1-enter),0,1,()=>{
  title8('自动保存',a<0?'写进笔记工具':a<all?'补上单元测试':a<all+1.28?'刷新再检查':a<all+3.4?'怎么变回周四了？':a<all+4.94?'全套测试抓到错':a<fix?'修好后重跑':'测试全部通过',1)
  const labels=['写功能','单元测试','全套测试']
  rect(62,607,941,108,white,28,line,2)
  const travel=Math.abs(step-Math.round(step))*2
  rect(68+309*step,613,311,96,passed>.5?green:travel>.36?pale:blue,23)
  labels.forEach((name,j)=>{
   const x=223+309*j,on=Math.round(step)===j,ok=step>j+.5||passed>.5
   if(ok)tick(x-100,660,1,20,on?'#067959':green)
   text(name,x+(ok?21:0),659,45,on&&travel<=.36?white:ink,210)
  })
  const slide=ramp(a,-.39,.66)
  if(slide<1)at(-138*slide,0,0,1,()=>{
   panel(64,757,935,623,white,30)
   bot(167,857,.86)
   L('我的笔记',243,853,56)
   ln(120,941,941,941,line,3)
   const chars='周五交初稿'.slice(0,Math.ceil(5*cl((a+1.88)/.8)))
   L(chars,125,1055,81,ink,746)
   if(!done)ln(129+chars.length*81,1014,129+chars.length*81,1096,blue,5)
   rect(103,1181,857,144,done>.5?'#ddf8ef':pale,20)
   if(done)tick(182,1253,done,31)
   else arc(182,1253,27,a*9,a*9+4.7,blue,7)
   L(done>.5?'代码已写好，开始自测':'正在实现自动保存',245,1253,52,done>.5?green:blue,657)
  },1-slide)
  if(slide>0)at(56+144*(1-slide),184,0,.89,()=>testReport(a),slide)
 },enter)
}
function tests8(a){development(a)}
function testReport(a){
 const all=cue.suite-cue.unit, end=cue.recap-cue.unit
 const full=ramp(a,all-.26,.57),retry=all+4.94,fix=end-1.67
 const fail=ramp(a,all+1.28,.2)-ramp(a,retry,.25),pass=ramp(a,fix,.24)
 const t=[2.18,3.96,5.02],count=t.filter(t=>a>=t).length
 const q=a<retry?.8*cl((a-all)/1.28):cl((a-retry)/(fix-retry))
 const accent=pass>.5?green:fail>.45?red:blue
 const status=(x,y,u,c)=>{
  if(u>0)tick(x,y,u,32,c)
  else arc(x,y,27,a*8,a*8+P*1.46,c,7)
 }
 // Hold the report in place while individual tests collapse into one group.
 panel(64,621,935,778,white,32,pass>.5?green:fail>.5?red:line)
 const c=full>.5?accent:blue
 L(full>.5?'完整测试':'单元测试',118,720,54)
 R(full>.5?(pass>.5?'5 / 5':fail>.5?'4 / 5':a>retry?'重跑中':'运行中'):count+' / 3',930,710,78,c,401,900)
 rect(120,789,806,23,pale,14)
 const done=t.reduce((n,f)=>n+ramp(a,f,.28),0)/3
 const width=(1-full)*done+full*q
 if(width)rect(120,789,806*width,23,c,14)
 for(let j=0;j<3;j++){
  const y=910+119*j
  if(j)ln(120,y-60,918,y-60,line,2)
  const st=full>.5?(a<retry?all+.28+.40*j:retry+.19+.28*j):t[j]
  const bad=j===2&&full>.5&&fail>.5,ok=full>.5&&j===2?pass:ramp(a,st,.18)
  if(bad){dot(159,y,33,red);text('×',159,y-2,53,white)}
  else if(a<st-.73)arc(159,y,27,0,T,line,5)
  else status(159,y,ok,ok?green:blue)
  clip(206,y-54,721,109,()=>{
   L(['改动后触发保存','相同内容不重复写','空白不新建笔记'][j],227,y-138*full,53,ink,664)
   L(['单元测试','新建后刷新','修改后刷新'][j],227,y+138*(1-full),52,bad?red:ink,513)
   R(bad?'失败':ok?(j===0?'3 项通过':'通过'):'运行中',914,y+138*(1-full),43,bad?red:ok?green:blue,207)
  })
 }
 const detail=a<1.65?'AI 正在编写测试用例':pass>.52?'刷新后仍是周五，已通过':fail>.45?(a<all+3.45?'写入周五，刷新却是周四':'修改没保存，正在修复'):a>=retry?'已修复，正在重跑':a>=all?'周四改成周五，再刷新':count===3?'自动保存逻辑通过':a>3.4?'内容没变，不重复写入':'正在检查自动保存'
 rect(97,1231,867,132,pass>.52?'#dbf8eb':fail>.45?'#ffe6df':pale,23)
 bot(184,1297,.82,c)
 if(fail>.45&&a<all+3.45){
  L('写入',253,1294,43,ink)
  L('周五',367,1294,62,blue)
  path([532,1296,615,1296,598,1278,615,1296,598,1314],ink,6)
  L('读到',649,1294,43,ink)
  L('周四',757,1294,62,red)
 }else L(detail,260,1294,51,c,663)
}

function recap8(a){
 const items=[
  ['建目录','空目录，避免误改旧文件'],['聊需求','Grill Me 问出哪些能省'],['写文档','换对话，少解释一遍'],
  ['定存储','刷新后，笔记还在'],['存版本','改坏了，用 Git 退回去'],['做界面','一眼能找到新建按钮']
 ]
 L('用 AI 开新项目',60,349,88,ink,904,900)
 L('七步流程',57,454,99,blue,905,900)
 const reveal=ramp(a,2.12,.61)
 items.forEach(([s,b],j)=>{
  const inx=E((a-.04-j*.23)/.57),y=551+j*119
  at(62+97*(1-inx),y,0,1,()=>{
   panel(0,0,944,106,'#ffffffd9',20,'#ffffff86')
   g.font='900 65px '+family;g.strokeStyle=blue;g.lineWidth=2.8;g.textAlign='left';g.textBaseline='middle'
   g.strokeText('0'+(j+1),34,52)
   L(s,158,51,52,ink,184,900);L(b,374,53,44,blue,544,800)
  },inx)
 })
 at(62,1292+134*(1-reveal),0,1,()=>{
  rect(0,0,944,169,blue,26)
  L('07',35,80,66,white,104,900)
  L('每次改完，让 AI 自测',158,47,54,white,767,900)
  L('单元测试 → 全套测试 → 修复后重跑',158,113,43,white,759,700)
 },reveal)
}
