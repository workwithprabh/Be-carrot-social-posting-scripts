// The Dee Emm family, drawn in code (SVG). Feet at 0,0, y goes up as negative; a man with turban is about 640 tall.
let _n=0;const INK='#2a1a16';
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixc=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
// one inked shape: darker base, lighter copy shifted to the light, extras clipped inside
function cel(d,c,{dx=9,dy=5,in:inn='',w=2.6,sh=.3}={}){const i='c'+(++_n);return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${mixc(c,'#1a0f2a',sh)}"/><g clip-path="url(#${i})"><path d="${d}" fill="${c}" transform="translate(${-dx},${-dy})"/>${inn}</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`}
const ln=(d,c=INK,w=2,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
const flip=s=>`<g transform="scale(-1,1)">${s}</g>`;

function eyes(o){const E=x=>o.happy?ln(`M${x-10} -2Q${x} -14 ${x+10} -2`,INK,3.4):`<ellipse cx="${x}" cy="-5" rx="9.5" ry="6.8" fill="#fff"/><circle cx="${x}" cy="-5" r="5.6" fill="#3a2013"/><circle cx="${x-1.8}" cy="-7.2" r="1.9" fill="#fff"/>${ln(`M${x-11} -4Q${x} -16 ${x+11} -4`,INK,3)}`;
 const lash=o.woman?ln('M-29 -6L-34 -11',INK,2.6)+ln('M29 -6L34 -11',INK,2.6):'';const b=o.brow||INK,bw=o.woman?3:5.4;
 return E(-19)+E(19)+lash+ln('M-31 -21Q-20 -30 -8 -23',b,bw)+ln('M31 -21Q20 -30 8 -23',b,bw)}
const nose=ln('M-5 13Q0 18 6 13','#8a4b30',2.4);
const glasses=c=>`<g fill="rgba(255,255,255,.14)" stroke="${c}" stroke-width="2.6"><rect x="-34" y="-17" width="28" height="23" rx="8"/><rect x="6" y="-17" width="28" height="23" rx="8"/><path d="M-6 -8Q0 -12 6 -8M-34 -9L-44 -12M34 -9L44 -12" fill="none"/></g>`;
const smile=(y,w)=>`<path d="M${-w} ${y}Q0 ${y+5} ${w} ${y}Q${w*.72} ${y+15} 0 ${y+16}Q${-w*.72} ${y+15} ${-w} ${y}Z" fill="#7c1f22" stroke="${INK}" stroke-width="2"/><path d="M${-w*.82} ${y+2}Q0 ${y+7} ${w*.82} ${y+2}L${w*.7} ${y+7}Q0 ${y+11} ${-w*.7} ${y+7}Z" fill="#fff"/>`;
const FACE='M-44 -30C-46 6 -40 34 -22 50Q0 64 22 50C40 34 46 6 44 -30Q40 -62 0 -62Q-40 -62 -44 -30Z';
const blush='<ellipse cx="-29" cy="14" rx="9" ry="5.5" fill="#e4633f" opacity=".3"/><ellipse cx="29" cy="14" rx="9" ry="5.5" fill="#e4633f" opacity=".3"/>';
const ears=s=>cel('M-42 -14Q-56 -20 -53 0Q-50 14 -41 12Z',s,{dx:0,dy:0})+flip(cel('M-42 -14Q-56 -20 -53 0Q-50 14 -41 12Z',s,{dx:0,dy:0}));

function turban(c,patka){const L=mixc(c,'#ffffff',.32),D=mixc(c,'#000000',.45);
 const fan=(k,n)=>[...Array(n)].map((_,i)=>{const t=(i+1)/(n+1),A=Math.PI*(.06+t*.5),ex=-72*Math.cos(A)*k,ey=-62-58*Math.sin(A)+(1-t)*34,sx=k*(-3-t*4),sy=-52-t*26,cx=k*(-40+t*16),cy=-58-t*52;
  return ln(`M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}`,D,2.3,.85)+ln(`M${sx} ${sy-4}Q${cx} ${cy-4} ${ex} ${ey-4}`,L,2.4,.5)}).join('');
 return `<path d="M-30 -30L0 -60L30 -30Q0 -42 -30 -30Z" fill="${patka}"/>`+cel('M-49 -2C-64 -10 -75 -36 -70 -64C-65 -96 -36 -116 2 -116C40 -116 67 -94 71 -62C75 -36 64 -10 49 -2C44 -20 28 -37 0 -52C-28 -37 -44 -20 -49 -2Z',c,{in:fan(1,6)+fan(-1,5)+ln('M-2 -53Q-14 -84 8 -116',D,2.4,.9),dx:11,dy:7,sh:.42})}
function beard(c,full){const D=mixc(c,'#1a1010',.38),L=mixc(c,'#ffffff',.35),b=full?92:74;
 const st=[-34,-24,-14,-5,5,14,24,34].map((x,i)=>ln(`M${x} ${40-Math.abs(x)*.3}Q${x*.86} ${58} ${x*.52} ${b-6-Math.abs(x)*.42}`,i%2?D:L,1.8,.6)).join('');
 return cel(`M-46 -8C-50 26 -44 56 -24 ${b-14}Q0 ${b+8} 24 ${b-14}C44 56 50 26 46 -8C42 8 34 20 25 24Q0 16 -25 24C-34 20 -42 8 -46 -8Z`,c,{in:st,dx:7,dy:4})}
const tache=c=>cel('M0 21C-10 14 -26 18 -36 33C-24 34 -8 34 0 27C8 34 24 34 36 33C26 18 10 14 0 21Z',c,{dx:3,dy:2,w:2});
function manHead(o){const s=o.skin||'#d99a6c';return ears(s)+cel(FACE,s,{sh:.2,in:blush})+eyes({...o,brow:o.brow||o.beard})+nose+beard(o.beard,o.full)+smile(32,16)+tache(o.beard)+turban(o.turban,o.patka)+(o.glasses?glasses(o.glasses):'')}

function hairBack(o){const c=o.hair;return o.style=='side'?cel('M-52 -30C-60 30 -50 52 -40 62L42 62C54 90 66 150 52 196C46 214 30 212 26 192C22 150 30 100 20 62L52 40C62 0 58 -80 0 -80C-46 -80 -52 -50 -52 -30Z',c)
 :o.style=='bun'?cel('M-50 -20Q-52 40 -36 52L36 52Q52 40 50 -20Q46 -78 0 -78Q-46 -78 -50 -20Z',c)+cel('M38 20C66 16 74 44 58 60C44 70 26 58 28 40Z',c)
 :cel('M-54 -20C-72 50 -74 110 -62 160C-46 172 -26 168 -18 160L18 160C30 170 50 172 62 160C74 110 72 50 54 -20C50 -80 -50 -80 -54 -20Z',c)}
function hairFront(o){const c=o.hair,h=mixc(c,'#d98f5a',.45);const l=ln('M-10 -66Q-36 -54 -44 -20',h,2.2,.7)+ln('M-14 -72Q-46 -62 -50 -16',h,1.8,.6);
 return cel('M2 -58C-18 -50 -36 -36 -42 2C-58 -10 -60 -86 0 -84C60 -86 58 -10 42 2C38 -34 24 -48 2 -58Z',c,{in:l+flip(l),dx:4,dy:3})}
function womanHead(o){const s=o.skin||'#e2a87c';const j=x=>`<circle cx="${x}" cy="18" r="4" fill="#ffd970" stroke="${INK}" stroke-width="1.6"/><path d="M${x-6} 36Q${x} 18 ${x+6} 36Z" fill="${o.jewel||'#ffc23f'}" stroke="${INK}" stroke-width="1.6"/>`;
 return ears(s)+cel(FACE,s,{sh:.18,in:blush})+eyes({...o,woman:1})+nose+`<path d="M-15 29Q0 34 15 29Q10 43 0 44Q-10 43 -15 29Z" fill="#fff" stroke="#b2283c" stroke-width="3.6" stroke-linejoin="round"/>`+(o.bindi?`<circle cx="0" cy="-32" r="3.8" fill="${o.bindi}"/>`:'')+hairFront(o)+j(-47)+j(47)}

const hand=(x,y,s,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})">${cel('M-11 -14Q-15 6 -9 20Q-2 30 6 22Q14 10 11 -14Z',s,{dx:3,dy:0,sh:.2,w:2.2})}</g>`;
function legs(c,shoe){const l=cel('M-66 -262L-62 -20L-14 -20L2 -200L2 -262Z',c,{in:ln('M-38 -230L-39 -30',mixc(c,'#000000',.4),2,.6)}),f=`<path d="M-66 -24Q-76 -2 -70 0L-12 0Q-8 -10 -14 -24Z" fill="${shoe}" stroke="${INK}" stroke-width="2.6"/>`;return f+l+flip(f+l)}
// upper body of a man. top: coat colour, shirt, kind blazer|bandhgala|kurta; pose down|namaste|clasp|knees
function manTop(o){const c=o.top,s=o.skin||'#d99a6c',D=mixc(c,'#000000',.45),L=mixc(c,'#ffffff',.2),hem=o.hem||(o.kind=='kurta'?-168:-206);
 const neck=cel('M-22 -492L-22 -450Q0 -430 22 -450L22 -492Z',s,{sh:.32,dx:14});let t;
 const body=`M-26 -466Q-64 -458 -88 -438Q-96 -330 -84 ${hem}Q0 ${hem+12} 84 ${hem}Q96 -330 88 -438Q64 -458 26 -466Q0 -444 -26 -466Z`;
 if(o.kind=='blazer')t=cel(body,o.vest||o.shirt,{in:(o.vest?`<path d="M-30 -470L0 -388L30 -470Z" fill="${o.shirt}"/>`+ln('M0 -388L0 -210',INK,2)+[-368,-340,-312,-284].map(y=>`<circle cx="6" cy="${y}" r="2.8" fill="#ffd98a"/>`).join(''):ln('M0 -444L0 -200',mixc(o.shirt,'#000000',.35),2)+[-410,-376,-342,-308,-274].map(y=>`<circle cx="0" cy="${y}" r="2.4" fill="${mixc(o.shirt,'#000000',.4)}"/>`).join(''))
   +(o.tie?`<path d="M-7 -452L7 -452L10 -330L0 -314L-10 -330Z" fill="${o.tie}" stroke="${INK}" stroke-width="2"/>`:'')})
   +[1,-1].map(k=>`<g transform="scale(${k},1)">${cel(`M-26 -466Q-64 -458 -88 -438Q-96 -330 -84 ${hem}Q-44 ${hem+10} -8 ${hem+4}L-4 -318L-26 -466Z`,c,{dx:9*k,in:ln(`M-60 -262L-32 -262`,D,3,.8)+(o.check?[...Array(9)].map((_,i)=>ln(`M${-92+i*11} -470L${-92+i*11} -190`,L,1.2,.35)+ln(`M-96 ${-450+i*30}L0 ${-450+i*30}`,L,1.2,.35)).join(''):'')})}${cel('M-27 -467L-46 -432L-34 -418L-42 -406L-5 -322L-2 -352L-22 -460Z',mixc(c,'#ffffff',.08),{dx:3*k})}</g>`).join('')
   +`<path d="M44 -404L68 -410L70 -396L46 -390Z" fill="${o.sq||'#fff'}" stroke="${INK}" stroke-width="1.8"/>`;
 else t=cel(body,c,{in:ln(`M0 -456L0 ${o.kind=='kurta'?-330:hem}`,D,2.4)+(o.jacket?[]:[-436,-406,-376,-346]).concat(o.kind=='kurta'?[]:[-316,-286,-256]).map(y=>`<circle cx="${o.kind=='kurta'?0:6}" cy="${y}" r="3.2" fill="#ffd98a" stroke="${INK}" stroke-width="1"/>`).join('')+ln(`M-50 -300Q-54 -240 -48 ${hem}`,D,2,.5)+ln(`M50 -300Q54 -240 48 ${hem}`,D,2,.5)})
   +cel('M-25 -478Q0 -456 25 -478L27 -454Q0 -434 -27 -454Z',mixc(c,'#ffffff',.1),{dx:3})+(o.sq?`<path d="M40 -404L62 -410L64 -396L42 -390Z" fill="${o.sq}" stroke="${INK}" stroke-width="1.8"/>`:'');
 if(o.kind=='kurta'&&o.jacket)t+=[1,-1].map(k=>`<g transform="scale(${k},1)">${cel(o.hem?'M-26 -464Q-62 -456 -80 -440Q-90 -330 -80 -250Q-40 -240 -5 -244L-3 -440Z':'M-26 -464Q-62 -456 -80 -440Q-90 -330 -80 -226Q-40 -214 -5 -222L-3 -440Z',o.jacket,{dx:9*k,in:ln('M-58 -290L-30 -290',mixc(o.jacket,'#000000',.4),3)})}</g>`).join('')+[-420,-384,-348,-312,-276].map(y=>`<circle cx="5" cy="${y}" r="3.4" fill="#ffd98a" stroke="${INK}" stroke-width="1"/>`).join('')+(o.sq?`<path d="M38 -400L60 -406L62 -392L40 -386Z" fill="${o.sq}" stroke="${INK}" stroke-width="1.8"/>`:'');
 return neck+t}
function manArms(o){const c=o.kind=='kurta'?o.top:o.top,s=o.skin||'#d99a6c',cf=o.kind=='blazer'?o.shirt:mixc(c,'#ffffff',.25),D=mixc(c,'#000000',.4);
 const down=hand(-101,-196,s)+cel('M-84 -440Q-108 -430 -112 -380L-117 -218Q-102 -208 -86 -216L-78 -372Z',c,{in:ln('M-106 -330Q-96 -326 -88 -334',D,2,.6)})+`<path d="M-117 -222L-86 -219L-86 -210Q-102 -203 -117 -212Z" fill="${cf}" stroke="${INK}" stroke-width="2"/>`;
 if(o.pose=='down')return down+flip(down);
 if(o.pose=='half')return down;                                                                    // other arm is behind a neighbour
 if(o.pose=='namaste'){const a=cel('M-86 -440Q-112 -424 -114 -372Q-114 -318 -100 -300Q-88 -290 -70 -302L-14 -342L-28 -366L-74 -338L-70 -400Z',c,{in:ln('M-104 -330Q-92 -322 -80 -330',D,2,.6)})+`<path d="M-32 -368L-12 -342L-6 -350L-24 -374Z" fill="${cf}" stroke="${INK}" stroke-width="2"/>`;
  const h=cel('M-15 -346Q-20 -380 -7 -424Q0 -434 2 -424L2 -344Z',s,{dx:3,sh:.16,w:2.2})+cel('M15 -346Q20 -380 7 -424Q1 -434 -1 -424L-1 -344Z',s,{dx:-2,sh:.22,w:2.2})+ln('M-15 -366Q-8 -372 -3 -366','#8a4b30',1.8)+ln('M15 -366Q8 -372 3 -366','#8a4b30',1.8);return a+flip(a)+h}
 if(o.pose=='clasp'){const a=cel('M-86 -440Q-112 -424 -115 -370Q-116 -300 -100 -272L-22 -238L-14 -266L-76 -304L-72 -396Z',c,{in:ln('M-104 -300Q-92 -290 -80 -300',D,2,.6)});return a+flip(a)+cel('M-24 -270Q-2 -282 20 -268Q28 -246 14 -234Q-10 -226 -24 -238Z',s,{dx:3,sh:.18,w:2.2})+ln('M-12 -264L-8 -238M0 -268L4 -236M12 -264L14 -240','#8a4b30',1.8)}
 if(o.pose=='knees'){const a=hand(-64,-196,s,-16)+cel('M-84 -440Q-112 -424 -118 -370Q-120 -300 -108 -272L-76 -206L-50 -220L-78 -300L-74 -390Z',c,{in:ln('M-110 -300Q-98 -292 -86 -302',D,2,.6)})+`<path d="M-82 -218L-76 -204L-48 -218L-54 -230Z" fill="${cf}" stroke="${INK}" stroke-width="2"/>`;return a+flip(a)}}
function man(o){return legs(o.pant,o.shoe||'#2b1c18')+manTop(o)+manArms(o)+`<g transform="translate(0,-524)">${manHead(o)}</g>`}
// seated in front view: the upper body comes down by 118 and the thighs point at us
function seated(o){const c=o.pant,wood='#7a4522',g='#d9a441',U=112;
 const chair=`<g transform="translate(0,62)">${cel('M-104 -452Q0 -486 104 -452L98 -120L-98 -120Z',o.seat||'#8c1f2b',{in:ln('M-70 -440L-66 -130M0 -456L0 -130M70 -440L66 -130','#ffd98a',1.6,.35)})}<path d="M-104 -452Q0 -486 104 -452" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M-104 -452Q0 -486 104 -452" fill="none" stroke="${g}" stroke-width="10" stroke-linecap="round"/></g>`;
 const arm=cel('M-130 -176L-104 -176L-102 -130L-108 -4L-122 -4L-126 -130Z',wood)+cel('M-138 -194Q-118 -206 -98 -194L-96 -172L-138 -172Z',g,{dx:4});
 const leg=`<path d="M-76 -22Q-90 -2 -82 2L-18 2Q-14 -10 -22 -22Z" fill="${o.shoe||'#2b1c18'}" stroke="${INK}" stroke-width="2.6"/>`+cel('M-84 -140Q-90 -100 -80 -18L-20 -18Q-8 -90 -6 -140Z',c,{in:ln('M-50 -100L-50 -26',mixc(c,'#000000',.4),2,.6)})+cel('M-86 -186Q-98 -120 -62 -102Q-22 -96 -4 -120L-2 -186Z',mixc(c,'#ffffff',.08),{});
 return chair+arm+flip(arm)+`<g transform="translate(0,${U})">${manTop({...o,hem:-240})}</g>`+leg+flip(leg)+`<g transform="translate(0,${U-12})">${manArms({...o,pose:'knees'})}</g><g transform="translate(0,${U-524})">${manHead(o)}</g>`}

// women: dress 'saree' | 'suit' | 'gown'
function woman(o){const s=o.skin||'#e2a87c',c=o.top,b=o.skirt||c,z=o.trim||'#ffcf5e',D=mixc(b,'#000000',.4),d2=o.drape||c;
 const neck=cel('M-17 -492L-17 -452Q0 -430 17 -452L17 -492Z',s,{sh:.3,dx:11}),shoe=`<path d="M-44 -16Q-50 0 -44 2L-8 2L-10 -16ZM44 -16Q50 0 44 2L8 2L10 -16Z" fill="${o.shoe||'#b0762e'}" stroke="${INK}" stroke-width="2.4"/>`;
 const chest=cel('M-20 -466Q-50 -460 -68 -442Q-70 -372 -52 -318L52 -318Q70 -372 68 -442Q50 -460 20 -466Q12 -430 0 -426Q-12 -430 -20 -466Z',c,{in:o.dots?dots(o.dots,-460,-300):''})+(o.kind=='gown'?'':ln('M-20 -463Q-11 -428 0 -423Q11 -428 20 -463',z,3.4));
 const bare=cel('M-20 -468Q-12 -428 0 -422Q12 -428 20 -468Q0 -452 -20 -468Z',s,{dx:0,dy:0,w:2});
 let bot,over='';
 if(o.kind=='saree'){bot=cel('M-52 -326Q-74 -240 -78 -10Q0 8 78 -10Q74 -240 52 -326Z',b,{in:[-46,-30,-15,0,14,28].map(x=>ln(`M${x*.6+4} -300Q${x} -160 ${x*1.3} -14`,D,2,.6)).join('')+`<path d="M-80 -34Q0 -14 80 -34L80 0L-80 0Z" fill="${z}" opacity=".95"/>`+ln('M-80 -42Q0 -22 80 -42',z,3)});
  over=cel('M34 -464Q58 -462 72 -442Q60 -360 6 -290Q-30 -248 -66 -238Q-74 -270 -56 -318Q0 -372 34 -464Z',d2,{in:ln('M50 -456Q30 -366 -20 -308Q-44 -282 -64 -274',D,2,.55)+ln('M62 -448Q46 -350 -10 -286Q-38 -256 -68 -248',D,2,.55)+dots(z,-460,-230)})+ln('M35 -463Q0 -372 -56 -318',z,5)+ln('M71 -442Q60 -360 6 -290Q-30 -248 -66 -238',z,5)}
 else if(o.kind=='suit'){bot=cel('M-46 -190L-42 -16L-8 -16L0 -170L8 -16L42 -16L46 -190Z',o.pant||'#f4e6cf',{})+cel('M-52 -326Q-74 -230 -78 -128Q0 -112 78 -128Q74 -230 52 -326Z',b,{in:ln('M-30 -300Q-40 -220 -40 -126M30 -300Q40 -220 40 -126',D,2,.5)+`<path d="M-80 -148Q0 -130 80 -148L80 -110L-80 -110Z" fill="${z}"/>`+dots(z,-310,-160)});
  over=[1,-1].map(k=>`<g transform="scale(${k},1)">${cel('M-22 -468Q-54 -466 -70 -442Q-66 -330 -74 -196L-46 -190Q-34 -330 -30 -400Q-14 -426 -10 -440Z',d2,{dx:7*k,in:ln('M-52 -456Q-48 -330 -60 -196',mixc(d2,'#000000',.35),2,.5)+ln('M-76 -208L-44 -202',z,7)})}</g>`).join('')}
 else{bot=cel('M-50 -326Q-88 -190 -92 -34Q0 -14 92 -34Q88 -190 50 -326Z',b,{in:[-52,-34,-17,0,17,34,52].map(x=>ln(`M${x*.7} -314Q${x*1.05} -180 ${x*1.5} -26`,D,2,.6)).join('')});
  over=`<path d="M-53 -332L53 -332L52 -314L-52 -314Z" fill="${o.belt||'#2b1c18'}" stroke="${INK}" stroke-width="2.4"/><rect x="-9" y="-334" width="18" height="22" rx="4" fill="${z}" stroke="${INK}" stroke-width="2"/>`+ln('M-20 -466L0 -400L20 -466',mixc(c,'#000000',.35),3)+(o.kind=='gown'?cel('M-20 -468L0 -408L20 -468Q0 -450 -20 -468Z',s,{dx:0,dy:0,w:2.2})+ln('M-14 -454Q0 -432 14 -454',z,2.4)+`<circle cx="0" cy="-440" r="4" fill="${z}"/>`:'')}
 const bang=(x,y,r)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-13" y="-4" width="26" height="5" rx="2.5" fill="${z}" stroke="${INK}" stroke-width="1.4"/><rect x="-13" y="3" width="26" height="4" rx="2" fill="${o.bangle||'#d2263c'}" stroke="${INK}" stroke-width="1.2"/></g>`;
 const sleeve=cel('M-64 -444Q-90 -432 -92 -392L-90 -350Q-76 -342 -62 -350L-56 -398Z',c,{in:ln('M-92 -356L-60 -356',z,6)});
 let arms;
 if(o.pose=='clasp'){const a=cel('M-89 -352Q-94 -306 -78 -286L-16 -262L-10 -284L-62 -314L-62 -352Z',s,{sh:.2});arms=a+flip(a)+bang(-30,-275,110)+bang(30,-275,70)+sleeve+flip(sleeve)+cel('M-20 -288Q0 -298 18 -286Q24 -266 12 -256Q-8 -250 -20 -258Z',s,{dx:3,sh:.18,w:2.2})+ln('M-8 -284L-5 -258M3 -286L6 -257','#8a4b30',1.8)}
 else{const a=hand(-86,-206,s)+cel('M-89 -352L-99 -222Q-88 -214 -76 -220L-62 -352Z',s,{sh:.2})+bang(-88,-238,4);arms=(o.pose=='half'?a+sleeve:a+sleeve+flip(a+sleeve))}
 return `<g transform="translate(0,-512)">${hairBack(o)}</g>`+shoe+neck+bot+chest+bare+arms+over+(o.neck?ln('M-22 -456Q0 -414 22 -456',z,5)+`<circle cx="0" cy="-432" r="6" fill="${o.bangle||'#d2263c'}" stroke="${z}" stroke-width="2.4"/>`:'')+(o.style=='side'?`<g transform="translate(0,-512)">${cel('M36 30C58 60 70 110 60 160C54 186 36 190 30 168C30 130 34 80 24 44Z',o.hair,{in:ln('M40 50Q56 100 46 168',mixc(o.hair,'#d98f5a',.45),2.4,.7)})}</g>`:'')+`<g transform="translate(0,-512)">${womanHead(o)}</g>`}
function dots(c,y0,y1){let s='';for(let y=y0,r=0;y<y1;y+=24,r++)for(let x=-90+(r%2)*13;x<92;x+=26)s+=`<circle cx="${x}" cy="${y}" r="2.6" fill="${c}" opacity=".85"/>`;return s}
const at=(x,y,s,g)=>`<g transform="translate(${x},${y}) scale(${s})">${g}</g>`;
const shadow=(x,y,w,o=.45)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.13}" fill="#0a0510" opacity="${o}" filter="url(#soft)"/>`;
const balloon=(x,y,r,c,rot=0)=>`<g transform="translate(${x},${y}) rotate(${rot})">${cel(`M0 ${r*1.15}C${-r*.7} ${r*.8} ${-r} ${r*.2} ${-r} ${-r*.1}C${-r} ${-r*.8} ${-r*.5} ${-r*1.1} 0 ${-r*1.1}C${r*.5} ${-r*1.1} ${r} ${-r*.8} ${r} ${-r*.1}C${r} ${r*.2} ${r*.7} ${r*.8} 0 ${r*1.15}Z`,c,{dx:r*.16,dy:r*.1,w:2,sh:.28})}<ellipse cx="${-r*.4}" cy="${-r*.5}" rx="${r*.16}" ry="${r*.3}" fill="#fff" opacity=".6" transform="rotate(24 ${-r*.4} ${-r*.5})"/></g>`;

// palms and bushes in pots, garlands of bulbs
const plant=(x,y,s,pot='#3b3f4a',g='#2f6b3f')=>at(x,y,s,[...Array(11)].map((_,i)=>{const t=(i-5)/5,X=t*62,Y=-150+Math.abs(t)*54;return cel(`M0 -56Q${X*.5-9} ${Y-6} ${X} ${Y}Q${X*.5+10} ${Y+34} 5 -52Z`,mixc(g,i%2?'#8fd07a':'#0f3020',i%2?.22:.12),{dx:3,w:1.8})}).join('')+cel('M-32 -60L32 -60L24 0L-24 0Z',pot,{dx:7}));
function bulbs(x0,y0,x1,y1,sag,n,cols){let d=`M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+2*sag} ${x1} ${y1}`,s=ln(d,'#2a1a16',2,.8);for(let i=0;i<=n;i++){const t=i/n,x=(1-t)**2*x0+2*t*(1-t)*(x0+x1)/2+t*t*x1,y=(1-t)**2*y0+2*t*(1-t)*((y0+y1)/2+2*sag)+t*t*y1,c=cols[i%cols.length];s+=`<circle cx="${x}" cy="${y+6}" r="13" fill="${c}" opacity=".34" filter="url(#b4)"/><circle cx="${x}" cy="${y+6}" r="4.6" fill="${mixc(c,'#ffffff',.55)}"/>`}return s}
const DEFS='<filter id="soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="9"/></filter><filter id="b4" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b16" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>';
const P={
 sonA:{turban:'#e8641b',patka:'#2b2b33',beard:'#1f1614',full:1,happy:1},sonB:{turban:'#2456a6',patka:'#f1ece4',beard:'#1f1614'},
 dadA:{turban:'#1d2540',patka:'#b3223f',beard:'#f1ece4',full:1,glasses:'#8d7a55'},dadB:{turban:'#7a1730',patka:'#f1ece4',beard:'#cfc8c0',glasses:'#3a3030',happy:1},
 wifeA:{hair:'#2a1712',style:'open',bindi:'#c01f35',neck:1},wifeB:{hair:'#1f1310',style:'bun',bindi:'#a5182f',neck:1},sister:{hair:'#4a2416',style:'side',happy:1}};
