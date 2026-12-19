(() => {
"use strict";
const TAU=Math.PI*2, LOOP=20, FLOOR=-1.22, HEAD_Y=.22;
const W=1080,H=960,CW=9,CH=14,COLS=W/CW,ROWS=H/CH,ASPECT=(COLS*CW)/(ROWS*CH);
const TITLE="ufak bi jest", SIGN="sadece zehrama", TRAIL=.5;
const POOLS=["1il!;:","rtfjcvxz=+","aeoun0{}[]<>","08B$#&%Q"];
const CHARS=" .,:~+*^01|/\\-_#()x"+POOLS.join("");
const AT=Object.fromEntries([...CHARS].map((c,i)=>[c,i]));
const FILL=POOLS.map(p=>Array.from({length:12},(_,k)=>AT[p[k%p.length]]));
const [STEM,LEAF,SEPAL,PETAL,EDGE,GLINT,FIRE_R,FIRE_B,DUST,REFL]=[0,1,2,3,4,5,6,7,8,9];
const COLORS=[[70,214,96],[52,196,84],[80,206,100],[255,34,64],[255,120,146],[255,255,255],[255,176,204],[188,220,255],[255,214,150],[140,60,76]];
const DIM="rgb(110,104,120)",PINK="rgb(255,122,182)";
const canvas=document.querySelector("#rose"),ctx=canvas.getContext("2d",{alpha:false});
const art=document.createElement("canvas");art.width=W;art.height=H;const ac=art.getContext("2d");
const trail=document.createElement("canvas");trail.width=W;trail.height=H;const tc=trail.getContext("2d");
const low=document.createElement("canvas");low.width=W/4;low.height=H/4;const lc=low.getContext("2d");
const low2=document.createElement("canvas");low2.width=W/8;low2.height=H/8;const l2=low2.getContext("2d");
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{let d=Math.hypot(...a)||1;return a.map(v=>v/d)};
const rand=(seed)=>{let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
function stemCurve(s){return [.045*Math.sin(s*3.100222+.4)-.02,-1.150222+s*(HEAD_Y+1.15),.020222*Math.sin(s*2)]}
function grid(ns,nw,a0,a1,b0,b1){let out=[];for(let j=0;j<nw;j++)for(let i=0;i<ns;i++)out.push([a0+(a1-a0)*i/(ns-1),b0+(b1-b0)*j/(nw-1)]);return out}
const stemP=[],stemN=[],stemS=[];
for(const [s,phi] of grid(260,14,0,1,0,TAU*(13/14))){let c=stemCurve(s),n=[Math.cos(phi),0,Math.sin(phi)],r=.026+.006*(1-s);stemP.push(add(c,mul(n,r)));stemN.push(n);stemS.push(s)}
function makeLeaf(at,side,length,lift,twist){
 const coords=grid(70,25,0,1,-1,1),base=stemCurve(at),d=norm([side*Math.cos(lift),Math.sin(lift),.25*twist]),wide=norm(cross(d,[0,0,1])),up=cross(wide,d);
 const p=coords.map(([s,w])=>{let hw=.15*Math.sin(Math.PI*clamp(s))**.75*length/.42;return add(add(add(add(base,mul(d,.07)),mul(d,s*length)),mul(wide,w*hw)),mul(up,.05*Math.abs(w)-.10*s*s))});
 const n=[];for(let j=0;j<25;j++)for(let i=0;i<70;i++){let ix=j*70+i,du=sub(p[j*70+Math.min(69,i+1)],p[j*70+Math.max(0,i-1)]),dv=sub(p[Math.min(24,j+1)*70+i],p[Math.max(0,j-1)*70+i]);let nn=norm(cross(du,dv));if(dot(nn,up)<0)nn=mul(nn,-1);n.push(nn)}
 return {p,n,s:coords.map(q=>q[0])}
}
const LEAF_AT=[.32,.55],LEAVES=[makeLeaf(.32,-1,.42,.35,1),makeLeaf(.55,1,.36,.45,-1)];
const SEP=grid(34,9,0,1,-1,1),N_SEPAL=5*SEP.length;
function sepals(open){let P=[],N=[];for(let i=0;i<5;i++){let a=TAU*i/5+.3;for(const [s,w] of SEP){let beta=1.05+.35*open+(.55+.75*open)*s,L=.36-.06*open,r=.045+L*s*Math.sin(beta),ang=a+w*.10*(1-s)**1.3/Math.max(r/.2,.25),y=HEAD_Y+.02+L*s*Math.cos(beta);P.push([Math.cos(ang)*r,y,Math.sin(ang)*r]);N.push(norm([Math.cos(ang)*Math.cos(beta),-Math.sin(beta),Math.sin(ang)*Math.cos(beta)]))}}return[P,N]}
const NT=1300,NX=40,TH=[],XX=[],THN=[],PETAL_ID=[],PETAL_J=[],PETAL_SJ=[],PETAL_V=[];
for(let j=0;j<NX;j++)for(let i=0;i<NT;i++){let th=2.2*Math.PI+(20*Math.PI-2.2*Math.PI)*i/(NT-1),x=j/(NX-1);TH.push(th);XX.push(x);THN.push((th-2.2*Math.PI)/(17.8*Math.PI));PETAL_ID.push(Math.floor(3.6*th/TAU));}
const minId=Math.min(...PETAL_ID);for(let i=0;i<TH.length;i++){PETAL_J.push(PETAL_ID[i]-minId);PETAL_SJ.push(1-THN[i]);PETAL_V.push(XX[i])}
function petals(open){let p=[],n=[],edge=[];let A=1.60+4*open;for(let q=0;q<TH.length;q++){let th=TH[q],x=XX[q],tn=THN[q],phi=Math.PI/2*Math.exp(-th/(A*Math.PI)),X=1-.5*(1.25*(1-((3.6*th)%TAU)/Math.PI)**2-.25)**2,yy=1.95653*x*x*(1.27689*x-1)**2*Math.sin(phi),r=X*(x*Math.sin(phi)+yy*Math.cos(phi));let px=r*Math.sin(th)*.8,pz=r*Math.cos(th)*.8,py=X*(x*Math.cos(phi)-yy*Math.sin(phi))*.8*(.84+.16*open)+HEAD_Y;px*=1.05-.05*open;pz*=1.05-.05*open;
 let h=x,br=.170*h**.70*(1-h)**.75/.367*(1-.30*tn)+.003,bud=[br*Math.sin(th),HEAD_Y+.03+.52*h*(1-.06*tn),br*Math.cos(th)],w=smooth(open/.6),pt=[bud[0]*(1-w)+px*w,bud[1]*(1-w)+py*w,bud[2]*(1-w)+pz*w];p.push(pt);edge.push(x>.93)}
 // Approximate smooth surface normals from adjacent mesh samples.
 for(let j=0;j<NX;j++)for(let i=0;i<NT;i++){let ix=j*NT+i,du=sub(p[j*NT+Math.min(NT-1,i+1)],p[j*NT+Math.max(0,i-1)]),dv=sub(p[Math.min(NX-1,j+1)*NT+i],p[Math.max(0,j-1)*NT+i]),nn=norm(cross(du,dv)),out=[Math.sin(TH[ix]),.2,Math.cos(TH[ix])];if(dot(nn,out)<0)nn=mul(nn,-1);n.push(nn)}
 return[p,n,edge]}
const bloom=t=>{let u=clamp((t-5.5)/9);return u*(2-u)*.55+u*u*(3-2*u)*.45};
const sway=t=>.22*Math.sin(Math.max(t-7,0)*.35)*smooth((t-7)/4);
function rotY(p,a){let c=Math.cos(a),s=Math.sin(a);return[c*p[0]+s*p[2],p[1],-s*p[0]+c*p[2]]}
const SPK=Array.from({length:1600},()=>{let r=rand(13+Math.floor(Math.random()*1e8));return Array.from({length:5},r)}); // stable particle positions below
const rng1=rand(13),SPARK=Array.from({length:1600},()=>Array.from({length:5},rng1));
const rng2=rand(21),GLITTER=Array.from({length:700},()=>Array.from({length:5},rng2));
const rng3=rand(31),DEW=Array.from({length:40},()=>Array.from({length:2},rng3));
const rng4=rand(51),SPLASH=Array.from({length:8},()=>Array.from({length:2},rng4));
const [fullPetal]=petals(1),lowIdx=PETAL_SJ.map((v,i)=>v>.7&&PETAL_V[i]>.82?i:-1).filter(i=>i>=0);
const DROP_AT=lowIdx.filter((_,i)=>i%67===0).slice(0,6).sort((a,b)=>fullPetal[a][1]-fullPetal[b][1]).slice(0,4);
const DROP_T0=[13.4,14.9,16.2,17.4],G_DROP=1.7;
function lights(t){return[norm([-.35,.85,.65]),norm([Math.cos(t*.8),.4,Math.sin(t*.8)])]}
function look(p){let eye=[0,1.75,4],target=[0,-.05,0],fwd=norm(sub(target,eye)),right=norm(cross(fwd,[0,1,0])),up=cross(right,fwd),rel=sub(p,eye);return[dot(rel,right),dot(rel,up),dot(rel,fwd),mul(fwd,-1)]}
function scene(t){
 let yaw=sway(t),op=bloom(t),[pp,pn,pedge]=petals(op),[sepP,sepN]=sepals(op),body=[...stemP,...LEAVES.flatMap(x=>x.p),...sepP,...pp],normal=[...stemN,...LEAVES.flatMap(x=>x.n),...sepN,...pn];
 let order=[...stemS,...LEAVES.flatMap((x,k)=>x.s.map(s=>LEAF_AT[k]+.05+LEAVES[k].s.length/70*.25)),...SEP.map(([s])=>1+.10*s).flatMap(x=>Array(5).fill(x)),...PETAL_V.map((v,i)=>1.10+v*.42+PETAL_SJ[i]*.10)];
 let kind=[...Array(stemP.length).fill(STEM),...Array(LEAVES.reduce((a,x)=>a+x.p.length,0)).fill(LEAF),...Array(N_SEPAL).fill(SEPAL),...pedge.map(e=>e?EDGE:PETAL)];
 let part=[...Array(stemP.length).fill(0),...Array(LEAVES[0].p.length).fill(1),...Array(LEAVES[1].p.length).fill(2),...Array(N_SEPAL).fill(3),...PETAL_J.map(x=>10+x)];
 let head=(t-.3)/(5.4-.3)*1.66,k=[],tip=[];for(let i=0;i<order.length;i++){let soft=order[i]>=1?.09:.05;k.push(smooth((head-order[i])/soft));tip.push(Math.abs(head-order[i])<.03&&order[i]<1)}
 let vel=(sway(t+.05)-sway(t-.05))/.1,fi=body.length-pp.length;
 for(let i=fi;i<body.length;i++){let q=i-fi,lo=clamp((PETAL_SJ[q]-.45)/.55)*PETAL_V[q]**2*op,ripple=.010*Math.sin(t*2.4+PETAL_J[q]*1.7)*smooth((t-8)/2);body[i][0]+=-.10*vel*lo;body[i][1]+=(ripple-.006*Math.abs(vel))*lo}
 body=body.map(p=>rotY(p,yaw));normal=normal.map(p=>rotY(p,yaw));
 let [key,rim]=lights(t),view=look([0,0,0])[3],shade=[];
 for(let i=0;i<body.length;i++){let diff=clamp(dot(normal[i],key)),halfK=norm(add(key,view)),halfR=norm(add(rim,view)),spec=clamp(dot(normal[i],halfK))**24+.7*clamp(dot(normal[i],halfR))**18,depth=i>=fi?.74+.26*PETAL_SJ[i-fi]:1;shade.push((.62+.60*diff+(kind[i]>=PETAL?.35:.25)*spec)*depth)}
 if(op>.85)for(let j=0;j<DEW.length;j++){let outer=PETAL_SJ.map((v,i)=>v>.55?i:-1).filter(i=>i>=0),idx=fi+outer[Math.floor(DEW[j][0]*outer.length)],tw=clamp(Math.sin(t*3+DEW[j][1]*30))**8;if(tw>.4)kind[idx]=GLINT;shade[idx]=Math.max(shade[idx],.6+.6*tw)}
 for(let i=0;i<k.length;i++)if(k[i]<.96){part[i]=-2;shade[i]=tip[i]?1.2:0;kind[i]=tip[i]?GLINT:DUST}
 let points=[...body],sh=[...shade],tags=[...kind],parts=[...part];
 for(let i=0;i<body.length;i++){let p=[...body[i]];p[1]=2*FLOOR-p[1];points.push(p);sh.push(k[i]>=.96?.18*clamp(shade[i],0,1.2):0);tags.push(REFL);parts.push(-1)}
 // Glitter cloud
 for(const g of GLITTER){let a=g[0]*TAU+t*(.05+.08*g[1]),r=.55+1.6*g[2]**.7,y=-1.1+2.3*g[3]+.05*Math.sin(t*.6+g[4]*TAU),tw=clamp(Math.sin(t*(1.2+2.5*g[1])+g[4]*40))**6,glow=(.10+.85*tw)*smooth((t-1-g[3]*3)/1.5);points.push([Math.cos(a)*r,y,Math.sin(a)*r*.6-.35]);sh.push(glow);tags.push(g[4]<.12?FIRE_B:g[4]<.3?FIRE_R:GLINT);parts.push(-1)}
 // sparks shed from the reveal edge
 if(t<=5.6){let tips=body.filter((_,i)=>tip[i]);if(tips.length)for(const g of SPARK){let idx=Math.floor(g[0]*tips.length),age=(t*1.7+g[1])%1,a=g[2]*TAU,v=[Math.cos(a)*(.3+.5*g[3]),.3+.7*g[4],Math.sin(a)*(.3+.5*g[3])],p=add(add(tips[idx],mul(v,age*.55)),[0,-.5*1.4*(age*.55)**2,0]);points.push(p);sh.push((1-age)**1.4*(.6+.4*Math.sin(age*25+a)));tags.push(g[3]>.6?GLINT:DUST);parts.push(-1)}}
 for(let d=0;d<4;d++){let idx=DROP_AT[d],t0=DROP_T0[d],tau=t-t0;if(tau<0||idx===undefined)continue;let start=add(body[fi+idx],[0,-.012,.01]),u=tau-1.4;if(tau<1.4){let g=.006+.012*tau/1.4;for(const p of [[0,0,0],[g,0,0],[-g,0,0],[0,-g,0],[0,-2*g,0]]){points.push(add(start,p));sh.push(.8+.5*tau/1.4);tags.push(FIRE_B);parts.push(-1)}}else{let y=start[1]-.5*G_DROP*u*u;if(y>FLOOR+.02){for(let j=0;j<5;j++){points.push([start[0],y+[0,.02,.04,.07,.1][j]*Math.min(G_DROP*u,1.2),start[2]]);sh.push(1.3-.22*j);tags.push(FIRE_B);parts.push(-1)}}else{let w=u-Math.sqrt(2*(start[1]-FLOOR)/G_DROP);if(w<=.7)for(const g of SPLASH){let a=g[0]*TAU,sp=.25+.35*g[1],py=FLOOR+.02+.9*sp*w-.5*G_DROP*w*w;if(py>=FLOOR){points.push([start[0]+Math.cos(a)*sp*w,py,start[2]+Math.sin(a)*sp*w*.5]);sh.push(.9*(1-w/.7));tags.push(FIRE_B);parts.push(-1)}}}}}
 return{points,shade:sh,tags,parts,info:{bloom:op,deg:(yaw*180/Math.PI+360)%360}};
}
function outlineLetter(gx,gy){let ax=Math.abs(gx),ay=Math.abs(gy);return ax>2*ay?AT["|"]:ay>2*ax?(gy>0?AT["_"]:AT["-"]):gx*gy>0?AT["/"]:AT["\\"]}
function render(t){
 const sc=scene(t),part=new Int32Array(COLS*ROWS).fill(-1),depth=new Float32Array(COLS*ROWS).fill(99),lum=new Float32Array(COLS*ROWS),tag=new Int32Array(COLS*ROWS);
 const projected=[];for(let i=0;i<sc.points.length;i++){let [x,y,z]=look(sc.points[i]),zz=Math.max(z,.2),sx=(.5+x/zz*2.9*.5)*COLS,sy=(.5-y/zz*2.9*.5*ASPECT)*ROWS,ix=sx|0,iy=sy|0;if(ix>=0&&ix<COLS&&iy>=0&&iy<ROWS&&z>.2)projected.push({ix,iy,z,shade:sc.shade[i],tag:sc.tags[i],part:sc.parts[i]})}
 projected.sort((a,b)=>b.z-a.z);
 for(const q of projected){let i=q.iy*COLS+q.ix;if(q.part>=0||q.shade>.02){if(q.part>=0){part[i]=q.part;depth[i]=q.z;lum[i]=q.shade;tag[i]=q.tag}else if(part[i]<0||depth[i]>=q.z){lum[i]=q.shade;tag[i]=q.tag}}}
 const body=Array.from(part,v=>v>=0),edge=new Uint8Array(COLS*ROWS),gx=new Int8Array(COLS*ROWS),gy=new Int8Array(COLS*ROWS);
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){let i=y*COLS+x;if(!body[i])continue;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;let xx=x+dx,yy=y+dy;if(xx<0||xx>=COLS||yy<0||yy>=ROWS){gx[i]+=dx;gy[i]+=dy;edge[i]=1;continue}let j=yy*COLS+xx;if(part[j]<0||(part[j]!==part[i]&&depth[j]>depth[i]+.035)){gx[i]+=dx;gy[i]+=dy;if(!dx||!dy)edge[i]=1}}}
 ac.fillStyle="#000";ac.fillRect(0,0,W,H);ac.font='15px Consolas, Menlo, "DejaVu Sans Mono", monospace';ac.textAlign="center";ac.textBaseline="middle";
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){let i=y*COLS+x,ch=0,l=lum[i],tg=tag[i];if(body[i]){let h=(y*7919+x*104729)%9973,level=clamp(Math.floor(l*3.2),0,3)|0;ch=edge[i]?outlineLetter(gx[i],gy[i]):FILL[level][(h+Math.floor(t*4+h%11))%12];if(tg===GLINT)ch=AT["*"];l=edge[i]?Math.max(.85,l):clamp(.45+.55*l/.9,.45,1)}else if(l>.02){ch=l>.7?AT["*"]:l>.35?AT["+"]:AT["."]}
 if(ch){let col=COLORS[Math.max(0,Math.min(9,tg))],v=clamp(l);ac.fillStyle=`rgb(${(col[0]*v)|0},${(col[1]*v)|0},${(col[2]*v)|0})`;ac.fillText(CHARS[ch],x*CW+CW/2,y*CH+CH/2)}
 }
 // Soft afterglow and persistent half-life trail, matching the original layered blur.
 tc.globalCompositeOperation="multiply";tc.fillStyle=`rgb(${Math.round(TRAIL*255)},${Math.round(TRAIL*255)},${Math.round(TRAIL*255)})`;tc.fillRect(0,0,W,H);
 tc.globalCompositeOperation="lighten";tc.drawImage(art,0,0);tc.globalCompositeOperation="source-over";
 ctx.fillStyle="#000";ctx.fillRect(0,0,W,H);ctx.drawImage(trail,0,0);
 lc.clearRect(0,0,low.width,low.height);lc.drawImage(trail,0,0,low.width,low.height);l2.clearRect(0,0,low2.width,low2.height);l2.drawImage(trail,0,0,low2.width,low2.height);
 ctx.save();ctx.globalCompositeOperation="lighter";ctx.globalAlpha=.75;ctx.filter="blur(5px)";ctx.drawImage(low,0,0,W,H);ctx.globalAlpha=.45;ctx.filter="blur(22px)";ctx.drawImage(low2,0,0,W,H);ctx.restore();
 ctx.font="17px Consolas,monospace";ctx.textAlign="left";ctx.fillStyle="rgb(120,112,128)";ctx.fillText(SIGN,64,H-96);ctx.fillStyle=DIM;ctx.fillText(`bloom ${(sc.info.bloom*100).toFixed(1).padStart(5)}%   sway ${sc.info.deg.toFixed(2).padStart(6,"0")}°`,64,H-70);ctx.fillText(`yapraklar ${bodyCount(part).toString().padStart(5,"0")}`,64,H-44);
 ctx.textAlign="right";ctx.fillStyle=PINK;ctx.fillText(`${Math.floor(t*2)%2===0?"●":" "} t ${t.toFixed(2).padStart(5,"0")}s`,W-64,30);
}
function bodyCount(p){let n=0;for(const v of p)if(v>=0)n++;return n}
let t=0,paused=false,last=performance.now(),raf;
function reset(){t=0;tc.fillStyle="#000";tc.fillRect(0,0,W,H)}
function tick(now){let dt=Math.min((now-last)/1000,1/15);last=now;if(!paused){t+=dt;if(t>LOOP)reset();}render(t);raf=requestAnimationFrame(tick)}
addEventListener("keydown",e=>{if(e.code==="Space"){e.preventDefault();paused=!paused}else if(e.key.toLowerCase()==="r")reset()});
document.title=TITLE;reset();raf=requestAnimationFrame(tick);
})();