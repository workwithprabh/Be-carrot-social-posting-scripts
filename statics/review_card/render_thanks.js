// Renders thanks.html (thank-you / review-love static) at 2160x2700: node render_thanks.js <out.png>
const {chromium}=require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
 await p.goto('file://'+path.join(__dirname,'thanks.html'));
 await p.evaluate(async()=>{for(const w of [500,600,700,800]) await document.fonts.load(w+' 20px Mont'); await document.fonts.ready;});
 await p.waitForTimeout(200); await p.screenshot({path:process.argv[2]}); await b.close();})();
