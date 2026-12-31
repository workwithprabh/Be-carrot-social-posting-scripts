// node render_newyear.js -> out_ny/<ID>.png at 2160x2700 (run in a build folder; layers come from newyear_prep.py)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});p.on('pageerror',e=>{console.log('ERROR',e.message);process.exitCode=1});
 fs.mkdirSync(path.join(__dirname,'out_ny'),{recursive:true});
 for(const [id,f] of [['DEM-FST-2701-01','newyear_m.html'],['DEH-FST-2701-01','newyear_hy.html'],['DEE-EMM-GROUP-FST-2701-01','newyear_group.html']]){
  await p.goto('file://'+path.join(__dirname,f),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>Promise.all([...document.querySelectorAll('svg image')].map(i=>i.decode?i.decode():0)));
  const bad=await p.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src).concat([...document.fonts].filter(f=>f.status!='loaded').map(f=>f.family+f.weight)));
  await p.screenshot({path:path.join(__dirname,'out_ny',id+'.png')});console.log(id,bad.length?'MISSING '+bad:'ok');}
 await b.close();})();
