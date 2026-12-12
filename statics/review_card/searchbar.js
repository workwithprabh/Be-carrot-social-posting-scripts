// Top-right "Google search bar" on every static post (user, 12 Dec 2026): Maps pin + outline pill with a magnifier,
// the client's name and a mic, so people know what to search. Colours follow the template's text (currentColor).
// For finished images and team designs use stamp_search.js instead.
const SEARCH_NAMES={DEM:'Dee Emm Mahindra',AM:'Mahindra Arav',DEH:'Dee Emm Hyundai',MRH:'M R Hyundai',CB:'Dee Emm Car & Bike',CH:'Capital Hyundai'};
document.head.insertAdjacentHTML('beforeend',`<style>
.sbar{display:flex;align-items:center;gap:12px}.sbar .pin{height:46px}
.sbar .pill{display:flex;align-items:center;gap:11px;height:54px;box-sizing:border-box;padding:0 20px;border-radius:999px;border:2px solid currentColor}
.sbar .ic{height:22px}.sbar span{font:600 20px/1 Mont,Montserrat,sans-serif;white-space:nowrap;letter-spacing:.01em}</style>`);
function searchBar(c){
 const name=c.searchName||SEARCH_NAMES[(c.footer||'').split('_')[0]]||'';
 return `<div class="sbar"><svg viewBox="0 0 24 34" class="pin"><defs><clipPath id="sbt"><path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 34 12 34s12-13.2 12-22.1C24 5.3 18.6 0 12 0z"/></clipPath></defs><g clip-path="url(#sbt)"><rect width="12" height="12" fill="#1A73E8"/><rect x="12" width="12" height="12" fill="#EA4335"/><rect y="12" width="12" height="22" fill="#FBBC04"/><rect x="12" y="12" width="12" height="22" fill="#34A853"/></g><circle cx="12" cy="11.8" r="4.4" fill="#fff"/></svg>
 <div class="pill"><svg viewBox="0 0 24 24" class="ic"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg><span>${name.replace(/&/g,'&amp;')}</span><svg viewBox="0 0 24 24" class="ic"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11.5a7 7 0 0014 0M12 18.5V22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></div></div>`;
}
