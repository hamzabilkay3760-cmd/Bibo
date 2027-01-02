'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const PRICE=300,PATH='/kesif-seti',ASSET='assets/discovery/bibo-setler.webp';
const SETS=Object.freeze([
 Object.freeze({name:'Erkek Keşif Seti',cat:'Erkek',img:'/'+ASSET,sample:true,position:'left',notes:['REGALE','POTERE','ETERNO']}),
 Object.freeze({name:'Kadın Keşif Seti',cat:'Kadın',img:'/'+ASSET,sample:true,position:'right',notes:['AUREA','PERLA','FIORE']})
]);
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const css=String.raw`
.bibo-discovery-page{max-width:1080px!important;margin:auto!important;padding-bottom:45px!important}
.bibo-discovery-intro{max-width:720px;margin:0 0 24px}.bibo-discovery-intro h1{font:400 clamp(35px,6vw,60px)/1.06 Georgia,serif!important;margin:8px 0 12px!important;letter-spacing:-.025em}
.bibo-discovery-intro p{font-size:16px;line-height:1.6;color:#5d5143;margin:0}
.bibo-discovery-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0 0 20px}.bibo-discovery-card{display:flex;flex-direction:column;min-width:0;border:1px solid #cdbfa9;border-radius:9px;overflow:hidden;background:#fffcf6}
.bibo-discovery-art{aspect-ratio:3/4;width:100%;max-width:310px;margin:0 auto;overflow:hidden;background:#efe7d9}.bibo-discovery-art img{width:100%;height:100%;display:block;object-fit:cover;object-position:left center}.bibo-discovery-card.is-kadin .bibo-discovery-art img{object-position:right center}
.bibo-discovery-card-body{padding:15px 16px 17px;flex:1;display:flex;flex-direction:column;gap:8px}.bibo-discovery-card h2{font:500 clamp(24px,5vw,31px)/1.14 Georgia,serif!important;margin:0!important;color:#33291f}
.bibo-discovery-card p{font-size:14px;line-height:1.5;margin:0!important;color:#6a5d4d}.bibo-discovery-notes{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;font-weight:650;color:#75552f;list-style:none;margin:0!important;padding:0!important}
.bibo-discovery-buy-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:8px}
.bibo-discovery-buy-row strong{font-size:25px;line-height:1.2;color:#2f261e}.bibo-discovery-buy-row span{font-size:12px;color:#64563e;font-weight:600}
.bibo-discovery-add{width:100%;min-height:48px;border:0;border-radius:999px;background:#29241e;color:#fff8eb!important;font-size:15px!important;font-weight:650!important;padding:10px 16px;cursor:pointer;text-align:center}
.bibo-discovery-add:hover{background:#59462e}.bibo-discovery-add:focus-visible{outline:2px solid #805a31;outline-offset:3px}.bibo-discovery-disclaimer{font-size:12px;color:#655c50;margin:12px 0 20px}
.bibo-discovery-next{border-top:1px solid #cbbda6;padding:18px 0 0;display:flex;flex-wrap:wrap;gap:10px 23px;align-items:center}.bibo-discovery-next a{min-height:44px;display:inline-flex;align-items:center;text-decoration:underline;text-underline-offset:3px;color:#74532f;font-weight:600}
#modal img.bibo-discovery-thumb{object-fit:cover!important;aspect-ratio:3/4;object-position:left center;border-radius:4px}#modal img.bibo-discovery-thumb.is-right{object-position:right center}
#biboWelcome .bibo-discovery-home{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:13px;font-weight:600;color:#74532f;text-underline-offset:3px;text-decoration:underline;margin-top:1px}
@media(max-width:700px){.bibo-discovery-page{padding-inline:17px!important}.bibo-discovery-grid{grid-template-columns:1fr;gap:18px}.bibo-discovery-art{aspect-ratio:3/4;width:100%;max-width:310px}.bibo-discovery-card-body{padding:14px}.bibo-discovery-card h2{font-size:27px!important}}
@media(max-width:360px){.bibo-discovery-page{padding-inline:12px!important}}
`;
function patchRuntime(js){
 const orig=js.match(/^const products=(\[[\s\S]*?\]);let basket=/);
 if(!orig||JSON.parse(orig[1]).length!==6)throw Error('V85 expected original six');
 const catalog=SETS.map(({name,cat,img,sample,position})=>({name,cat,img,sample,position}));
 const a=orig[0].length;
 // Keep original products for the quiz and portraits. The runtime alone uses a separate cart-only catalogue.
 js=js.slice(0,a).replace('];let basket=','];const cartProducts=products.concat('+JSON.stringify(catalog)+');let basket=')+js.slice(a).replace(/\bproducts(?=\[|\.length)/g,'cartProducts');
 function once(from,to){if(!js.includes(from))throw Error('V85 runtime anchor missing: '+from.slice(0,130));js=js.replace(from,()=>to)}
 once('/^[0-5]$/.test(i)&&Number.isSafeInteger(n)','/^[0-7]$/.test(i)&&Number.isSafeInteger(n)');
 once('})([1750,1750,1750,1750,1750,1750]);','})([1750,1750,1750,1750,1750,1750,'+PRICE+','+PRICE+']);');
 once("const p=cartProducts[i],pic=window.biboThumbs?.[p.img]||p.img;","const p=cartProducts[i],pic=window.biboThumbs?.[p.img]||p.img;");
 once("'<div class=\"line\"><img src=\"'+pic+'\" alt=\"\" decoding=\"async\"><strong>'+p.name+'<small>Extrait de Parfum · 50 ml</small>'","'<div class=\"line\"><img src=\"'+pic+'\" '+(p.sample?'class=\"bibo-discovery-thumb '+(p.position==='right'?'is-right':'')+'\"':'')+' alt=\"\" decoding=\"async\"><strong>'+p.name+'<small>'+(p.sample?'3 spreyli tester':'Extrait de Parfum · 50 ml')+'</small>'");
 once('function loyaltyPreviewActive(){return draft.loyaltySecondOrderDemo===true;}','const loyaltyEligibleSubtotal=()=>keys().filter(i=>Number(i)<6).reduce((n,i)=>n+prices[i]*basket[i],0);\n  function loyaltyPreviewActive(){return draft.loyaltySecondOrderDemo===true&&loyaltyEligibleSubtotal()>0;}');
 once('Math.round(subtotal()*5)/100','Math.round(loyaltyEligibleSubtotal()*5)/100');
 once('function loyaltyCartChoices(){','function loyaltyCartChoices(){\n    if(!loyaltyEligibleSubtotal())return \'<div class="bibo-checkout-choice"><button class="bibo-guest-button" type="button" onclick="guestCheckout()">Teslimata devam et →</button><small>Keşif setlerinde ek sadakat indirimi uygulanmaz.</small></div>\';');
 once('function loyaltyDeliveryNotice(){','function loyaltyDeliveryNotice(){\n    if(!loyaltyEligibleSubtotal())return \'<p class="bibo-checkout-lead">Keşif seti fiyatına kargo dahildir; ek sadakat indirimi uygulanmaz.</p>\';');
 once('const names=giftCartNames(),single=names.length===1;','const names=giftCartNames(),single=names.length===1;\n    if(!names.length){draft.giftSelected=false;draft.giftCards=Object.create(null);return "";}');
 // Set-only carts should not acquire a full perfume theme.
 once("(keys.length===1?keys[0]:'neutral')","(keys.length===1&&Number(keys[0])<6?keys[0]:'neutral')");
 return js;
}
function card(p,i){
 return '<article id="'+(i?'kadin-seti':'erkek-seti')+'" class="bibo-discovery-card '+(i?'is-kadin':'is-erkek')+'"><div class="bibo-discovery-art"><img src="/'+ASSET+'" alt="'+esc(p.name)+' kutusu ve üç tester — temsili tasarım" width="1536" height="1024" decoding="async" loading="'+(i?'lazy':'eager')+'"></div><div class="bibo-discovery-card-body"><h2>'+esc(p.name)+'</h2><p>Üç spreyli tester ile BİBO’nun '+esc(p.cat.toLocaleLowerCase('tr-TR'))+' koleksiyonunu evinde dene.</p><ul class="bibo-discovery-notes" aria-label="Set içeriği">'+p.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul><p><a href="/'+(i?'kadin-parfum':'erkek-parfum')+'">Koku rehberini incele →</a></p><div class="bibo-discovery-buy-row"><strong>'+PRICE+' TL</strong><span>Kargo dahil</span></div><button class="bibo-discovery-add" type="button" onclick="add('+(6+i)+');cartOpen()">Sepete ekle →</button></div></article>';
}
function addDiscovery(files,{origin}){
 const oldRuntime=Object.keys(files).filter(k=>/^assets\/runtime\/storefront-.*\.js$/.test(k));
 if(oldRuntime.length!==1)throw Error('V85 expected one shared runtime');
 const old=oldRuntime[0],js=patchRuntime(files[old]),now='assets/runtime/storefront-'+crypto.createHash('sha256').update(js).digest('hex').slice(0,16)+'.js';
 delete files[old];files[now]=js;
 const anchor='<button type="button" onclick="biboMenuClose();biboOpenQuiz()"><small>03</small><span>Koku Testi</span></button>';
 const nav='<button type="button" onclick="biboMenuClose();location.assign(\''+PATH+'\')"><span>Keşif Setleri</span></button>';
 for(const k of Object.keys(files)){
  if(!k.endsWith('.html')||typeof files[k]!=='string'||!files[k].includes('/'+old))continue;
  let h=files[k].replaceAll('/'+old,'/'+now);
  if(!h.includes(anchor))throw Error('V85 menu anchor missing: '+k);
  h=h.replace(anchor,()=>anchor+nav);
  if(k==='index.html'){
   const notes='<div class="bibo-welcome-notes">';
   if(!h.includes(notes))throw Error('V85 home link anchor missing');
   h=h.replace(notes,()=>'<a class="bibo-discovery-home" href="'+PATH+'">Evinde dene: BİBO Keşif Setleri →</a>'+notes);
  }
  files[k]=h.replace(/<\/html>$/,'<style id="bibo-discovery-v85">'+css+'</style></html>');
 }
 const source=files['iletisim.html'];
 const title='BİBO Keşif Setleri | Erkek ve Kadın Üçlü Tester Seti';
 const desc='BİBO’nun erkek veya kadın koleksiyonunu üç spreyli tester ile evinde keşfet. Her keşif seti 300 TL, kargo dahil.';
 const main='<main class="bibo-seo-content bibo-discovery-page"><nav class="bibo-crumb" aria-label="Sayfa konumu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span><span aria-current="page">Keşif setleri</span></nav><section class="bibo-discovery-intro"><span class="eyebrow">BİBO Parfüm Evi</span><h1>Kokunu keşfetmeden karar verme.</h1><p>Bir kokuyu teninde tanımanın yerini hiçbir tarif tutamaz. Erkek veya kadın koleksiyonumuzdan üç kokuyu seç, kendi zamanında dene.</p></section><div class="bibo-discovery-grid">'+SETS.map(card).join('')+'</div><p class="bibo-discovery-disclaimer">Kutu görselleri temsili tasarımdır. Tester hacmi ve ambalaj üretimi henüz kesinleşmedi. Kutuda koleksiyona yönlendiren tek bir QR kartı planlanıyor. Bu mağaza test sürümüdür; gerçek sipariş ve ödeme alınmaz. Keşif setlerine ek sadakat indirimi veya tek kokuya özel hediye kartı uygulanmaz.</p><div class="bibo-discovery-next"><a href="/#collection">50 ml parfümleri keşfet →</a><a href="/kokun-ayagina-gelsin">Yerinde koku deneyimi →</a></div></main>';
 let page=source.replace(/<main\b[\s\S]*?<\/main>/,()=>main).replace('data-bibo-content="iletisim"','data-bibo-content="kesif-seti"').replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(title)+'</title>');
 page=page.replace(/(<meta name="description" content=")[^"]*(")/,(_,a,b)=>a+esc(desc)+b);
 for(const [field,val] of [['og:title',title],['og:description',desc],['og:url',origin+PATH],['og:image',origin+'/'+ASSET],['twitter:title',title],['twitter:description',desc],['twitter:image',origin+'/'+ASSET]]){
  const escaped=field.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
  const pat=new RegExp('(<meta (?:name|property)="'+escaped+'" content=")[^"]*(")');
  page=page.replace(pat,(_,a,b)=>a+esc(val)+b);
 }
 page=page.replace(/(<link rel="canonical" href=")[^"]*(")/,(_,a,b)=>a+esc(origin+PATH)+b).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'');
 files['kesif-seti.html']=page;
 files[ASSET]=fs.readFileSync(path.join(__dirname,'discovery-set.webp'));
 return files;
}
module.exports=addDiscovery;
module.exports.patchRuntime=patchRuntime;
module.exports.SETS=SETS;
module.exports.PRICE=PRICE;
