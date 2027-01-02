'use strict';
// V82: a single, configurable visit fee. No real payment, booking or data collection.
const FEE=500;
const AREAS=Object.freeze({'İstanbul':Object.freeze(['Kartal','Pendik','Maltepe']),'Kocaeli':Object.freeze(['Gebze','Darıca','Çayırova'])});
const PATH='/kokun-ayagina-gelsin';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const menuAnchor='<button type="button" onclick="biboMenuClose();biboOpenQuiz()"><small>03</small><span>Koku Testi</span></button>';
const menuLink='<button type="button" onclick="biboMenuClose();location.assign(\''+PATH+'\')"><span>Kokun ayağına gelsin</span></button>';
const homeAnchor='<div class="bibo-welcome-notes">';
const homeLink='<a class="bibo-visit-home" href="'+PATH+'">Koklamadan almak istemiyor musun? <strong>Kokun ayağına gelsin →</strong></a>';
const homeStyle='<style id="bibo-visit-home-css">.bibo-visit-home{display:flex;flex-wrap:wrap;gap:3px 8px;align-items:center;min-height:44px;margin:10px 0 0;font-size:13px;line-height:1.45;text-decoration:none;color:#514232}.bibo-visit-home strong{font-weight:650;text-decoration:underline;text-underline-offset:3px;color:#79572c}.bibo-visit-home:hover strong{text-decoration-thickness:2px}@media(max-width:650px){.bibo-visit-home{margin:6px 0 0;font-size:13px;min-height:44px}}</style>';
function quote(city,district){
 return Object.hasOwn(AREAS,city)&&AREAS[city].includes(district)?FEE:null;
}
const css=String.raw`
:root{color-scheme:light;--ink:#302820;--muted:#6b6054;--gold:#805a31;--line:#d6cbb7;--paper:#f8f4eb;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at top,#fffcf4,#eee6d9)}a{color:inherit}button,input,select,textarea{font:inherit}button,a,input,select,textarea{touch-action:manipulation}[hidden]{display:none!important}
header{display:grid;grid-template-columns:minmax(0,1fr) 76px minmax(0,1fr);align-items:center;gap:10px;padding:5px max(18px,calc((100vw - 1020px)/2));min-height:75px;border-bottom:1px solid var(--line);background:#f4efe5}.back{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;font-weight:600;font-size:13px;color:#614a31}.brand{display:grid;place-items:center;position:relative;width:76px;height:64px;justify-self:center;color:#80551b;text-decoration:none;font:600 21px Georgia,serif;letter-spacing:.15em}
@supports (mask-mode:luminance) and (mask-image:url("/assets/bibo-logo.webp")){.brand span{opacity:0}.brand::after{content:"";position:absolute;inset:0;background:#80551b;mask-image:url("/assets/bibo-logo.webp");mask-mode:luminance;mask-size:contain;mask-position:center;mask-repeat:no-repeat}}
main{max-width:1020px;margin:auto;padding:24px 18px 48px}.hero{max-width:740px;margin-bottom:24px}.hero h1{font:400 clamp(34px,8.5vw,58px)/1.06 Georgia,"Times New Roman",serif;letter-spacing:-.035em;margin:0 0 12px}.hero p{margin:0;color:var(--muted);font-size:16px}.layout{display:grid;gap:20px;align-items:start}
.price-card{background:#211c16;color:#f8f3e8;border:1px solid #5b4730;border-radius:10px;padding:21px}.price-label{margin:0;color:#dbbf90;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}.price{font:400 40px/1.1 Georgia,serif;display:block;color:#f8e0b6;margin:8px 0}.price-card p{margin:0;line-height:1.55;font-size:14px}.price-card p+p{margin-top:8px}.price-card ul{padding-left:18px;line-height:1.6;font-size:14px;margin:14px 0 0}.scent-list{color:#e0cba7;font-size:12px}
.form-card{background:#fffdf8;border:1px solid var(--line);border-radius:10px;padding:19px;min-width:0}.form-card h2{font:400 26px/1.2 Georgia,serif;margin:0 0 12px}.test{border-left:3px solid #aa8b60;background:#f3eee3;padding:10px 12px;color:#685741;font-size:13px;margin:0 0 16px}.field{display:flex;flex-direction:column;gap:5px;margin:0 0 14px;min-width:0}.field label{font-size:14px;font-weight:650}.field input,.field select,.field textarea{width:100%;min-height:48px;padding:11px;border:1px solid #b9ac97;border-radius:5px;color:var(--ink);background:#fffdf8;min-width:0}.field textarea{resize:vertical;min-height:84px}.field input:focus,.field select:focus,.field textarea:focus{outline:2px solid #805a31;outline-offset:2px}.fields{display:grid;gap:0 13px}.hint,.status{color:var(--muted);font-size:13px;margin:0 0 15px;overflow-wrap:anywhere}.status{border-radius:5px;padding:12px;background:#f2ece0;color:#514536}.status.available{background:#e8eee3;color:#34492f}.status.unavailable{background:#f4e7e0;color:#763d32}
button,.button{display:flex;align-items:center;justify-content:center;text-align:center;min-height:48px;border-radius:5px;border:1px solid #252019;padding:11px 15px;cursor:pointer;font-weight:650;text-decoration:none;color:#fff9ed;background:#252019;width:100%}button:disabled{opacity:.45;cursor:not-allowed}.button.secondary,button.secondary{background:transparent;color:#302820;border-color:#ac9a81}.confirm{padding:15px;background:#eee7da;border-radius:6px;overflow-wrap:anywhere;margin:0 0 15px}.confirm p{white-space:pre-wrap;margin:0;font-size:14px}.actions{display:grid;gap:10px}.lower{font-size:13px;color:var(--muted);margin:15px 0 0}.lower a{text-underline-offset:3px}
@media(min-width:700px){main{padding:36px 24px 64px}.layout{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:26px}.form-card,.price-card{padding:25px}.fields{grid-template-columns:repeat(2,minmax(0,1fr))}.hero{margin-bottom:29px}}
@media(max-width:360px){main{padding:20px 12px 36px}.form-card,.price-card{padding:14px}}
`;
function page(support){
 const testNumber=/^905\d{9}$/.test(support?.testWhatsapp||'')?support.testWhatsapp:'';
 const conf=JSON.stringify({fee:FEE,areas:AREAS,testNumber}).replace(/</g,'\\u003c');
 const client=String.raw`
(()=>{'use strict';
 const config=CONFIG,by=id=>document.getElementById(id),city=by('visitCity'),district=by('visitDistrict'),details=by('visitDetails'),status=by('visitStatus'),form=by('visitForm'),date=by('visitDate'),time=by('visitTime'),address=by('visitAddress'),submit=by('visitSubmit'),result=by('visitResult'),summary=by('visitSummary'),wa=by('visitWhatsapp'),again=by('visitAgain');
 const today=()=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(t=>p.find(x=>x.type===t).value).join('-')};
 const eligible=()=>Object.hasOwn(config.areas,city.value)&&config.areas[city.value].includes(district.value);
 function refresh(){
  result.hidden=true;wa?.removeAttribute('href');details.hidden=!eligible();details.disabled=!eligible();submit.disabled=!eligible();status.className='status';
  if(!city.value||!district.value){status.textContent='Hizmet bölgesini kontrol etmek için il ve ilçe seç.';return}
  if(!eligible()){status.classList.add('unavailable');status.textContent='Bu bölge henüz hizmet alanımızda değil. Dilersen iletişim sayfamızdan bize ulaşabilirsin.';return}
  status.classList.add('available');status.textContent='Bu bölgeye hizmet veriyoruz. Ziyaret bedeli: '+config.fee+' TL.';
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
  const day=date.value.split('-').reverse().join('.'),request=['BİBO · Kokun ayağına gelsin','Bölge: '+city.value+' / '+district.value,'Örnek adres: '+address.value.trim(),'Tercih edilen tarih: '+day,'Saat aralığı: '+time.value,'Ziyaret bedeli: '+config.fee+' TL','Altı kokuyu deneme · satın alma zorunluluğu yok'].join('\n');
  summary.textContent=request;form.hidden=true;result.hidden=false;
  if(wa&&config.testNumber){
   // Only a test message with region/time; never pass entered contact or address to WhatsApp.
   const safe=['Merhaba BİBO, Kokun Ayağına Gelsin test akışını deniyorum.','Bölge: '+city.value+' / '+district.value,'Tarih tercihi: '+day,'Saat tercihi: '+time.value,'Ziyaret bedeli: '+config.fee+' TL. Bu bir testtir; gerçek randevu değildir.'].join('\n');
   wa.href='https://wa.me/'+config.testNumber+'?text='+encodeURIComponent(safe);
  }
  by('visitResultTitle').focus();
 });
 again.addEventListener('click',edit);fillDistricts();
})();
`.replace('CONFIG',()=>conf);
 const cities=Object.keys(AREAS).map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
 const labels=Object.entries(AREAS).map(([city,ds])=>'<li><strong>'+esc(city)+':</strong> '+esc(ds.join(', '))+'</li>').join('');
 return '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>Kokun Ayağına Gelsin | BİBO</title><style>'+css+'</style></head><body><header><a class="back" href="/">← Mağazaya dön</a><a class="brand" href="/" aria-label="BİBO Ana Sayfa"><span aria-hidden="true">BİBO</span></a></header><main><section class="hero"><h1>Kokun ayağına gelsin.</h1><p>Parfümünü koklamadan seçmek zorunda değilsin. BİBO’nun altı imza kokusunu belirlediğin adreste dene, sana en yakın geleni özgürce seç.</p></section><div class="layout"><aside class="price-card" aria-label="Ziyaret koşulları"><p class="price-label">Ziyaret bedeli</p><strong class="price">'+FEE+' TL</strong><p>Ulaşım ve yerinde koku deneyimi için sabit hizmet bedeli. Ürün fiyatına dahil değildir; satın alırsan ayrıca ürün bedelini ödersin.</p><p>Parfüm satın alma zorunluluğun yok.</p><ul>'+labels+'</ul><p class="scent-list">REGALE · POTERE · ETERNO · AUREA · PERLA · FIORE</p></aside><section class="form-card"><h2>Ziyaret talebi oluştur</h2><p class="test">Test önizlemesi: yalnızca örnek bilgiler yaz. Gerçek rezervasyon, ödeme veya adres kaydı yapılmaz.</p><form id="visitForm" autocomplete="off"><div class="fields"><div class="field"><label for="visitCity">İl</label><select id="visitCity" required><option value="">İl seç</option>'+cities+'<option value="other">Diğer il</option></select></div><div class="field"><label for="visitDistrict">İlçe</label><select id="visitDistrict" required disabled><option value="">İlçe seç</option></select></div></div><p class="status" id="visitStatus" role="status" aria-live="polite">Hizmet bölgesini kontrol etmek için il ve ilçe seç.</p><fieldset id="visitDetails" hidden disabled style="border:0;margin:0;padding:0;min-width:0"><div class="field"><label for="visitAddress">Ziyaret adresi (test adresi)</label><textarea id="visitAddress" required maxlength="180" placeholder="Örnek Mahallesi, Örnek Sokak, No: 1"></textarea></div><div class="fields"><div class="field"><label for="visitDate">Tercih edilen gün</label><input type="date" id="visitDate" required></div><div class="field"><label for="visitTime">Tercih edilen saat</label><select id="visitTime" required><option value="">Saat aralığı seç</option><option>10:00 – 13:00</option><option>13:00 – 16:00</option><option>16:00 – 19:00</option></select></div></div><p class="hint">Bu bir zaman tercihidir; müsaitlik ve ziyaret bedeli BİBO onayından sonra kesinleşir. Ücret yola çıkmadan önce tahsil edilir.</p></fieldset><button id="visitSubmit" type="submit" disabled>Talebi önizle →</button></form><div id="visitResult" hidden><h2 id="visitResultTitle" tabindex="-1">Talep önizlemesi hazır</h2><div class="confirm"><p id="visitSummary"></p></div><p class="hint">Gerçek randevu oluşturulmadı ve ücret alınmadı. Gönderim ve onay altyapısı henüz bağlı değil.</p><div class="actions">'+(testNumber?'<a id="visitWhatsapp" class="button" target="_blank" rel="noopener noreferrer">WhatsApp test mesajını aç ↗</a><p class="hint">Test mesajında yazdığın adres yer almaz.</p>':'')+'<button class="secondary" type="button" id="visitAgain">Bilgileri düzenle</button></div></div><p class="lower">Hizmet alanımız dışında mısın? <a href="/iletisim">BİBO ile iletişime geç.</a></p></section></div></main><script>'+client+'</script></body></html>';
}
function addVisitPreview(files,{support}={}){
 for(const name of Object.keys(files)){
  if(!name.endsWith('.html')||typeof files[name]!=='string'||!files[name].includes('id="biboMenuPanel"'))continue;
  if(!files[name].includes(menuAnchor))throw Error('V82 menu anchor missing: '+name);
  files[name]=files[name].replace(menuAnchor,()=>menuAnchor+menuLink);
 }
 if(!files['index.html'].includes(homeAnchor))throw Error('V82 home anchor missing');
 files['index.html']=files['index.html'].replace(homeAnchor,()=>homeLink+homeAnchor).replace(/<\/html>$/,homeStyle+'</html>');
 files['kokun-ayagina-gelsin.html']=page(support);
 return files;
}
module.exports=addVisitPreview;
module.exports.quote=quote;
module.exports.AREAS=AREAS;
module.exports.FEE=FEE;
