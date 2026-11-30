const noonMotion = matchMedia('(prefers-reduced-motion: reduce)');

function noonShadowScene() {
  const c = ctx, poleX = 270, groundY = 378, metre = 145, gold = '#ffda8c', paper = '#f3f2db';
  const t = noonMotion.matches ? (time < 10 ? 5 : time < 23 ? 18 : time < 37 ? 30 : 44) : time;
  // The diagram follows local solar noon through the year at latitude 30° N.
  const ease=(start,end)=>{const x=Math.max(0,Math.min(1,(t-start)/(end-start)));return x*x*(3-2*x)};
  const elevation = 60 + 23.5*ease(5,12) - 23.5*ease(23,28) - 23.5*ease(31,37);
  const radians = elevation*Math.PI/180, shadow = 1/Math.tan(radians);
  const tipY=groundY-metre, endX=poleX+metre*shadow;
  const sunX=poleX-139*Math.cos(radians), sunY=tipY-139*Math.sin(radians);
  c.save();c.setTransform(canvas.width/900,0,0,canvas.height/530,0,0);
  atmosphere(c,false);
  function line(x1,y1,x2,y2,colour,width){
    c.strokeStyle=colour;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
  }
  function label(x,y,str,colour,size,align='center'){
    c.fillStyle=colour;c.font='600 '+size+'px "Nirmala UI",system-ui,sans-serif';c.textAlign=align;c.fillText(str,x,y);
  }
  const earth=c.createLinearGradient(0,groundY,0,475);
  earth.addColorStop(0,'#637267');earth.addColorStop(1,'#263f42');
  c.fillStyle=earth;c.fillRect(44,groundY,522,73);
  line(44,groundY,566,groundY,'#b5be9d',2);
  const glow=c.createRadialGradient(sunX,sunY,6,sunX,sunY,37);
  glow.addColorStop(0,'#ffdf92');glow.addColorStop(.4,'#ecaf5366');glow.addColorStop(1,'#e7a84200');
  c.fillStyle=glow;c.fillRect(sunX-37,sunY-37,74,74);
  c.fillStyle=gold;c.beginPath();c.arc(sunX,sunY,11,0,2*Math.PI);c.fill();
  line(sunX,sunY,endX,groundY,'#eace84',2);
  c.fillStyle='#101d29';c.fillRect(poleX,groundY,metre*shadow,9);
  line(poleX,groundY,poleX,tipY,'#c6d8c8',7);
  label(poleX-14,groundY-metre/2,'1 m',paper,21,'right');
  for(let i=0;i<=6;i++){
    const x=poleX+metre*i/4;line(x,groundY+12,x,groundY+22,'#e5dfc9',1.5);
    if(i%2===0)label(x,groundY+48,String(i/4)+' m',paper,18);
  }
  label(63,411,hi?'दक्षिण':'South',paper,19,'left');
  label(555,411,hi?'उत्तर →':'North →',paper,19,'right');
  label(690,114,hi?'30° उत्तर · सौर दोपहर':'30° N · solar noon',paper,24);
  const season=t>=37?(hi?'दिसंबर अयनांत':'December solstice'):t>=28&&t<=31?(hi?'विषुव':'Equinox'):t>=12&&t<=23?(hi?'जून अयनांत':'June solstice'):t<=5?(hi?'विषुव':'Equinox'):'';
  if(season)label(690,161,season,gold,24);
  label(690,236,hi?'सूर्य की ऊँचाई':'Solar altitude',paper,21);
  label(690,283,elevation.toFixed(1)+'°',gold,40);
  label(690,354,hi?'छाया की लंबाई':'Shadow length',paper,21);
  label(690,401,shadow.toFixed(2)+' m','#90dfcd',39);
  c.restore();
}
