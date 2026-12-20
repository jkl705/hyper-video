// Follow one prompt from the editor to a failed launch, then rewind to preparation.
function cover8(a){

 rail8('hook',a)
 const send=ramp(a,.82,.53),run=ramp(a,1.24,.69),fail=ramp(a,1.91,.24)
 const c=fail>.4?red:blue
 at(0,58,0,1,()=>{
 shade(()=>rect(682,120,331,149,white,24,fail>.4?red:null,3),33,13,'#153b9426')
 dot(716,158,7,c);L('项目状态',735,158,31,ink,210)
 L(fail>.4?'未保存':send>.5?'刷新中':'待开始',712,215,49,fail>.4?red:ink,252)
 rect(712,252,269,7,line,4)
 if(run)rect(712,252,269*run,7,c,4)
 })
 const zoom=ramp(a,1.76,.57)
 at(664,709-146*send,0,1-.21*send,()=>{
  bot(0,-185,1.1)
  text('用 AI 开新项目',0,-32,95,ink,732)
  text('怎么少返工？',0,90,102,blue,668)
  fade(1-send,()=>{
   ;['定需求','存版本','跑测试'].forEach((name,j)=>{
    const x=201*(j-1)
    rect(x-90,199,180,77,'#ffffffdc',14,line,2)
    text(name,x,237,39,ink,165,'center',700)
   })
  })
 })
 panel(291,1156,749,220,'#ffffffef',32)
 const press=Math.sin(P*ramp(a,.69,.25))
 L('＋',323,1310,46,gray);rect(385,1282,153,59,pale,15)
 text('上下文',461,1310,32,blue)
 fade(send,()=>L('给 Agent 发消息…',333,1226,46,'#8794ad',546,600))
 const x=329+121*send,y=1221-446*send
 at(x,y,0,1,()=>{
  if(send)rect(-30,-67,613,134,blue,30)
  L('帮我做个笔记工具',0,0,57+8*send,send?white:ink,555)
  if(!send)ln(467,-31,467,31,blue,4)
 })
 at(965,1307,0,1-.13*press,()=>{
  dot(0,0,46,send>.4?line:blue)
  ln(0,-18,0,18,white,6);path([-16,0,0,-18,16,0],white,6)
 })
 const move=ramp(a,.1,.62)
 fade(1-ramp(a,.91,.2),()=>pointer(968-92*(1-move),1324+94*(1-move),press,.94))
 ring(965,1307,(a-.83)/.36,blue,93)
 const entry=E((a-1.24)/.35)
 at(354,994+62*(1-entry),0,1,()=>{
  bot(0,0,.86,c)
  at(382,0,0,1+.07*zoom,()=>{
   panel(-292,-87,584,174,fail>.45?'#ffeae7':white,28,fail>.45?red:line)
   if(fail>.45){
    dot(-214,0,39,red);text('!',-214,-1,55,white)
    L('刷新后没了',-149,0,63,red,415,900)
   }else{
    arc(-214,0,29,a*11,a*11+4.5,blue,7)
    L('周五交初稿',-146,0,52,ink,405)
   }
  })
 },entry)
}
function promise8(a){
 const change=ramp(a,1.81,.46),test=ramp(a,2.24,.67),ok=ramp(a,2.95,.27)
 const show=E(a/.43)
 title8('开工前少返工','写完让 AI 查错',a)
 const off=1-show
 at(538+off*385,1003+off*131,-.055*off,.96+.04*show,()=>{
  panel(-467,-345,934,690,'#ffffffed',36)
  bot(-349,-229,1.19)
  L('我的笔记',-245,-231,66)
  ln(-407,-130,407,-130,line,3)
  const blank=ramp(a,2.23,.19)-ramp(a,2.60,.19)
  at(0,27*blank,0,1,()=>{
   L('周五交初稿',-392,4,95,ink,735,900)
  },1-blank)
  if(blank>0)fade(blank,()=>rect(-386,-19,499,46,line,23))
  at(305,-232,T*test,1,()=>{
   arc(0,0,39,-P*.3,1.55*P,blue,9);path([-3,-60,21,-37,-7,-19],blue,7)
  },change)
  const press=ramp(a,1.14,.21)
  if(press>0)fade(press*(1-blank),()=>{
   tick(199,15,1,25)
   L('已保存',240,12,42,green,154)
  })
  clip(-420,120,840,188,()=>{
   at(-903*change,206,0,1,()=>{
    rect(-411,-75,822,150,pale,24)
    L('第一版先做自动保存',-371,-2,58,ink,560)
    rect(226,-40,151,80,press>.5?blue:'#909eb4',45)
    dot(266+71*press,0,33,white)
   })
   at(903*(1-change),206,0,1,()=>{
    rect(-411,-75,822,150,ok>.5?'#d6f7ea':pale,24)
    if(ok>.5)tick(-325,0,ok,43)
    else arc(-326,0,35,test*T*1.73,test*T*1.73+4.42,blue,9)
    L(ok>.5?'刷新后，笔记还在':'AI 正在刷新页面',-241,-2,62,ok>.5?green:blue,605)
   })
  })
  const enter=E((a-.46)/.67)
  ring(311,216,(a-1.18)/.47,blue,112)
  fade(ramp(a,.44,.27)-ramp(a,1.41,.27),()=>pointer(312+130*(1-enter),215+180*(1-enter),Math.sin(P*press),.98))
 })
}
function folder8(a){
 const move=ramp(a,.71,.53),focus=ramp(a,1.19,.51),type=cl((a-1.82)/.82),done=ramp(a,3.36,.37)
 const pull=ramp(a,3.54,.68)
 const intro=E(a/.38)
 title8('建个空文件夹','用英文命名',a)
 function folderIcon(x,y,z,color=blue){
  at(x,y,0,z,()=>{
   rect(-78,-59,67,41,color,9)
   rect(-78,-41,156,98,color,11)
   rect(-68,-26,136,65,white,6)
   g.transform(1,0,-.13,1,0,0)
   rect(-70,-15,154,83,color===blue?grad(-70,-15,-70,67,'#648cff',blue):'#99a7bc',11)
  })
 }
 // A single file browser zooms into the rename field and pulls out to show separation.
 const k=focus-pull
 clip(23,572,1022,879,()=>at(534+126*(1-intro)-378*k,995-65*k-64*(1-intro),0,.98+.82*k+.02*intro,()=>{
  panel(-472,-371,944,742)
  rect(-469,-367,938,132,'#f9fbff',22)
  ln(-471,-234,471,-234,line,3)
  path([-410,-304,-425,-288,-410,-272],ink,6)
  L('我的项目',-357,-294,48,ink)
  at(244,-298,0,1-.07*Math.sin(P*move),()=>{
   rect(-164,-44,328,92,blue,18)
   text('＋ 新建文件夹',0,2,43,white,285)
  })
  const left=1-.88*k
  fade(left,()=>{
   folderIcon(-231,-19,1.72,'#8592a9')
   text('旧项目',-231,170,55,gray)
   text('28 个文件',-231,260,42,gray,365,'center',600)
  })
  ln(-28,-140,-28,294,line,3)
  at(204,0,0,1,()=>{
   if(move<1)fade(1-move,()=>{
    g.save();g.setLineDash([12,14]);rect(-179,-139,361,415,null,20,line,4);g.restore()
    ln(-38,68,38,68,line,11);ln(0,30,0,106,line,11)
   })
   if(move>0)at(0,157*(1-move),0,.65+.35*move,()=>{
    folderIcon(0,-19,1.72)
    fade(1-done,()=>rect(-196,118,392,104,white,14,blue,4))
    const name='my-notes'.slice(0,Math.ceil(type*8))
    text(name,0,166,54,blue,345,'center',800)
    if(done<.5)ln(name.length?g.measureText(name).width/2+8:-161,138,name.length?g.measureText(name).width/2+8:-161,198,blue,4)
    if(done>0)at(0,260,0,1,()=>{
     tick(-106,0,done,27);L('0 个文件',-61,0,45,green,214)
    },done)
   },move)
  })
  if(pull>0)fade(pull,()=>tick(351,-103,pull,46))
  const arrive=E((a-.08)/.67)
  fade(intro*(1-focus),()=>pointer(291+128*(1-arrive),-281+563*(1-arrive),Math.sin(move*P),.87))
  ring(292,-284,(a-.74)/.47,blue,135)
 },intro))
 if(pull>0){
  at(525,1368+50*(1-pull),0,1,()=>{
   rect(-321,-56,642,112,yellow,3)
   text('单独存放，不怕误改',0,0,58,ink,592)
  },pull)
 }
}
