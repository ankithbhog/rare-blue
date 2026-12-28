// Paints the campus: nine landmarks from the Big House north to Lurie Tower, plus trees, skyline and a bus.
// Positions (x) are in points along the 0 to 700 route. Each landmark is painted once, lit for the time of day at its spot.
const STOPS=[
 {x:0,name:'Big House',w:1040,h:250},{x:85,name:'Yost',w:640,h:230},{x:165,name:'Law Quad',w:820,h:350},
 {x:240,name:'State Street',w:800,h:380},{x:315,name:'The Diag',w:860,h:300},{x:395,name:'Burton Tower',w:800,h:500},
 {x:485,name:'Huron River',w:10,h:10},{x:590,name:'The Dude',w:860,h:270},{x:700,name:'Lurie Tower',w:620,h:500}];
const Campus=(()=>{
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const seed=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,k)=>{a=rgb(a);b=rgb(b);return`rgb(${a.map((v,i)=>v+(b[i]-v)*k|0)})`};
const nightAt=x=>sm(60,420,x);
// material: [dusk shadow, dusk light, night shadow, night light]
const MAT={stone:['#6b5266','#f5c79b','#1c2444','#6d7391'],brick:['#4e2a3a','#d9805a','#1a1a33','#6a4a50'],slate:['#3a3450','#93748a','#101831','#3a4566'],copper:['#3c5a5e','#a9b896','#142e3c','#4a7a78'],conc:['#574a63','#d9b39b','#1b2340','#666d88'],dark:['#2a2038','#4a3448','#0c1226','#1e2540']};
function kit(g,k,r){
 const lin=(x0,y0,x1,y1,...s)=>{const l=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>l.addColorStop(i/(s.length-1),c));return l};
 const face=(m,x,w)=>lin(x,0,x+w,0,mixc(MAT[m][0],MAT[m][2],k),mixc(MAT[m][1],MAT[m][3],k));
 const poly=(m,pts,x,w)=>{g.fillStyle=face(m,x,w);g.beginPath();pts.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a,-b));g.closePath();g.fill()};
 const wall=(m,x,y,w,h)=>{g.fillStyle=face(m,x,w);g.fillRect(x,-y-h,w,h);
  if(m==='brick'){g.fillStyle='rgba(20,8,20,.13)';for(let i=3;i<h;i+=4)g.fillRect(x,-y-i,w,1)}
  if(m==='stone'){g.fillStyle='rgba(30,16,30,.10)';for(let i=9;i<h;i+=10)g.fillRect(x,-y-i,w,1)}
  for(let i=0;i<w*h/110;i++){g.fillStyle=r()<.5?'rgba(255,230,200,.06)':'rgba(10,5,25,.09)';g.fillRect(x+r()*w,-y-r()*h,2+r()*5,1.6)}
  g.fillStyle=lin(0,-y-h,0,-y,'rgba(10,8,34,0)',`rgba(10,8,34,${.34})`);g.fillRect(x,-y-h,w,h);
  if(k>.25){g.fillStyle=lin(0,-y-Math.min(h,130),0,-y,'rgba(255,176,90,0)',`rgba(255,176,90,${.34*k})`);g.fillRect(x,-y-Math.min(h,130),w,Math.min(h,130))}
  g.fillStyle=`rgba(255,214,160,${.5-.35*k})`;g.fillRect(x+w-1.5,-y-h,1.5,h)};
 const cap=(m,x,y,w,h=5)=>{g.fillStyle='rgba(8,4,26,.35)';g.fillRect(x+2,-y,w-4,4);g.fillStyle=face(m,x,w);g.fillRect(x,-y-h,w,h);g.fillStyle='rgba(255,232,200,.28)';g.fillRect(x,-y-h,w,1.2)};
 const path=(x,y,w,h,a)=>{g.beginPath();g.moveTo(x,-y);if(a==='g'){g.lineTo(x,-y-h+w*.8);g.quadraticCurveTo(x,-y-h+w*.25,x+w/2,-y-h);g.quadraticCurveTo(x+w,-y-h+w*.25,x+w,-y-h+w*.8)}else if(a){g.lineTo(x,-y-h+w/2);g.arc(x+w/2,-y-h+w/2,w/2,Math.PI,0)}else{g.lineTo(x,-y-h);g.lineTo(x+w,-y-h)}g.lineTo(x+w,-y);g.closePath()};
 const win=(x,y,w,h,o={})=>{const on=o.on??r()<.42+.25*k;path(x-1.2,y-1.2,w+2.4,h+2.4,o.a);g.fillStyle='rgba(16,8,30,.45)';g.fill();path(x,y,w,h,o.a);
  const v=.65+r()*.35;g.fillStyle=on?lin(0,-y-h,0,-y,`rgba(255,${206*v|0},${112*v|0},1)`,`rgba(255,${232*v|0},${168*v|0},1)`):lin(x,-y-h,x+w,-y,mixc('#8c6f94','#223058',k),mixc('#33284a','#0b1128',k));g.fill();
  g.strokeStyle='rgba(30,16,34,.6)';g.lineWidth=1;g.beginPath();const nx=o.nx??(w>9?2:1),ny=o.ny??Math.max(1,Math.round(h/12));for(let i=1;i<nx;i++){g.moveTo(x+w*i/nx,-y);g.lineTo(x+w*i/nx,-y-h+(o.a?w*.3:0))}for(let i=1;i<ny;i++){g.moveTo(x,-y-h*i/ny);g.lineTo(x+w,-y-h*i/ny)}g.stroke()};
 const grid=(x,y,w,h,nx,ny,ww,wh,o)=>{for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)win(x+(i+.5)*w/nx-ww/2,y+(j+.5)*h/ny-wh/2,ww,wh,o)};
 const glow=(x,y,R,a=.5,c='255,205,120')=>{const l=g.createRadialGradient(x,-y,0,x,-y,R);l.addColorStop(0,`rgba(${c},${a})`);l.addColorStop(1,`rgba(${c},0)`);g.fillStyle=l;g.fillRect(x-R,-y-R,R*2,R*2)};
 const text=(s,x,y,z,c='#ffe9b8')=>{g.font=`700 ${z}px Rokkitt,Rockwell,Georgia,serif`;g.textAlign='center';g.fillStyle='rgba(20,8,24,.6)';g.fillText(s,x+1,-y+1);g.fillStyle=c;g.fillText(s,x,-y)};
 const column=(x,y,w,h)=>{g.fillStyle=lin(x,0,x+w,0,mixc('#7a5c6c','#2a3252',k),mixc('#ffe0b8','#c0a98e',k),mixc('#a87c74','#4a4a60',k));g.fillRect(x,-y-h,w,h);cap('stone',x-2,y+h-4,w+4,5);cap('stone',x-2,y,w+4,4)};
 const tree=(x,z,pal,y=0)=>{const P=pal||[['#4a2438','#e8912f'],['#46203a','#d4582f'],['#4d3030','#ffc540'],['#2c2c3c','#8b8a4a']][r()*4|0];g.strokeStyle=mixc('#35202e','#0d1024',k);g.lineCap='round';g.lineWidth=z*.07;g.beginPath();g.moveTo(x,-y+2);g.lineTo(x+z*.02,-y-z*.55);g.stroke();g.lineWidth=z*.03;g.beginPath();g.moveTo(x,-y-z*.32);g.lineTo(x-z*.2,-y-z*.6);g.moveTo(x,-y-z*.38);g.lineTo(x+z*.2,-y-z*.66);g.stroke();
  const n=420,B=[];for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r()),dx=Math.cos(a)*d*.4,dy=Math.sin(a)*d*.36;B.push([dx,dy,(dx*.9-dy*1.1)+r()*.22])}B.sort((a,b)=>a[2]-b[2]);
  for(const[dx,dy,l]of B){const v=clamp(l+.38,0,1);g.fillStyle=mixc(mixh(P[0],P[1],v),k>.01?mixh('#0b1328','#4a4650',v*.8):P[0],k*.82);g.beginPath();g.ellipse(x+dx*z,-y-z*.68+dy*z,z*(.026+r()*.034),z*(.02+r()*.026),r()*3,0,7);g.fill()}};
 const lamp=(x,y=0,h=62)=>{g.fillStyle=mixc('#2a1c30','#0a1020',1*k);g.fillRect(x-1.5,-y-h,3,h);g.fillRect(x-4,-y-5,8,5);glow(x,y+h+5,46,.5+.3*k);g.fillStyle='#fff1c9';g.beginPath();g.arc(x,-y-h-5,5.5,0,7);g.fill()};
 return{g,k,r,lin,poly,wall,cap,win,grid,glow,text,column,tree,lamp,face,path}}
const mixh=(a,b,k)=>{a=rgb(a);b=rgb(b);return'#'+a.map((v,i)=>(v+(b[i]-v)*k|0).toString(16).padStart(2,'0')).join('')};

const bellTop=(q,x,w,y,h,n)=>{const{win,g,lin}=q;for(let i=0;i<n;i++){const W=w*.62/n*1.1,X=x+w*(.12+.76*(i+.5)/n)-W/2;q.path(X,y,W,h,1);g.fillStyle=lin(0,-y-h,0,-y,'#3a2238','#ffc766');g.fill();g.fillStyle='#3a2234';g.beginPath();g.arc(X+W/2,-y-h*.55,W*.3,Math.PI,0);g.lineTo(X+W*.9,-y-h*.36);g.lineTo(X+W*.1,-y-h*.36);g.fill()}};
const clock=(q,x,y,R)=>{const g=q.g;q.glow(x,y,R*2.6,.45,'255,225,160');g.fillStyle='#fff3d2';g.beginPath();g.arc(x,-y,R,0,7);g.fill();g.strokeStyle='#33254d';g.lineWidth=2;g.stroke();for(let i=0;i<12;i++){const a=i*.5236;g.beginPath();g.moveTo(x+Math.sin(a)*R*.8,-y-Math.cos(a)*R*.8);g.lineTo(x+Math.sin(a)*R*.92,-y-Math.cos(a)*R*.92);g.stroke()}g.beginPath();g.moveTo(x,-y-R*.7);g.lineTo(x,-y);g.lineTo(x+R*.45,-y+R*.28);g.stroke()};
const PAINT=[
q=>{ // Michigan Stadium
 const{wall,cap,grid,win,text,glow,g,poly,tree,lamp}=q;
 for(const x of[70,300,740,970]){g.fillStyle='#2c2138';g.fillRect(x-2,-238,4,150);g.fillRect(x-24,-240,48,16);for(let i=0;i<6;i++){g.fillStyle='#fff6d8';g.fillRect(x-22+i*8,-238,5,12)}glow(x,232,70,.5,'255,240,200')}
 wall('brick',110,0,250,190);wall('brick',680,0,250,190);for(const x of[122,692]){for(let j=0;j<2;j++)grid(x,92+j*42,226,40,12,1,16,30,{on:true,nx:1,ny:2})}cap('stone',104,190,262,8);cap('stone',674,190,262,8);
 for(const x of[104,336,674,906]){wall('brick',x,0,30,206);cap('stone',x-3,206,36,6)}
 poly('dark',[[360,100],[400,132],[640,132],[680,100]],360,320);g.fillStyle='#0c1830';g.fillRect(440,-206,160,62);g.fillStyle='#22365c';g.fillRect(446,-200,148,50);text('GO BLUE',520,166,30,'#ffcb05');g.fillStyle='#2a2038';g.fillRect(462,-144,6,16);g.fillRect(572,-144,6,16);
 wall('brick',20,0,1000,96);cap('stone',14,96,1012,8);for(let i=0;i<25;i++){const x=34+i*39.6;if(i>10&&i<14)continue;win(x,10,22,62,{a:1,on:i%3!==1,nx:2,ny:3});wall('brick',x+27.5,0,5,96)}
 wall('stone',462,0,116,118);cap('stone',456,118,128,8);for(let i=0;i<3;i++)win(474+i*33,0,26,66,{a:1,on:true});text('MICHIGAN STADIUM',520,86,12.5,q.k>.5?'#ffe9b8':'#3a2234');
 for(const x of[0,1036])tree(x,120);for(const x of[230,430,610,810])lamp(x,0,50)},
q=>{ // Yost
 const{wall,cap,win,text,poly,g,tree,lamp}=q;
 poly('slate',[[60,120],[110,186],[180,212],[320,222],[460,212],[530,186],[580,120]],60,520);g.strokeStyle='rgba(20,12,34,.25)';g.lineWidth=1;for(let x=90;x<570;x+=16){g.beginPath();g.moveTo(x,-120);g.lineTo(320+(x-320)*.9,-206);g.stroke()}
 wall('brick',50,0,540,126);cap('stone',44,126,552,7);
 for(let i=0;i<11;i++){if(i>3&&i<7)continue;const x=64+i*47.5;win(x,16,33,88,{a:1,on:true,nx:3,ny:6});wall('brick',x+37,0,7,126)}
 poly('brick',[[236,0],[236,150],[320,196],[404,150],[404,0]],236,168);g.strokeStyle='#ffdcae';g.globalAlpha=.6;g.lineWidth=5;g.beginPath();g.moveTo(232,-150);g.lineTo(320,-199);g.lineTo(408,-150);g.stroke();g.globalAlpha=1;
 win(264,58,112,88,{a:1,on:true,nx:6,ny:5});text('YOST ICE ARENA',320,42,15);for(let i=0;i<4;i++)win(262+i*30,0,25,34,{on:true,nx:2,ny:1});
 tree(18,130);tree(622,112);lamp(214);lamp(426)},
q=>{ // Law Quad
 const{wall,cap,win,poly,g,tree,lamp}=q;
 const wing=(x,w)=>{poly('slate',[[x-6,124],[x+22,184],[x+w-22,184],[x+w+6,124]],x,w);wall('stone',x,0,w,126);cap('stone',x-4,124,w+8,6);const n=Math.round(w/44);for(let i=0;i<n;i++){const X=x+(i+.5)*w/n;win(X-12,18,24,34,{nx:3,ny:2});win(X-12,72,24,34,{nx:3,ny:2});if(i%2===0){poly('stone',[[X-15,130],[X-15,154],[X,174],[X+15,154],[X+15,130]],X-15,30);win(X-6,134,12,20,{a:'g',on:true})}}for(const X of[x+w*.3,x+w*.72]){wall('brick',X,180,14,34);cap('stone',X-2,214,18,4)}};
 wing(40,270);wing(510,270);
 poly('slate',[[290,190],[330,262],[490,262],[530,190]],290,240);wall('stone',296,0,228,196);cap('stone',290,196,240,7);
 for(let i=0;i<3;i++)win(326+i*62,74,44,108,{a:'g',on:true,nx:4,ny:7});
 for(const x of[284,512]){wall('stone',x,0,26,286);cap('stone',x-3,286,32,6);poly('stone',[[x,292],[x+13,342],[x+26,292]],x,26);for(const y of[210,240])win(x+8,y,10,20,{a:'g',on:false})}
 win(378,0,64,62,{a:'g',on:true,nx:4,ny:3});g.strokeStyle='rgba(255,226,180,.5)';g.lineWidth=4;q.path(374,0,72,68,'g');g.stroke();
 for(let x=300;x<520;x+=16){wall('stone',x,203,9,9)}
 tree(14,150);tree(806,140);tree(250,84);tree(580,80);lamp(350);lamp(470)},
q=>{ // Michigan Union on State Street
 const{wall,cap,win,grid,poly,g,tree,lamp,text}=q;
 for(const[x,w]of[[50,280],[470,280]]){poly('slate',[[x-6,150],[x+20,196],[x+w-20,196],[x+w+6,150]],x,w);wall('brick',x,0,w,152);cap('stone',x-5,150,w+10,7);cap('stone',x,48,w,4);grid(x+8,54,w-16,94,8,2,18,32,{nx:2,ny:3});for(let i=0;i<8;i++)win(x+8+(i+.5)*(w-16)/8-10,6,20,36,{a:1,on:true});for(let i=0;i<3;i++){const X=x+w*(.22+i*.28);poly('brick',[[X-14,158],[X-14,178],[X,192],[X+14,178],[X+14,158]],X-14,28);win(X-6,160,12,18)}}
 wall('brick',318,0,164,318);for(const x of[314,464])for(let y=0;y<318;y+=18)wall('stone',x,y,y%36?22:16,9);
 cap('stone',310,318,180,8);cap('stone',314,206,172,6);for(let x=312;x<484;x+=22)wall('brick',x,326,13,14);
 for(let i=0;i<3;i++)win(340+i*44,222,30,78,{a:1,on:true,nx:3,ny:6});for(let j=0;j<2;j++)for(let i=0;i<3;i++)win(344+i*42,100+j*50,24,36,{nx:2,ny:3});
 wall('stone',328,0,144,84);cap('stone',322,84,156,7);for(let i=0;i<3;i++)win(340+i*44,14,32,58,{a:1,on:true,nx:2,ny:3});text('MICHIGAN UNION',400,74,10,q.k>.5?'#ffe9b8':'#3a2234');for(let i=0;i<4;i++){g.fillStyle=mixc('#c9a08c','#4e5672',q.k);g.fillRect(326-i*6,-14+i*3.5,148+i*12,3.4)}
 g.fillStyle='#1c1a2c';g.fillRect(598,-104,4,104);g.fillStyle='#17684a';g.fillRect(556,-106,92,20);g.strokeStyle='#e8fff2';g.lineWidth=1;g.strokeRect(558,-104,88,16);text('STATE ST',602,91,14,'#fff');
 tree(14,150);tree(790,150);tree(262,70);lamp(292);lamp(508)},
q=>{ // The Diag and Hatcher Library
 const{wall,cap,win,grid,column,poly,g,tree,lamp,text}=q;
 wall('brick',220,0,420,262);cap('stone',214,262,432,8);grid(230,196,400,62,15,2,11,20);
 wall('stone',130,0,600,196);cap('stone',122,190,616,12);cap('stone',130,46,600,5);
 for(const x of[142,600])grid(x,54,118,130,4,2,18,46,{nx:2,ny:4});for(const x of[142,600])grid(x,4,118,42,4,1,16,24);
 g.fillStyle='rgba(20,10,34,.55)';g.fillRect(262,-184,336,136);for(let i=0;i<9;i++)win(275+i*36,60,20,104,{a:1,on:true,nx:2,ny:7});for(let i=0;i<10;i++)column(262+i*35.9,50,12,134);
 cap('stone',256,184,348,12);for(let i=0;i<3;i++)win(388+i*32,0,24,40,{on:true});text('HATCHER GRADUATE LIBRARY',430,196,11,q.k>.5?'#ffe9b8':'#3a2234');
 for(let i=0;i<6;i++){g.fillStyle=mixc('#d8ab92','#525a76',q.k);g.fillRect(372-i*7,-20+i*3.4,116+i*14,3.3)}
 g.fillStyle=mixc('#f2dcc4','#8b93ad',q.k);g.fillRect(100,-296,3.4,296);g.fillStyle='#ffcb05';g.beginPath();g.moveTo(103,-292);g.bezierCurveTo(122,-302,134,-280,158,-290);g.lineTo(158,-262);g.bezierCurveTo(134,-252,122,-274,103,-264);g.fill();
 tree(30,170);tree(200,96);tree(676,110);tree(820,176);lamp(320);lamp(540)},
q=>{ // Burton Tower and Hill Auditorium
 const{wall,cap,win,column,poly,g,tree,lamp,text}=q;
 wall('brick',330,0,410,150);cap('stone',322,150,426,12);poly('slate',[[350,162],[380,184],[690,184],[720,162]],350,370);g.fillStyle='rgba(20,10,34,.5)';g.fillRect(410,-140,250,120);for(let i=0;i<5;i++)win(424+i*48,18,30,92,{on:true,nx:3,ny:5});for(let i=0;i<6;i++)column(408+i*47.6,16,13,122);text('HILL AUDITORIUM',535,151,12,q.k>.5?'#ffe9b8':'#3a2234');for(const x of[346,690])for(const y of[16,84])win(x,y,30,42,{a:1});for(let i=0;i<4;i++){g.fillStyle=mixc('#d8ab92','#525a76',q.k);g.fillRect(398-i*6,-14+i*3.5,274+i*12,3.4)}
 const x=130,w=104;wall('stone',x-16,0,w+32,70);cap('stone',x-20,70,w+40,6);wall('stone',x,76,w,250);for(let i=0;i<4;i++){wall('stone',x+4+i*28,76,11,250)}for(let i=0;i<3;i++)for(let j=0;j<8;j++)win(x+18+i*28,88+j*26,11,18,{ny:2});
 cap('stone',x-5,326,w+10,7);wall('stone',x,333,w,34);clock(q,x+w/2,300,25);wall('stone',x+5,333,w-10,92);bellTop(q,x+5,w-10,344,68,3);cap('stone',x,425,w,7);poly('copper',[[x+4,432],[x+22,456],[x+w-22,456],[x+w-4,432]],x,w);poly('copper',[[x+22,456],[x+w/2,492],[x+w-22,456]],x+22,w-44);q.path(x+36,0,32,48,1);g.fillStyle='#ffd27a';g.fill();
 tree(40,160);tree(290,104);tree(776,150);lamp(270);lamp(392);lamp(678)},
null,
q=>{ // Duderstadt Center
 const{wall,cap,win,grid,poly,g,tree,lamp,text,lin}=q;
 wall('brick',40,0,270,178);cap('conc',34,178,282,8);grid(52,16,246,150,7,3,24,32,{nx:2,ny:2});wall('brick',590,0,240,150);cap('conc',584,150,252,8);grid(600,14,220,126,6,3,24,26,{nx:2,ny:2});
 wall('conc',300,0,300,222);cap('conc',292,222,316,9);
 g.fillStyle=lin(312,-214,588,0,'#ffd98c','#fff0c4','#f0b45c');g.fillRect(312,-212,276,212);
 for(let i=0;i<34;i++){g.fillStyle=`rgba(120,70,40,${.12+q.r()*.22})`;const X=316+q.r()*262;g.fillRect(X,-(((q.r()*4)|0)*53+2)-10-q.r()*20,4+q.r()*14,10+q.r()*20)}
 g.strokeStyle='rgba(36,30,54,.85)';g.lineWidth=2;g.beginPath();for(let i=0;i<=12;i++){g.moveTo(312+i*23,0);g.lineTo(312+i*23,-212)}for(let j=0;j<=8;j++){g.moveTo(312,-j*26.5);g.lineTo(588,-j*26.5)}g.stroke();g.lineWidth=6;g.beginPath();for(const y of[53,106,159]){g.moveTo(312,-y);g.lineTo(588,-y)}g.stroke();q.glow(450,90,260,.28);
 g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(340,-212);g.lineTo(410,-212);g.lineTo(350,0);g.lineTo(312,0);g.lineTo(312,-100);g.fill();
 g.fillStyle='#1e1c34';g.fillRect(372,-66,156,20);text('DUDERSTADT CENTER',450,51,14);
 tree(10,130);tree(180,70);tree(700,74);tree(846,140);lamp(286);lamp(616)},
q=>{ // Lurie Tower
 const{wall,cap,win,poly,g,tree,lamp,glow}=q;
 for(const[x,w,h]of[[150,300,26],[-40,300,20],[400,320,22]]){g.fillStyle=mixc('#6b5a3c','#16283a',q.k);g.beginPath();g.ellipse(x+w/2,2,w/2,h,0,Math.PI,0);g.fill()}
 const x=258,w=104;wall('brick',x-10,8,w+20,50);cap('conc',x-14,58,w+28,6);wall('brick',x,64,w,262);wall('conc',x+w/2-13,64,26,262);for(let j=0;j<9;j++)win(x+w/2-6,76+j*27,12,19,{on:true,nx:1,ny:2});
 for(const y of[140,220])cap('conc',x-2,y,w+4,4);cap('conc',x-7,326,w+14,9);
 for(const X of[x,x+w-20])wall('brick',X,335,20,92);g.fillStyle=q.lin(0,-427,0,-335,'#3a2238','#ffc766');g.fillRect(x+20,-427,w-40,92);bellTop(q,x+14,w-28,337,86,2);cap('conc',x-5,427,w+10,8);
 poly('copper',[[x-6,435],[x+w/2,488],[x+w+6,435]],x,w);g.fillStyle='#ffcb05';g.fillRect(x+w/2-1,-498,2,12);glow(x+w/2,380,130,.4);q.path(x+36,8,32,40,1);g.fillStyle='#ffd27a';g.fill();
 tree(40,150);tree(150,110);tree(470,120);tree(580,160);lamp(214,10);lamp(406,10)}];

function build(H,W,D){
 const U=clamp((H-150)/600,.55,1.12)*(W<700?.86:1),make=(w,h,f)=>{const o=document.createElement('canvas');o.width=Math.ceil(w*D);o.height=Math.ceil(h*D);const g=o.getContext('2d');g.scale(D,D);f(g);o.w=w;o.h=h;return o};
 const pad=70,sprites=STOPS.map((s,i)=>PAINT[i]&&make((s.w+pad*2)*U,(s.h+100)*U,g=>{g.scale(U,U);g.translate(pad,s.h+88);PAINT[i](kit(g,nightAt(s.x),seed(40+i)))}));
 // hazy skyline that repeats, in dusk and night versions
 const TW=1900,line=(k,h,near)=>make(TW,h,g=>{const r=seed(near?9:4),q=kit(g,k,r),wrap=(x,f)=>{for(const o of[-TW,0,TW]){g.save();g.translate(x+o,0);f();g.restore()}};
  const blob=(base,z,col,step)=>{g.fillStyle=col;for(let x=0;x<TW;x+=step){const s=z*(.7+r()*.7),y=base+Math.sin(x/TW*12.566)*8,B=Array.from({length:10},()=>[r()*6.3,r()*s*.6,s*(.16+r()*.24)]);wrap(x,()=>B.forEach(([a,d,R])=>{g.beginPath();g.arc(Math.cos(a)*d,y-s*.5+Math.sin(a)*d*.8,R,0,7);g.fill()}))}g.fillRect(0,base-z*.1,TW,h)};
  if(!near){blob(h-46,26,mixc('#a5617a','#15264a',k),14);for(let x=0;x<TW-110;){const w=50+r()*90,b=60+r()*60;g.fillStyle=q.lin(0,h-b,0,h,mixc('#93587a','#13213f',k),mixc('#7a4a70','#0f1a36',k));g.fillRect(x,h-b,w,b);for(let y=h-b+9;y<h-10;y+=13)for(let X=x+7;X<x+w-8;X+=11){const v=r(),b=r();if(v<.3+.2*k){g.fillStyle=`rgba(255,215,140,${.35+b*.4})`;g.fillRect(X,y,4,6)}}x+=w+20+r()*70}blob(h-14,30,mixc('#7d4a6c','#0f1c38',k),17)}
  else{blob(h-30,44,mixc('#5f3858','#0c1730',k),24);blob(h-6,36,mixc('#4a2c4c','#0a1228',k),20)}});
 const far=[0,1].map(k=>line(k,190*U,false)),mid=[0,1].map(k=>line(k,110*U,true));
 const trees=[0,1].map(k=>[1,2,3,4,5,6].map(s=>make(190*U,190*U,g=>{g.scale(U,U);g.translate(95,184);kit(g,k,seed(s*7)).tree(0,120+s*9)})));
 const bus=make(230,84,g=>{g.translate(12,76);const q=kit(g,0,seed(2));g.fillStyle=q.lin(0,-64,0,-8,'#2b6cb4','#0d3a70','#07264d');g.beginPath();g.roundRect(0,-66,196,58,8);g.fill();g.fillStyle='#ffcb05';g.fillRect(0,-26,196,5);g.fillStyle='#0a1c38';g.fillRect(8,-58,180,24);for(let i=0;i<6;i++){g.fillStyle=q.lin(0,-58,0,-34,'#ffe7a8','#ffc864');g.fillRect(10+i*27,-57,24,22);g.fillStyle='rgba(50,30,50,.6)';if(i%2){g.beginPath();g.arc(22+i*27,-44,5,0,7);g.fill();g.fillRect(16+i*27,-40,12,5)}}g.fillStyle='#bfe0ff';g.fillRect(173,-57,19,26);g.fillStyle='#ffb52e';g.font='700 9px Figtree,sans-serif';g.fillText('NORTH CAMPUS',62,-13);
  for(const x of[36,154]){g.fillStyle='#0a0a14';g.beginPath();g.arc(x,-7,13,0,7);g.fill();g.fillStyle='#8892a8';g.beginPath();g.arc(x,-7,6,0,7);g.fill()}g.fillStyle='#fff6d0';g.fillRect(192,-20,5,7);g.fillStyle='#ff4a3a';g.fillRect(-1,-22,3,8)});
 return{U,sprites,far,mid,trees,bus,TW}}
return{build,nightAt,sm,clamp,seed,mixc}
})();
