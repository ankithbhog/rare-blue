// The world behind the game: a WebGL sky (clouds, stars, aurora, moon) and a 2D layer (campus, balloon, particles).
// Heights are in points: the balloon's height is the player's running score, 0 to 700.
const Scene=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,PX=12;
const sky=document.getElementById('sky'),cv=document.getElementById('world'),c=cv.getContext('2d');
const S={alt:0,goal:0,vel:0,mode:'home',flame:0,flash:0,shake:0,dip:0,aura:[255,203,5]};
let W=1,H=1,D=1,q=.85,ground=null,last=0,slow=0,n=0;
const B={x:0,y:0,s:1,init:0};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const seed=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

const FRAG=`precision highp float;uniform vec2 r;uniform float t,a,span,fl;uniform vec3 au;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;w*=.5;}return s;}
vec3 grad(float y){vec3 k=mix(vec3(1.,.70,.40),vec3(.93,.47,.42),smoothstep(-4.,22.,y));k=mix(k,vec3(.47,.36,.58),smoothstep(12.,55.,y));k=mix(k,vec3(.13,.29,.55),smoothstep(38.,130.,y));k=mix(k,vec3(.02,.13,.29),smoothstep(110.,310.,y));return mix(k,vec3(.008,.018,.055),smoothstep(270.,600.,y));}
float stars(vec2 p,float d){vec2 i=floor(p*d),f=fract(p*d)-.5;float h=h2(i);if(h<.86)return 0.;vec2 o=vec2(h2(i+3.1),h2(i+8.7))*.7-.35;float m=length(f-o),b=(h-.86)/.14;return b*b*(smoothstep(.10,.0,m)+.25*smoothstep(.3,.0,m))*(.7+.3*sin(t*(1.+3.*h2(i+1.7))+h*90.));}
void main(){vec2 u=gl_FragCoord.xy/r;float as=r.x/r.y;vec2 p=vec2((u.x-.5)*as,u.y);float y=a+u.y*span;vec3 k=grad(y);
float low=1.-smoothstep(0.,110.,a);vec2 sp=p-vec2(.16*as,.16-a*.008);k+=vec3(1.,.55,.22)*(.55*exp(-dot(sp,sp)*9.)+.5*exp(-dot(sp,sp)*70.))*low;
float nt=smoothstep(110.,400.,y);
if(nt>0.){vec2 q=p+vec2(0.,a*.0035);k+=nt*(vec3(.85,.92,1.)*stars(q,26.)*1.1+vec3(1.,.93,.78)*stars(q+4.,13.)*1.3+vec3(.7,.8,1.)*stars(q+9.,55.)*.6);
float mw=smoothstep(380.,600.,y);if(mw>0.){vec2 m=mat2(.8,.6,-.6,.8)*(q-vec2(0.,2.4));float bd=exp(-m.y*m.y*7.);float f=fb(m*3.+2.),g=fb(m*7.);k+=mw*bd*(vec3(.30,.26,.42)*f*f*1.6+vec3(.42,.30,.22)*f*g*.7)*(1.-.6*smoothstep(.5,.7,g));}
float am=smoothstep(270.,360.,y)*(1.-smoothstep(500.,600.,y));if(am>0.){float w=fb(vec2(p.x*1.6+t*.03,t*.02));for(int i=0;i<2;i++){float fi=float(i);float b=.32+.26*fi+(w-.5)*.75+.05*sin(p.x*5.+t*.25+fi*2.)-(a-370.)*.0022;float e=u.y-b;float c=smoothstep(-.015,.02,e)*exp(-max(e,0.)*4.6);float ray=.45+.55*ns(vec2(p.x*24.+w*9.+fi*7.,t*.35));k+=am*c*ray*mix(vec3(.10,.80,.52),vec3(.42,.25,.85),clamp(e*3.2,0.,1.))*.55;}}}
float mv=smoothstep(400.,470.,a);if(mv>0.){vec2 m=p-vec2(.30*as,.74-(a-560.)*.0008);float R=.115*min(1.,.45+as*.5),d=length(m);if(d<R){vec3 nn=vec3(m,sqrt(R*R-d*d))/R;float cr=fb(nn.xy*3.2+5.),c2=fb(nn.xy*11.);float l=clamp(dot(nn,normalize(vec3(-.55,.35,.62))),0.,1.);vec3 mc=vec3(.95,.93,.87)*(.42+.62*smoothstep(.3,.62,cr))*(.78+.4*c2)*(.03+1.05*l);k=mix(k,mc,smoothstep(R,R-2.5/r.y,d)*mv);}k+=mv*vec3(.35,.42,.6)*exp(-max(d-R,0.)*13.)*.3*step(R,d);}
for(int i=0;i<2;i++){float fi=float(i),par=mix(.55,1.,fi),yy=a*par+u.y*span;float cv=smoothstep(26.,80.,y)*(1.-smoothstep(230.,310.,y))*.95+.32*(1.-smoothstep(20.,60.,y))*step(fi,.5);cv+=.3*smoothstep(170.,215.,y)*(1.-smoothstep(230.,290.,y));if(cv<=0.01)continue;
vec2 cp=vec2(p.x*mix(1.5,1.05,fi)+t*mix(.008,.018,fi)+fi*13.,yy*.034);cp+=.35*vec2(fb(cp*1.4+3.),0.);float d=fb(cp*1.5);float dn=smoothstep(.66-.27*cv,.92-.27*cv,d);if(dn<=.003)continue;
float l=clamp((d-fb(cp*1.5+vec2(.16,-.20)))*2.6+.5,0.,1.);float hi=smoothstep(40.,190.,y);
vec3 lit=mix(vec3(1.,.78,.58),vec3(.66,.76,.95),hi),sh=mix(vec3(.50,.33,.45),vec3(.07,.15,.32),hi);vec3 cc=mix(sh,lit,l*l*(3.-2.*l));cc=mix(cc,k,.18);k=mix(k,cc,dn*mix(.72,.88,fi)*clamp(cv*1.3,0.,1.));}
k+=au*fl*.35*exp(-dot(p-vec2(0.,.62),p-vec2(0.,.62))*3.5);
k*=1.-.32*dot(u-.5,u-.5)*1.7;k+=(h2(gl_FragCoord.xy+fract(t)*61.)-.5)*.018;gl_FragColor=vec4(k,1.);}`;
let gl=null,U={};
try{gl=sky.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
 if(gl){const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('link');gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const k of ['r','t','a','span','fl','au'])U[k]=gl.getUniformLocation(pr,k)}}catch(e){console.warn('Sky shader unavailable, using a plain gradient',e);gl=null}
sky.addEventListener('webglcontextlost',()=>{gl=null});

function sizeSky(){sky.width=Math.max(2,Math.round(W*q));sky.height=Math.max(2,Math.round(H*q));gl?.viewport(0,0,sky.width,sky.height)}
function resize(){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;sizeSky();ground=drawGround();B.init=0;if(still)frame(performance.now())}

// Campus at dusk, painted once and then scrolled away as the balloon rises.
function drawGround(){const o=document.createElement('canvas'),gh=Math.min(620,H*.8);o.width=W*D;o.height=gh*D;const g=o.getContext('2d');g.scale(D,D);const r=seed(11);
 const lin=(x0,y0,x1,y1,...s)=>{const l=g.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>l.addColorStop(i/(s.length-1),k));return l};
 const trees=(base,amp,size,col,step)=>{g.fillStyle=col;for(let x=-40;x<W+40;x+=step){const y=base+Math.sin(x*.006+size)*amp,k=size*(.7+r()*.7);for(let i=0;i<9;i++){const a=r()*6.3,d=r()*k*.62;g.beginPath();g.arc(x+Math.cos(a)*d,y-k*.55+Math.sin(a)*d*.8,k*(.2+r()*.24),0,7);g.fill()}g.fillRect(x-step,y-k*.3,step*2.4,gh)}};
 const block=(x,w,h,top,bot,lit)=>{const y=gh-h;g.fillStyle=lin(0,y,0,gh,top,bot);g.fillRect(x,y,w,h);g.fillStyle='rgba(255,190,120,.30)';g.fillRect(x+w-2,y,2,h);for(let yy=y+12;yy<gh-14;yy+=17)for(let xx=x+9;xx<x+w-12;xx+=13){const on=r()<lit;g.fillStyle=on?`rgba(255,${200+r()*35|0},${110+r()*50|0},${.45+r()*.5})`:'rgba(12,18,44,.35)';g.fillRect(xx,yy,5.5,9)}};
 trees(gh-118,14,26,'#8a5470',15);
 let x=-20;while(x<W){const w=60+r()*100;block(x,w,92+r()*62,'#6a4668','#54395f',.3);x+=w+r()*50}
 trees(gh-74,10,34,'#4a3357',19);
 const gable=(x,w,h)=>{block(x,w,h,'#3c2f56','#2a2347',.5);g.fillStyle='#352a50';g.beginPath();g.moveTo(x-7,gh-h);g.lineTo(x+w*.12,gh-h-30);g.lineTo(x+w*.88,gh-h-30);g.lineTo(x+w+7,gh-h);g.fill()};
 gable(W*.03,Math.min(210,W*.34),98);gable(W*.40,Math.min(190,W*.26),84);
 // bell tower
 const tw=Math.min(74,W*.15),tx=W*(W<700?.80:.79)-tw/2,th=Math.min(gh-34,W<700?390:500),ty=gh-th;
 const stone=(X,Y,w,h)=>{g.fillStyle=lin(X,0,X+w,0,'#4b3a5c','#7d5d6d','#b98672','#ffc48c');g.fillRect(X,Y,w,h);g.fillStyle=lin(0,Y,0,Y+h,'rgba(30,20,60,0)','rgba(30,20,60,.55)');g.fillRect(X,Y,w,h)};
 stone(tx,ty+tw*1.75,tw,th);g.fillStyle='rgba(40,26,62,.45)';for(let i=0;i<4;i++)g.fillRect(tx+tw*(.13+i*.235),ty+tw*3.1,tw*.05,th);
 for(let yy=ty+tw*3.3;yy<gh-60;yy+=26)for(let i=0;i<3;i++){const on=r()<.45;g.fillStyle=on?'rgba(255,214,120,.9)':'rgba(32,24,60,.75)';g.fillRect(tx+tw*(.215+i*.235),yy,tw*.115,15)}
 stone(tx+tw*.06,ty+tw*.62,tw*.88,tw*1.16);stone(tx-tw*.05,ty+tw*1.72,tw*1.1,5);stone(tx,ty+tw*.6,tw,4);
 for(let i=0;i<3;i++){const X=tx+tw*(.17+i*.24),Y=ty+tw*.86;g.fillStyle=lin(0,Y,0,Y+tw*.8,'#5c3a3a','#ffcf70');g.beginPath();g.moveTo(X,Y+tw*.8);g.lineTo(X,Y);g.arc(X+tw*.08,Y,tw*.08,Math.PI,0);g.lineTo(X+tw*.16,Y+tw*.8);g.fill();g.fillStyle='#3a2438';g.beginPath();g.arc(X+tw*.08,Y+tw*.22,tw*.055,Math.PI,0);g.lineTo(X+tw*.15,Y+tw*.36);g.lineTo(X+tw*.01,Y+tw*.36);g.fill()}
 g.fillStyle=lin(tx,0,tx+tw,0,'#2f4152','#4f7274','#a9a187');g.beginPath();g.moveTo(tx-2,ty+tw*.6);g.lineTo(tx+tw/2,ty);g.lineTo(tx+tw+2,ty+tw*.6);g.fill();
 const cy=ty+tw*2.42,cr=tw*.29;g.save();g.shadowColor='#ffd98a';g.shadowBlur=22;g.fillStyle='#fff3d2';g.beginPath();g.arc(tx+tw/2,cy,cr,0,7);g.fill();g.restore();g.strokeStyle='#33254d';g.lineWidth=2;g.beginPath();g.arc(tx+tw/2,cy,cr,0,7);g.moveTo(tx+tw/2,cy-cr*.72);g.lineTo(tx+tw/2,cy);g.lineTo(tx+tw/2+cr*.5,cy+cr*.25);g.stroke();
 trees(gh-34,8,46,'#241d40',22);trees(gh-2,6,42,'#130f2a',20);
 for(let i=0;i<W/110;i++){const X=40+i*110+r()*40,Y=gh-20-r()*8,l=g.createRadialGradient(X,Y,0,X,Y,30);l.addColorStop(0,'rgba(255,224,150,.95)');l.addColorStop(.12,'rgba(255,200,110,.5)');l.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=l;g.fillRect(X-30,Y-30,60,60)}
 const hz=g.createLinearGradient(0,gh*.35,0,gh);hz.addColorStop(0,'rgba(255,170,110,0)');hz.addColorStop(.75,'rgba(255,160,110,.13)');hz.addColorStop(1,'rgba(30,18,50,.25)');g.globalCompositeOperation='source-atop';g.fillStyle=hz;g.fillRect(0,0,W,gh);o.gh=gh;return o}

const R=seed(5),motes=Array.from({length:90},()=>({x:R(),y:R(),z:.25+R()*R()*1.1,p:R()*6}));
const birds=Array.from({length:7},(_,i)=>({x:R(),h:28+R()*110,z:.5+R()*.6,s:.012+R()*.012,p:R()*6}));
let bits=[],rings=[],shoot=null;
function burst(k){const col=S.aura;rings.push({t:0,col});if(k>1)rings.push({t:-.18,col});const N=still?0:[10,26,60,130][k];for(let i=0;i<N;i++){const a=Math.random()*6.283,v=60+Math.random()*[120,190,280,420][k];bits.push({x:B.x,y:B.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:0,m:.9+Math.random()*1.5,s:1+Math.random()*2.6,c:Math.random()<.6?col:[255,255,255]})}}

// Balloon: a surface of revolution drawn as shaded strips, so the stripes really turn.
const prof=v=>v<.62?Math.sin(Math.acos(clamp(1-v/.62,-1,1))):mix(1,.2,Math.pow((v-.62)/.38,1.55));
const ROWS=22,P=Array.from({length:ROWS+1},(_,i)=>{const v=i/ROWS;return[prof(v),v]});
const px=(x,y,r,s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
function balloon(x,y,s,t,night){const rot=t*.16,RX=92,TH=214,top=-168;c.save();c.translate(x,y);c.scale(s,s);c.rotate(Math.sin(t*.7)*.025+clamp(S.vel*.0004,-.05,.05));
 const f=S.flame,A=S.aura.join();c.globalCompositeOperation='lighter';c.fillStyle=px(0,-60,250,[[0,`rgba(${A},${.10+.22*night+.25*f})`],[1,`rgba(${A},0)`]]);c.fillRect(-250,-310,500,500);c.globalCompositeOperation='source-over';
 c.strokeStyle='#2a2030';c.lineWidth=1.3;c.beginPath();for(const k of [-1,-.4,.4,1]){c.moveTo(k*17,46);c.lineTo(k*25,92)}c.stroke();
 const n=48,lx=.75;for(let i=0;i<n;i++){const a0=-1.5708+i/n*3.1416,a1=-1.5708+(i+1.35)/n*3.1416,am=(a0+a1)/2,g=Math.floor(((am+rot)/6.2832*16)%16+16)%2,seam=Math.abs((((am+rot)/6.2832*16)%1+1)%1-.5)>.45?.86:1;
  const l=(.34+.72*Math.max(0,Math.cos(am-lx)))*seam*(1-.25*night)+f*.25+night*.12;const k=g?[255,203,5]:[14,66,122];const cs=k.map(v=>Math.min(255,v*l+(g?0:10))|0);
  c.fillStyle=`rgb(${cs})`;c.beginPath();P.forEach(([w,v],j)=>c[j?'lineTo':'moveTo'](RX*w*Math.sin(a0),top+v*TH));for(let j=ROWS;j>=0;j--)c.lineTo(RX*P[j][0]*Math.sin(Math.min(a1,1.5708)),top+P[j][1]*TH);c.fill()}
 c.save();c.beginPath();P.forEach(([w,v],j)=>c[j?'lineTo':'moveTo'](-RX*w,top+v*TH));for(let j=ROWS;j>=0;j--)c.lineTo(RX*P[j][0],top+P[j][1]*TH);c.clip();
 let g=c.createLinearGradient(0,top,0,top+TH);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,8,30,.55)');c.fillStyle=g;c.fillRect(-RX,top,RX*2,TH);
 c.fillStyle=px(36,top+52,52,[[0,'rgba(255,250,230,.5)'],[1,'rgba(255,250,230,0)']]);c.fillRect(-RX,top,RX*2,TH);
 c.globalCompositeOperation='lighter';c.fillStyle=px(0,top+TH,170,[[0,`rgba(255,170,60,${.25+.3*night+.5*f})`],[1,'rgba(255,120,20,0)']]);c.fillRect(-RX,top,RX*2,TH);c.restore();
 // burner
 c.globalCompositeOperation='lighter';const fh=10+f*46+Math.sin(t*31)*3*(.3+f);c.fillStyle=px(0,58,26+f*44,[[0,`rgba(255,200,110,${.35+f*.6})`],[1,'rgba(255,120,30,0)']]);c.fillRect(-80,-20,160,160);
 for(const [w,k,col] of [[8,1,'rgba(255,140,40,.8)'],[4.5,.66,'rgba(255,240,190,.95)']]){c.fillStyle=col;c.beginPath();c.moveTo(-w,66);c.quadraticCurveTo(-w,66-fh*k*.5,Math.sin(t*23)*2,66-fh*k);c.quadraticCurveTo(w,66-fh*k*.5,w,66);c.fill()}c.globalCompositeOperation='source-over';
 c.fillStyle='#4c4650';c.fillRect(-9,65,18,4);
 // squirrel
 const fur=(X,Y,r)=>px(X+r*.35,Y-r*.4,r*1.7,[[0,'#e69a5c'],[.5,'#b5622c'],[1,'#5e2c14']]),tl=Math.sin(t*2.4)*3+f*4;
 c.fillStyle=fur(26,80,24);c.beginPath();c.moveTo(12,112);c.bezierCurveTo(46,114,48+tl,86,36+tl,72);c.bezierCurveTo(30+tl,62,38+tl,54,48+tl,56);c.bezierCurveTo(32+tl,44,14+tl,58,20,78);c.bezierCurveTo(24,92,14,96,10,106);c.fill();
 const by=S.dip>.05?4:Math.sin(t*2.1)*1.2;c.save();c.translate(-3,by);
 c.fillStyle='#6d3519';for(const k of [-1,1]){c.beginPath();c.moveTo(k*13,80);c.quadraticCurveTo(k*18,64,k*12,61);c.quadraticCurveTo(k*3,66,k*4,76);c.fill()}
 c.fillStyle=fur(0,98,17);c.beginPath();c.ellipse(0,110,15,18,0,0,7);c.fill();c.fillStyle=fur(0,87,17);c.beginPath();c.ellipse(0,87,17,15.5,0,0,7);c.fill();
 c.fillStyle='#f3d8b4';c.beginPath();c.ellipse(0,94,9.5,7,0,0,7);c.fill();c.fillStyle='#22120c';c.beginPath();c.ellipse(0,90.5,2.6,1.9,0,0,7);c.fill();
 const bl=Math.sin(t*.9)>.985?.15:1;for(const k of [-1,1]){c.fillStyle='#170d12';c.beginPath();c.ellipse(k*7.6,84.5,3.1,3.7*bl,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(k*7.6+1.1,83.2,1.05*bl,0,7);c.fill()}
 c.strokeStyle='#5e2c14';c.lineWidth=1.1;c.beginPath();if(S.dip>.05)c.arc(0,98.5,3,3.5,5.9);else c.arc(0,93.5,3,.3,2.8);c.stroke();
 g=c.createLinearGradient(-15,0,15,0);g.addColorStop(0,'#c79600');g.addColorStop(1,'#ffdc4d');c.fillStyle=g;c.beginPath();c.moveTo(-15,99);c.quadraticCurveTo(0,109,15,99);c.lineTo(14,106);c.quadraticCurveTo(0,115,-14,106);c.fill();c.restore();
 // basket
 g=c.createLinearGradient(-30,0,30,0);g.addColorStop(0,'#4a2a18');g.addColorStop(.65,'#a86a36');g.addColorStop(1,'#dc9b58');c.fillStyle=g;c.beginPath();c.moveTo(-29,110);c.lineTo(29,110);c.quadraticCurveTo(28,148,22,150);c.lineTo(-22,150);c.quadraticCurveTo(-28,148,-29,110);c.fill();
 c.strokeStyle='rgba(45,20,8,.42)';c.lineWidth=1;c.beginPath();for(let yy=116;yy<149;yy+=5){c.moveTo(-28,yy);c.quadraticCurveTo(0,yy+3,28,yy)}for(let xx=-24;xx<=24;xx+=6){c.moveTo(xx,112);c.lineTo(xx*.86,149)}c.stroke();
 g=c.createLinearGradient(-32,0,32,0);g.addColorStop(0,'#3b2013');g.addColorStop(1,'#f0b674');c.strokeStyle=g;c.lineWidth=5.5;c.lineCap='round';c.beginPath();c.moveTo(-29,110);c.quadraticCurveTo(0,113.5,29,110);c.stroke();
 for(const k of [-1,1]){c.fillStyle=fur(k*14,109,5);c.beginPath();c.ellipse(k*13-3,108.5,5,4,0,0,7);c.fill()}c.restore()}

function frame(now){const dt=Math.min(.05,(now-last)/1000||.016);last=now;n++;const t=still?20:now/1000;
 if(S.mode!=='climb'){const d=S.goal-S.alt;S.vel=d*3;S.alt=still||Math.abs(d)<.02?S.goal:S.alt+d*(1-Math.exp(-3*dt));S.flame+=(clamp(d/40,0,1)-S.flame)*dt*5}
 S.flash*=Math.exp(-2.6*dt);S.shake*=Math.exp(-5*dt);S.dip*=Math.exp(-1.6*dt);
 const cam=S.alt,small=W<700;
 const T={home:small?[.36,.46,.78]:[.60,.40,1.12],play:small?[.5,.80,.5]:[.115,.56,.78],climb:[.5,.35,small?.72:.95],reveal:[.5,small?.27:.29,small?.66:.8],end:small?[.84,.16,.36]:[.11,.5,.75]}[S.mode];
 if(!small&&S.mode==='play'&&W<1000)T[2]=.5;const hs=clamp(H/800,.6,1.1);T[2]*=hs;
 if(!B.init||still){B.x=T[0]*W;B.y=T[1]*H;B.s=T[2];B.init=1}else{const k=1-Math.exp(-3.2*dt);B.x+=(T[0]*W-B.x)*k;B.y+=(T[1]*H-B.y)*k;B.s+=(T[2]-B.s)*k}
 const idle=Math.abs(S.vel)<2&&S.flash<.02&&S.mode!=='climb';
 if(gl){if(!idle||n%2===0){gl.uniform2f(U.r,sky.width,sky.height);gl.uniform1f(U.t,t);gl.uniform1f(U.a,cam);gl.uniform1f(U.span,H/PX);gl.uniform1f(U.fl,S.flash);gl.uniform3f(U.au,...S.aura.map(v=>v/255));gl.drawArrays(gl.TRIANGLES,0,3)}}
 else sky.style.background=cam<60?'linear-gradient(#214a8c,#775c94 60%,#f0a070)':cam<300?'linear-gradient(#05213f,#214a8c)':'linear-gradient(#02050e,#05213f)';
 // drop sky resolution on slow devices
 if(!document.hidden&&n>30){slow=slow*.95+(dt>.028?1:0)*.05;if(slow>.6&&q>.42){q*=.75;slow=0;sizeSky()}}
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.save();if(S.shake>.02&&!still)c.translate((Math.random()-.5)*14*S.shake,(Math.random()-.5)*14*S.shake);
 const night=sm(60,300,cam),gy=H-ground.gh+cam*PX;if(gy<H)c.drawImage(ground,0,gy,W,ground.gh);
 for(const b of birds){const y=H*.8-(b.h-cam)*PX*b.z;if(y<-20||y>H+20)continue;const X=((b.x+t*b.s)%1.2-.1)*W,w=8*b.z,fl=Math.sin(t*7+b.p)*w*.55;c.strokeStyle=`rgba(32,22,52,${.65*(1-night)})`;c.lineWidth=1.7;c.lineCap='round';c.beginPath();c.moveTo(X-w,y-fl);c.quadraticCurveTo(X-w*.4,y-fl*.4-2,X,y);c.quadraticCurveTo(X+w*.4,y-fl*.4-2,X+w,y-fl);c.stroke()}
 c.globalCompositeOperation='lighter';const st=clamp(S.vel*.32,-60,60);
 for(const m of motes){const y=((m.y*1.2+cam*PX*m.z*1.1/H+(still?0:t*.006*m.z))%1.2)*H-.1*H,X=((m.x+Math.sin(t*.2+m.p)*.012+1)%1)*W,al=(.16+.34*Math.abs(Math.sin(t*.6+m.p)))*m.z;c.strokeStyle=`rgba(${night>.5?'205,225,255':'255,226,175'},${al})`;c.lineWidth=1.9*m.z;c.lineCap='round';c.beginPath();c.moveTo(X,y);c.lineTo(X,y-st*m.z-.01);c.stroke()}
 if(cam>300&&!still){if(!shoot&&Math.random()<dt*.14)shoot={x:Math.random()*W,y:Math.random()*H*.35,l:0};if(shoot){shoot.l+=dt*1.5;const k=shoot.l,X=shoot.x+k*320,Y=shoot.y+k*130,g=c.createLinearGradient(X-130,Y-53,X,Y);g.addColorStop(0,'rgba(200,220,255,0)');g.addColorStop(1,`rgba(235,245,255,${Math.max(0,1-k)})`);c.strokeStyle=g;c.lineWidth=2;c.beginPath();c.moveTo(X-130,Y-53);c.lineTo(X,Y);c.stroke();if(k>1)shoot=null}}
 c.globalCompositeOperation='source-over';
 const by=B.y+(still?0:Math.sin(t*1.1)*7)+S.dip*46;balloon(B.x+(still?0:Math.sin(t*.5)*6),by,B.s,t,night);
 c.globalCompositeOperation='lighter';
 rings=rings.filter(k=>(k.t+=dt)<1.1);if(!still)for(const k of rings)if(k.t>0){const e=1-(1-k.t/1.1)**3;c.strokeStyle=`rgba(${k.col},${(1-k.t/1.1)*.7})`;c.lineWidth=1+10*(1-k.t/1.1);c.beginPath();c.arc(B.x,B.y,40+e*Math.max(W,H)*.6,0,7);c.stroke()}
 bits=bits.filter(k=>(k.l+=dt)<k.m);for(const k of bits){k.vx*=.975;k.vy=k.vy*.975+46*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;const al=1-k.l/k.m;c.fillStyle=`rgba(${k.c},${al*.22})`;c.beginPath();c.arc(k.x,k.y,k.s*3.4,0,7);c.fill();c.fillStyle=`rgba(${k.c},${al})`;c.beginPath();c.arc(k.x,k.y,k.s,0,7);c.fill()}
 c.restore();if(!still)requestAnimationFrame(frame)}
addEventListener('resize',resize);resize();if(!still)requestAnimationFrame(frame);
return{S,burst,still,set(mode,goal){S.mode=mode;if(goal!=null)S.goal=goal;if(still){S.alt=S.goal;frame(0)}},draw:()=>still&&frame(0)}
})();
