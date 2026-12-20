// The same note travels from a temporary page through local storage and into an adjacent phone.
function storage8(a){
 const s=(t,d=.4)=>S((a-t)/d),wave=(t,d)=>Math.sin(P*cl((a-t)/d))
 const lost=s(1.84,.39),stored=s(3.86,.42),mobile=s(5.92,.82),sent=s(6.54,1.08),read=s(7.51,.31)
 const refresh=s(1.76,.56)+s(4.65,.56),visible=1-lost+stored
 const title=(t,u,v)=>title8(u,v,Math.max(0,a-t))
 if(a<3.59)title(0,'写下的笔记','存在哪儿？')
 else if(a<5.96)title(3.59,'只在这台电脑用','存到本机')
 else title(5.96,'换台设备也要看','云端同步')
 const pcX=520-210*mobile
 const pcY=914+94*mobile
 const pcZ=(.94+.06*B(a/.47))*(1-.385*mobile+.039*wave(1.45,.85))
 const bridge=s(6.1,.66)
 // Two curved runs show exactly where data goes; the page crosses the cloud before reaching the phone.
 if(bridge){
  fade(bridge,()=>{
   g.save()
   g.beginPath();g.moveTo(315,870);g.bezierCurveTo(315,581,813,611,813,851)
   g.setLineDash([13,22]);g.lineDashOffset=-a*112
   g.strokeStyle=blue;g.lineWidth=7;g.stroke();g.restore()
   at(548,690,0,.75+.25*bridge,()=>{
    shade(()=>{dot(-61,3,52,blue);dot(1,-26,76,blue);dot(73,4,50,blue);rect(-63,0,138,54,blue)})
    ln(0,8,0,-56,white,10);path([-26,-30,0,-57,26,-30],white,10)
   })
  })
 }
 // Aluminium laptop. The refresh arrow retains the same screen position before and after saving.
 at(pcX,pcY+80*(1-E(a/.47)),0,pcZ,()=>{
  shade(()=>rect(-377,-248,754,492,ink,30),46,35,'#0d224341')
  rect(-376,-247,752,490,grad(-376,-240,334,231,'#526078','#0d1d31','#111727'),30)
  dot(0,-235,5,'#7e8a9e')
  rect(-357,-221,714,427,white,14)
  ln(-357,-97,357,-97,line,3)
  L('我的笔记',-309,-157,59,ink,450)
  at(278,-157,refresh*T,.97,()=>{
   arc(0,0,34,-.51*P,1.19*P,blue,9)
   path([-26,-52,0,-34,-20,-13],blue,9)
  })
  clip(-350,-88,700,284,()=>{
   at(0,(stored-lost)*205,0,1,()=>{
    const value='周五交初稿'.slice(0,Math.ceil(5*cl((a-.54)/.57)))
    L(value,-305,4,83,ink,585)
    if(a<1.25&&a>.51)ln(-298+82*value.length,-38,-298+82*value.length,47,blue,5)
    if(stored>.1){
     tick(-277,126,stored,28,green)
     L(mobile>.65?'同步已开启':'已存到本机',-219,126,54,green,489)
    }else L('只显示在页面上',-301,126,52,gray)
   },visible)
   at(0,49+66*visible,0,1,()=>text('暂无笔记',0,0,78,red),1-visible)
   fade(wave(4.65,.35)*.88,()=>rect(-358,-96,716,307,white))
  })
  rect(-438,232,876,43,grad(0,232,0,273,'#bec7d2','#adb6c3','#52647b'),26)
  rect(-438,223,876,22,'#d5dce7',7);rect(-86,223,172,18,'#8b9aaf',9)
  for(const t of [1.78,4.67]){
   const grip=s(t-.56,.52)
   fade(s(t-.56,.15)-s(t+.14,.19),()=>{
    pointer(280+65*(1-grip),-157+260*(1-grip),wave(t-.09,.2),.91)
   })
   ring(278,-157,(a-t)/.45,blue,129)
  }
 })
 if(mobile){
  at(811+447*(1-mobile),989,.11*(1-mobile),1,()=>{
   shade(()=>rect(-152,-250,304,500,ink,47),32,22)
   rect(-141,-237,282,474,white,39)
   rect(-51,-223,102,27,ink,19)
   text('我的笔记',0,-116,47,blue,246)
   ln(-111,-62,111,-62,line,3)
   fade(read,()=>{
    text('周五交初稿',0,25,49,ink,248)
    tick(0,135,read,34,green)
   })
  })
 }
 if(sent>0&&sent<1){
  const u=sent
  at(315+498*u,860-220*Math.sin(P*u),.36*(u-.5),Math.min(1,5*u,6*(1-u)),()=>{
   shade(()=>rect(-48,-59,96,118,white,14,blue,4),16,8)
   for(let j=0;j<3;j++)ln(-25,-26+j*25,j===2?0:25,-26+j*25,blue,7)
  })
 }
 const prompts=[[0,'刷新一下试试',blue],[2,'没保存，刷新就没了',red],[3.83,'先保存，再刷新',blue],[4.95,'刷新后，笔记还在',green],[6,'同步这条笔记',blue],[7.58,'手机也能看到这条笔记',green]]
 const [t,msg,color]=prompts.findLast(([sec])=>a>=sec)
 const u=E((a-t)/.29)
 at(520,1341+39*(1-u),0,1,()=>{
  const w=msg.length*57+104
  rect(-w/2,-62,w,124,color===red?'#ffe4da':color===blue?pale:'#d5f6ec',24)
  text(msg,0,0,57,color,790)
 },u)
}

// Bevelled archive cartridges. Front, side and top are separate projected planes.
// A failed uncommitted change can be lifted away without removing either save.
function git8(a){
 const s=(t,d=.42)=>S((a-t)/d),wave=(t,d)=>Math.sin(P*cl((a-t)/d))
 const init=s(.60,.32),saved=s(1.88,.62),second=s(4.38,.5),bad=s(5.49,.25),undo=s(6.16,.46),restored=s(6.53,.22)
 const error=bad-undo
 const heads=[[0,'初始化 Git','存下第一版'],[3.12,'功能测通','再存一版'],[5.32,'改崩了？','退回上个存档'],[6.44,'回到存档 02','又能用了']]
 const [base,m1,m2]=heads.findLast(([t])=>a>=t)
 title8(m1,m2,a-base)
 function cartridge(j,x,y,scale,active){
  const failed=j===2
  const bright=failed?'#ff9f81':active?'#b3eaff':'#7ab3ff'
  const front=failed?['#ff734f','#e63c32','#b91a2a']:active?['#4067ff','#1446e0','#001f87']:['#294cae','#182d7d','#111b56']
  const roof=failed?['#ff9678','#ffa788','#ff674f']:['#61aaff','#b3e4ff','#3474ff']
  const side=failed?['#cc2c25','#721338']:['#103abb','#071252']
  at(x,y,-.035,scale,()=>{
   // Eight contact slots follow the top plane's perspective.
   at(-369,-69,0,1,()=>{
    g.transform(1,0,-1.02,.87,0,0)
    rect(0,-101,674,107,grad(163,-105,222,0,...roof),20,bright,3)
    rect(22,-83,632,65,'#12277e17',15,'#ffffff86',2)
    for(let i=0;i<8;i++)rect(184+i*40,-71,20,35,failed?'#ffddc7':'#effaff',4)
   })
   at(289,-47,0,1,()=>{
    g.transform(1,-.85,0,1,0,0)
    rect(-6,-18,126,144,grad(-6,-28,118,129,...side),15,bright,2)
    for(let i=0;i<4;i++)rect(26+i*21,25,10,72,'#09123e',5)
   })
   rect(-378,-75,690,159,grad(0,-75,0,82,...front),27,bright,3)
   rect(-360,-57,656,120,'#080f4c2a',16,'#c6e5ff4d',2)
   const beam=(a*1.04-j*.21)%1
   clip(-346,-59,628,118,()=>{
    const dx=965*beam-560
    path([dx,-63,dx+93,-63,dx+33,69,dx-60,69],'#ffffff0f',0,true)
   })
   ln(-211,-45,-211,45,'#ffffff57',3)
   text(failed?'×':'0'+(j+1),-285,1,76,white,114)
   const name=failed?'运行失败':j===1?'自动保存':saved>.5?'三份备忘':init>.5?'提交文档':'初始化 Git'
   L(name,-174,0,62,white,375)
   if(failed){
    dot(235,0,29,white);text('!',235,-2,42,red)
   }else if(j===1||saved>.4)tick(235,0,1,32,active?'#00c888':'#577dc6')
   else path([215,-17,232,0,215,17],white,8)
   ln(-336,74,258,74,active?'#5feaff':'#6b8cdd',5)
  })
 }
 // A single illuminated plinth makes the stack read as a physical object.
 const bob=5*Math.sin(a*3)
 const pad=g.createRadialGradient(0,0,13,0,0,437)
 pad.addColorStop(0,'#0a104bbf');pad.addColorStop(1,'#06104b00')
 at(517,1298,0,1,()=>{g.scale(1,.16);rect(-443,-443,886,886,pad)})
 const firstY=1180+48*(1-E(a/.42))+bob
 cartridge(0,507,firstY,1-.025*second,second<.5)
 if(second)cartridge(1,510+282*(1-second),983-226*(1-second)+bob,1-.06*(1-second),true)
 if(error)at(0,0,0,1,()=>{
  const jitter=wave(5.55,.46)*Math.sin(77*a)*15
  cartridge(2,515+jitter+771*undo,797-143*(1-bad)-117*undo+bob,.997,false)
 },error)
 // Three project documents accrete into the first saved version.
 ;['TODO.md','DECISIONS.md','README.md'].forEach((name,j)=>{
  const show=E((a-.04-.1*j)/.4),fly=S((a-1.73-.18*(2-j))/.55)
  if(show===0||fly===1)return
  const y=652+120*j
  at(504+265*(1-show),y+(1070-y)*fly,-.07*fly,1-.72*fly,()=>{
   panel(-346,-49,692,98,white,18,'#cbdeff')
   rect(-310,-30,49,60,blue,8)
   ln(-298,-11,-274,-11,white,4);ln(-298,4,-276,4,white,4)
   L(name,-220,0,51,ink,460)
   if(init)tick(288,0,init,27,green)
  },show*(1-fly))
 })
 // The working note comes back as a direct result of selecting save 02.
 const note=s(3.12,.35)-s(5.29,.24)+s(6.49,.27)
 if(note)at(510,693+46*(1-note),-.025*(1-note),1,()=>{
   panel(-367,-83,734,166,white,26,'#badeff')
   L('周五交初稿',-328,0,68,ink,366)
   R(restored>.47?'已恢复':'测试通过',322,0,49,green,228)
 },note)
 if(undo>0&&undo<1){
  for(let j=0;j<3;j++){
   const x=584-87*j-undo*65
   fade((1-.24*j)*Math.sin(P*undo),()=>path([x,730,x-46,774,x,818],blue,22))
  }
 }
 for(const [t,x,y] of [[.60,689,1182],[1.9,708,1182],[6.16,698,976]]){
  const v=s(t-.48,.47)
  fade(s(t-.47,.18)-s(t+.12,.21),()=>{
   pointer(x+157*(1-v),y+77*(1-v),wave(t-.075,.15),1.04)
  })
  ring(x,y,(a-t)/.45,blue,124)
 }
 const msg=a<2.37?'建立本地仓库':a<3.33?'文档已存档':a<4.72?'自动保存测试通过':a<5.49?'已提交自动保存功能':a<6.54?'点存档 02，撤回改动':'已回到可用版本'
 const c=a<5.49?ink:a<6.54?blue:green
 text(msg,511,1369,53,c,834)
}

// Keep each provider legible for a screenshot. The active outline rides the narration.
function host8(a){
 const s=(t,d=.45)=>S((a-t)/d)
 const remote=cue.cloud-cue.host
 if(a<4.43)title8('电脑坏了','代码怎么找回？',a)
 else title8('代码托管','选一家就够',a-4.43)
 const features=[
  ['码云 Gitee','中文教程多，新手优先','新手'],
  ['腾讯工蜂','微信扫码就能登录','省事'],
  ['云效 Codeup','私有库数量不限，容量有限','多项目']
 ]
 const timepoints=[4.52,remote-.14,remote+2.52,remote+5.46]
 function glyph(j,k){
  // A book, a scanner and stacked private repositories.
  const color=j===0?blue:ink
  rect(-74,-74,148,148,[blue,yellow,ink][j],32)
  if(j===0){
   path([-49,-39,-16,-39,0,-28,16,-39,49,-39,49,31,17,31,0,41,-16,31,-49,31],white,0,true)
   ln(0,-27,0,38,color,4)
   for(let i=0;i<3;i++)ln(13,-16+i*13,33,-16+i*13,color,4)
  }else if(j===1){
   for(let i=0;i<4;i++)at(0,0,i*P/2,1,()=>path([-45,-23,-45,-45,-23,-45],color,8))
   for(const [x,y] of [[-25,-24],[8,-24],[-25,9],[12,15]])rect(x,y,18,18,color,3)
   ln(-48,41*Math.sin(6*a)*k,48,41*Math.sin(6*a)*k,blue,6)
  }else{
   const d=k*3*Math.sin(6*a)
   for(let i=2;i>=0;i--){
    const y=-20+i*(22+d)
    path([-49,y,0,y-24,49,y,0,y+24],i?sky:white,0,true)
    path([-49,y,0,y+24,49,y],color,4)
   }
  }
 }
 for(let j=0;j<3;j++){
  const enter=E((a-.11-j*.18)/.55)
  const k=s(timepoints[j],.34)-s(timepoints[j+1],.34)
  const [name,desc,tag]=features[j]
  at(518,702+j*239+111*(1-enter),0,.98+.02*k,()=>{
   panel(-455,-107,910,214,white,26,line)
   fade(k,()=>{
    rect(-455,-107,910,214,'#113eff0e',26,blue,6)
    rect(-454,-63,9,126,blue,4)
   })
   at(-340,0,0,1,()=>glyph(j,k))
   L(name,-223,-43,65,ink,464)
   L(desc,-223,48,47,gray,639,650)
   const w=tag.length===2?146:177
   rect(417-w,-77,w,74,k>.42?blue:pale,37)
   text(tag,417-w/2,-42,42,k>.42?white:blue,w-28)
  },enter)
 }
 const flow=s(.28,.46)
 at(520,1375+49*(1-flow),0,1,()=>{
  if(a<4.52){
   const sent=s(1.84,.52),restore=s(3.19,.55),broken=s(2.65,.36)
   rect(-459,-64,918,125,white,23)
   text('旧电脑',-325,0,45,broken>.5?red:ink)
   if(broken)ln(-406,3,-406+162*broken,-3,red,5)
   if(sent)at(-14,0,0,1,()=>{
    ln(-205,0,-144,0,blue,6);path([-159,-16,-144,0,-159,16],blue,6)
    text(restore>.45?'远程仓库':'提前推送',4,0,48,blue)
   },sent)
   if(restore)at(311,0,0,1,()=>{
    ln(-174,0,-107,0,green,6);path([-123,-16,-107,0,-123,16],green,6)
    text('新电脑',8,0,48,green)
   },restore)
   return
  }
  const labels=[['新建私有库',-282],['关联',48],['推送',296]]
  labels.forEach(([str,x],j)=>{
   const on=s(remote+3.57+j*.39,.29)
   text(str,x,0,51,on>.5?blue:ink,296)
   if(on)rect(x-str.length*24,43,str.length*48*on,6,blue,3)
  })
  for(let x of [-79,172])at(x+5*Math.sin(a*4.6),0,0,1,()=>{
   ln(-30,0,30,0,blue,6);path([12,-18,31,0,12,18],blue,6)
  })
 },flow)
}
