'use strict';
const GROUPS=[
  {
    "id": "urunler",
    "title": "Ürün ve koku",
    "items": [
      {
        "q": "BİBO parfümleri kaç ml ve hangi türde?",
        "a": "BİBO koleksiyonundaki altı parfümün tamamı 50 ml Extrait de Parfum formundadır."
      },
      {
        "q": "Bana uygun parfümü nasıl seçebilirim?",
        "a": "Günlük hayatta sevdiğiniz kokulara, kullanım ortamınıza ve tercih ettiğiniz koku karakterine göre seçim yapabilirsiniz. Koku testimiz ve koku rehberimiz bu konuda yardımcı olur.",
        "links": [
          [
            "/koku-rehberi",
            "Koku rehberini incele"
          ],
          [
            "quiz",
            "Koku testini başlat"
          ]
        ]
      },
      {
        "q": "Parfümlerin kalıcılığı ne kadar?",
        "a": "BİBO parfümlerimiz için 12 saat kalıcılık garantisi sunuyoruz. Kokunun hissedilen yoğunluğu ise cilt yapısına, uygulama şekline ve ortam sıcaklığına göre değişebilir."
      },
      {
        "q": "Ürünlerin koku notalarını nereden öğrenebilirim?",
        "a": "Her ürünün detay sayfasında üst, orta ve alt notaları gösteren koku piramidi bulunur. Böylece parfümün zaman içinde değişen karakterini inceleyebilirsiniz.",
        "links": [
          [
            "/#collection",
            "Koleksiyonu keşfet"
          ]
        ]
      },
      {
        "q": "İçindekiler ve ürün güvenliği bilgileri nerede?",
        "a": "Ürüne özel içerik listesi ve güvenlik bilgileri ilgili ürün sayfasındaki İçerik ve güvenlik bilgileri bölümünde yer alır. Ambalaj üzerindeki güncel bilgilere de dikkat edin.",
        "links": [
          [
            "/#collection",
            "Ürünleri incele"
          ]
        ]
      }
    ]
  },
  {
    "id": "siparis",
    "title": "Sipariş ve ödeme",
    "items": [
      {
        "q": "Alışveriş için üye olmak zorunlu mu?",
        "a": "Hayır. Sepetinizden üye olmadan devam ederek misafir alışverişi için teslimat bilgilerinizi girebilirsiniz."
      },
      {
        "q": "Kapıda ödeme var mı?",
        "a": "Hayır, kapıda ödeme sunulmuyor. Online ödeme altyapısı canlı satış öncesinde tamamlanacaktır. Bu test sürümünde ödeme alınmaz."
      },
      {
        "q": "Siparişimi nasıl takip edebilirim?",
        "a": "Canlı satış ve kargo entegrasyonu tamamlandığında sipariş onayı ve kargo takip bilgisi e-posta ile iletilecektir. Bir sorunuz varsa BİBO destek ekibiyle iletişime geçebilirsiniz.",
        "links": [
          [
            "/iletisim",
            "Sipariş desteği"
          ]
        ]
      }
    ]
  },
  {
    "id": "kargo",
    "title": "Kargo ve teslimat",
    "items": [
      {
        "q": "Kargo ücretli mi?",
        "a": "BİBO siparişlerinde kargo ücretsizdir. Ücretsiz kargo için minimum sepet tutarı şartı yoktur."
      },
      {
        "q": "Siparişim ne zaman kargoya verilir?",
        "a": "Siparişler ödeme onayından sonra 1–3 iş günü içinde kargoya verilir. Bu süre kargoya teslim süresidir; adresinize ulaşma süresi taşıyıcıya ve teslimat bölgesine göre değişebilir."
      },
      {
        "q": "Hangi bölgelere gönderim yapılıyor?",
        "a": "Şimdilik yalnızca Türkiye sınırları içindeki adreslere teslimat planlanmaktadır."
      },
      {
        "q": "Hangi kargo firmasıyla gönderim yapılacak?",
        "a": "Kargo firması, gönderim sürecinde anlaşmalı taşıyıcılar arasından belirlenir. Taşıyıcı ve takip bilgileri canlı kargo sistemi devreye alındığında siparişe özel olarak iletilecektir."
      }
    ]
  },
  {
    "id": "iade",
    "title": "İptal ve iade",
    "items": [
      {
        "q": "Siparişimi nasıl iptal edebilirim?",
        "a": "Kargoya verilmeden önce sipariş numaranızı belirterek merhaba@biboparfum.com adresinden iptal talebinizi iletebilirsiniz.",
        "links": [
          [
            "/iletisim",
            "İptal talebi için iletişim"
          ]
        ]
      },
      {
        "q": "Parfümümü nasıl iade edebilirim?",
        "a": "İade talebinizi sipariş numaranızla birlikte destek ekibine iletebilirsiniz. Cayma hakkı, istisnalar ve iade süreci için İptal ve İade Koşulları bölümünü inceleyin; yasal haklarınız saklıdır.",
        "links": [
          [
            "/teslimat-ve-iade",
            "İptal ve İade Koşulları"
          ],
          [
            "/iletisim",
            "İade desteği"
          ]
        ]
      },
      {
        "q": "Ürünüm hasarlı veya eksik geldiyse ne yapmalıyım?",
        "a": "En kısa sürede sipariş numaranızla birlikte merhaba@biboparfum.com adresinden bizimle iletişime geçin. Talebinizi değerlendirebilmemiz için hasar veya eksiklik hakkında bilgi vermeniz yeterlidir.",
        "links": [
          [
            "/iletisim",
            "Hasarlı veya eksik ürün bildirimi"
          ]
        ]
      }
    ]
  }
];
const CSS="\n/* V54: native accessible accordions, same BİBO storefront canvas. */\n.bibo-faq-page{padding-block:clamp(28px,6vw,76px) 48px}\n.bibo-faq-intro{max-width:760px;margin-bottom:32px}\n.bibo-faq-intro .bibo-seo-lead{margin-bottom:0}\n.bibo-faq-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(22px,4vw,52px);align-items:start}\n.bibo-faq-nav{display:flex;flex-wrap:wrap;gap:8px;padding:0 0 18px;border-bottom:1px solid #9b8c7460}\n.bibo-faq-nav a{display:inline-flex;align-items:center;min-height:44px;border:1px solid #9b8c7460;border-radius:5px;padding:8px 13px;text-decoration:none;font-size:14px;color:#30271e;font-weight:550}\n.bibo-faq-nav a:focus-visible,.bibo-faq-question summary:focus-visible{outline:2px solid #80551b;outline-offset:3px}\n.bibo-faq-group{scroll-margin-top:116px;margin:0 0 34px;min-width:0}\n.bibo-faq-group h2{font:400 clamp(25px,3vw,34px)/1.2 Georgia,\"Times New Roman\",serif;letter-spacing:-.015em;color:#30271e;margin:0 0 14px}\n.bibo-faq-question{border-top:1px solid #9b8c7468}\n.bibo-faq-question:last-child{border-bottom:1px solid #9b8c7468}\n.bibo-faq-question summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:17px 2px;min-height:56px;cursor:pointer;font-size:16px;font-weight:600;line-height:1.45;color:#30271e}\n.bibo-faq-question summary::-webkit-details-marker{display:none}\n.bibo-faq-question summary::marker{content:\"\"}\n.bibo-faq-question summary::after{content:\"+\";display:grid;place-items:center;color:#80551b;font-size:22px;font-weight:400;flex:0 0 28px;width:28px;height:28px;border:1px solid #b5a48b;border-radius:50%}\n.bibo-faq-question[open] summary::after{content:\"−\";background:#e2d9c9}\n.bibo-faq-answer{padding:0 42px 20px 2px;color:#574d42}\n.bibo-faq-answer p{font-size:16px;line-height:1.7;color:#51483e;margin:0}\n.bibo-faq-answer-links{display:flex;flex-wrap:wrap;gap:0 16px;margin-top:8px}\n.bibo-faq-answer-links a,.bibo-faq-answer-links button{display:inline-flex;align-items:center;min-height:44px;padding:5px 0;color:#64481f;background:none;border:0;text-decoration:underline;text-underline-offset:4px;text-align:left;font:600 14px/1.45 system-ui,sans-serif}\n.bibo-faq-help{border:1px solid #9b8c7460;background:#ffffff29;border-radius:8px;padding:clamp(18px,3vw,28px);margin-top:12px}\n.bibo-faq-help h2{margin:0 0 8px;font:400 clamp(24px,3vw,32px)/1.2 Georgia,serif;color:#30271e}\n.bibo-faq-help p{font-size:15px;color:#51483e;line-height:1.65;margin:0 0 16px}\n#iade-kosullari{scroll-margin-top:116px}\n@media(min-width:900px){.bibo-faq-layout{grid-template-columns:minmax(180px,.38fr) minmax(0,1fr)}.bibo-faq-nav{position:sticky;top:122px;flex-direction:column;align-items:stretch;border:0;padding:0}.bibo-faq-nav a{border:0;border-bottom:1px solid #9b8c7460;border-radius:0;padding:12px 0}}\n@media(max-width:650px){.bibo-faq-page{padding:28px 5% 36px}.bibo-faq-intro{margin-bottom:20px}.bibo-faq-answer{padding-right:6px}.bibo-faq-question summary{font-size:15px;min-height:56px}.bibo-faq-nav{gap:7px}.bibo-faq-nav a{font-size:13px;padding:8px 10px}}\n@media(hover:hover){.bibo-faq-nav a:hover,.bibo-faq-question summary:hover{color:#80551b}}\n";
const escape=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function createFAQ(origin){
  const title='Sıkça Sorulan Sorular | BİBO Parfüm';
  const desc='BİBO Extrait de Parfum ürünleri, parfüm seçimi, sipariş, ücretsiz kargo, teslimat, iptal ve iade hakkında sıkça sorulan sorular.';
  const url=origin+'/sss';
  const links=items=>items?.length?'<div class="bibo-faq-answer-links">'+items.map(([href,label])=>href==='quiz'?'<button type="button" onclick="biboOpenQuiz()">'+escape(label)+'</button>':href==='#iade-kosullari'?'<a href="#iade-kosullari" onclick="document.getElementById(\'iade-kosullari\').open=true">'+escape(label)+'</a>':'<a href="'+escape(href)+'">'+escape(label)+'</a>').join('')+'</div>':'';
  const content=GROUPS.map(group=>'<section class="bibo-faq-group" id="'+group.id+'" aria-labelledby="faq-'+group.id+'"><h2 id="faq-'+group.id+'">'+escape(group.title)+'</h2>'+group.items.map(item=>'<details class="bibo-faq-question"><summary><span>'+escape(item.q)+'</span></summary><div class="bibo-faq-answer"><p>'+escape(item.a)+'</p>'+links(item.links)+'</div></details>').join('')+'</section>').join('');
  const main='<main class="bibo-seo-content bibo-faq-page"><nav class="bibo-crumb" aria-label="Sayfa konumu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span><span aria-current="page">Sıkça sorulan sorular</span></nav><section class="bibo-faq-intro"><h1>Sıkça sorulan sorular</h1><p class="bibo-seo-lead">BİBO dünyası, parfüm seçiminiz ve alışverişiniz hakkında merak ettikleriniz.</p></section><div class="bibo-faq-layout"><nav class="bibo-faq-nav" aria-label="Soru kategorileri">'+GROUPS.map(g=>'<a href="#'+g.id+'">'+escape(g.title)+'</a>').join('')+'</nav><div>'+content+'<section class="bibo-faq-help"><h2>Başka bir sorunuz mu var?</h2><p>Size yardımcı olmak için buradayız.</p><a class="bibo-seo-action" href="/iletisim">İletişim ve destek</a></section></div></div></main>';
  const schema={'@context':'https://schema.org','@type':'FAQPage','@id':url+'#page',url,name:'Sıkça Sorulan Sorular',description:desc,inLanguage:'tr-TR',mainEntity:GROUPS.flatMap(g=>g.items.map(i=>({'@type':'Question',name:i.q,acceptedAnswer:{'@type':'Answer',text:i.a}})))};
  return {main,metadata:{title,desc,url,image:origin+'/assets/bibo-logo.webp',type:'website',schema}};
}
function decorate(html,path){
  const menu='<button type="button" onclick="biboMenuClose();location.assign(\'/iletisim\')"><span>İletişim ve destek</span></button>';
  if(!html.includes(menu))throw Error('V54 contact menu changed');
  html=html.replace(menu,'<button type="button" onclick="biboMenuClose();location.assign(\'/sss\')"><span>Sıkça sorulan sorular</span></button>'+menu);
  html=html.replace('<details class="bibo-safety-details"><summary>İptal ve İade Koşulları</summary>','<details id="iade-kosullari" class="bibo-safety-details"><summary>İptal ve İade Koşulları</summary>');
  if(path==='sss.html')html=html.replace('<a href="/sss">SSS</a>','<a href="/sss" aria-current="page">SSS</a>');
  if(path==='iletisim.html')html=html.replace('<div class="bibo-support-discover">','<div class="bibo-support-discover"><a href="/sss">Sıkça sorulan sorular</a>');
  return html.replace(/<\/html>$/,'<style id="bibo-faq-v54">'+CSS+'</style></html>');
}
module.exports={createFAQ,decorate,GROUPS};
