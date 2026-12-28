// The world behind the game: a WebGL sky (sunset, clouds, stars, aurora, moon) and a 2D layer (campus, balloon, particles).
// S.alt is how far along the route the balloon is, in points: the player's running score, 0 to 700.
const Scene=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,PX=15;
const sky=document.getElementById('sky'),cv=document.getElementById('world'),c=cv.getContext('2d');
const S={alt:0,goal:0,vel:0,mode:'home',flame:0,flash:0,shake:0,dip:0,aura:[255,203,5]};
let artH=0,artW=0,W=1,H=1,D=1,q=.85,art=null,last=0,slow=0,n=0;
const B={x:0,y:0,s:1,init:0};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const seed=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

const FRAG=`precision highp float;uniform vec2 r;uniform float t,a,span,fl,sx;uniform vec3 au;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;w*=.5;}return s;}
vec3 grad(float y){vec3 k=mix(vec3(1.,.70,.40),vec3(.93,.47,.42),smoothstep(-4.,22.,y));k=mix(k,vec3(.47,.36,.58),smoothstep(12.,55.,y));k=mix(k,vec3(.13,.29,.55),smoothstep(38.,130.,y));k=mix(k,vec3(.02,.13,.29),smoothstep(110.,310.,y));return mix(k,vec3(.008,.018,.055),smoothstep(270.,600.,y));}
float stars(vec2 p,float d){vec2 i=floor(p*d),f=fract(p*d)-.5;float h=h2(i);if(h<.86)return 0.;vec2 o=vec2(h2(i+3.1),h2(i+8.7))*.7-.35;float m=length(f-o),b=(h-.86)/.14;return b*b*(smoothstep(.10,.0,m)+.25*smoothstep(.3,.0,m))*(.7+.3*sin(t*(1.+3.*h2(i+1.7))+h*90.));}
void main(){vec2 u=gl_FragCoord.xy/r;float as=r.x/r.y;vec2 p=vec2((u.x-.5)*as,u.y);float y=a+u.y*span;vec3 k=grad(y);
float low=1.-smoothstep(0.,110.,a);vec2 sp=p-vec2(.16*as,.16-a*.008);k+=vec3(1.,.55,.22)*(.55*exp(-dot(sp,sp)*9.)+.5*exp(-dot(sp,sp)*70.))*low;
float nt=smoothstep(110.,400.,y);
if(nt>0.){vec2 q=p+vec2(sx*.12,a*.0035);k+=nt*(vec3(.85,.92,1.)*stars(q,26.)*1.1+vec3(1.,.93,.78)*stars(q+4.,13.)*1.3+vec3(.7,.8,1.)*stars(q+9.,55.)*.6);
float mw=smoothstep(380.,600.,y);if(mw>0.){vec2 m=mat2(.8,.6,-.6,.8)*(q-vec2(0.,2.4));float bd=exp(-m.y*m.y*7.);float f=fb(m*3.+2.),g=fb(m*7.);k+=mw*bd*(vec3(.30,.26,.42)*f*f*1.6+vec3(.42,.30,.22)*f*g*.7)*(1.-.6*smoothstep(.5,.7,g));}
float am=smoothstep(270.,360.,y)*(1.-smoothstep(500.,600.,y));if(am>0.){float w=fb(vec2(p.x*1.6+sx*.3+t*.03,t*.02));for(int i=0;i<2;i++){float fi=float(i);float b=.32+.26*fi+(w-.5)*.75+.05*sin(p.x*5.+t*.25+fi*2.)-(a-370.)*.0022;float e=u.y-b;float c=smoothstep(-.015,.02,e)*exp(-max(e,0.)*4.6);float ray=.45+.55*ns(vec2(p.x*24.+w*9.+fi*7.,t*.35));k+=am*c*ray*mix(vec3(.10,.80,.52),vec3(.42,.25,.85),clamp(e*3.2,0.,1.))*.55;}}}
float mv=smoothstep(290.,360.,a);if(mv>0.){vec2 m=p-vec2(.33*as,.80-(a-380.)*.001);float R=.115*min(1.,.45+as*.5),d=length(m);if(d<R){vec3 nn=vec3(m,sqrt(R*R-d*d))/R;float cr=fb(nn.xy*3.2+5.),c2=fb(nn.xy*11.);float l=clamp(dot(nn,normalize(vec3(-.55,.35,.62))),0.,1.);vec3 mc=vec3(.95,.93,.87)*(.42+.62*smoothstep(.3,.62,cr))*(.78+.4*c2)*(.03+1.05*l);k=mix(k,mc,smoothstep(R,R-2.5/r.y,d)*mv);}k+=mv*vec3(.35,.42,.6)*exp(-max(d-R,0.)*13.)*.3*step(R,d);}
for(int i=0;i<2;i++){float fi=float(i),par=mix(.55,1.,fi),yy=a*par+u.y*span;float cv=smoothstep(26.,80.,y)*(1.-smoothstep(230.,310.,y))*.95+.32*(1.-smoothstep(20.,60.,y))*step(fi,.5);cv+=.3*smoothstep(170.,215.,y)*(1.-smoothstep(230.,290.,y));cv*=.62;if(cv<=0.01)continue;
vec2 cp=vec2((p.x+sx*par)*mix(1.5,1.05,fi)+t*mix(.008,.018,fi)+fi*13.,yy*.034);cp+=.35*vec2(fb(cp*1.4+3.),0.);float d=fb(cp*1.5);float dn=smoothstep(.66-.27*cv,.92-.27*cv,d);if(dn<=.003)continue;
float l=clamp((d-fb(cp*1.5+vec2(.16,-.20)))*2.6+.5,0.,1.);float hi=smoothstep(40.,190.,y);
vec3 lit=mix(vec3(1.,.78,.58),vec3(.66,.76,.95),hi),sh=mix(vec3(.50,.33,.45),vec3(.07,.15,.32),hi);vec3 cc=mix(sh,lit,l*l*(3.-2.*l));cc=mix(cc,k,.18);k=mix(k,cc,dn*mix(.72,.88,fi)*clamp(cv*1.3,0.,1.));}
k+=au*fl*.35*exp(-dot(p-vec2(0.,.62),p-vec2(0.,.62))*3.5);
k*=1.-.32*dot(u-.5,u-.5)*1.7;k+=(h2(gl_FragCoord.xy+fract(t)*61.)-.5)*.018;gl_FragColor=vec4(k,1.);}`;
let gl=null,U={};
try{gl=sky.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
 if(gl){const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('link');gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const k of ['r','t','a','span','fl','au','sx'])U[k]=gl.getUniformLocation(pr,k)}}catch(e){console.warn('Sky shader unavailable, using a plain gradient',e);gl=null}
sky.addEventListener('webglcontextlost',()=>{gl=null});

function sizeSky(){sky.width=Math.max(2,Math.round(W*q));sky.height=Math.max(2,Math.round(H*q));gl?.viewport(0,0,sky.width,sky.height)}
function resize(){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;sizeSky();if(!art||artH!==H&&Math.abs(H-artH)<80||artW!==W||H>artH){art=Campus.build(H,W,D);artH=H;artW=W}B.init=0;if(still)frame(performance.now())}

let A=.5;const px0=(x,cam)=>W*A+(x-cam)*PX*art.U;
// Loose trees fill the gaps between landmarks.
const RT=seed(21),TREES=[];for(let x=-60;x<770;x+=4.5+RT()*5){const s=STOPS.find(s=>Math.abs(s.x-x)*PX<s.w*.5+10);if(!s&&Math.abs(x-485)>24)TREES.push({x,i:RT()*6|0,s:.7+RT()*.5})}
const WALK=Array.from({length:60},()=>({x:RT()*760-30,v:(RT()<.5?-1:1)*(1+RT()*.8),p:RT()*6,h:15+RT()*4,c:['#ffcb05','#1d5a9c','#d8dbe6','#7a3b4a','#2f3a5c'][RT()*5|0]}));
const tile=(im,y,off,k)=>{for(const[a,o]of[[1,im[0]],[k,im[1]]]){if(a<.01)continue;c.globalAlpha=a;for(let x=-(((off%art.TW)+art.TW)%art.TW);x<W;x+=art.TW)c.drawImage(o,x,y-o.h,o.w+1,o.h)}c.globalAlpha=1};
function campus(cam,t,GY){const U=art.U,k=Campus.nightAt(cam),mc=(a,b)=>Campus.mixc(a,b,k),fx=cam*PX*U-(A-.5)*W;
 tile(art.far,GY-8,fx*.22,k);tile(art.mid,GY+2,fx*.5,k);
 let g=c.createLinearGradient(0,GY,0,H);g.addColorStop(0,mc('#6f5a42','#152a3a'));g.addColorStop(1,mc('#2c2036','#070d1e'));c.fillStyle=g;c.fillRect(0,GY,W,H-GY);
 const ra=px0(463,cam),rb=px0(507,cam),water=rb>0&&ra<W;
 if(water){g=c.createLinearGradient(0,GY-6,0,H);g.addColorStop(0,mc('#ff9a6a','#4a86b4'));g.addColorStop(.4,mc('#6a4a7a','#17385f'));g.addColorStop(1,'#081226');c.fillStyle=g;c.beginPath();c.moveTo(ra-30,H);c.quadraticCurveTo(ra,GY+8,ra+40,GY-30);c.lineTo(rb-40,GY-30);c.quadraticCurveTo(rb,GY+8,rb+30,H);c.fill();
  c.save();c.clip();c.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const y=GY-28+((i*37)%100)/100*(H-GY+28),x=ra+((i*0.618)%1)*(rb-ra)+Math.sin(t*.8+i)*14,w=20+(i*53)%60;c.fillStyle=`rgba(170,215,255,${.05+.09*Math.abs(Math.sin(t*1.3+i*1.7))})`;c.fillRect(x,y,w,1.6)}
  c.globalCompositeOperation='source-over';const bx=ra+((t*.035)%1.3-.15)*(rb-ra),by=GY-13;c.fillStyle='#f0e2c4';c.beginPath();c.ellipse(bx,by,62,2.6,0,0,7);c.fill();const st=Math.sin(t*2.4);for(let i=0;i<5;i++){const x=bx-40+i*20;c.strokeStyle='#e9eef8';c.lineWidth=1.2;c.beginPath();c.moveTo(x,by-3);c.lineTo(x+st*9,by+9);c.stroke();c.strokeStyle='#ffcb05';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x,by-3);c.lineTo(x-st*2.5,by-9);c.stroke();c.fillStyle='#d9a27c';c.beginPath();c.arc(x-st*3,by-13,2.5,0,7);c.fill()}c.restore()}
 for(const T of TREES){const x=px0(T.x,cam);if(x<-140||x>W+140)continue;for(const[a,l]of[[1,0],[Campus.nightAt(T.x),1]]){if(a<.01)continue;const o=art.trees[l][T.i],w=o.w*T.s;c.globalAlpha=a;c.drawImage(o,x-w/2,GY+5-w,w,w)}}c.globalAlpha=1;
 STOPS.forEach((s,i)=>{const o=art.sprites[i];if(!o)return;const x=px0(s.x,cam)-o.w/2;if(x<W&&x+o.w>0)c.drawImage(o,x,GY+6-o.h+12*U,o.w,o.h)});
 // path, road and people
 const ry=GY+34*Math.min(1,U+.1),rh=30;c.fillStyle=mc('#b98f7c','#2f3b58');c.fillRect(0,GY+14,W,9);if(water){c.fillStyle=mc('#c9a08c','#46506e');c.fillRect(ra-20,ry-9,rb-ra+40,5);for(let x=ra-20;x<rb+20;x+=15)c.fillRect(x,ry-6,4,7)}
 g=c.createLinearGradient(0,ry,0,ry+rh);g.addColorStop(0,mc('#4b3b50','#1a2238'));g.addColorStop(1,mc('#382b42','#121829'));c.fillStyle=g;c.fillRect(0,ry,W,rh);c.fillStyle='rgba(255,203,5,.55)';for(let x=-((fx)%46+46)%46;x<W;x+=46)c.fillRect(x,ry+rh/2-1,22,2);
 for(const w of WALK){const X=px0(w.x+(still?0:Math.sin(t*.05*w.v+w.p)*14),cam);if(X<-10||X>W+10)continue;const st=still?.5:Math.sin(t*7*Math.abs(w.v)+w.p),h=w.h,Y=GY+20;c.strokeStyle='#1a1428';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(X,Y-h*.45);c.lineTo(X-st*3,Y);c.moveTo(X,Y-h*.45);c.lineTo(X+st*3,Y);c.stroke();c.strokeStyle=w.c;c.lineWidth=5;c.beginPath();c.moveTo(X,Y-h*.5);c.lineTo(X,Y-h*.82);c.stroke();c.fillStyle='#d9a27c';c.beginPath();c.arc(X,Y-h*1.12,2.7,0,7);c.fill()}
 for(const o of[0,1]){const span=W+900,x=((t*(95+o*24)-fx+o*span*.55)%span+span)%span-300,z=.72;c.drawImage(art.bus,x,ry+rh-art.bus.h*z+3,art.bus.w*z,art.bus.h*z);c.globalCompositeOperation='lighter';g=c.createLinearGradient(x+150,0,x+290,0);g.addColorStop(0,'rgba(255,235,180,.38)');g.addColorStop(1,'rgba(255,235,180,0)');c.fillStyle=g;c.beginPath();c.moveTo(x+150,ry+10);c.lineTo(x+290,ry+2);c.lineTo(x+290,ry+rh+8);c.lineTo(x+150,ry+17);c.fill();c.globalCompositeOperation='source-over'}
 g=c.createLinearGradient(0,GY-150,0,GY+20);g.addColorStop(0,'rgba(255,160,110,0)');g.addColorStop(1,`rgba(255,160,110,${.16*(1-k)})`);c.fillStyle=g;c.fillRect(0,GY-150,W,170)}

const R=seed(5),motes=Array.from({length:90},()=>({x:R(),y:R(),z:.25+R()*R()*1.1,p:R()*6}));
const birds=Array.from({length:7},(_,i)=>({x:R(),h:28+R()*110,z:.5+R()*.6,s:.012+R()*.012,p:R()*6}));
let bits=[],rings=[],shoot=null;
function burst(k){const col=S.aura;rings.push({t:0,col});if(k>1)rings.push({t:-.18,col});const N=still?0:[10,26,60,130][k];for(let i=0;i<N;i++){const a=Math.random()*6.283,v=60+Math.random()*[120,190,280,420][k];bits.push({x:B.x,y:B.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:0,m:.9+Math.random()*1.5,s:1+Math.random()*2.6,c:Math.random()<.6?col:[255,255,255]})}}

// Balloon: a surface of revolution drawn as shaded strips, so the stripes really turn.
const prof=v=>v<.62?Math.sin(Math.acos(clamp(1-v/.62,-1,1))):mix(1,.2,Math.pow((v-.62)/.38,1.55));
const ROWS=22,P=Array.from({length:ROWS+1},(_,i)=>{const v=i/ROWS;return[prof(v),v]});
const px=(x,y,r,s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
function balloon(x,y,s,t,night){const rot=t*.16,RX=92,TH=214,top=-168;c.save();c.translate(x,y);c.scale(s,s);c.rotate(Math.sin(t*.7)*.025+clamp(S.vel*.0016,-.13,.13));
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
 const T={home:small?[.5,.50,.70]:[.70,.36,.98],play:small?[.5,.66,.42]:[.12,.50,.72],climb:[.5,small?.52:.50,small?.62:.82],reveal:small?[.5,.74,.46]:[.2,.5,.74],end:small?[.84,.12,.3]:[.11,.42,.7]}[S.mode],skyA=390*Math.pow(clamp(cam/700,0,1),1.15);
 if(!small&&S.mode==='play'&&W<1000)T[2]=.5;const hs=clamp(H/800,.6,1.1);T[2]*=hs;
 if(!B.init||still){B.x=T[0]*W;B.y=T[1]*H;B.s=T[2];B.init=1}else{const k=1-Math.exp(-3.2*dt);B.x+=(T[0]*W-B.x)*k;B.y+=(T[1]*H-B.y)*k;B.s+=(T[2]-B.s)*k}
 const idle=Math.abs(S.vel)<2&&S.flash<.02&&S.mode!=='climb';
 if(gl){if(!idle||n%2===0){gl.uniform2f(U.r,sky.width,sky.height);gl.uniform1f(U.t,t);gl.uniform1f(U.a,skyA);gl.uniform1f(U.sx,cam*.006);gl.uniform1f(U.span,H/12);gl.uniform1f(U.fl,S.flash);gl.uniform3f(U.au,...S.aura.map(v=>v/255));gl.drawArrays(gl.TRIANGLES,0,3)}}
 else sky.style.background=skyA<60?'linear-gradient(#214a8c,#775c94 60%,#f0a070)':skyA<300?'linear-gradient(#05213f,#214a8c)':'linear-gradient(#02050e,#05213f)';
 // drop sky resolution on slow devices
 if(!document.hidden&&n>30){slow=slow*.95+(dt>.028?1:0)*.05;if(slow>.6&&q>.42){q*=.75;slow=0;sizeSky()}}
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.save();if(S.shake>.02&&!still)c.translate((Math.random()-.5)*14*S.shake,(Math.random()-.5)*14*S.shake);
 const AT=small?.5:S.mode==='reveal'?.79:S.mode==='end'?.88:.5;A=still?AT:A+(AT-A)*(1-Math.exp(-3*dt));
 const night=Campus.nightAt(cam),GY=H-(small?124:112);
 for(const b of birds){const y=H*(.12+b.h/138*.4);const X=((((b.x+t*b.s-cam*.004*b.z)%1.2)+1.2)%1.2-.1)*W,w=8*b.z,fl=Math.sin(t*7+b.p)*w*.55;c.strokeStyle=`rgba(32,22,52,${.65*(1-night)})`;c.lineWidth=1.7;c.lineCap='round';c.beginPath();c.moveTo(X-w,y-fl);c.quadraticCurveTo(X-w*.4,y-fl*.4-2,X,y);c.quadraticCurveTo(X+w*.4,y-fl*.4-2,X+w,y-fl);c.stroke()}
 c.globalCompositeOperation='lighter';const st=clamp(S.vel*.32,-60,60);
 for(const m of motes){const y=((m.y+(still?0:t*.008*m.z))%1)*H,X=((((m.x-cam*PX*m.z*.9/W+Math.sin(t*.2+m.p)*.012)%1.1)+1.1)%1.1-.05)*W,al=(.16+.34*Math.abs(Math.sin(t*.6+m.p)))*m.z;c.strokeStyle=`rgba(${night>.5?'205,225,255':'255,226,175'},${al})`;c.lineWidth=1.9*m.z;c.lineCap='round';c.beginPath();c.moveTo(X,y);c.lineTo(X+st*m.z*1.4+.01,y);c.stroke()}
 if(cam>430&&!still){if(!shoot&&Math.random()<dt*.14)shoot={x:Math.random()*W,y:Math.random()*H*.35,l:0};if(shoot){shoot.l+=dt*1.5;const k=shoot.l,X=shoot.x+k*320,Y=shoot.y+k*130,g=c.createLinearGradient(X-130,Y-53,X,Y);g.addColorStop(0,'rgba(200,220,255,0)');g.addColorStop(1,`rgba(235,245,255,${Math.max(0,1-k)})`);c.strokeStyle=g;c.lineWidth=2;c.beginPath();c.moveTo(X-130,Y-53);c.lineTo(X,Y);c.stroke();if(k>1)shoot=null}}
 c.globalCompositeOperation='source-over';campus(cam,t,GY);
 const by=B.y+(still?0:Math.sin(t*1.1)*7)+S.dip*46;balloon(B.x+(still?0:Math.sin(t*.5)*6),by,B.s,t,night);
 c.globalCompositeOperation='lighter';
 rings=rings.filter(k=>(k.t+=dt)<1.1);if(!still)for(const k of rings)if(k.t>0){const e=1-(1-k.t/1.1)**3;c.strokeStyle=`rgba(${k.col},${(1-k.t/1.1)*.7})`;c.lineWidth=1+10*(1-k.t/1.1);c.beginPath();c.arc(B.x,B.y,40+e*Math.max(W,H)*.6,0,7);c.stroke()}
 bits=bits.filter(k=>(k.l+=dt)<k.m);for(const k of bits){k.vx*=.975;k.vy=k.vy*.975+46*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;const al=1-k.l/k.m;c.fillStyle=`rgba(${k.c},${al*.22})`;c.beginPath();c.arc(k.x,k.y,k.s*3.4,0,7);c.fill();c.fillStyle=`rgba(${k.c},${al})`;c.beginPath();c.arc(k.x,k.y,k.s,0,7);c.fill()}
 c.restore();if(!still)requestAnimationFrame(frame)}
addEventListener('resize',resize);resize();document.fonts?.load('700 14px Rokkitt').then(f=>{if(f.length){art=null;resize()}}).catch(()=>{});if(!still)requestAnimationFrame(frame);
return{S,burst,still,set(mode,goal){S.mode=mode;if(goal!=null)S.goal=goal;if(still){S.alt=S.goal;frame(0)}},draw:()=>still&&frame(0)}
})();
