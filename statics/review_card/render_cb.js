// node render_cb.js [ID] -> out_cb/<ID>.png, Car & Bike tile statics at 2160x2700 (carbike_tiles.html, cards_cb.json).
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path');
(async()=>{const cards=JSON.parse(fs.readFileSync(path.join(__dirname,'cards_cb.json'))); const only=process.argv[2];
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
 fs.mkdirSync(path.join(__dirname,'out_cb'),{recursive:true});
 for(const c of cards){ if(only&&c.id!==only) continue;
  await p.goto('file://'+path.join(__dirname,'carbike_tiles.html'));
  await p.evaluate(async()=>{for(const f of ['400 20px Anton','500 20px Mont','700 20px Mont','800 20px Mont','900 20px Mont']) await document.fonts.load(f); await document.fonts.ready;});
  const r=await p.evaluate(c=>render(c),c); await p.waitForTimeout(200);
  await p.screenshot({path:path.join(__dirname,'out_cb',c.id+'.png')}); console.log(c.id,JSON.stringify(r)); }
 await b.close();})();
