// The same workspace opens the film and reappears when the project resumes.
function rail8(key,a){
 const opening=key==='hook'
 const open=opening?1:1-ramp(a,2.69,.79)
 const width=98+157*open,muted='#becbe2'
 rect(-125,-280,width+125,H+650,grad(0,0,0,H,'#101d3c','#091430'))
 clip(0,0,width,H,()=>{
  const caption=(name,y,x=85,c=muted,w=157)=>fade(open,()=>L(name,x+17*(1-open),y,29,c,w,600))
  rect(20,176,58,58,blue,15)
  at(0,22,0,1,()=>path([49,164,54,178,69,183,54,188,49,202,44,188,29,183,44,178],white,0,true))
  caption('Agent',206,94,white)
  const blink=0
  rect(13,251,width-26,74,blink>.5?blue:'#213775',14)
  ln(35,288,63,288,white,4);ln(49,274,49,302,white,4)
  caption('新对话',288,85,white)
  arc(46,379,13,0,T,muted,4);ln(56,389,69,402,muted,4)
  caption('搜索',385)
  ln(18,453,width-18,453,'#334263',2)
  path([31,525,31,497,44,497,50,503,68,503,68,525,31,525],muted,3)
  caption(opening?'项目':'my-notes',511,83,white)
  const y=613
  ln(18,y-51,width-18,y-51,'#334263',2)
  const current=opening?'新对话':'笔记工具'
  ;[current].forEach((s,i)=>{
   const cy=y+27+78*i
   if(!i)rect(13,cy-32,width-26,64,'#ffffff13',12)
   path([32,cy-13,65,cy-13,65,cy+9,45,cy+9,35,cy+17,35,cy+9,32,cy+9,32,cy-13],muted,3)
   caption(s,cy,85,i?muted:white)
  })


 })
 const x=width+35
 rect(x,182,262,72,'#ffffffcf',15,line,2)
 dot(x+26,218,7,green);L('Agent 模式',x+46,218,34,ink,181,700)
 path([x+224,214,x+232,222,x+240,214],gray,3)
 ln(width+1,302,W,302,'#ccd6e399',2)
 return width
}
function workspace8(key,a,draw){
 const w=rail8(key,a),z=(W-w+12)/W
 clip(w,303,W-w,H-303,()=>at(w-12,753,0,z,()=>{g.translate(0,-753);draw()}))
}
