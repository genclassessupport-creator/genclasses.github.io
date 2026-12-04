const runoffMotion = matchMedia('(prefers-reduced-motion: reduce)');

function rainfallRunoffScene() {
  const c=ctx, ink='#f3f1df', blue='#8edfdc';
  const t=runoffMotion.matches?(time<10?5:time<23?17:time<37?30:44):time;
  const progress=Math.max(0,Math.min(1,(t-6)/29));
  c.save();c.setTransform(canvas.width/900,0,0,canvas.height/530,0,0);atmosphere(c,false);
  function face(points,color){
    c.fillStyle=color;c.beginPath();c.moveTo(...points[0]);
    for(const p of points.slice(1))c.lineTo(...p);
    c.closePath();c.fill();
  }
  function line(x,y,xx,yy,colour,width){
    c.strokeStyle=colour;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke();
  }
  function label(x,y,str,colour=ink,size=24){
    c.textAlign='center';c.fillStyle=colour;c.font='600 '+size+'px "Nirmala UI",system-ui,sans-serif';c.fillText(str,x,y);
  }
  label(450,99,hi?'प्रत्येक भूखंड पर 10 mm × 1 m² = 10 L':'Each plot receives 10 mm × 1 m² = 10 L',ink,24);
  function plot(x,paved){
    const limit=paved?8:2, litres=progress*limit;
    c.save();c.translate(x,0);
    label(177,155,paved?(hi?'पक्की सतह':'Paving'):(hi?'घास और मिट्टी':'Grass and soil'));
    face([[32,252],[79,229],[285,260],[238,283]],paved?'#929a98':'#7ca46a');
    face([[32,252],[238,283],[238,345],[32,314]],'#846c53');
    face([[238,283],[285,260],[285,321],[238,345]],'#534c41');
    for(let i=0;i<15;i++){
      const px=48+i*13,py=251+i*1.95;
      if(paved){if(i%3===0)line(px,py+3,px+45,py-18,'#657372',2)}
      else{line(px,py,px-2,py-7,'#a2bd7e',2);line(px+1,py,px+5,py-8,'#557953',2)}
    }
    if(t>=5 && t<35){
      for(let i=0;i<24;i++){
        const px=56+(i*47)%185,py=178+((t*42+i*23)%64);
        line(px,py,px-2,py+7,blue,1.6);
      }
      for(let i=0;i<(paved?12:3);i++){
        const px=55+((t*31+i*47)%192);line(px,243+(px-55)*.15,px+10,244+(px-55)*.15,blue,2);
      }
      if(!paved)for(let i=0;i<9;i++){
        const px=63+i*17,py=260+i*2.55+((t*8+i*3)%26);line(px,py,px,py+6,'#9cd5d2',1.7);
      }
      line(257,274,298,307,blue,paved?4:2);
    }
    const tankX=292,base=389;
    c.fillStyle='#263f47';c.fillRect(tankX,289,62,100);c.fillStyle='#4da4af';c.fillRect(tankX,base-litres*10,62,litres*10);
    line(tankX,287,tankX,base,'#b6d1ce',2);line(tankX,base,tankX+62,base,'#b6d1ce',2);line(tankX+62,base,tankX+62,287,'#b6d1ce',2);
    for(let v=0;v<=10;v+=2)line(tankX+50,base-v*10,tankX+61,base-v*10,ink,1);
    label(tankX+31,420,Number(litres.toFixed(1))+' L',blue,22);
    if(t>=37)label(177,471,limit+' L / 10 L = '+(limit/10).toFixed(1),blue,26);
    c.restore();
  }
  plot(34,false);plot(462,true);
  c.restore();
}
