// Preserve the note and the selected feature through the follow-up and handoff.
function chat8(a){
 const s=(t,d=.35)=>S((a-t)/d), e=(t,d=.38)=>E((a-t)/d)
 const offset=k=>cue[k]-cue.mess
 const ask=offset('ask'),pick=offset('pick'),fork=offset('fork'),scope=offset('scope')
 const flip=s(ask-.36,.53),follow=s(pick+1.24,.53),plan=s(scope-.28,.59)
 if(flip<1){
  const send=s(1,.49)
  at(0,-116*flip,0,1,()=>{
   title8('没问清楚','就动手写',a)
   // The draft itself lifts off from the input and docks as a sent bubble.
   const x=72+241*send,y=939-329*send,w=917-241*send
   const typed=cl((a-.15)/.76)
   panel(x,y,w,204-62*send,send>.5?blue:white,32,send>.5?blue:line)
   const chars='帮我做个笔记工具'.slice(0,Math.ceil(typed*8))
   L(chars,x+45,y+86-15*send,65,send>.5?white:ink,w-99)
   if(typed<1)ln(x+51+65*chars.length,y+52,x+51+65*chars.length,y+120,blue,5)
   fade(1-send,()=>{
    const down=Math.sin(P*s(.89,.24))
    at(x+w-83,y+133,0,1-.12*down,()=>{
     dot(0,0,45,typed>.1?blue:line)
     ln(0,16,0,-17,white,7);path([-16,-2,0,-18,16,-2],white,7)
    })
    const k=s(.48,.47)
    at(0,0,0,1,()=>pointer(x+w-72+(1-k)*125,y+146+124*(1-k),down,.81),s(.49,.18))
   })
   const reply=e(1.42)
   at(-148*(1-reply),60*(1-reply),0,1,()=>{
    bot(116,883,.98)
    panel(191,809,793,558,white,31)
    L('第一版做好了',247,909,60,ink,640)
    ;['账号登录','分享链接','自动保存'].forEach((name,j)=>{
     const bad=j===2, k=e([2.08,2.54,3.81][j],.33),y=1034+j*116
     at(48*(1-k),y,0,1,()=>{
      if(bad){
       rect(226,-51,726,102,'#ffebe8',19)
       dot(290,0,32,red);text('×',290,-2,45,white)
      }else tick(290,0,k,32)
      L(name,360,0,56,bad?red:ink,296)
      R(bad?'没做':'已完成',903,1,47,bad?red:green,205)
     },k)
    })
   },reply)
  },1-flip)
 }
 if(a<ask-.36)return
 const firstPick=pick+.87,nextPick=fork+2.32
 // First settle the audience. The next decision depends on that answer.
 function first(){
  bot(155,691,.83)
  L('谁来用这个笔记软件？',220,691,56,ink,718)
  const marked=s(ask+1.94,.34),on=s(firstPick,.2)
  ;['我自己用','和同事一起用','公开给所有人用'].forEach((name,n)=>{
   const enter=e(ask+.5+n*.18,.44),best=n===0
   const bg=best&&on>.4?blue:best&&marked>.3?pale:white
   const color=bg===blue?white:bg===pale?blue:ink
   at(531,842+137*n+43*(1-enter),0,1,()=>{
    rect(-415,-57,830,114,bg,20,bg===white?line:blue,3)
    if(best&&on>.4)tick(-348,0,on,30,green)
    else text('ABC'[n],-348,0,51,color)
    L(name,-278,0,58,color,540)
    if(best)at(298,0,0,B(marked),()=>{
     rect(-86,-35,172,70,on>.4?white:yellow,16)
     text(on>.4?'已选':'推荐',0,0,44,on>.4?blue:ink)
    },marked)
   },enter)
  })
  const why=e(ask+2.39,.41)
  at(115,1276+56*(1-why),0,1,()=>{
   rect(0,-31,10,62,blue,6)
   L('先做个人版，省去多人权限管理',34,0,51,blue,788)
  },why)
 }
 function devices(){
  const yes=s(fork-.18,.38)-s(fork+1.35,.4),chosen=s(nextPick,.27)
  const move=s(fork+1.2,.56),rec=s(fork+1.64,.41)
  rect(113,635,361,78,pale,40)
  tick(160,674,1,24,blue);L('我自己用',206,672,45,blue,245)
  L('出门后，手机上也要写吗？',113,793,58,ink,826)
  ;[['要，手机接着写','需要同步'],['不用，只在本机写','本机保存']].forEach(([name,why],j)=>{
   const enter=e(pick+1.62+.2*j,.4),active=j?move:yes,on=j&&chosen>.4
   const c=on?white:active>.3?blue:ink
   at(531,946+j*151+31*(1-enter),0,1,()=>{
    rect(-418,-63,836,126,on?blue:active>.3?pale:white,22,active>.3?blue:line,3)
    if(on)tick(-361,0,chosen,28)
    else text('AB'[j],-361,0,44,c)
    L(name,-299,0,48,c,433)
    if(active)fade(active,()=>{
     path([136,-9,147,0,136,9],c,5)
     R(why,390,0,43,c,218)
    })
   },enter)
  })
  const detail=move>.4?'本机自动保存，刷新也不丢':'两台设备要能读到同一份'
  const reveal=Math.max(yes,rec)
  at(116,1275+40*(1-reveal),0,1,()=>{
   rect(0,-38,147,76,move>.4?yellow:pale,14)
   text(move>.4?'推荐':'原因',73,0,45,ink)
   L(detail,169,0,49,blue,661)
  },reveal)
 }
 if(plan<1){
  const change=s(pick+1.2,.43)
  at(0,0,0,1,()=>{
   title8('Grill Me',change<.5?'顺着回答追问':'自己用，也要同步？',a-ask+.14)
  },flip*(1-ramp(plan,0,.54)))
  const push=.027*(s(ask+1.5,.66)-s(pick+1,.5)+s(fork,.45)-s(scope-.62,.48))
  at(531,981+228*(1-flip)-238*plan,0,.94+.06*flip+push,()=>{
   g.translate(-531,-981)
   panel(72,589,918,796,white,36)
   clip(84,606,894,765,()=>{
    if(follow<1)at(-938*follow,0,0,1,first,1-follow)
    if(follow>0)at(938*(1-follow),0,0,1,devices,follow)
   })
   for(const [t,y] of [[firstPick,842],[nextPick,1097]]){
    const alpha=s(t-.69,.21)-s(t+.14,.18)
    if(!alpha)continue
    const move=s(t-.69,.61),down=Math.sin(P*s(t-.09,.22))
    const x=649+225*(1-move),Y=y+17+137*(1-move)-54*Math.sin(move*P)
    ring(x,Y,(a-t)/.44,blue,108)
    fade(alpha,()=>pointer(x,Y,down,.84))
   }
  },flip*(1-ramp(plan,.03,.57)))
 }
 if(plan>0){
  const d=a-scope
  at(0,151*(1-plan),0,1,()=>{
   title8('多问一句','省掉三项开发',d+.17)
   panel(74,608,910,773,white,33)
   L('第一版先不做',127,697,52,gray)
   ;['账号登录','分享链接','云端同步'].forEach((name,j)=>{
    const crossed=ramp(d,[1.4,1.79,2.21][j],.37)
    const y=808+104*j
    at(153,y,crossed*P/4,1,()=>{
     ln(-19,0,19,0,crossed>.3?red:gray,7)
     ln(0,-19,0,19,crossed>.3?red:gray,7)
    })
    L(name,211,y,57,crossed>.5?gray:ink,353)
    if(crossed)ln(202,y+5,202+265*crossed,y-8,red,7)
    R(['只在本机用','无需协作','不用跨设备'][j],925,y,43,gray,377)
   })
   const save=ramp(d,2.37,.61)
   at(532,1228,0,1+.045*Math.sin(save*P),()=>{
    rect(-416,-106,832,212,save>.45?blue:pale,26)
    tick(-338,0,plan,41,green)
    L('本机自动保存',-263,-31,64,save>.45?white:blue,643)
    L('验收时刷新，笔记还在',-263,47,46,save>.45?white:ink,644)
   })
  },ramp(plan,.54,.46))
 }
}
