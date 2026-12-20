// The same note and primary action survive the comparison and the return from the resource list.
function badUI8(a){noteDemo8(a,false)}
function polish8(a){noteDemo8(a*3.26/3.65,true)}
function noteDemo8(a,review){
 const u=(start,d)=>S((a-start)/d)
 const scan=review?u(.48,1.24):0
 const expand=review?u(2.03,.52):0
 const press=review?Math.sin(P*cl((a-3.14)/.29)):0
 const written=review?u(3.32,.42):0
 const zoom=review?u(1.77,.57)-u(3.36,.48):u(1.4,.6)
 const z=1+(review?.155:.077)*zoom
 const width=904,height=624,cx=width/2
 if(review)title8('UI UX Pro Max','突出主按钮',a)
 else title8('三个按钮','先点哪个？',a)
 function page(clean){
  const c=clean?ink:white
  if(!clean){
   rect(-200,-200,1400,1200,grad(0,0,900,620,'#7333e6','#aa59fe','#5912c1'))
   for(let j=0;j<18;j++){
    const x=28+(157*j)%856,y=33+(113*j)%556
    at(x,y+9*Math.sin(a*4+j),.15*Math.sin(j+a*4),.8+.42*Math.sin(a*6+j),()=>{
     path([0,-22,5,-5,19,0,5,5,0,22,-5,5,-19,0,-5,-5],'#ffeaff91',0,true)
    })
   }
  }else rect(-200,-200,1400,1200,white)
  const pad=64+(review?39:14)*zoom
  L('我的笔记',pad,93+zoom*12,56,c)
  ln(pad,156,width-pad,156,clean?line:'#ffffff80',3)
  at(-850*written,0,0,1,()=>{
   L('周五交初稿',pad,251,84,c,764)
   L('今天把提纲写完',pad,356,49,clean?gray:white,765,600)
  },1-written)
  if(written)at(850*(1-written),0,0,1,()=>{
   L('新笔记',pad,251,84,ink)
   ln(pad+2,322,pad+2,386,blue,5)
   L('开始输入内容',pad+21,356,47,gray,690,600)
  },written)
  if(!clean){
   for(let j=0;j<3;j++){
    const x=cx+264*(j-1)
    rect(x-118,445,236,121,'#ffffff28',66,white,4)
    text(['换肤','新建','分享'][j],x,505,53,white)
   }
  }else{
   const w=546+151*expand,h=82+53*expand
   at(cx,505,0,1-press*.053,()=>{
    rect(-w/2,-h/2,w,h,blue,17)
    text('＋ 新建笔记',0,-2,51+5*expand,white,565)
    fade(u(1.89,.16)-u(2.85,.32),()=>{
     g.setLineDash([10,7])
     rect(-w/2-13,-h/2-13,w+26,h+26,null,16,blue,3)
     g.setLineDash([])
     for(let dx of [-1,1])for(let dy of [-1,1]){
      dot(dx*(w/2+9),dy*(h/2+9),10,white)
      arc(dx*(w/2+9),dy*(h/2+9),10,0,T,blue,3)
     }
    })
   })
  }
 }
 const enter=E(a/.37)
 at(64+(1-enter)*183,599+(1-enter)*42,0,1,()=>{
  panel(0,0,width,height,white,33)
  g.save()
  g.beginPath();g.roundRect(0,0,width,height,33);g.clip()
  function drawView(clean){
   at(cx,394,0,z,()=>{g.translate(-cx,-394);page(clean)})
  }
  if(scan<1)drawView(false)
  if(scan>0)clip(0,0,width*scan,height,()=>drawView(true))
  g.restore()
  if(review){
   if(scan>0&&scan<1){
    const sx=width*scan,bump=cl(6*Math.min(scan,1-scan))
    shade(()=>rect(sx-4,-5,8,height+10,blue,4),17,0,'#0738ff70')
    at(sx,300,0,bump,()=>{
     dot(0,0,45,blue);arc(0,0,43,0,T,white,4)
     path([-6,-13,-20,0,-6,13],white,5);path([6,-13,20,0,6,13],white,5)
    })
   }
   const click=u(2.58,.61),exit=u(3.48,.39)
   const y=394+111*z
   ring(663,y,(a-3.26)/.52,blue,126)
   fade(click-exit,()=>pointer(832-169*click+109*exit,y+122*(1-click)+119*exit,press,.9))
  }else{
   // Move across the three equally prominent controls without selecting one.
   const point=u(1.02,.47),sweep=u(1.66,.41)+u(2.32,.4)-u(2.98,.41)
   const x=cx+(sweep-1)*264*z
   fade(point,()=>pointer(x+118*(1-point),394+111*z+24-39*Math.sin(P*sweep)+70*(1-point),0,.86))
  }
 },enter)
 const label=!review?'主按钮埋在换肤和分享之间':a<1.99?'只突出「新建笔记」':a<3.38?'加大按钮的点击区域':'点一下，新笔记就建好了'
 const confirmed=review&&a>=3.38
 if(confirmed)tick(156,1343,u(3.38,.25),32)
 if(!review||a<3.38)ln(75,1342,132,1342,blue,7)
 L(label,confirmed?217:161,1341,54,confirmed?green:blue,confirmed?749:796)
}

function sites8(a){
 const u=(s,d)=>S((a-s)/d),web=u(1.44,.49),app=u(3.09,.49),set=u(5.01,.57)
 const starts=[.16,1.65,3.34,5.3],names=['stylekit.top','superdesign.dev','uinotes.com','sleek.design']
 const uses=['选风格','找布局','看真实截图','找整套模板']
 const rows=[758,901,1170,1313]
 // Original mock interfaces illustrating a palette, a grid and a sequence of screens.
 function motif(j,x,y,w,h){
  g.save();g.translate(x,y);g.scale(w/100,h/100)
  rect(0,0,100,100,j===1?yellow:j===0?blue:ink,6)
  g.clip()
  if(j===0){
   for(let k=0;k<6;k++)dot(78+7*Math.sin(3*a),79,84-k*14,k%2?blue:white)
  }else if(j===1){
   for(let k=0;k<4;k++)at(49,50,k*P/4+.4*a,1,()=>rect(-9,-47,18,94,ink,10))
  }else{
   for(let j=0;j<6;j++)at(17*j,73-j*11,.42,1,()=>rect(-13,-44,15,124,sky,7))
  }
  g.restore()
 }
 function browser(){
  const fan=B(a/.57)*(1-web)
  fade(web,()=>{
   panel(-224,-135,448,276,white,17)
   ln(-224,-81,224,-81,line,2)
   for(let k=0;k<3;k++)dot(-196+22*k,-107,6,k?line:blue)
   rect(84,-114,104,14,blue,6)
  })
  for(let j of [-1,1,0]){
   const y=17*web+25*fan*Math.abs(j)
   const x=j*(122*fan+145*web)
   at(x,y,j*.23*fan,1-.24*web,()=>{
    shade(()=>rect(-90,-124,180,248,white,17,line,2),16,9,'#12295226')
    motif(j+1,-77,-110,154,144)
    rect(-76,55,112-j*26,16,ink,8)
    rect(-76,85,129,11,line,6)
   })
  }
 }
 function phone(j){
  rect(-75,-142,150,284,ink,24)
  g.save()
  rect(-68,-135,136,270,white,19);g.clip()
  const dy=j===0?-132*u(3.73,.93):0
  at(0,dy,0,1,()=>{
   for(let k=0;k<3;k++){
    const y=-107+132*k
    motif((j+k+1)%3,-56,y,112,81)
    rect(-55,y+91,74,10,ink,4)
    rect(-55,y+109,101,7,line,4)
   }
  })
  rect(-84,-135,168,21,white)
  rect(-24,-131,48,11,ink,8)
  rect(-72,90,144,44,white)
  rect(-56,93,112,27,j<0?ink:blue,13)
  g.restore()
 }
 // Keep the domains still as the upper demonstration changes.
 clip(40,266,999,334,()=>{
  const enter=E(a/.38)
  at(65-220*(1-enter),0,0,1,()=>{
   L(app<.5?'做网站':'做 App',0,363,103,ink,418)
   const prompts=['选风格','找布局','看截图','用模板']
   for(let j=0;j<4;j++){
    const show=j?u(starts[j]-.20,.32):1,leave=j<3?u(starts[j+1]-.20,.32):0
    at(0,491+39*(1-show-leave),0,1,()=>L(prompts[j],0,0,102,blue,417),show-leave)
   }
  },enter)
  if(app<1)at(748,447-378*app,0,.81+.11*enter,browser,1-app)
  if(app>0)at(744,448+321*(1-app),0,.91,()=>{
   for(let j of [1,-1,0])at(j*156*set,0,.09*j*(1-set),1.1-.15*set,()=>phone(j),j?cl(set*5):1)
  },app)
 })
 for(let j=0;j<2;j++){
  const y=625+412*j
  L(j?'App':'网站',65,y,48,ink,205)
  ln(213,y,973,y,'#bec9d9',3)
  panel(64,y+56,911,286,white,24)
  ln(98,y+199,936,y+199,line,2)
 }
 const active=starts.reduce((n,t)=>n+(a>=t),0)-1
 names.forEach((name,j)=>{
  const y=rows[j]-5
  const on=j===active,s=on?E((a-starts[j])/.34):0
  function words(color,role){
   L(name,98,y,55,color,517,850)
   R(uses[j],936,y,49,role,300,800)
  }
  words(ink,blue)
  if(on)clip(64,y-72,911*s,144,()=>{
   rect(64,y-71,911,142,blue,21)
   words(white,white)
  })
 })
}
