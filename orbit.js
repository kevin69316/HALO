const canvas=$('orb'),ctx=canvas.getContext('2d'),twopi=2*Math.PI;
let seed=30614,t=0,tilt=0,bearing=0,phase=0,last=0,light=false;
const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const {cos,sin,sqrt,abs,pow}=Math;
const points=Array.from({length:2460},(_,i)=>{
 const a=random()*twopi,h=2*random()-1,r=sqrt(1-h*h);
 const size=i<196?1:(i<260?.68:random()<.56?.95+.05*random():pow(random(),.5));
 return {x:r*cos(a)*size,y:h*size,z:r*sin(a)*size,s:random(),gold:random()<.55,edges:[]};
});
for(let i=0;i<260;i++){
 const p=points[i];
 for(let j=0;j<i;j++){
  const q=points[j],dist=(p.x-q.x)**2+(p.y-q.y)**2+(p.z-q.z)**2;
  if(dist<.146)p.edges.push(q)
 }
}
const field=Array.from({length:670},()=>[random()*5-2.5,random()*2.9-1.45,random(),random()]);
const buttons=all('.phases button');
let frozen=matchMedia('(prefers-reduced-motion: reduce)').matches;
function pauseLabel(){
 let btn=$('pause');btn.title=frozen?'继续光球动画':'暂停光球动画';btn.setAttribute('aria-label',btn.title);
 btn.innerHTML=frozen?'<svg><use href="#play"/></svg>':'<svg viewBox="0 0 20 20"><path d="M7 5v10M13 5v10" stroke-width="2.6"/></svg>'
}
pauseLabel();
$('pause').onclick=()=>{frozen=!frozen;pauseLabel()};
buttons.forEach((el,k)=>el.onclick=()=>{
 phase=k;
 const preview=$('sampleVoice');
 preview.pause();preview.currentTime=0;
 if(k===4)preview.play().catch(()=>{});
 buttons.forEach(btn=>btn.setAttribute('aria-pressed',btn===el));
 $('status').textContent=['待命 · 等待下一条指令','聆听示例  “帮我核对这周的物资进度”','思考 · 比对发货记录与现场回执','调用工具 · 更新《到货清单》','回复示例  “主材已发货，现场签收还没确认。”'][k];
 paint()
});
function dot(x,y,r,col,alpha){
 ctx.globalAlpha=alpha;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,twopi);ctx.fill()
}
function haze(x,y,r,rgb,alpha,ratio=1){
 ctx.save();ctx.translate(x,y);ctx.scale(1,ratio);ctx.globalAlpha=alpha;
 let g=ctx.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(.26,'rgba('+rgb+',.35)');g.addColorStop(.64,'rgba('+rgb+',.093)');g.addColorStop(1,'rgba('+rgb+',0)');
 ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore()
}
function arc(r,ry,start,end,col,alpha,width=1,rot=0){
 ctx.beginPath();ctx.ellipse(0,0,r,ry,rot,start,end);ctx.strokeStyle=col;ctx.lineWidth=width;ctx.globalAlpha=alpha;ctx.stroke()
}
function paint(){
 const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(devicePixelRatio,2);
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)}
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h);
 const radius=Math.min(h*.304,w*.262),unit=radius/175;
 ctx.translate(w*.5,h*.423);ctx.scale(unit,unit);
 light=root.classList.contains('light');
 const warm=light?'#ae5001':'#ffbf5c',ice=light?'#056288':'#69d5ff',white=light?'#8a4c0c':'#ffefc8';
 const gold=light?'255,179,49':'255,145,22',blue=light?'21,159,198':'20,155,240';
 const beam=phase===1||phase===2?blue:gold;
 const amplitude=[.011,.048,.016,.024,.06][phase],energy=1+amplitude*sin(t*3.2)*cos(t*1.6);
 ctx.globalCompositeOperation=light?'source-over':'lighter';
 haze(-27,2,327,blue,.115);haze(22,0,260,beam,.09);
 for(const [x,y,k,a] of field){
  let fade=Math.max(0,1-x*x*.16-y*y*.45);
  dot(x*175+5*sin(t*k*.2),y*175,k*k*1.18+.13,k>.65?warm:ice,fade*(.35+.22*sin(t+a*123)))
 }
 ctx.rotate(-.24+bearing*.18);
 for(let i=0;i<3;i++){
  let r=209+i*7;
  arc(r,r,0,twopi,ice,.11,.6);
  arc(r,r,.35+t*.08+i*2,.81+t*.08+i*2,i%2?ice:warm,.65,1.25)
 }
 for(let j=0;j<156;j++){
  let angle=j*twopi/156+t*.026;
  let r=203+(j%13===0?4:0);
  ctx.beginPath();ctx.moveTo(201*cos(angle),201*sin(angle));ctx.lineTo((r+1)*cos(angle),(r+1)*sin(angle));
  ctx.globalAlpha=j%13===0?.74:.26;ctx.strokeStyle=j%13===0?warm:ice;ctx.lineWidth=.8;ctx.stroke()
 }
 const zt=t*.117+bearing*.6;
 for(let i=0;i<3;i++){
  let u=-.1+i*.145+.08*sin(zt+i),r=294-i*19,ry=62+i*6;
  arc(r,ry,0,twopi,i===1?warm:ice,i===1?.49:.19,.72,u);
  let ang=t*.23+3.56+i*2.5,x=r*cos(ang),y=ry*sin(ang);
  ctx.save();ctx.rotate(u);
  haze(x,y,18,i===1?blue:gold,.68);dot(x,y,2,i===1?ice:white,1);ctx.restore()
 }
 for(let j=0;j<4;j++){
  let a=1.08+zt*.73+j*1.57,x=216*cos(a),y=216*sin(a);
  haze(x,y,24,j%2?blue:gold,.65);haze(x,y,33,j%2?blue:gold,.69,.07);dot(x,y,2.4,j%2?ice:white,1)
 }
 ctx.rotate(.24-bearing*.18);ctx.scale(energy,energy);
 const R=phase===2?148:175;
 haze(0,0,R*1.18,blue,.17);
 arc(R,R,0,twopi,ice,.29,.72);
 const theta=zt*(phase===2?2.8:1),pitch=.41+.15*sin(t*.29)+phase*.16;
 for(const p of points){
  let x=p.x*cos(theta)-p.z*sin(theta),z=p.x*sin(theta)+p.z*cos(theta);
  p.X=x*R;p.Y=(p.y*cos(pitch)+z*sin(pitch))*R;p.Z=(z*cos(pitch)-p.y*sin(pitch)+1)/2
 }
 for(let i=0;i<260;i++){
  let p=points[i],z=p.Z;
  for(const q of p.edges){
   ctx.globalAlpha=(.085+.36*z*z)*(.6+q.s*.5);ctx.strokeStyle=p.gold&&q.gold?warm:ice;ctx.lineWidth=.38+.5*z;
   ctx.beginPath();ctx.moveTo(p.X,p.Y);ctx.lineTo(q.X,q.Y);ctx.stroke()
  }
 }
 for(let i=0;i<points.length;i++){
  const p=points[i],z=p.Z,k=p.s,bright=.74+.26*sin(i*15+t*2.4),hot=phase===3||phase===4&&k>.38||p.gold&&phase!==1;
  let c=hot?warm:ice,r=(.38+z*.72)*(.45+k*k*1.13);
  if(i<260){
   haze(p.X,p.Y,11*r,hot?gold:blue,(.18+.45*z)*bright);
   dot(p.X,p.Y,r*1.67,c,bright*(.42+.57*z));dot(p.X,p.Y,r*.9,white,bright)
  }else dot(p.X,p.Y,r*.79,c,bright*(.22+z*.76))
 }
 for(let i=0;i<24;i++){
  const p=points[i*9],q=p.edges[0]||points[(i*9+1)%200],k=(i*.174+t*.41)%1;
  let x=p.X+(q.X-p.X)*k,y=p.Y+(q.Y-p.Y)*k;
  haze(x,y,10,beam,.5);dot(x,y,1.36,white,.97)
 }
 let pulse=1+.08*cos(t*2.7);
 haze(0,0,119*pulse,beam,.53);haze(0,0,57*pulse,beam,.92);haze(0,0,19*pulse,beam,.94);
 haze(0,0,155,beam,.57,.022);haze(0,0,53,beam,.58,.095);haze(0,0,10,'255,245,199',1);
 if(phase===1||phase===4){for(let n=0;n<3;n++) {let fraction=(t*.53+n/3)%1;let r=90+fraction*121;arc(r,r,0,twopi,phase===1?ice:warm,.65*(1-fraction),1.4)}}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function animate(now){
 if(now-last>32){
 if(!frozen&&!d.open&&!document.hidden&&canvas.getBoundingClientRect().bottom>0){
  t+=Math.min(.07,(now-last)/1000);bearing+=(tilt-bearing)*.08;paint()
 }
 last=now
 }
 requestAnimationFrame(animate)
}
addEventListener('resize',paint);paint();requestAnimationFrame(animate)
