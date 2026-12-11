const { chromium } = require('/home/user/AMANE-identite/source/node_modules/playwright');
const fs = require('fs'), path = require('path');
const R = (p) => path.join('/home/user/AMANE-identite', p);
const u = (f) => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
const posts = ['09-monogramme','08-photo-fenetre-sur-paris','07-certaines-portes','06-photo-remise-de-cle','05-sceau','04-photo-23h','03-toutes-les-portes','02-photo-salon-prive','01-sur-rendez-vous'].map(n => u(R(`instagram/posts/${n}.jpg`)));
const hl = [['a-la-une-1-amane','Amane'],['a-la-une-2-cars','Cars'],['a-la-une-3-chauffeur','Chauffeur'],['a-la-une-4-vip-van','VIP Van'],['a-la-une-5-shopping','Shopping']].map(([f,l]) => [u(R(`instagram/a-la-une/${f}.jpg`)), l]);
const av = u(R('instagram/photo-de-profil.jpg'));
const ic = {
 grid:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
 reels:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="M10 12v5l4-2.5z" fill="#999"/></svg>',
 tag:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M6 20c1-3 3.5-4.5 6-4.5s5 1.5 6 4.5"/></svg>',
 heart:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 com:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M20 12a8 8 0 1 1-3.2-6.4A8 8 0 0 1 20 12zM20 12l1 7-5-2"/></svg>',
 share:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M21 3L3 10l7 3 3 7z M10 13l11-10"/></svg>',
};
const css = `*{margin:0;box-sizing:border-box;font-family:-apple-system,system-ui,"Helvetica Neue",Arial,sans-serif}
body{background:#e9e4dc;display:flex;gap:60px;padding:50px;align-items:flex-start}
.ph{width:390px;height:844px;border-radius:52px;background:#fff;overflow:hidden;position:relative;box-shadow:0 0 0 12px #111,0 30px 80px rgba(0,0,0,.35)}
.sb{height:47px;display:flex;justify-content:space-between;align-items:center;padding:0 28px;font-weight:600;font-size:15px}
.top{display:flex;align-items:center;justify-content:space-between;padding:4px 16px 10px;font-weight:700;font-size:20px}
.hd{display:flex;align-items:center;gap:22px;padding:0 16px}
.av{width:86px;height:86px;border-radius:50%;background:url(${av}) center/cover;flex:none}
.st{display:flex;gap:22px;text-align:center;font-size:13px}.st b{display:block;font-size:16px}
.bio{padding:10px 16px 0;font-size:13.5px;line-height:1.35}.cat{color:#737373}.lk{color:#00376b;font-weight:600}
.bt{display:flex;gap:6px;padding:12px 16px 0}.bt div{flex:1;background:#efefef;border-radius:8px;text-align:center;padding:7px 0;font-weight:600;font-size:13.5px}.bt .f{background:#0095f6;color:#fff}
.hl{display:flex;gap:14px;padding:16px 16px 6px;overflow:hidden}.hl>div{text-align:center;font-size:12px;flex:none;width:66px}
.hl i{display:block;width:66px;height:66px;border-radius:50%;box-shadow:0 0 0 1px #ddd;border:3px solid #fff;background-size:cover;background-position:center;margin-bottom:5px}
.tb{display:flex;justify-content:space-around;border-top:1px solid #eee;padding:10px 0 8px;margin-top:6px}.tb span:first-child{border-bottom:1.5px solid #000;padding:0 30px 9px;margin-bottom:-9px}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5px}.gr div{aspect-ratio:3/4;background-size:cover;background-position:center}
.rl{background:#000;color:#fff}.rl .v{position:absolute;inset:0;background:url(${u('/tmp/claude-0/s/944836998507/scratchpad/mock/reel-frame.jpg')}) center/cover}
.rl .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 18%,transparent 62%,rgba(0,0,0,.7))}
.rl .sb,.rl .top{position:relative;color:#fff}.rl .ri{position:absolute;right:12px;bottom:120px;display:flex;flex-direction:column;gap:20px;align-items:center;font-size:12px;font-weight:600}
.rl .bo{position:absolute;left:14px;right:70px;bottom:46px;font-size:14px;line-height:1.35}
.rl .us{display:flex;align-items:center;gap:9px;font-weight:700;margin-bottom:9px}.rl .us i{width:32px;height:32px;border-radius:50%;background:url(${av}) center/cover}
.rl .us span{border:1px solid rgba(255,255,255,.8);border-radius:7px;padding:3px 9px;font-size:13px;font-weight:600}
.cap{text-align:center;font-size:15px;color:#5B1622;margin-top:16px;font-weight:600;letter-spacing:.02em}`;
const prof = `<div><div class="ph"><div class="sb"><span>9:41</span><span>●●● ▮</span></div>
<div class="top"><span>amane.agency ⌄</span><span style="font-weight:400">＋ ☰</span></div>
<div class="hd"><div class="av"></div><div><div style="font-weight:600;font-size:15px;margin-bottom:8px">Amane · Paris Concierge</div><div class="st"><div><b>10</b>publications</div><div><b>0</b>followers</div><div><b>0</b>suivi(e)s</div></div></div></div>
<div class="bio"><div class="cat">Service de conciergerie</div>Private concierge in Paris · Conciergerie privée<br>Cars, chauffeurs, stays. One contact, day and night.<br>By appointment · EN FR ES AR<br><span class="lk">🔗 amane.paris</span></div>
<div class="bt"><div class="f">Suivre</div><div>Contacter</div><div>WhatsApp</div></div>
<div class="hl">${hl.map(([s,l]) => `<div><i style="background-image:url(${s})"></i>${l}</div>`).join('')}</div>
<div class="tb"><span>${ic.grid}</span><span>${ic.reels}</span><span>${ic.tag}</span></div>
<div class="gr">${posts.map(s => `<div style="background-image:url(${s})"></div>`).join('')}</div></div><div class="cap">Le profil</div></div>`;
const reel = `<div><div class="ph rl"><div class="v"></div><div class="sh"></div><div class="sb"><span>9:41</span><span>●●● ▮</span></div>
<div class="top"><span>Reels</span><span style="font-weight:400">⌕</span></div>
<div class="ri"><div>${ic.heart}<br>J'aime</div><div>${ic.com}<br>0</div><div>${ic.share}</div></div>
<div class="bo"><div class="us"><i></i>amane.agency<span>Suivre</span></div>Arrive as a guest. Leave with a story.<div style="opacity:.85;margin-top:6px;font-size:12.5px">♫ Audio original · Paris, France</div></div></div><div class="cap">Le reel « L'arrivée »</div></div>`;
(async () => { const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
 const p = await b.newPage({ viewport: { width: 1080, height: 1010 }, deviceScaleFactor: 2 });
 await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${prof}${reel}</body></html>`, { waitUntil: 'load' });
 await p.screenshot({ path: process.argv[2], type: 'jpeg', quality: 92 }); await b.close(); })();
