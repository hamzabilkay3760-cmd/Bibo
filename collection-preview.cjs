'use strict';
// V81 — authenticated collection design and explicit, non-persistent test fixture.
// Production must protect the account route and load only the signed-in customer's
// own verified paid, non-cancelled, non-refunded orders from the trusted backend.
// No fake order records, no client-side purchase claims and no points/levels.
const NAMES=['REGALE','POTERE','ETERNO','AUREA','PERLA','FIORE'];
const THEMES={REGALE:'#e9d9bd',POTERE:'#dce6d9',ETERNO:'#dbe5f0',AUREA:'#f4dbc4',PERLA:'#efd9e3',FIORE:'#e5d9f0'};
const esc=x=>String(x??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
function normalizeDiscovered(names=[]){if(!Array.isArray(names))throw Error('Expected discovered fragrance names');return NAMES.filter(name=>names.includes(name));}
// Pure data helper for the production backend only. Orders must be fetched
// for the verified member account after authenticating; never trust browser input.
// A quantity remaining after line refunds discovers that fragrance exactly once.
function collectionFromOrders({authenticated=false,accountId,orders=[]}={}){
 if(authenticated!==true||typeof accountId!=='string'||!accountId.trim())return [];
 if(!Array.isArray(orders))throw Error('Expected trusted order history');
 const purchased=new Set();
 for(const order of orders){
  if(!order||order.accountId!==accountId||order.paymentStatus!=='paid'||order.cancelled!==false||order.fullyRefunded!==false||!Array.isArray(order.items))continue;
  for(const item of order.items){
   if(!item||!NAMES.includes(item.productName)||!Number.isSafeInteger(item.quantity)||!Number.isSafeInteger(item.refundedQuantity)||item.refundedQuantity<0||item.quantity<=item.refundedQuantity)continue;
   purchased.add(item.productName);
  }
 }
 return NAMES.filter(name=>purchased.has(name));
}
const css=String.raw`
:root{color-scheme:light;--ink:#302820;--muted:#655d50;--gold:#826037;--line:#d6cbb7;background:#f2eee5;color:var(--ink);font:15px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at top,#fcf9f1,#eee7da)}a{color:inherit;text-decoration:none}button,select{font:inherit}
header{display:grid;grid-template-columns:minmax(0,1fr) 76px minmax(0,1fr);align-items:center;gap:10px;border-bottom:1px solid var(--line);padding:5px max(18px,calc((100vw - 940px)/2));background:#f4efe5;min-height:75px}.back{display:inline-flex;align-items:center;min-height:44px;justify-self:start;font-size:13px;font-weight:600;color:#594832}.brand{display:grid;place-items:center;position:relative;width:76px;height:64px;justify-self:center;color:#825b28;font:500 20px/1 Georgia,serif;letter-spacing:.19em}.brand span{padding-left:.19em}.brand::after{content:none}
@supports (mask-mode:luminance) and (mask-image:url("/assets/bibo-logo.webp")){.brand span{opacity:0}.brand::after{content:"";position:absolute;inset:0;background:#80551b;mask-image:url("/assets/bibo-logo.webp");mask-mode:luminance;mask-size:contain;mask-position:center;mask-repeat:no-repeat}}
main{max-width:940px;margin:0 auto;padding:25px 18px 46px}.intro{margin:0 0 20px}.intro h1{font:400 clamp(32px,7.5vw,46px)/1.12 Georgia,"Times New Roman",serif;margin:0 0 8px;letter-spacing:-.025em}.intro p{margin:0;color:var(--muted);font-size:14px;line-height:1.6}.progress-panel{border:1px solid #d1c1a6;background:#fffcf6;border-radius:6px;padding:15px;margin-bottom:17px}.progress-head{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px}.progress-head strong{font-size:16px;font-weight:650}.progress-head span{font-size:13px;font-weight:500;color:#6a5740}.progress{height:7px;background:#e8e0d2;border-radius:30px;margin-top:10px;overflow:hidden}.progress>span{display:block;width:16.666667%;height:100%;background:linear-gradient(90deg,#a58048,#c1a06b);border-radius:30px;transition:width .3s ease}.test-panel{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 12px;margin:0 0 18px;border:1px dashed #b9a98c;border-radius:5px;color:var(--muted);background:#f7f2e8}.test-panel label{font-size:12px;font-weight:650}.test-panel select{min-height:40px;flex:1;min-width:145px;max-width:100%;border:1px solid #c7b79e;border-radius:4px;padding:6px 9px;background:#fffcf6;color:var(--ink);font-size:13px}.test-panel p{width:100%;font-size:11px;margin:0;line-height:1.45}
.collection{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.scent-card{min-width:0;border:1px solid #d4cabc;border-radius:6px;background:#fffcf6;overflow:hidden;display:flex;flex-direction:column}.scent-card[data-discovered="true"]{border-color:#b89560}.scent-photo{height:auto;aspect-ratio:1/1.12;display:grid;place-items:center;background:radial-gradient(ellipse at center,#fdfaf4 0%,var(--scent-tone) 100%);padding:8px 6px;transition:background .25s}.scent-photo img{display:block;max-width:100%;width:100%;height:100%;min-height:0;object-fit:contain;transition:filter .3s,opacity .3s}.scent-card[data-discovered="false"] .scent-photo{background:radial-gradient(ellipse at center,#f6f5f1 0%,#e5e1d9 100%)}.scent-card[data-discovered="false"] .scent-photo img{filter:grayscale(1);opacity:.42}.scent-content{padding:11px 10px 7px;display:flex;flex-direction:column;flex:1;min-width:0}.scent-content h2{font:500 clamp(19px,4.8vw,24px)/1.15 Georgia,serif;margin:0 0 5px;letter-spacing:.025em;overflow-wrap:anywhere}.scent-state{display:flex;align-items:center;gap:5px;min-height:22px;margin:0 0 8px;font-size:11px;font-weight:600;line-height:1.35;color:#6b665e}.scent-card[data-discovered="true"] .scent-state{color:#76572b}.scent-state .mark{width:13px;flex:0 0 13px;text-align:center;font-size:12px;font-weight:650}.scent-action{border-top:1px solid #ded4c3;display:flex;justify-content:space-between;align-items:center;gap:5px;min-height:44px;margin-top:auto;color:#58472f;font-size:12px;font-weight:650;line-height:1.3}.scent-action:focus-visible,.back:focus-visible,select:focus-visible{outline:2px solid #886639;outline-offset:2px}.scent-action span:last-child{font-size:15px}.foot{padding-top:20px;display:flex;justify-content:center}.browse{display:inline-flex;align-items:center;justify-content:center;min-height:46px;min-width:180px;padding:0 18px;border:1px solid #a98c64;border-radius:999px;background:#fffaf1;color:#513f27;font-weight:600;font-size:13px}
@media(min-width:651px){main{padding:32px 24px 55px}.collection{grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}.scent-content{padding:14px 15px 9px}.scent-state,.scent-action{font-size:13px}.scent-photo{aspect-ratio:1.08/1}}
@media(max-width:360px){main{padding:21px 12px 36px}.collection{gap:8px}.scent-content{padding:9px 8px 5px}.scent-state{font-size:10.5px}.scent-action{font-size:11px}.intro h1{font-size:30px}}
@media(prefers-reduced-motion:reduce){.progress>span,.scent-photo,.scent-photo img{transition:none}}
`;
function productImage(p,responsive){
 const file=String(p.img).split('/').pop(),spec=responsive?.[file],vs=spec?.variants||[];
 const src=vs.length?'/assets/responsive/'+vs[0].name:'/'+p.img.replace(/^\/+/,'');
 const srcset=vs.length?' srcset="'+esc(vs.map(v=>'/assets/responsive/'+v.name+' '+v.width+'w').join(', '))+'" sizes="(max-width:650px) 45vw, 28vw"':'';
 return '<img src="'+esc(src)+'"'+srcset+' alt="BİBO '+esc(p.name)+' parfüm şişesi" '+(spec?.width&&spec?.height?'width="'+Number(spec.width)+'" height="'+Number(spec.height)+'" ':'')+'loading="lazy" decoding="async">';
}
function card(p,responsive,discovered){
 const name=p.name,slug=name.toLowerCase(),owned=discovered.includes(name);
 return '<article class="scent-card" data-product="'+name+'" data-discovered="'+owned+'"><div class="scent-photo" style="--scent-tone:'+THEMES[name]+'">'+productImage(p,responsive)+'</div><div class="scent-content"><h2>'+name+'</h2><p class="scent-state"><span class="mark" aria-hidden="true">'+(owned?'✓':'○')+'</span><span data-state>'+(owned?'Keşfedildi':'Henüz keşfedilmedi')+'</span></p><a class="scent-action" href="'+(owned?'/koku-portresi/':'/parfum/')+slug+'"><span data-action>'+(owned?'Koku portrem':'Kokuyu keşfet')+'</span><span aria-hidden="true">→</span></a></div></article>';
}
const client=String.raw`
(function(){
 'use strict';
 const samples={empty:[],one:['REGALE'],two:['REGALE','AUREA'],all:['REGALE','POTERE','ETERNO','AUREA','PERLA','FIORE']};
 const select=document.getElementById('collectionSample'),counter=document.getElementById('collectionCount'),progress=document.getElementById('collectionProgress'),fill=document.getElementById('collectionFill'),summary=document.getElementById('collectionSummary');
 const cards=[...document.querySelectorAll('.scent-card[data-product]')];
 if(!select||!counter||!progress||!fill||!summary||cards.length!==6)return;
 function render(){
  const owned=Object.prototype.hasOwnProperty.call(samples,select.value)?samples[select.value]:[];
  for(const card of cards){
   const name=card.dataset.product,found=owned.includes(name),slug=name.toLowerCase();
   card.dataset.discovered=String(found);
   card.querySelector('.mark').textContent=found?'✓':'○';
   card.querySelector('[data-state]').textContent=found?'Keşfedildi':'Henüz keşfedilmedi';
   card.querySelector('[data-action]').textContent=found?'Koku portrem':'Kokuyu keşfet';
   card.querySelector('.scent-action').href=(found?'/koku-portresi/':'/parfum/')+slug;
  }
  counter.textContent=owned.length+' / 6';
  summary.textContent=owned.length===6?'Koleksiyonun tamamlandı.':owned.length===0?'Henüz keşfedilen koku yok.':owned.length+' koku keşfedildi.';
  progress.setAttribute('aria-valuenow',String(owned.length));fill.style.width=(owned.length/6*100)+'%';
 }
 select.addEventListener('change',render);render();
})();
`;
function collectionPage(products,responsive){
 const example=normalizeDiscovered(['REGALE']);
 const cards=products.map(p=>card(p,responsive,example)).join('');
 return '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>BİBO | Koku koleksiyonum</title><style>'+css+'</style></head><body><header><a class="back" href="/">← Mağaza</a><a class="brand" href="/" aria-label="BİBO Ana Sayfa"><span aria-hidden="true">BİBO</span></a></header><main><div class="intro"><h1>Koku koleksiyonum</h1><p>Her yeni koku, hikâyende yeni bir iz.</p></div><section class="progress-panel" aria-label="Koleksiyon ilerlemesi"><div class="progress-head"><strong id="collectionSummary" aria-live="polite">1 koku keşfedildi.</strong><span id="collectionCount">1 / 6</span></div><div class="progress" id="collectionProgress" role="progressbar" aria-label="Keşfedilen koku sayısı" aria-valuemin="0" aria-valuemax="6" aria-valuenow="1"><span id="collectionFill"></span></div></section><section class="test-panel" aria-label="Test koleksiyonu"><label for="collectionSample">Test senaryosu</label><select id="collectionSample"><option value="empty">Henüz alışveriş yok</option><option value="one" selected>REGALE keşfedildi</option><option value="two">REGALE ve AUREA keşfedildi</option><option value="all">Altı koku keşfedildi</option></select><p>Bu örnek ekran gerçek alışveriş geçmişi değildir. Üyelik ve sipariş sistemi bağlandığında yalnızca doğrulanmış alışverişler görünecek.</p></section><section class="collection" aria-label="Altı BİBO kokusu">'+cards+'</section><div class="foot"><a class="browse" href="/#collection">Koleksiyonu keşfet →</a></div></main><script>'+client+'</script></body></html>';
}
function addCollectionPreview(files,{products,responsive}){
 if(!Array.isArray(products)||products.length!==6||products.some((p,i)=>p.name!==NAMES[i]))throw Error('V81 expected canonical six fragrances');
 const anchor='<button type="button" onclick="biboMenuClose();cartOpen()"><small>04</small><span>Sepet</span></button>';
 const account='<button type="button" onclick="biboMenuClose();location.assign(\'/hesabim\')"><span>Hesabım</span></button>';
 for(const path of Object.keys(files)){
  if(!path.endsWith('.html')||typeof files[path]!=='string'||!files[path].includes('id="biboMenuPanel"'))continue;
  if(!files[path].includes(anchor))throw Error('V81 account menu anchor missing '+path);
  files[path]=files[path].replace(anchor,()=>account+anchor);
 }
 files['hesabim.html']=collectionPage(products,responsive);
 return files;
}
module.exports=addCollectionPreview;
module.exports.collectionFromOrders=collectionFromOrders;
