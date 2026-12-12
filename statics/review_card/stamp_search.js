// Google-search-bar badge for every static post (user, 12 Dec 2026): Maps pin + pill with a magnifier, the client's
// brand name and a mic, at the top right, so people know what to search for.
// node stamp_search.js in.jpg out.jpg "Dee Emm Mahindra" [--theme dark|light] [--fill "#101826"] [--top 140] [--right 110] [--h 96]
// Sizes are for a 2160 px wide image and scale with the real width. --fill makes the pill opaque in that colour
// (use the background's colour to cover an old top-right tag); otherwise it is see-through dark (or white for light).
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path');
const [inp,out,name,...rest]=process.argv.slice(2);
if(!name){console.error('usage: node stamp_search.js in.jpg out.jpg "Brand name" [--theme dark|light] [--fill css] [--top px] [--right px] [--h px]');process.exit(1);}
const o={theme:'dark',top:140,right:110,h:96}; for(let i=0;i<rest.length;i+=2) o[rest[i].replace(/^--/,'')]=rest[i+1];
const light=o.theme==='light'; const ink=light?'#3c4043':'#fff';
const fill=o.fill||(light?'#fff':'rgba(8,12,20,.45)'); const line=light?'rgba(0,0,0,.12)':'rgba(255,255,255,.85)';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Maps-style pin: four colour quarters clipped to a teardrop, white dot in the middle.
const pin=`<svg viewBox="0 0 24 34" class="pin"><defs><clipPath id="t"><path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 34 12 34s12-13.2 12-22.1C24 5.3 18.6 0 12 0z"/></clipPath></defs>
<g clip-path="url(#t)"><rect width="12" height="12" fill="#1A73E8"/><rect x="12" width="12" height="12" fill="#EA4335"/>
<rect y="12" width="12" height="22" fill="#FBBC04"/><rect x="12" y="12" width="12" height="22" fill="#34A853"/></g>
<circle cx="12" cy="11.8" r="4.4" fill="#fff"/></svg>`;
const mag=`<svg viewBox="0 0 24 24" class="ic"><circle cx="10" cy="10" r="6.5" fill="none" stroke="${ink}" stroke-width="2.6"/><path d="M15 15l6 6" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/></svg>`;
const mic=`<svg viewBox="0 0 24 24" class="ic"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="${ink}"/><path d="M5 11.5a7 7 0 0014 0M12 18.5V22" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/></svg>`;
(async()=>{
 const img=fs.readFileSync(inp).toString('base64'); const ext=path.extname(inp).slice(1).replace('jpg','jpeg');
 const font=fs.readFileSync(path.join(__dirname,'node_modules/@fontsource/montserrat/files/montserrat-latin-600-normal.woff2')).toString('base64');
 const b=await chromium.launch(); const p=await b.newPage();
 await p.setContent(`<html><head><style>
 @font-face{font-family:Mont;font-weight:600;src:url(data:font/woff2;base64,${font})}
 body{margin:0} #w{position:relative;display:inline-block} #w img{display:block}
 .bar{position:absolute;display:flex;align-items:center;gap:calc(var(--h)*.22)}
 .pin{height:calc(var(--h)*.86)} .pill{display:flex;align-items:center;gap:calc(var(--h)*.2);height:var(--h);box-sizing:border-box;
  padding:0 calc(var(--h)*.36);border-radius:999px;border:calc(var(--h)*.035) solid ${line};background:${fill};
  box-shadow:${light?'0 calc(var(--h)*.06) calc(var(--h)*.2) rgba(0,0,0,.18)':'none'}}
 .ic{height:calc(var(--h)*.4)} .t{font:600 calc(var(--h)*.36)/1 Mont,sans-serif;color:${ink};white-space:nowrap;letter-spacing:.01em}
 </style></head><body><div id="w"><img src="data:image/${ext};base64,${img}"><div class="bar">${pin}<div class="pill">${mag}<span class="t">${esc(name)}</span>${mic}</div></div></div></body></html>`);
 await p.evaluate(async o=>{const im=document.querySelector('img'); await im.decode(); const k=im.naturalWidth/2160, bar=document.querySelector('.bar');
  bar.style.setProperty('--h',o.h*k+'px'); bar.style.top=o.top*k+'px'; bar.style.right=o.right*k+'px'; await document.fonts.ready;},{h:+o.h,top:+o.top,right:+o.right});
 const el=await p.$('#w'); await el.screenshot({path:out,type:out.endsWith('.png')?'png':'jpeg',...(out.endsWith('.png')?{}:{quality:95})});
 await b.close(); console.log(out);
})();
