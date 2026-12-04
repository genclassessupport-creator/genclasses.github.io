// Release dates are shared by every visitor and include the editorial time zone.
const atlasEditions = [
 {id:'anticline', date:'2026-11-18T00:00:00+05:30',title:['अपनति','Anticline'],lesson:['संपीड़न से चट्टानी परतें ऊपर की ओर मेहराब बनाती हैं।','Compression bends rock layers into an upward arch.'],observe:['बीच की गहरे रंग की परत को दोनों ओर देखें। उसके दोनों हिस्से अक्ष से दूर झुकते हैं।','Follow the dark middle bed. Its limbs dip away from the fold axis.']},
 {id:'syncline', date:'2026-11-18T00:00:00+05:30',title:['अभिनति','Syncline'],lesson:['संपीड़न से परतें मुड़ सकती हैं। इस मॉडल में परतों का मध्य भाग कटोरे की तरह नीचे झुकता है।','Compression can fold strata. Here the beds bend into a trough in the middle.'],observe:['किसी एक परत का रंग चुनें और उसे किनारे से बीच तक देखें। दोनों ओर परत अक्ष की तरफ झुकती है।','Trace one colour from either edge towards the centre. Both limbs dip towards the fold axis.']},
 {id:'normal-fault', date:'2026-11-20T09:00:00+05:30',title:['सामान्य भ्रंश','Normal fault'],lesson:['तनाव से पर्पटी फैलती है। झुके हुए भ्रंश तल के ऊपर का चट्टानी खंड दूसरे खंड की तुलना में नीचे सरकता है।','Extension stretches the crust. The hanging wall moves down relative to the footwall along an inclined fault.'],observe:['सुनहरी परत को दरार के आर-पार मिलाएँ। दाईं ओर वही परत नीचे मिलेगी।','Match the gold bed across the fault. The same bed sits lower on the right.']},
 {id:'reverse-fault', date:'2026-11-22T09:00:00+05:30',title:['उत्क्रम भ्रंश','Reverse fault'],lesson:['संपीड़न से पर्पटी छोटी होती है। भ्रंश तल के ऊपर वाला खंड दूसरे खंड की तुलना में ऊपर सरकता है।','Compression shortens the crust. The hanging wall moves up the inclined fault relative to the footwall.'],observe:['दरार पर सुनहरी परत का विस्थापन देखें। ऊपर चढ़ता हुआ खंड बाईं तरफ भी बढ़ता है।','Watch the offset in the gold marker bed. The rising block also travels left.']},
 {
   id:'total-internal-reflection', date:'2026-11-24T09:00:00+05:30',
   title:['पूर्ण आंतरिक परावर्तन','Total internal reflection'],
   lesson:['काँच के भीतर से एक किरण हवा की ओर भेजें। आपतन कोण अभिलंब से मापा जाता है।','Follow a ray travelling from glass into air. Measure the angle of incidence from the normal.'],
   shots:['आपतन कोण बढ़ने पर हवा में किरण अभिलंब से और दूर मुड़ती है।','As the incident angle increases, the ray in air bends farther away from the normal.',
          'क्रांतिक कोण पर अपवर्तन कोण 90° है। इसके बाद प्रकाश काँच के भीतर ही परावर्तित होता है।','At the critical angle the refracted angle reaches 90°. Above it, the light reflects back inside the glass.'],
   observe:['55° पर नारंगी किरण काँच में लौटती है। अभिलंब के दोनों ओर आपतन और परावर्तन कोण बराबर हैं।','At 55°, the orange ray returns through the glass. Compare the equal incident and reflected angles on either side of the normal.']
 },
 {
   id:'trophic-energy-transfer', date:'2026-11-26T09:00:00+05:30',
   title:['पोषी स्तरों में ऊर्जा का प्रवाह','Energy transfer between trophic levels'],
   lesson:['एक समान क्षेत्र और अवधि में घास की नई जैवमात्रा में 1,000 kJ ऊर्जा संचित हुई। हर खंड 10 kJ दिखाता है।','Over a fixed area and time, new grass biomass stores 1,000 kJ. Each block represents 10 kJ.'],
   shots:['इस उदाहरण में 10% ऊर्जा शाकाहारियों की नई जैवमात्रा बनती है। घास के 100 खंडों के सामने 10 खंड गिनें।','In this example, 10% becomes new herbivore biomass. Count 10 blocks against the 100 blocks of grass production.',
          'अगले स्तर पर फिर 10% मिलने से केवल 1 खंड बचता है। कुछ जैवमात्रा खाई नहीं जाती, कुछ ऊर्जा अपशिष्ट में जाती है और श्वसन से ऊष्मा निकलती है।','A second 10% transfer yields one block. Some biomass goes uneaten, some energy leaves as waste, and respiration releases heat.'],
   observe:['दो चरणों के बाद मांसाहारियों में 10 kJ है। यह शुरुआती 1,000 kJ का 1% है। वास्तविक स्थानांतरण दक्षता अलग हो सकती है।','After two transfers, carnivores gain 10 kJ, or 1% of the original 1,000 kJ. Actual transfer efficiencies vary.']
 },
 {
   id:'two-dice-sums', date:'2026-11-28T09:00:00+05:30',
   title:['दो पासों के योग की प्रायिकता','Probability of a two-dice sum'],
   lesson:['दो स्वतंत्र, निष्पक्ष छह-फलकी पासों में हर पंक्ति पहले पासे का और हर कॉलम दूसरे पासे का अंक है। ग्रिड में सभी 36 समान रूप से संभावित परिणाम हैं।','Roll two independent fair six-sided dice. Rows show the first die and columns show the second. The grid contains all 36 equally likely outcomes.'],
   shots:['पहले पासे पर 2 और दूसरे पर 5 देखें। फिर दोनों अंक बदलें। योग 7 ही है, पर ग्रिड में खाना बदलता है।','Find 2 on the first die and 5 on the second. Swap the faces. The sum stays 7, but the pair occupies a different square.',
          'जिन खानों में योग 7 है, वे एक विकर्ण बनाते हैं। छह खानों को गिनें। प्रायिकता 6/36 यानी 1/6 है।','The squares summing to 7 form a diagonal. Count six squares. The probability is 6/36, or 1/6.'],
   observe:['योग 12 के लिए केवल (6, 6) है। योग 7 के छह खाने हैं, इसलिए 7 आने की संभावना 12 से छह गुनी है।','Only (6, 6) sums to 12. Six squares sum to 7, so a sum of 7 is six times as likely as a sum of 12.']
 },
 {
   id:'increasing-opportunity-cost', date:'2026-11-30T09:00:00+05:30',
   title:['बढ़ती अवसर लागत','Increasing opportunity cost'],
   lesson:['संसाधन और तकनीक स्थिर हैं। उत्पादन संभावना सीमा पर हर बिंदु बताता है कि एक दिन में कितना कपड़ा और अनाज साथ बनाया जा सकता है।','Resources and technology are fixed. Each point on the production possibility frontier shows an efficient daily combination of cloth and grain.'],
   shots:['A से B तक कपड़ा 1 से 2 मीटर होता है और अनाज 9 से 7 किलोग्राम। इस अतिरिक्त मीटर की अवसर लागत 2 किलोग्राम अनाज है।','From A to B, cloth rises from 1 to 2 metres while grain falls from 9 to 7 kilograms. That extra metre costs 2 kilograms of forgone grain.',
          'B से C तक फिर 1 मीटर कपड़ा बढ़ता है। अब अनाज 7 से 4 किलोग्राम होता है। इस बार 3 किलोग्राम अनाज छोड़ना पड़ता है।','From B to C, cloth again increases by 1 metre. Grain now falls from 7 to 4 kilograms, so this metre costs 3 kilograms of grain.'],
   observe:['दोनों क्षैतिज कदम बराबर हैं। दूसरी ऊर्ध्वाधर गिरावट बड़ी है। इस उदाहरण में अतिरिक्त कपड़े के लिए क्रमशः अधिक अनाज छोड़ना पड़ता है।','Both horizontal steps have the same length. The second vertical drop is larger. In this example, each additional metre of cloth requires giving up more grain.']
 },
 {
   id:'seasonal-noon-shadow', date:'2026-12-02T09:00:00+05:30',
   title:['ऋतु के साथ दोपहर की छाया','How the noon shadow changes with season'],
   lesson:['30° उत्तर अक्षांश पर समतल भूमि में 1 मीटर की सीधी छड़ है। स्थानीय सौर दोपहर में इसकी छाया उत्तर की ओर पड़ती है।','A one-metre vertical pole stands on level ground at 30° N. At local solar noon its shadow points north.'],
   shots:['जून अयनांत पर सूर्य क्षितिज से लगभग 83.5° ऊपर है। छड़ की चोटी से आती किरण जमीन को उसके आधार के बहुत पास छूती है।','At the June solstice the Sun is about 83.5° above the horizon. Trace the ray past the pole tip. It reaches the ground very close to the base.',
          'विषुव पर सूर्य की ऊँचाई 60° होती है। दिसंबर अयनांत तक यह लगभग 36.5° रह जाती है। उसी छड़ की छाया लंबी होती जाती है।','At an equinox the noon Sun is 60° above the horizon. By the December solstice its altitude is about 36.5°. The same pole casts a longer shadow.'],
   observe:['पैमाने पर जाँचें। 1 मीटर की छड़ की छाया जून में लगभग 0.11 मीटर और दिसंबर में लगभग 1.35 मीटर है। छाया की लंबाई = छड़ की ऊँचाई ÷ tan(सौर ऊँचाई)।','Check the ruler. A one-metre pole casts a shadow of about 0.11 m in June and 1.35 m in December. Shadow length equals pole height divided by the tangent of solar altitude.']
 },
 {
   id:'buoyancy-apparent-weight', date:'2026-12-04T09:00:00+05:30',
   title:['उत्प्लावन और आभासी भार','Buoyancy and apparent weight'],
   lesson:['2 kg द्रव्यमान और 1 L आयतन का ठोस गुटका बलमापी से लटका है। g लगभग 10 m/s² मानें। हवा में बलमापी 20 N दिखाता है।','A force meter supports a solid block of mass 2 kg and volume 1 L. Take g as 10 m/s². The meter reads 20 N in air.'],
   shots:['गुटका धीरे-धीरे पानी में उतरता है। आधा डूबने पर 0.5 L पानी हटता है। उस पानी का भार 5 N है, इसलिए बलमापी 15 N दिखाता है।','Lower the block slowly. At half immersion it displaces 0.5 L of water weighing 5 N. The upward buoyant force reduces the meter reading to 15 N.',
          'पूरा गुटका डूबने पर 1 L पानी हटता है। उत्प्लावन बल 10 N और बलमापी का पाठ्यांक 10 N है। गुटके का वास्तविक भार अब भी 20 N है।','Fully submerged, the block displaces 1 L of water. The upthrust is 10 N and the meter reads 10 N. The actual weight is still 20 N.'],
   observe:['पूरा डूबा गुटका और नीचे जाता है। देखें कि बलमापी 10 N पर रहता है। समान घनत्व वाले पानी में विस्थापित आयतन वही रहने से उत्प्लावन बल भी वही रहता है।','Watch the fully submerged block descend farther. The meter stays at 10 N. In water of uniform density, the displaced volume and hence the upthrust stay constant.']
 },
 {
   id:'rainfall-runoff', date:'2026-12-06T09:00:00+05:30',
   title:['वर्षा से सतही अपवाह तक','From rainfall to surface runoff'],
   lesson:['एक ही ढाल वाले दो भूखंडों का क्षैतिज क्षेत्रफल 1-1 m² है। दोनों पर 10 mm वर्षा होती है। हर भूखंड को कुल 10 L पानी मिलता है।','Two plots have the same slope and a horizontal area of 1 m² each. A 10 mm shower delivers 10 L of water to each plot.'],
   shots:['घास वाले भूखंड में कुछ पानी मिट्टी में रिसता है। सतह से बाहर बहने वाला पानी किनारे के पात्र में जमा होता है।','On the grassy plot, some water infiltrates the soil. Water that flows off the surface collects in the measuring vessel.',
          'पक्की सतह में पानी कम रिसता है। दोनों पात्रों में जमा पानी को उनकी समान मापनी पर पढ़ें।','Less water infiltrates the paved surface. Read the collected runoff against the same scale on both vessels.'],
   observe:['इस उदाहरण में घास से 2 L और पक्की सतह से 8 L अपवाह मिला। वर्षा के आयतन से भाग देने पर अपवाह गुणांक क्रमशः 0.2 और 0.8 है। वास्तविक मान मिट्टी और वर्षा की दशाओं पर निर्भर हैं।','In this example grass yields 2 L of runoff and paving yields 8 L. Divide by the 10 L of rain to get runoff coefficients of 0.2 and 0.8. Actual values depend on soil and storm conditions.']
 }
];
function geologyScene(id){
 const c=ctx;
 c.setTransform(canvas.width/900,0,0,canvas.height/530,0,0);atmosphere(c,true);
 oval(c,462,406,310,29,'rgba(6,25,28,.3)');
 const fold=id==='anticline'||id==='syncline', sign=id==='normal-fault'?1:-1;
 const p=.12+.88*(1-Math.cos(Math.min(1,time/36)*Math.PI))/2;
 const view=(x,y,z)=>[432+252*x+95*y,351-144*z-64*y+15*x];
 const inks=['#784f46','#ca9365','#e7bb69','#835d53','#b77c55','#d6af89','#607b60'];
 function face(points,ink){c.fillStyle=ink;c.strokeStyle=ink;c.lineWidth=1;c.beginPath();points.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.stroke()}
 function vertex(x,y,z,side){
   let h=z+.014*Math.sin(x*13+y*4)+.009*Math.cos(y*12-x*7);
   if(fold){h+=(id==='anticline'?1:-1)*.48*p*Math.cos(x*2.1);x*=1-.14*p}
   else if(side){x+=sign*.22*p;h-=sign*.3*p}
   return view(x,y,h);
 }
 for(const side of [0,1]){
   const at=(u,y,z)=>{const seam=fold?0:.19-.72*z;return vertex(side?seam+u*(1-seam):-1+u*(1+seam),y,z,side)};
   for(let j=0;j<7;j++){
     const low=j*.115,high=(j+1)*.115;
     face([at(1,0,low),at(1,1,low),at(1,1,high),at(1,0,high)],inks[j]);
     for(let k=0;k<48;k++){
       const a=k/48,b=(k+1)/48;
       face([at(a,0,low),at(b,0,low),at(b,0,high),at(a,0,high)],inks[j]);
       for(let m=1;m<4;m++){
         const h=low+(high-low)*m/4+.004*Math.sin(k*.7+j);
         c.strokeStyle='rgba(63,38,32,.23)';c.lineWidth=.8;c.beginPath();c.moveTo(...at(a,0,h));c.lineTo(...at(b,0,h));c.stroke();
       }
     }
   }
   for(let k=0;k<48;k++)for(let d=13;d>=0;d--){
     const u=k/48,y=d/14,h=.805, v=at(u,y,h), right=at((k+1)/48,y,h);
     const lum=37+6*Math.sin(k*.36+d*.55)+2*(right[1]-v[1]);
     face([v,right,at((k+1)/48,(d+1)/14,h),at(u,(d+1)/14,h)],'hsl(93,21%,'+lum+'%)');
   }
 }
 c.fillStyle='#fff1cc';c.font='600 23px "Nirmala UI", sans-serif';c.textAlign='center';
 const stretch=id==='normal-fault';
 c.fillText(stretch?'←':'→',105,293);c.fillText(stretch?'→':'←',811,293);
 c.fillText(stretch?(hi?'तनाव':'Extension'):(hi?'संपीड़न':'Compression'),450,464);
}
let publishedEditions=0;
function refreshEditions(){
 const now=Date.now();
 let added=false;
 while(publishedEditions<atlasEditions.length&&Date.parse(atlasEditions[publishedEditions].date)<=now){
   const e=atlasEditions[publishedEditions++];
   topics.push([e.id,...e.title,...e.lesson]);observations.push(e.observe);if(e.shots)lessonShots[topics.length-1]=e.shots;added=true;
 }
 const next=atlasEditions[publishedEditions],latest=atlasEditions[publishedEditions-1];
 const panel=document.querySelector('#edition');panel.hidden=!latest;
 if(latest){
   const btn=panel.querySelector('button');btn.textContent=(hi?'नया दृश्य · ':'Latest scene · ')+latest.title[hi?0:1]+' ↗';
   btn.onclick=()=>{auto=false;select(topics.findIndex(t=>t[0]===latest.id))};
 }
 const output=panel.querySelector('small');
 if(next){
   const mins=Math.ceil((Date.parse(next.date)-now)/60000),days=Math.floor(mins/1440),hrs=Math.floor(mins%1440/60);
   output.textContent=(hi?'अगला दृश्य · ':'Up next · ')+next.title[hi?0:1]+' · '+(hi?days+' दिन '+hrs+' घंटे '+mins%60+' मिनट':days+'d '+hrs+'h '+mins%60+'m');
 }else output.textContent='';
 return added;
}
