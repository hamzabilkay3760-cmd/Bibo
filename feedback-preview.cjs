'use strict';
// V76 — two customer-care needs, one simple flow: verified reviews + post-delivery feedback.
// Preview only. No user-entered data is stored, sent, or made public.
// LIVE integration: after verified delivery, schedule one invitation (suggested: 5 days).
// The server must issue an expiring, random, single-use token scoped to the paid order
// and purchased product, verify it before accepting feedback, and deduplicate reminders.
// Store feedback privately. Publish only genuinely verified, explicitly consented and
// moderated reviews; do not suppress a review merely because its rating is negative.
// Keep support accessible regardless of score. No payment, PII or marketing data in URLs.
const esc=x=>String(x??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const PRODUCT_NAMES=['REGALE','POTERE','ETERNO','AUREA','PERLA','FIORE'];
const themes={REGALE:'#80633b',POTERE:'#50634e',ETERNO:'#405e79',AUREA:'#946344',PERLA:'#8b5468',FIORE:'#705a84'};
const css=String.raw`
.bibo-real-reviews{padding:17px 16px!important;margin:18px 0!important;border:1px solid #b7a587!important;border-radius:7px;background:#fffaf0ac;color:#352c22;overflow-wrap:anywhere}
.bibo-real-reviews h3{font:500 21px/1.2 Georgia,serif!important;margin:0 0 9px!important;color:#352c22!important}
.bibo-real-reviews p{font-size:14px!important;line-height:1.55!important;color:#54483a!important;margin:6px 0!important}
.bibo-real-reviews .review-empty{color:#645644!important}
.bibo-real-reviews .feedback-preview-link{display:inline-flex;box-sizing:border-box;min-height:44px;align-items:center;font-size:13px;font-weight:600;color:#6b4c22;text-decoration:underline;text-underline-offset:4px}
.bibo-real-reviews .review-average{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.bibo-real-reviews .review-average strong{font:600 18px/1.2 system-ui,sans-serif}.bibo-real-reviews .review-stars{letter-spacing:.06em;color:#835d28}
.bibo-real-reviews .review-entry{border-top:1px solid #dacbb5;padding:12px 0 4px}.bibo-real-reviews .review-entry .verified{font-size:12px!important;color:#615244!important}.bibo-real-reviews .review-entry p{white-space:pre-wrap}
`;
const pageCss=String.raw`
:root{color-scheme:light;--ink:#312820;--muted:#66594b;--gold:#88683b;--rule:#cdbba2;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--ink);background:#f4efe6}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top,#fffdf8,#f0e9de 85%);min-height:100vh}a{color:var(--accent,#755832);text-underline-offset:3px}header{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:16px max(18px,calc((100% - 640px)/2));border-bottom:1px solid var(--rule);background:#fcf8ef}.brand{font:500 23px Georgia,serif;letter-spacing:.25em;color:#7b5a2c;text-decoration:none}.back{font-size:13px;font-weight:600;min-height:44px;display:flex;align-items:center}main{width:min(100%,660px);padding:24px 18px 46px;margin:auto}.intro{margin-bottom:20px}.product{font:400 clamp(31px,7.5vw,42px)/1.14 Georgia,serif;letter-spacing:.025em;margin:0 0 10px;color:var(--accent)}h1{font:400 28px/1.2 Georgia,serif;margin:0 0 12px}p{font-size:15px;line-height:1.55;margin:8px 0;color:var(--muted)}.test{padding:9px 12px;border-left:2px solid var(--accent);background:#f5eee2;font-size:12px;color:#665c4e}.panel{padding:20px 17px;background:#fffdf8;border:1px solid var(--rule);border-radius:7px;box-shadow:0 8px 24px #493c2510}fieldset{min-width:0;margin:0 0 19px;padding:0;border:0}legend{margin:0 0 9px;padding:0;font-size:15px;line-height:1.4;font-weight:650}.choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.stars{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.choice{position:relative;display:flex;align-items:center;justify-content:center;text-align:center;min-height:49px;padding:7px 4px;color:#4b3e30;border:1px solid #baa98f;border-radius:5px;font-size:13px;line-height:1.3;cursor:pointer;overflow-wrap:anywhere}.choice input{position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}.choice:has(input:checked){background:var(--accent);border-color:var(--accent);color:white}.choice:has(input:focus-visible){outline:2px solid var(--accent);outline-offset:3px}.star{flex-direction:column;gap:1px;min-height:54px}.star b{font-size:21px;font-weight:400;line-height:1}.star span{font-size:11px}.scale{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-top:5px}.field-label{display:block;font-size:15px;font-weight:650;margin-bottom:7px}.field-label span{font-size:12px;font-weight:400;color:var(--muted)}textarea{width:100%;max-width:100%;min-height:100px;resize:vertical;border:1px solid #baa98f;border-radius:5px;padding:12px;color:var(--ink);background:#fffdf9;font:400 16px/1.5 system-ui,sans-serif}textarea:focus{outline:2px solid var(--accent);outline-offset:2px}.count{text-align:right;font-size:11px;margin:4px 0 14px}.consent{display:flex;align-items:flex-start;gap:9px;padding:12px;border:1px solid #d7c8b1;border-radius:5px;font-size:13px;line-height:1.5;margin:12px 0;color:#493c2f}.consent input{accent-color:var(--accent);width:19px;height:19px;flex:none;margin:2px 0 0}.submit{width:100%;min-height:48px;background:var(--accent);color:white;border:1px solid var(--accent);border-radius:5px;font-weight:650;font-size:15px;margin-top:5px;cursor:pointer}.submit:disabled{opacity:.5;cursor:not-allowed}.private{font-size:12px;color:var(--muted)}.support{padding:15px 0;text-align:center;font-size:13px}.support a{display:inline-flex;min-height:44px;align-items:center;justify-content:center;font-weight:650}.done[hidden],form[hidden]{display:none!important}.done{padding:21px 17px;text-align:center;background:#fffdf8;border:1px solid var(--rule);border-radius:7px}.done h2{font:400 27px/1.2 Georgia,serif; margin:0 0 9px}.done button{background:transparent;border:1px solid var(--accent);color:var(--accent);border-radius:5px;padding:10px 14px;min-height:44px;font-weight:650;cursor:pointer}.choice:focus-within{outline:1px solid var(--accent);outline-offset:2px}@media(max-width:370px){main{padding:18px 12px 35px}.panel{padding:15px 12px}.choices{gap:5px}.choice{font-size:12px}}
`;
// Labels and content are supplied by the store, not customers.
function choice(group,value,label,required=true,star=false){
 return '<label class="choice'+(star?' star':'')+'"><input type="radio" name="'+group+'" value="'+esc(value)+'" '+(required?'required ':'')+'aria-label="'+esc(star?value+' / 5':label)+'">'+(star?'<b aria-hidden="true">★</b><span>'+esc(value)+'</span>':esc(label))+'</label>';
}
const client=String.raw`
(function(){
  'use strict';
  const form=document.getElementById('feedback'),note=document.getElementById('feedbackText'),count=document.getElementById('feedbackCount'),submit=document.getElementById('feedbackSubmit'),done=document.getElementById('feedbackDone'),again=document.getElementById('feedbackAgain'),result=document.getElementById('feedbackResult'),publish=document.getElementById('feedbackPublish');
  if(!form||!note||!count||!submit||!done||!again||!result||!publish)return;
  function paint(){note.value=note.value.slice(0,500);count.textContent=note.value.length+' / 500';}
  form.addEventListener('submit',function(event){
    event.preventDefault();if(!form.reportValidity())return;
    // The test form never contacts a service or persists entered feedback.
    result.textContent=publish.checked?'Testte paylaşım izni verildi. Gerçek yorum yayımlanmadı.':'Testte değerlendirmenin yalnızca BİBO’ya özel kalması seçildi. Gerçek veri gönderilmedi.';
    form.reset();paint();form.hidden=true;done.hidden=false;done.focus();
  });
  note.addEventListener('input',paint);
  again.addEventListener('click',function(){done.hidden=true;form.hidden=false;form.querySelector('input').focus();});
  window.addEventListener('pagehide',function(){form.reset();paint();});
  // Enable only after preventing submit. No usable form submission without script.
  submit.disabled=false;paint();
})();
`;
function feedbackPage(name){
 const slug=name.toLowerCase(),accent=themes[name];
 return '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>BİBO | '+name+' deneyimin</title><style>'+pageCss+'</style></head><body style="--accent:'+accent+'"><header><a class="brand" href="/">BİBO</a><a class="back" href="/parfum/'+slug+'">← '+name+' ürününe dön</a></header><main><div class="intro"><p class="product">'+name+'</p><h1>İlk izlenimin nasıl?</h1><p>Bir kokuyu seçmek kadar onunla yaşamayı da önemsiyoruz. Deneyimini bizimle paylaşır mısın?</p><p class="test">Test önizlemesi · Gerçek sipariş doğrulaması, kayıt ve gönderim henüz bağlı değil. Kişisel bilgi yazma.</p></div><form id="feedback" class="panel" autocomplete="off" onsubmit="return false"><fieldset><legend>Kokunu ne kadar beğendin?</legend><div class="stars">'+[1,2,3,4,5].map(n=>choice('rating',n,'',true,true)).join('')+'</div><div class="scale"><span>Beklentimin altında</span><span>Çok beğendim</span></div></fieldset><fieldset><legend>Bu koku seni yansıtıyor mu?</legend><div class="choices">'+[['yes','Evet'],['partly','Biraz'],['no','Hayır']].map(([v,l])=>choice('fit',v,l)).join('')+'</div></fieldset><fieldset><legend>Çevrene önerir misin?</legend><div class="choices">'+[['yes','Evet'],['maybe','Belki'],['no','Hayır']].map(([v,l])=>choice('recommend',v,l)).join('')+'</div></fieldset><label class="field-label" for="feedbackText">Bize anlatmak istediğin başka bir şey var mı? <span>(isteğe bağlı)</span></label><textarea id="feedbackText" maxlength="500" placeholder="Kokuyla ilgili ilk izlenimini, sevdiğin veya geliştirmemizi istediğin bir şeyi yazabilirsin."></textarea><p id="feedbackCount" class="count">0 / 500</p><label class="consent"><input type="checkbox" id="feedbackPublish"><span>Puanımın ve varsa yorumumun adım paylaşılmadan ürün sayfasında yayımlanmasını istiyorum. (İsteğe bağlı.)</span></label><p class="private">İzin vermezsen geri bildirimin yayımlanmaz. Her puan bizim için aynı derecede değerli.</p><button class="submit" id="feedbackSubmit" type="submit" disabled>Değerlendirmeyi gönder (test)</button></form><section id="feedbackDone" class="done" tabindex="-1" hidden><h2>Teşekkür ederiz.</h2><p>İyi ya da kötü, düşüncelerin bizim için kıymetli.</p><p id="feedbackResult"></p><button type="button" id="feedbackAgain">Testi yeniden dene</button></section><p class="support">Kokunla ilgili bir konuda desteğe mi ihtiyacın var? <a href="/iletisim">BİBO ile iletişime geç</a></p></main><script>'+client+'</script></body></html>';
}
// Server-side rendering helper: only records that meet the explicit trusted backend
// conditions are represented, including low ratings. Call with actual vetted data only.
function approvedReviews(name,records=[]){
 if(!PRODUCT_NAMES.includes(name))throw Error('Unknown fragrance');
 if(!Array.isArray(records))throw Error('Expected review records');
 const valid=records.filter(r=>r&&r.productName===name&&r.verifiedPurchase===true&&r.publicationConsent===true&&r.status==='approved'&&Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5);
 if(!valid.length)return '<p class="review-empty">Henüz doğrulanmış müşteri değerlendirmesi bulunmuyor.</p>';
 const average=(valid.reduce((a,r)=>a+r.rating,0)/valid.length).toFixed(1).replace('.',',');
 return '<p class="review-average"><strong>'+average+' / 5</strong><span>'+valid.length+' doğrulanmış değerlendirme</span></p>'+valid.map(r=>'<article class="review-entry"><p class="review-stars" aria-label="'+r.rating+' / 5">'+('★'.repeat(r.rating))+('☆'.repeat(5-r.rating))+'</p><p class="verified">Doğrulanmış alışveriş</p>'+(typeof r.text==='string'&&r.text.trim()?'<p>'+esc(r.text.slice(0,500).trim())+'</p>':'')+'</article>').join('');
}
function addFeedbackPreview(files,{products}){
 if(!Array.isArray(products)||products.length!==PRODUCT_NAMES.length)throw Error('V76 expected six products');
 for(const p of products){
  const name=p.name;if(!PRODUCT_NAMES.includes(name))throw Error('V76 unknown fragrance: '+name);
  const slug=name.toLowerCase(),path='parfum/'+slug+'.html',html=files[path];
  const anchor='<details class="bibo-safety-details">';
  if(typeof html!=='string'||!html.includes(anchor))throw Error('V76 product anchor missing: '+name);
  // Empty by design: never display invented reviewers, stars, ratings or counts.
  const block='<section class="bibo-real-reviews" aria-labelledby="bibo-reviews-'+slug+'"><h3 id="bibo-reviews-'+slug+'">Müşteri deneyimleri</h3>'+approvedReviews(name)+'<p>Değerlendirmeler yalnızca doğrulanmış alışverişlerden ve paylaşım izniyle yayımlanır.</p><a class="feedback-preview-link" href="/deneyim/'+slug+'">Değerlendirme akışını önizle (test) →</a></section>';
  files[path]=html.replace(anchor,block+anchor).replace(/<\/html>$/,'<style id="bibo-feedback-v76">'+css+'</style></html>');
  files['deneyim/'+slug+'.html']=feedbackPage(name);
 }
 return files;
}
module.exports=addFeedbackPreview;
module.exports.approvedReviews=approvedReviews;
// Optional handoff for the real backend. It prepares (does not send) one email
// per delivered order, five days after delivery, containing one verified link per
// purchased fragrance. The backend supplies scoped opaque links, schedules it,
// checks contact permissions and enforces the idempotency key.
function buildFeedbackInvitation({orderId,deliveryStatus,deliveredAt,links,origin}={}){
 if(deliveryStatus!=='delivered')return null;
 if(typeof orderId!=='string'||!orderId.trim())throw Error('Verified order ID required');
 const delivery=new Date(deliveredAt);
 if(!Number.isFinite(delivery.getTime()))throw Error('Verified delivery time required');
 const base=new URL(origin);
 if(base.protocol!=='https:'||base.username||base.password||base.pathname!=='/'||base.search||base.hash)throw Error('Expected HTTPS storefront origin');
 if(!Array.isArray(links)||!links.length)throw Error('Expected scoped purchase links');
 const unique=new Map();
 for(const item of links){
  if(!item||!PRODUCT_NAMES.includes(item.name))throw Error('Unknown purchased fragrance');
  const u=new URL(item.url);
  if(u.origin!==base.origin||u.pathname!=='/deneyim/'+item.name.toLowerCase()||u.username||u.password||u.hash)throw Error('Expected verified feedback route');
  // Opaque token issued and validated by the real order backend; no contact data.
  const token=u.searchParams.get('t');
  if(!token||!/^[A-Za-z0-9_-]{32,256}$/.test(token)||[...u.searchParams.keys()].length!==1)throw Error('Expected a scoped opaque token');
  unique.set(item.name,u.href);
 }
 const text=['Merhaba,','BİBO kokunla birkaç gün geçirdin. Seni nasıl hissettirdiğini gerçekten merak ediyoruz.','Kokun seni yansıtıyor mu? Beklentini karşıladı mı? İyi ya da kötü, düşüncen bizim için değerli.',...Array.from(unique,([name,url])=>name+' · '+url),'Bir konuda desteğe ihtiyacın varsa '+base.origin+'/iletisim üzerinden bize ulaşabilirsin.','Görünmez, Unutulmaz.','BİBO'].join('\n\n');
 return {idempotencyKey:'bibo:feedback:'+orderId,sendAfter:new Date(delivery.getTime()+5*86400000).toISOString(),email:{subject:'BİBO | Kokunla ilk izlenimin nasıl?',text}};
}
module.exports.buildFeedbackInvitation=buildFeedbackInvitation;
