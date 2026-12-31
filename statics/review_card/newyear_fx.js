// Night-sky effects drawn on a 1080x1350 canvas at 2x. Seeded, so every render is identical.
function rng(s){return()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
function ctx2(id){const c=document.getElementById(id);c.width=2160;c.height=2700;const x=c.getContext('2d');x.scale(2,2);x.globalCompositeOperation='lighter';return x}
function glow(x,cx,cy,r,rgb,a){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.32})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)}
function burst(x,cx,cy,R,rgb,seed,n=90){const q=rng(seed);glow(x,cx,cy,R*1.35,rgb,.26);
 for(let i=0;i<n;i++){const t=i/n*6.283+q()*.06,len=R*(.55+.45*Math.sqrt(q())),drop=R*.16,P=u=>[cx+Math.cos(t)*len*u,cy+Math.sin(t)*len*u+drop*u*u];
  for(let k=0;k<26;k++){const u=.16+.84*k/26,v=.16+.84*(k+1)/26,[a,b]=P(u),[c,d]=P(v);x.strokeStyle=`rgba(${rgb},${.06+.6*Math.pow(u,1.8)})`;x.lineWidth=.5+1.15*u;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
  const [a,b]=P(1);glow(x,a,b,5+q()*4,rgb,.75);x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(a,b,.8+q()*.9,0,7);x.fill();
  if(q()<.5){const u=.4+.5*q(),[c,d]=P(u);x.fillStyle=`rgba(255,255,255,${.3+.5*q()})`;x.beginPath();x.arc(c+q()*8-4,d+q()*8-4,.7+q()*.6,0,7);x.fill()}}
 glow(x,cx,cy,R*.2,'255,255,255',.55)}
function trail(x,x0,y0,x1,y1,rgb){for(let k=0;k<40;k++){const u=k/40;x.strokeStyle=`rgba(${rgb},${.5*u*u})`;x.lineWidth=.6+1.2*u;x.beginPath();x.moveTo(x0+(x1-x0)*u,y0+(y1-y0)*u);x.lineTo(x0+(x1-x0)*(u+.026),y0+(y1-y0)*(u+.026));x.stroke()}}
function stars(x,n,h,seed){const q=rng(seed);for(let i=0;i<n;i++){x.fillStyle=`rgba(255,255,255,${.15+.6*q()*q()})`;x.beginPath();x.arc(q()*1080,q()*h,.4+q()*.8,0,7);x.fill()}}
function lamp(x,cx,cy,r,rgb='255,244,222'){glow(x,cx,cy,r,rgb,.62);glow(x,cx,cy,r*.34,'255,255,255',.95);
 x.save();x.translate(cx,cy);x.scale(1,.045);glow(x,0,0,r*1.9,rgb,.6);x.restore()}
