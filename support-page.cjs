'use strict';
const EMAIL='merhaba@biboparfum.com';
const CONTACT_PATH='/iletisim';
const mailto=subject=>'mailto:'+EMAIL+'?subject='+encodeURIComponent(subject);
const PREVIEW_HOST=/^https:\/\/bibo-parfum-test-[a-z0-9-]+-bilkay-60-2616\.vercel\.app$/;
function testWhatsappLink(origin,indexing,support){
  const number=support?.testWhatsapp;
  if(indexing||support?.preview!==true||!PREVIEW_HOST.test(origin)||typeof number!=='string'||!/^905\d{9}$/.test(number))return '';
  return 'https://wa.me/'+number+'?text='+encodeURIComponent('Merhaba BİBO, test sürümünden müşteri desteğini denemek istiyorum.');
}
function contactContent(origin,indexing,support){
  const wa=testWhatsappLink(origin,indexing,support);
  const topic=(title,desc,subject)=>'<a class="bibo-support-topic" href="'+mailto(subject)+'"><span><strong>'+title+'</strong><small>'+desc+'</small></span><span aria-hidden="true">↗</span></a>';
  const url=origin+CONTACT_PATH;
  const title='İletişim ve Müşteri Desteği | BİBO Parfüm';
  const desc='BİBO Parfüm ile iletişime geçin. Sipariş, teslimat, parfüm seçimi, iptal ve iade konularında e-posta ile destek alın.';
  const main='<main class="bibo-seo-content bibo-support-page"><nav class="bibo-crumb" aria-label="Sayfa konumu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span><span aria-current="page">İletişim</span></nav><section class="bibo-support-intro"><span class="eyebrow">BİBO Parfüm Evi</span><h1>İletişim ve destek</h1><p class="bibo-seo-lead">Parfümünüzü seçerken ya da siparişinizle ilgili bir sorunuz olduğunda bize ulaşabilirsiniz.</p></section><div class="bibo-support-layout"><section class="bibo-support-contact"><h2>Bize ulaşın</h2><p class="bibo-support-label">E-posta</p><a class="bibo-support-email" href="'+mailto('BİBO Parfüm - İletişim')+'">'+EMAIL+'</a><a class="bibo-support-primary" href="'+mailto('BİBO Parfüm - İletişim')+'">E-posta gönder <span aria-hidden="true">↗</span></a><p class="bibo-support-hint">Bağlantı e-posta uygulamanızı açar; mesajınızı kendiniz gönderebilirsiniz.</p>'+(wa?'<div class="bibo-support-whatsapp"><p class="bibo-support-label">WhatsApp · Yalnızca test</p><a class="bibo-support-secondary" href="'+wa+'" target="_blank" rel="noopener noreferrer">WhatsApp’ta yaz <span aria-hidden="true">↗</span></a><small>Geçici test hattıdır. Gerçek sipariş veya kişisel bilgi paylaşmayın.</small></div>':'')+'</section><section class="bibo-support-topics" aria-labelledby="bibo-support-heading"><h2 id="bibo-support-heading">Nasıl yardımcı olabiliriz?</h2><div class="bibo-support-topic-list">'+topic('Sipariş ve teslimat','Varsa sipariş numaranızı mesajınıza ekleyin.','BİBO - Sipariş ve teslimat')+topic('Parfüm ve ürün seçimi','Koku tercihlerinizi veya merak ettiğiniz ürünü yazın.','BİBO - Ürün danışmanlığı')+topic('İptal ve iade','Varsa sipariş numaranızı ve talebinizi belirtin.','BİBO - İptal ve iade')+topic('Diğer konular','Sorunuzu bizimle paylaşın.','BİBO - Genel destek')+'</div><p class="bibo-support-hint">Ödeme kartı bilgisi, şifre veya doğrulama kodu paylaşmayın.</p></section></div><div class="bibo-support-discover"><a href="/#collection">Koleksiyonu keşfet</a><a href="/koku-rehberi">Koku rehberi</a></div></main>';
  const schema={'@context':'https://schema.org','@type':'ContactPage','@id':url+'#page',url,name:'İletişim ve Müşteri Desteği',description:desc,inLanguage:'tr-TR',mainEntity:{'@type':'Organization','@id':origin+'/#organization',name:'BİBO Parfüm',url:origin+'/',email:EMAIL}};
  return {main,metadata:{title,desc,url,image:origin+'/assets/bibo-logo.webp',type:'website',schema}};
}
const CSS=`
/* V53: common mineral canvas and espresso/gold accents, without new assets. */
.bibo-support-page{padding-block:clamp(30px,6vw,78px) 56px}
.bibo-support-intro{max-width:760px;margin-bottom:clamp(24px,4vw,48px)}
.bibo-support-intro .eyebrow{color:#73562e}
.bibo-support-page h1{margin-top:10px}
.bibo-support-page .bibo-seo-lead{margin-bottom:0}
.bibo-support-layout{display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);gap:clamp(24px,5vw,66px);align-items:start}
.bibo-support-layout h2{font:400 clamp(25px,3.3vw,38px)/1.16 Georgia,"Times New Roman",serif;color:#30271e;margin:0 0 22px;letter-spacing:-.02em}
.bibo-support-contact{border:1px solid #9b8c7460;padding:clamp(18px,3vw,32px);border-radius:8px;background:rgba(255,255,255,.22);min-width:0}
.bibo-support-label{font-size:13px;font-weight:650;line-height:1.4;color:#654b2d;margin:0 0 6px;letter-spacing:.035em}
.bibo-support-email{display:block;font-size:clamp(17px,2vw,21px);font-weight:550;overflow-wrap:anywhere;color:#30271e;text-decoration:underline;text-underline-offset:4px;margin:0 0 20px;padding:4px 0}
.bibo-support-primary,.bibo-support-secondary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:52px;padding:12px 17px;border-radius:5px;font-size:15px;font-weight:600;text-decoration:none;border:1px solid #3b3025;background:#3b3025;color:#fff7e8!important}
.bibo-support-secondary{background:transparent;color:#30271e!important;border-color:#796345}
.bibo-support-primary:focus-visible,.bibo-support-secondary:focus-visible,.bibo-support-topic:focus-visible{outline:2px solid #80551b;outline-offset:4px}
.bibo-support-hint,.bibo-support-whatsapp small{font-size:13px;line-height:1.6;color:#62564a;margin:12px 0 0}
.bibo-support-whatsapp{border-top:1px solid #9b8c7460;margin-top:24px;padding-top:20px}
.bibo-support-whatsapp small{display:block}
.bibo-support-topic-list{border-top:1px solid #9b8c7460}
.bibo-support-topic{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:19px 3px;border-bottom:1px solid #9b8c7460;text-decoration:none;color:#30271e;min-height:68px}
.bibo-support-topic>span:first-child{display:flex;flex-direction:column;gap:5px;min-width:0}
.bibo-support-topic strong{font-size:17px;font-weight:600}
.bibo-support-topic small{font-size:14px;line-height:1.5;color:#62564a;overflow-wrap:anywhere}
.bibo-support-topic>span:last-child{font-size:22px;color:#80551b;flex-shrink:0}
.bibo-support-discover{margin-top:38px;display:flex;flex-wrap:wrap;gap:8px 26px;border-top:1px solid #9b8c7460;padding-top:16px}
.bibo-support-discover a,.bibo-detail-support-link,.bibo-order-support-link{display:inline-flex;align-items:center;min-height:44px;font-size:14px;line-height:1.5;color:inherit;text-decoration:underline;text-underline-offset:4px}
.bibo-order-support-link{color:#574c41!important;font-weight:500}
@media(hover:hover){.bibo-support-primary:hover{background:#554332}.bibo-support-secondary:hover,.bibo-support-topic:hover{background:#b9a78b20}}
@media(max-width:740px){.bibo-support-layout{grid-template-columns:minmax(0,1fr);gap:32px}.bibo-support-contact{padding:20px 16px}.bibo-support-page{padding:28px 5% 36px}.bibo-support-layout h2{margin-bottom:18px}.bibo-support-topic{padding:16px 2px}}
`;
function decorate(html,path){
  const menu='<button type="button" onclick="biboMenuClose();cartOpen()"><small>04</small><span>Sepet</span></button>';
  if(!html.includes(menu))throw Error('V53 menu changed');
  html=html.replace(menu,'<button type="button" onclick="biboMenuClose();location.assign(\'/iletisim\')"><span>İletişim ve destek</span></button>'+menu);
  if(path.startsWith('parfum/'))html=html.replace('<p><a href="/#collection">Koleksiyona dön</a>','<p><a href="/#collection">Koleksiyona dön</a> · <a class="bibo-detail-support-link" href="/iletisim">İletişim ve destek</a>');
  if(path==='iletisim.html')html=html.replace('<a href="/iletisim">İletişim</a>','<a href="/iletisim" aria-current="page">İletişim</a>');
  const orderNote='<p class="bibo-shipping-note">1–3 iş günü içinde kargoya teslim.</p></aside>';
  if(!html.includes(orderNote))throw Error('V53 checkout support link anchor changed');
  html=html.replace(orderNote,orderNote.replace('</aside>','<a class="bibo-order-support-link" href="/iletisim" target="_blank" rel="noopener noreferrer" aria-label="Sipariş desteği (yeni sekme)">Yardıma mı ihtiyacınız var?</a></aside>'));
  return html.replace(/<\/html>$/,'<style id="bibo-support-v53">'+CSS+'</style></html>');
}
module.exports={contactContent,decorate,testWhatsappLink};
