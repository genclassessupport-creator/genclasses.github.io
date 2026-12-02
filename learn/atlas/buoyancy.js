const buoyancyMotion = matchMedia('(prefers-reduced-motion: reduce)');
function buoyancyScene() {
  const c=ctx, paper='#f4f1df', aqua='#8ee4df', amber='#ffcf97';
  const t=buoyancyMotion.matches?(time<10?2:time<23?20:time<37?34:47):time;
  const ease=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
  const fraction=(ease(10,16)+ease(23,30))/2;
  const waterY=307-13*fraction, h=82;
  const bottom=waterY-32*(1-ease(3,9))+h*fraction+45*ease(37,45);
  const top=bottom-h, up=10*fraction, reading=20-up;
  c.save();c.setTransform(canvas.width/900,0,0,canvas.height/530,0,0);
  atmosphere(c,false);
  function label(x,y,value,size,colour=paper){
    c.textAlign='center';c.font='600 '+size+'px "Nirmala UI",system-ui,sans-serif';
    c.fillStyle=colour;c.fillText(value,x,y);
  }
  function line(x,y,u,v,colour,width){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=colour;c.lineWidth=width;c.stroke();
  }
  const meterY=top-112, center=274;
  // The block stays in tension and clear of the tank floor throughout the descent.
  const pool=c.createLinearGradient(0,waterY,0,456);
  pool.addColorStop(0,'#386a78');pool.addColorStop(1,'#1c4351');
  c.fillStyle=pool;c.fillRect(96,waterY,358,456-waterY);
  line(96,241,96,456,'#c0dbd5',4);line(96,456,454,456,'#c0dbd5',4);
  line(454,456,454,241,'#c0dbd5',4);
  line(center,54,center,meterY,'#9daeb0',2);
  c.fillStyle='#bdcaca';c.beginPath();c.roundRect(center-47,meterY,94,55,9);c.fill();
  c.fillStyle='#183537';c.fillRect(center-37,meterY+10,74,34);
  label(center,meterY+35,Number(reading.toFixed(1))+' N',22,aqua);
  line(center,meterY+55,center,top,'#e1e3d2',2);
  const metal=c.createLinearGradient(center-42,0,center+42,0);
  metal.addColorStop(0,'#9b694b');metal.addColorStop(.17,'#d99f70');metal.addColorStop(.8,'#b77c53');metal.addColorStop(1,'#8f6046');
  c.fillStyle=metal;c.fillRect(center-41,top,82,h);
  c.strokeStyle='#e7bc93';c.lineWidth=2;c.strokeRect(center-41,top,82,h);
  const wet=Math.max(0,bottom-Math.max(waterY,top));
  c.fillStyle='rgba(89,172,193,.38)';c.fillRect(center-41,bottom-wet,82,wet);
  label(center,top+48,'2 kg',23);
  line(98,waterY,452,waterY,'#9be6e0',2);
  label(277,493,hi?'पानी · 1 kg/L':'Water · 1 kg/L',21,aqua);
  label(673,122,hi?'विस्थापित पानी':'Water displaced',23);
  label(673,171,Number(fraction.toFixed(2))+' L',39,aqua);
  label(673,236,hi?'उत्प्लावन बल':'Upthrust',23);
  label(673,282,Number(up.toFixed(1))+' N',38,aqua);
  label(673,348,hi?'बलमापी का पाठ्यांक':'Meter reading',23);
  label(673,400,'20 − '+Number(up.toFixed(1))+' = '+Number(reading.toFixed(1))+' N',32,amber);
  c.restore();
}
