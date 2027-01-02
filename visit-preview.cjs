'use strict';
// V83: configurable region-based travel tiers, anchored at Pendik. No actual payment or booking.
const FEES=Object.freeze({
 'İstanbul':Object.freeze({'Pendik':500,'Kartal':500,'Tuzla':500,'Sultanbeyli':500,'Maltepe':600,'Sancaktepe':600,'Ataşehir':700,'Kadıköy':700,'Çekmeköy':700,'Ümraniye':700,'Üsküdar':800,'Beykoz':800,'Şile':900,'Adalar':900}),
 'Kocaeli':Object.freeze({'Çayırova':600,'Gebze':600,'Darıca':600})
});
const AREAS=Object.freeze(Object.fromEntries(Object.entries(FEES).map(([city,places])=>[city,Object.freeze(Object.keys(places))])));
const FEE=Math.min(...Object.values(FEES).flatMap(Object.values));
const PATH='/kokun-ayagina-gelsin';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const menuAnchor='<button type="button" onclick="biboMenuClose();biboOpenQuiz()"><small>03</small><span>Koku Testi</span></button>';
const menuLink='<button type="button" onclick="biboMenuClose();location.assign(\''+PATH+'\')"><span>Kokun ayağına gelsin</span></button>';
const homeAnchor='<div class="bibo-welcome-notes">';
const homeLink='<a class="bibo-visit-home" href="'+PATH+'"><span class="bibo-visit-home-copy"><small>BİBO’ya özel yerinde koku deneyimi</small><strong>Kokun ayağına gelsin.</strong></span><span class="bibo-visit-home-arrow" aria-hidden="true">↗</span></a>';
const homeStyle='<style id="bibo-visit-home-css">.bibo-visit-home{display:flex;justify-content:space-between;gap:12px;align-items:center;min-height:60px;max-width:450px;margin:12px 0 0;padding:9px 13px;border:1px solid #c5b296;border-radius:7px;background:linear-gradient(112deg,#f0e9dc,#f8f2e7);text-decoration:none;color:#342b22;transition:border-color .2s,background .2s}.bibo-visit-home-copy{display:grid;gap:1px;min-width:0}.bibo-visit-home-copy small{font-size:11px;line-height:1.35;color:#72542e;font-weight:650}.bibo-visit-home strong{font:500 clamp(20px,4.9vw,25px)/1.16 Georgia,serif;color:#342b22}.bibo-visit-home-arrow{font-size:23px;color:#805a31;padding:0 3px}.bibo-visit-home:hover{border-color:#93703b;background:#f0e5cf}@media(max-width:650px){.bibo-visit-home{margin:8px 0 0;min-height:55px;padding:8px 11px}}</style>';
function quote(city,district){
 return Object.hasOwn(FEES,city)&&Object.hasOwn(FEES[city],district)?FEES[city][district]:null;
}
const css=String.raw`
:root{color-scheme:light;--ink:#302820;--muted:#6b6054;--gold:#805a31;--line:#d6cbb7;--paper:#f8f4eb;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at top,#fffcf4,#eee6d9)}a{color:inherit}button,input,select,textarea{font:inherit}button,a,input,select,textarea{touch-action:manipulation}[hidden]{display:none!important}
header{display:grid;grid-template-columns:minmax(0,1fr) 76px minmax(0,1fr);align-items:center;gap:10px;padding:5px max(18px,calc((100vw - 1020px)/2));min-height:75px;border-bottom:1px solid var(--line);background:#f4efe5}.back{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;font-weight:600;font-size:13px;color:#614a31}.brand{display:grid;place-items:center;position:relative;width:76px;height:64px;justify-self:center;color:#80551b;text-decoration:none;font:600 21px Georgia,serif;letter-spacing:.15em}
@supports (mask-mode:luminance) and (mask-image:url("/assets/bibo-logo.webp")){.brand span{opacity:0}.brand::after{content:"";position:absolute;inset:0;background:#80551b;mask-image:url("/assets/bibo-logo.webp");mask-mode:luminance;mask-size:contain;mask-position:center;mask-repeat:no-repeat}}
main{max-width:1020px;margin:auto;padding:24px 18px 48px}.hero{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) minmax(110px,.48fr);align-items:center;gap:16px;border:1px solid #604b31;border-radius:11px;background:radial-gradient(ellipse at 96% 92%,#725338 0%,#3a2c20 37%,#211b16 75%);color:#f8f2e6;margin-bottom:22px;padding:24px 20px}.hero-copy{position:relative;z-index:1;min-width:0}.hero-kicker{display:block;font-size:11px;line-height:1.4;font-weight:650;letter-spacing:.09em;text-transform:uppercase;color:#e5c38b;margin:0 0 9px}.hero h1{font:400 clamp(34px,7.7vw,64px)/1.02 Georgia,"Times New Roman",serif;letter-spacing:-.035em;margin:0 0 10px;color:#fff8e9}.hero p{margin:0;color:#ebe0cc;font-size:15px;line-height:1.6}.hero-art{display:flex;align-items:flex-end;justify-content:center;gap:0;min-width:0;position:relative;align-self:stretch}.hero-art img{display:block;max-width:52%;width:52%;height:auto;max-height:220px;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 12px 12px #0005)}.hero-art img+img{margin-left:-6%;transform:translateY(3%)}.hero-art img:first-child{transform:translateY(-2%)}.hero-lead{font-style:italic;color:#e9c88d!important;margin-top:10px!important;font-family:Georgia,serif;font-size:18px!important}.layout{display:grid;gap:20px;align-items:start}
.price-card{background:#211c16;color:#f8f3e8;border:1px solid #5b4730;border-radius:10px;padding:21px}.price-label{margin:0;color:#dbbf90;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}.price{font:400 40px/1.1 Georgia,serif;display:block;color:#f8e0b6;margin:8px 0}.price-card p{margin:0;line-height:1.55;font-size:14px}.price-card p+p{margin-top:8px}.price-card ul{padding:0;list-style:none;line-height:1.5;font-size:13px;margin:16px 0 0}.tier-list li{padding:9px 0;border-top:1px solid #ffffff22;display:grid;grid-template-columns:68px minmax(0,1fr);gap:8px}.tier-list strong{color:#f8e0b6;font-weight:650;white-space:nowrap}.tier-list span{color:#eee0ca}.price-note{margin-top:10px!important;font-size:12px!important;color:#e0cba7}.price-card .scent-list{margin-top:10px}.scent-list{color:#e0cba7;font-size:12px}
.form-card{background:#fffdf8;border:1px solid var(--line);border-radius:10px;padding:19px;min-width:0}.form-card h2{font:400 26px/1.2 Georgia,serif;margin:0 0 12px}.test{border-left:3px solid #aa8b60;background:#f3eee3;padding:10px 12px;color:#685741;font-size:13px;margin:0 0 16px}.field{display:flex;flex-direction:column;gap:5px;margin:0 0 14px;min-width:0}.field label{font-size:14px;font-weight:650}.field input,.field select,.field textarea{width:100%;min-height:48px;padding:11px;border:1px solid #b9ac97;border-radius:5px;color:var(--ink);background:#fffdf8;min-width:0}.field textarea{resize:vertical;min-height:84px}.field input:focus,.field select:focus,.field textarea:focus{outline:2px solid #805a31;outline-offset:2px}.fields{display:grid;gap:0 13px}.hint,.status{color:var(--muted);font-size:13px;margin:0 0 15px;overflow-wrap:anywhere}.status{border-radius:5px;padding:12px;background:#f2ece0;color:#514536}.status.available{background:#e8eee3;color:#34492f}.status.unavailable{background:#f4e7e0;color:#763d32}
button,.button{display:flex;align-items:center;justify-content:center;text-align:center;min-height:48px;border-radius:5px;border:1px solid #252019;padding:11px 15px;cursor:pointer;font-weight:650;text-decoration:none;color:#fff9ed;background:#252019;width:100%}button:disabled{opacity:.45;cursor:not-allowed}.button.secondary,button.secondary{background:transparent;color:#302820;border-color:#ac9a81}.confirm{padding:15px;background:#eee7da;border-radius:6px;overflow-wrap:anywhere;margin:0 0 15px}.confirm p{white-space:pre-wrap;margin:0;font-size:14px}.actions{display:grid;gap:10px}.lower{font-size:13px;color:var(--muted);margin:15px 0 0}.lower a{text-underline-offset:3px}
@media(min-width:700px){main{padding:36px 24px 64px}.hero{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);padding:28px 34px;min-height:275px}.hero-art img{max-height:250px}.hero p{max-width:460px;font-size:16px}.hero-kicker{font-size:12px}.layout{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:26px}.form-card,.price-card{padding:25px}.fields{grid-template-columns:repeat(2,minmax(0,1fr))}.hero{margin-bottom:29px}}
@media(max-width:699px){.hero{grid-template-columns:minmax(0,1fr) minmax(88px,.5fr);padding:18px 15px;gap:6px}.hero h1{font-size:clamp(31px,8vw,44px)}.hero p{font-size:13px;line-height:1.5}.hero-lead{font-size:15px!important}.hero-art img{max-width:58%;width:58%;max-height:145px;align-self:center}.hero-art img+img{margin-left:-12%}.hero-kicker{font-size:10px;letter-spacing:.06em}.layout>.price-card{order:2}.layout>.form-card{order:1}}
@media(max-width:360px){main{padding:20px 12px 36px}.form-card,.price-card{padding:14px}.hero{grid-template-columns:minmax(0,1fr) 88px}.hero h1{font-size:29px}.hero-art img{max-height:125px}}
`;
function page(support,bottles){
 const testNumber=/^905\d{9}$/.test(support?.testWhatsapp||'')?support.testWhatsapp:'';
 const conf=JSON.stringify({fees:FEES,areas:AREAS,testNumber}).replace(/</g,'\\u003c');
 const client=String.raw`
(()=>{'use strict';
 const config=CONFIG,by=id=>document.getElementById(id),city=by('visitCity'),district=by('visitDistrict'),details=by('visitDetails'),status=by('visitStatus'),form=by('visitForm'),date=by('visitDate'),time=by('visitTime'),address=by('visitAddress'),submit=by('visitSubmit'),result=by('visitResult'),summary=by('visitSummary'),wa=by('visitWhatsapp'),again=by('visitAgain');
 const today=()=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(t=>p.find(x=>x.type===t).value).join('-')};
 const fee=()=>Object.hasOwn(config.fees,city.value)&&Object.hasOwn(config.fees[city.value],district.value)?config.fees[city.value][district.value]:null;
 const eligible=()=>fee()!==null;
 function refresh(){
  result.hidden=true;wa?.removeAttribute('href');details.hidden=!eligible();details.disabled=!eligible();submit.disabled=!eligible();status.className='status';
  if(!city.value||!district.value){status.textContent='Hizmet bölgesini kontrol etmek için il ve ilçe seç.';return}
  if(!eligible()){status.classList.add('unavailable');status.textContent='Bu bölge henüz hizmet alanımızda değil. Dilersen iletişim sayfamızdan bize ulaşabilirsin.';return}
  status.classList.add('available');status.textContent='Bu bölgeye hizmet veriyoruz. Ziyaret bedeli: '+fee()+' TL.';
 }
 function fillDistricts(){
  district.replaceChildren(new Option('İlçe seç',''));
  for(const name of config.areas[city.value]||[])district.add(new Option(name,name));
  if(city.value)district.add(new Option('Diğer ilçe / bölge','other'));
  district.disabled=!city.value;refresh();
 }
 function edit(){result.hidden=true;form.hidden=false;wa?.removeAttribute('href');district.focus()}
 city.addEventListener('change',fillDistricts);district.addEventListener('change',refresh);date.min=today();
 form.addEventListener('submit',e=>{
  e.preventDefault();if(!eligible()||!form.reportValidity()||date.value<today()||!address.value.trim())return;
  const day=date.value.split('-').reverse().join('.'),request=['BİBO · Kokun ayağına gelsin','Bölge: '+city.value+' / '+district.value,'Örnek adres: '+address.value.trim(),'Tercih edilen tarih: '+day,'Saat aralığı: '+time.value,'Ziyaret bedeli: '+fee()+' TL','Altı kokuyu deneme · satın alma zorunluluğu yok'].join('\n');
  summary.textContent=request;form.hidden=true;result.hidden=false;
  if(wa&&config.testNumber){
   // Only a test message with region/time; never pass entered contact or address to WhatsApp.
   const safe=['Merhaba BİBO, Kokun Ayağına Gelsin test akışını deniyorum.','Bölge: '+city.value+' / '+district.value,'Tarih tercihi: '+day,'Saat tercihi: '+time.value,'Ziyaret bedeli: '+fee()+' TL. Bu bir testtir; gerçek randevu değildir.'].join('\n');
   wa.href='https://wa.me/'+config.testNumber+'?text='+encodeURIComponent(safe);
  }
  by('visitResultTitle').focus();
 });
 again.addEventListener('click',edit);fillDistricts();
})();
`.replace('CONFIG',()=>conf);
 const cities=Object.keys(AREAS).map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
 const tiers=[...new Set(Object.values(FEES).flatMap(Object.values))].sort((a,b)=>a-b);
 const labels=tiers.map(fee=>{const districtNames=Object.entries(FEES).flatMap(([city,ds])=>Object.entries(ds).filter(([,f])=>f===fee).map(([name])=>name+(city==='Kocaeli'?' (Kocaeli)':'')));return '<li><strong>'+fee+' TL</strong><span>'+esc(districtNames.join(', '))+'</span></li>'}).join('');
 return '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>Kokun Ayağına Gelsin | BİBO</title><style>'+css+'</style></head><body><header><a class="back" href="/">← Mağazaya dön</a><a class="brand" href="/" aria-label="BİBO Ana Sayfa"><span aria-hidden="true">BİBO</span></a></header><main><section class="hero"><div class="hero-copy"><span class="hero-kicker">BİBO’ya özel yerinde koku deneyimi</span><h1>Kokun ayağına gelsin.</h1><p>Parfümü koklamadan satın almak zorunda değilsin. BİBO’nun altı imza kokusunu bulunduğun yerde keşfet.</p><p class="hero-lead">Bu kez koku seni bulsun.</p></div><div class="hero-art">'+bottles+'</div></section><div class="layout"><aside class="price-card" aria-label="Ziyaret koşulları"><p class="price-label">Ziyaret bedeli</p><strong class="price">'+FEE+' TL’den başlayan</strong><p>Pendik merkezli, ilçeye göre belirlenen ziyaret bedeli ürün fiyatından ayrıdır. Satın alma zorunluluğun yok.</p><p class="price-note">İstanbul Anadolu Yakası’nın tamamı ve Kocaeli’nin belirli ilçeleri.</p><ul class="tier-list" aria-label="İlçelere göre ziyaret bedeli">'+labels+'</ul><p class="price-note">Adalar için deniz ulaşımı ve uygun saat ayrıca teyit edilir.</p><p class="scent-list">REGALE · POTERE · ETERNO · AUREA · PERLA · FIORE</p></aside><section class="form-card"><h2>Ziyaret talebi oluştur</h2><p class="hint">İlçeni seç, ziyaret ücretini anında gör.</p><p class="test">Test önizlemesi: yalnızca örnek bilgiler yaz. Gerçek rezervasyon, ödeme veya adres kaydı yapılmaz.</p><form id="visitForm" autocomplete="off"><div class="fields"><div class="field"><label for="visitCity">İl</label><select id="visitCity" required><option value="">İl seç</option>'+cities+'<option value="other">Diğer il</option></select></div><div class="field"><label for="visitDistrict">İlçe</label><select id="visitDistrict" required disabled><option value="">İlçe seç</option></select></div></div><p class="status" id="visitStatus" role="status" aria-live="polite">Hizmet bölgesini kontrol etmek için il ve ilçe seç.</p><fieldset id="visitDetails" hidden disabled style="border:0;margin:0;padding:0;min-width:0"><div class="field"><label for="visitAddress">Ziyaret adresi (test adresi)</label><textarea id="visitAddress" required maxlength="180" placeholder="Örnek Mahallesi, Örnek Sokak, No: 1"></textarea></div><div class="fields"><div class="field"><label for="visitDate">Tercih edilen gün</label><input type="date" id="visitDate" required></div><div class="field"><label for="visitTime">Tercih edilen saat</label><select id="visitTime" required><option value="">Saat aralığı seç</option><option>10:00 – 13:00</option><option>13:00 – 16:00</option><option>16:00 – 19:00</option></select></div></div><p class="hint">Bu bir zaman tercihidir; müsaitlik ve ziyaret bedeli BİBO onayından sonra kesinleşir. Ücret yola çıkmadan önce tahsil edilir.</p></fieldset><button id="visitSubmit" type="submit" disabled>Talebi önizle →</button></form><div id="visitResult" hidden><h2 id="visitResultTitle" tabindex="-1">Talep önizlemesi hazır</h2><div class="confirm"><p id="visitSummary"></p></div><p class="hint">Gerçek randevu oluşturulmadı ve ücret alınmadı. Gönderim ve onay altyapısı henüz bağlı değil.</p><div class="actions">'+(testNumber?'<a id="visitWhatsapp" class="button" target="_blank" rel="noopener noreferrer">WhatsApp test mesajını aç ↗</a><p class="hint">Test mesajında yazdığın adres yer almaz.</p>':'')+'<button class="secondary" type="button" id="visitAgain">Bilgileri düzenle</button></div></div><p class="lower">Hizmet alanımız dışında mısın? <a href="/iletisim">BİBO ile iletişime geç.</a></p></section></div></main><script>'+client+'</script></body></html>';
}
function addVisitPreview(files,{support}={}){
 for(const name of Object.keys(files)){
  if(!name.endsWith('.html')||typeof files[name]!=='string'||!files[name].includes('id="biboMenuPanel"'))continue;
  if(!files[name].includes(menuAnchor))throw Error('V82 menu anchor missing: '+name);
  files[name]=files[name].replace(menuAnchor,()=>menuAnchor+menuLink);
 }
 if(!files['index.html'].includes(homeAnchor))throw Error('V82 home anchor missing');
 files['index.html']=files['index.html'].replace(homeAnchor,()=>homeLink+homeAnchor).replace(/<\/html>$/,homeStyle+'</html>');
 const bottleTags=files['index.html'].match(/<img class="bibo-cover-bottle"[^>]+>/g)||[];
 if(bottleTags.length!==2)throw Error('V83 original home bottle images missing');
 const bottles=bottleTags.map(tag=>tag.replace(/class="bibo-cover-bottle"/,'class="visit-hero-bottle"').replace(/sizes="[^"]*"/,'sizes="(max-width: 699px) 65px, 130px"').replace(/fetchpriority="high"/,'fetchpriority="auto"')).join('');
 files['kokun-ayagina-gelsin.html']=page(support,bottles);
 return files;
}
module.exports=addVisitPreview;
module.exports.quote=quote;
module.exports.AREAS=AREAS;
module.exports.FEE=FEE;
module.exports.FEES=FEES;
