function generateBiboSEO(source, origin, indexing=false, responsive={}, measurement={}, support={}){
  const paymentReadiness=require('./payment-readiness.cjs');
  source=paymentReadiness.footer(source,indexing);
  const pMatch=source.match(/const products=(\[[\s\S]*?\]);let basket/);
  if(!pMatch)throw Error('BİBO products missing');
  const products=JSON.parse(pMatch[1]); if(products.length!==6)throw Error('Expected six products');
  const names=products.map(p=>p.name);
  const urls=products.map(p=>'/parfum/'+p.name.toLowerCase());
  const detailsStart=source.indexOf('<section class="static-detail" id="urun0">');
  const detailsEnd=source.indexOf('<dialog id="modal">',detailsStart);
  if(detailsStart<0||detailsEnd<0)throw Error('Product sections missing');
  const sections=products.map((p,i)=>{
    const tag='<section class="static-detail" id="urun'+i+'">';
    const start=source.indexOf(tag,detailsStart);
    const end=i===products.length-1?detailsEnd:source.indexOf('<section class="static-detail" id="urun'+(i+1)+'">',start);
    if(start<0||end<=start)throw Error('Missing '+p.name);
    return source.slice(start,end);
  });
  const escape=v=>String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const textOnly=v=>v.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').trim();
  // Original BİBO copy based only on the existing approved notes.
  const intent=[
    {
        "label": "Ferah ve odunsu",
        "short": "Ferah odunsu erkek parfümü",
        "notes": "Bergamot · Ananas · Paçuli",
        "description": "REGALE, ferah ve odunsu bir erkek parfümü arayanlar için narenciye ile meyvemsi notaları buluşturur. Bergamot ve limonla açılan koku, ananas ve pembe biberle canlılık kazanır; huş ağacı, paçuli ve miskle dengelenir.",
        "fit": "Temiz, canlı ve odunsu kokuları seviyorsan iş günlerinde, gündelik buluşmalarda veya akşam kullanımında tercih edebilirsin.",
        "meta": "BİBO REGALE, bergamot, ananas ve paçuli notalarıyla ferah odunsu erkek parfümü. 50 ml Extrait de Parfum. Koku piramidini keşfet; ücretsiz kargo."
    },
    {
        "label": "Sıcak ve aromatik",
        "short": "Aromatik ve tonkalı erkek parfümü",
        "notes": "Nane · Lavanta · Tonka fasulyesi",
        "description": "POTERE, sıcak aromatik karakteriyle ferahlık ve derinliği bir araya getiren bir erkek parfümüdür. Nane, bergamot ve lavantanın canlı açılışından sonra tonka fasulyesi ve benzoin yumuşak, sıcak bir iz bırakır.",
        "fit": "Sıcak, belirgin ve hafif tatlı koku karakterlerinden hoşlanıyorsan özellikle serin günler ve akşam kombinleri için değerlendirebilirsin.",
        "meta": "BİBO POTERE; nane, lavanta, tonka fasulyesi ve benzoinle sıcak aromatik erkek parfümü. 50 ml Extrait de Parfum. Ücretsiz kargo."
    },
    {
        "label": "Meyvemsi ve miskli",
        "short": "Meyvemsi miskli erkek parfümü",
        "notes": "Çarkıfelek meyvesi · Şeftali · Misk",
        "description": "ETERNO, tropikal meyvelerin canlılığını miskli ve odunsu bir karakterle buluşturan bir erkek parfümüdür. Çarkıfelek meyvesi, şeftali ve ahududu açılışına müge eşlik eder; sandal ağacı, vanilya ve misk kokuyu yumuşatır.",
        "fit": "Klasik narenciye veya baharat ağırlıklı kokulardan farklı, meyvemsi ve enerjik bir karakter arıyorsan ETERNO’yu keşfet.",
        "meta": "BİBO ETERNO; tropikal meyveler, sandal ağacı ve miskle meyvemsi erkek parfümü. 50 ml Extrait de Parfum. Ücretsiz kargo."
    },
    {
        "label": "Amber ve beyaz çiçekler",
        "short": "Amber çiçeksi kadın parfümü",
        "notes": "Acı badem · Sümbülteber · Kakao",
        "description": "AUREA, beyaz çiçeklerin zarafetiyle kakaonun sıcaklığını bir araya getiren amber-çiçeksi bir kadın parfümüdür. Acı bademin ardından Sambac yasemini ve sümbülteber belirginleşir; kavrulmuş tonka fasulyesi ve kakao kompozisyonu tamamlar.",
        "fit": "Sıcak, çiçeksi ve tatlı koku karakterlerini seviyorsan özenle hazırlandığın akşamlarda ve özel buluşmalarda AUREA’yı tercih edebilirsin.",
        "meta": "BİBO AUREA; yasemin, sümbülteber, acı badem ve kakao ile amber çiçeksi kadın parfümü. 50 ml Extrait de Parfum. Ücretsiz kargo."
    },
    {
        "label": "Aromatik ve çiçeksi",
        "short": "Lavantalı vanilyalı kadın parfümü",
        "notes": "Neroli · Lavanta · Bourbon vanilyası",
        "description": "PERLA, lavanta ve vanilyanın farklı karakterlerini dengeli bir çiçeksi kadın parfümünde buluşturur. Neroli ve mandalinanın aydınlık açılışını Fransız lavantası, portakal çiçeği ve Sambac yasemini izler; Bourbon vanilyası, misk ve sedirle yumuşar.",
        "fit": "Çiçeksi bir parfümde aromatik ferahlığı ve sıcak vanilyayı birlikte arıyorsan gündüzden akşama PERLA sana eşlik edebilir.",
        "meta": "BİBO PERLA; lavanta, portakal çiçeği ve Bourbon vanilyası notalı kadın parfümü. 50 ml Extrait de Parfum. Ücretsiz kargo."
    },
    {
        "label": "Ferah ve çiçeksi",
        "short": "Ferah miskli çiçeksi kadın parfümü",
        "notes": "Bergamot · Beyaz şeftali · Misk",
        "description": "FIORE, narenciye, beyaz şeftali ve miskle ferah çiçeksi bir kadın parfümü karakteri sunar. Bergamot ve mandalinayla aydınlanan açılış, portakal çiçeği ve vetiverle gelişir; Akigalawood, Ambrofix ve miskle tamamlanır.",
        "fit": "Temiz hissi veren, aydınlık meyvemsi ve çiçeksi kokuları seviyorsan gündelik kullanımda veya ilkbahar ve yaz günlerinde FIORE’yi değerlendirebilirsin.",
        "meta": "BİBO FIORE; bergamot, beyaz şeftali, portakal çiçeği ve miskle ferah çiçeksi kadın parfümü. 50 ml Extrait de Parfum. Ücretsiz kargo."
    }
];
  const descs=intent.map(x=>x.description);
  const categories=[
    {slug:'erkek-parfum',name:'Erkek parfümleri',key:'erkek',ids:[0,1,2],intro:'Ferah odunsu erkek parfümü, sıcak aromatik kokular veya meyvemsi miskli bir karakter: kendi tarzına uygun üç farklı BİBO imza kokusunu keşfet. Tüm erkek koleksiyonu 50 ml Extrait de Parfum formunda.',desc:'BİBO erkek parfümleri: ferah odunsu REGALE, sıcak aromatik POTERE ve meyvemsi ETERNO. 50 ml Extrait de Parfum. Ücretsiz kargo.'},
    {slug:'kadin-parfum',name:'Kadın parfümleri',key:'kadin',ids:[3,4,5],intro:'Beyaz çiçekler ve kakao, lavanta ve vanilya ya da aydınlık narenciye ve misk: BİBO kadın parfümlerinde üç farklı koku karakteri. Tüm koleksiyon 50 ml Extrait de Parfum formunda.',desc:'BİBO kadın parfümleri: amber çiçeksi AUREA, lavantalı vanilyalı PERLA ve ferah miskli FIORE. 50 ml Extrait de Parfum. Ücretsiz kargo.'}
  ];
  const brandschema={'@type':'Brand',name:'BİBO'};
  const mainDesc='BİBO Parfüm Evi: 50 ml Extrait de Parfum kadın ve erkek parfümleri. Altı imza kokuyu keşfet, koku testiyle tercihini belirle. Ücretsiz kargo.';
  const typeLabel=p=>p.cat+' Parfümü';
  const {productGtin}=require('./merchant-catalog.cjs');
  const info=products.map((p,i)=>{
    const title=p.name+' | '+intent[i].short+' 50 ml | BİBO';
    const desc=intent[i].meta;
    const fullDescription=descs[i]+' '+intent[i].fit;
    const url=origin+urls[i];
    const image=origin+'/'+p.img;
    const price=sections[i].match(/<div class="product-buy"><strong>([^<]+)<\/strong>/)?.[1].replace(/[^\d,]/g,'').replace(',','.');
    if(!price||!Number.isFinite(Number(price)))throw Error('Price missing: '+p.name);
    return {title,desc,url,image,price,schema:{'@context':'https://schema.org','@type':'Product','@id':url+'#product',name:'BİBO '+p.name+' Extrait de Parfum 50 ml',description:fullDescription,image:[image],url,gtin13:productGtin(p.name),brand:brandschema,category:typeLabel(p),additionalProperty:[{'@type':'PropertyValue',name:'Parfüm türü',value:'Extrait de Parfum'},{'@type':'PropertyValue',name:'Hacim',value:'50 ml'}],offers:{'@type':'Offer',url,price,priceCurrency:'TRY'}}};
  });
  const homeSchema={'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'BİBO Parfüm Evi',inLanguage:'tr-TR'},{'@type':'Organization','@id':origin+'/#organization',name:'BİBO Parfüm',url:origin+'/',logo:origin+'/assets/bibo-logo.webp'},{'@type':'ItemList',name:'BİBO Parfüm Koleksiyonu',itemListElement:products.map((p,i)=>({'@type':'ListItem',position:i+1,name:'BİBO '+p.name,url:info[i].url}))}]};
  function applyMeta(html,m){
    const tags='<link rel="canonical" href="'+escape(m.url)+'"><meta property="og:type" content="'+m.type+'"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="BİBO Parfüm"><meta property="og:title" content="'+escape(m.title)+'"><meta property="og:description" content="'+escape(m.desc)+'"><meta property="og:url" content="'+escape(m.url)+'"><meta property="og:image" content="'+escape(m.image)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escape(m.title)+'"><meta name="twitter:description" content="'+escape(m.desc)+'"><meta name="twitter:image" content="'+escape(m.image)+'"><script type="application/ld+json">'+JSON.stringify(m.schema).replace(/</g,'\\u003c')+'</script>';
    return html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+escape(m.title)+'</title>').replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+escape(m.desc)+'">').replace(/<meta name="robots" content="[^"]*">/,'<meta name="robots" content="'+(indexing?'index, follow, max-image-preview:large':'noindex, nofollow')+'">'+tags);
  }
  function common(html){
    html=html.replace(/(["'])assets\//g,'$1/assets/').replace(/href="#urun(\d+)"/g,(_,i)=>'href="'+urls[Number(i)]+'"');
    html=html.replace(/<img alt="(REGALE|POTERE|ETERNO|AUREA|PERLA|FIORE)" /g,(_,n)=>'<img alt="BİBO '+n+' '+typeLabel(products[names.indexOf(n)])+' Extrait de Parfum 50 ml" ');
    html=html.replace(/<img alt="(REGALE|POTERE|ETERNO|AUREA|PERLA|FIORE) şişesi"/g,(_,n)=>'<img alt="BİBO '+n+' Extrait de Parfum 50 ml parfüm şişesi"');
    const paths=JSON.stringify(urls);
    const boot='<script id="bibo-seo-route">window.biboProductPaths='+paths+';window.biboProductPage=document.documentElement.hasAttribute("data-bibo-product")||document.documentElement.hasAttribute("data-bibo-content");if(!window.biboProductPage){const old=location.hash.match(/^#urun([0-5])$/);if(old)location.replace(window.biboProductPaths[Number(old[1])])}</script>';
    html=html.replace(/(<meta charset="utf-8"\/>)/,'$1'+boot);
    html=html.replace('matchMedia("(prefers-reduced-motion: reduce)").matches||/^#urun\\d+$/.test(location.hash)','matchMedia("(prefers-reduced-motion: reduce)").matches||window.biboProductPage||!!location.hash');
    html=html.replace("const target='#urun'+b.dataset.quizProduct;window.biboCloseQuiz(false);window.biboShowProducts();location.hash=target","const target=window.biboProductPaths[Number(b.dataset.quizProduct)];window.biboCloseQuiz(false);location.assign(target)");
    // Direct anchor links should preserve the collection/story view (especially after leaving a product).
    const oldInit="if(!/^#urun\\d+$/.test(location.hash)){history.replaceState(null,'',location.pathname+location.search);document.body.classList.add('bibo-home-view');document.body.classList.remove('bibo-products-view');}else{syncView();}";
    const newInit="if(window.biboProductPage){document.body.classList.add('bibo-products-view');document.body.classList.remove('bibo-home-view')}else{syncView();const anchor=['#collection','#erkek','#kadin','#story'].includes(location.hash)?document.getElementById(location.hash.slice(1)):null;if(anchor)requestAnimationFrame(()=>anchor.scrollIntoView({block:'start'}))}";
    if(!html.includes(oldInit))throw Error('Initial view logic changed');
    html=html.replace(oldInit,newInit);
    html=html.replace("function syncView(){const h=location.hash;","function syncView(){if(window.biboProductPage)return;const h=location.hash;");
    html=html.replace("window.biboShowHome=()=>{location.hash='';","window.biboShowHome=()=>{if(window.biboProductPage){location.assign('/');return}location.hash='';");
    html=html.replace("window.biboShowProducts=()=>{document.body.classList","window.biboShowProducts=()=>{if(window.biboProductPage){location.assign('/#collection');return}document.body.classList");
    // Product pages do not include the homepage carousel.
    html=html.replace("(()=>{const track=document.querySelector('.hero-track'),slides=[...track.querySelectorAll('.hero-slide')]","(()=>{const track=document.querySelector('.hero-track');if(!track)return;const slides=[...track.querySelectorAll('.hero-slide')]");
    return html;
  }

  // V47: optimized copies are selected by the browser. Original product images and SEO image URLs remain intact.
  function optimizeProductImages(html,kind){
    const assetPattern=/<img\b(?=[^>]*\bsrc="\/assets\/([a-f0-9]{16}\.webp)")[^>]*>/gi;
    function imageAttrs(tag,file,role,index=0){
      const spec=responsive[file];
      if(!spec||!spec.variants?.length)return tag;
      const sizes={
        cover:'(max-width: 650px) 54vw, (max-width: 800px) 47vw, 30vw',
        slide:'(max-width: 650px) 85vw, (max-width: 800px) 62vw, 46vw',
        card:'(max-width: 650px) 48vw, (max-width: 1000px) 32vw, 300px',
        detail:'(max-width: 650px) 96vw, 52vw'
      }[role];
      const eager=role==='cover'||role==='detail'||(role==='card'&&kind==='category'&&index<2);
      const priority=role==='cover'||role==='detail'||(role==='card'&&kind==='category'&&index===0)?'high':eager?'auto':'low';
      const srcset=spec.variants.map(v=>'/assets/responsive/'+v.name+' '+v.width+'w').join(', ');
      const attrs=' width="'+spec.width+'" height="'+spec.height+'" srcset="'+srcset+'" sizes="'+sizes+'" loading="'+(eager?'eager':'lazy')+'" fetchpriority="'+priority+'" decoding="async"';
      const fallback=spec.variants[1]||spec.variants[0];
      return tag.replace('src="/assets/'+file+'"','src="/assets/responsive/'+fallback.name+'"').replace(/\s*\/?>$/,end=>attrs+end);
    }
    // Welcome bottles and detail photos are always eager; collection images use native lazy loading.
    if(kind==='home'){
      html=html.replace(/<img class="bibo-cover-bottle"[^>]*>/g,tag=>tag.replace(assetPattern,(t,file)=>imageAttrs(t,file,'cover')));
      html=html.replace(/<section class="hero hero-slide"[\s\S]*?<\/section>/g,(part)=>part.replace(assetPattern,(tag,file)=>imageAttrs(tag,file,'slide')));
    }
    let cardIndex=0;
    html=html.replace(/<article class="card">[\s\S]*?<\/article>/g,part=>{const i=cardIndex++;return part.replace(assetPattern,(tag,file)=>imageAttrs(tag,file,'card',i))});
    if(kind==='product')html=html.replace(assetPattern,(tag,file)=>imageAttrs(tag,file,'detail'));
    // Smaller copies for dynamically displayed cart and quiz images.
    const thumbs={},quiz={};for(const [file,spec] of Object.entries(responsive)){
      if(!spec.variants?.length)continue;
      thumbs['/assets/'+file]='/assets/responsive/'+spec.variants[0].name;
      quiz['/assets/'+file]='/assets/responsive/'+(spec.variants[1]||spec.variants[0]).name;
    }
    html=html.replace('<script id="bibo-seo-route">','<script id="bibo-seo-route">window.biboThumbs='+JSON.stringify(thumbs)+';window.biboQuizImages='+JSON.stringify(quiz)+';');
    html=html.replace('src="${products[i].img}" alt=""','src="${window.biboThumbs[products[i].img]||products[i].img}" alt="" decoding="async"');
    html=html.replace('src="\'+p.img+\'" alt="BİBO','src="\'+(window.biboQuizImages[p.img]||p.img)+\'" decoding="async" alt="BİBO');
    // Timers stay idle while a hidden homepage carousel is not visible. Revealing it resumes the normal interval.
    html=html.replace('if(!paused&&!dragging)timer=setTimeout','if(!paused&&!dragging&&!document.hidden&&track.clientWidth>0)timer=setTimeout');
    const warmup="<script id=\"bibo-perf-slide-warmup\">(function biboWarmVisibleSlides(){\n  const track=document.querySelector(\".hero-track\");if(!track)return;\n  const slides=Array.from(track.querySelectorAll(\".hero-slide\"));if(!slides.length)return;\n  let near=false,frame=0;const supported=\"IntersectionObserver\" in window;\n  function warm(){\n    frame=0;if(document.hidden||!track.clientWidth||!track.getClientRects().length)return;\n    const rect=track.getBoundingClientRect();\n    if((supported&&!near)||rect.bottom< -200||rect.top>innerHeight+200)return;\n    let current=0,best=Infinity;\n    for(let i=0;i<slides.length;i++){const d=Math.abs(slides[i].getBoundingClientRect().left-rect.left);if(d<best){current=i;best=d}}\n    const indices=new Set([current,(current+1)%slides.length,(current+slides.length-1)%slides.length]);\n    for(const i of indices){const img=slides[i].querySelector(\"img\");if(!img)continue;if(i===current)img.setAttribute(\"fetchpriority\",\"auto\");if(img.loading===\"lazy\")img.loading=\"eager\"}\n  }\n  function schedule(){if(!frame&&!document.hidden)frame=requestAnimationFrame(warm)}\n  if(supported)new IntersectionObserver(entries=>{near=entries.some(e=>e.isIntersecting);if(near)schedule()},{rootMargin:\"200px 0px\"}).observe(track);\n  else window.addEventListener(\"scroll\",schedule,{passive:true});\n  track.addEventListener(\"scroll\",schedule,{passive:true});\n  window.addEventListener(\"hashchange\",schedule);window.addEventListener(\"pageshow\",schedule);\n  document.addEventListener(\"visibilitychange\",schedule);if(!supported)schedule();\n})();</script>";
    if(kind==='home')html=html.replace(/<\/html>$/,warmup+'</html>');
    return html;
  }

  const guidePaths=['/koku-rehberi','/koku-rehberi/extrait-de-parfum-nedir','/koku-rehberi/koku-piramidi-nedir'];
  const guideLinks='<nav class="bibo-seo-links" aria-label="Koku rehberi ve koleksiyonlar"><a href="/erkek-parfum">Erkek parfümleri</a><a href="/kadin-parfum">Kadın parfümleri</a><a href="/koku-rehberi">Koku rehberi</a><a href="/koku-rehberi/extrait-de-parfum-nedir">Extrait de Parfum nedir?</a><a href="/koku-rehberi/koku-piramidi-nedir">Koku piramidi nedir?</a><a href="/sss">SSS</a><a href="/iletisim">İletişim</a></nav>';
  const contentCss='<style id="bibo-seo-content">.bibo-seo-links{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 24px;margin:20px auto;padding:12px 0;border-block:1px solid #a995711f}.bibo-seo-links a{min-height:44px;display:inline-flex;align-items:center;color:inherit;text-decoration:underline;text-underline-offset:4px;font-size:14px}.bibo-seo-content{color:#302b25;max-width:1240px;margin:auto;padding:clamp(24px,5vw,64px) 5% 15px}.bibo-crumb{display:flex;flex-wrap:wrap;gap:6px;font-size:13px;color:#655641;margin:0 0 20px}.bibo-crumb a{text-decoration:underline;text-underline-offset:3px}.bibo-seo-content h1{font:400 clamp(36px,5vw,66px)/1.08 Georgia,serif;letter-spacing:-.025em;margin:12px 0 18px;color:#302b25}.bibo-seo-content .bibo-seo-lead{font-size:clamp(16px,2vw,19px);max-width:740px;color:#514940;line-height:1.7;margin:0 0 28px}.bibo-seo-content .bibo-seo-prose{max-width:770px;margin:auto}.bibo-seo-content .bibo-seo-prose h2{font:400 clamp(25px,3vw,34px)/1.15 Georgia,serif;margin:32px 0 12px}.bibo-seo-prose p,.bibo-seo-prose li{font-size:16px;line-height:1.75;color:#514940}.bibo-seo-prose a:not(.bibo-seo-action){color:#64481f;text-decoration:underline;text-underline-offset:3px}.bibo-seo-action{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 20px;background:#3b3025;color:#fff7e8!important;border:1px solid #3b3025;border-radius:5px;text-decoration:none;font:inherit;font-weight:600;cursor:pointer}.bibo-seo-choices{display:flex;gap:10px;flex-wrap:wrap;margin:25px 0}.bibo-seo-choices .bibo-seo-action.secondary{background:transparent;color:#3b3025!important}.bibo-seo-compare{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:22px 0 30px}.bibo-seo-compare a{display:flex;flex-direction:column;gap:8px;padding:17px;border:1px solid #9f9078;border-radius:5px;text-decoration:none!important;color:#302b25!important;background:#e3ded4}.bibo-seo-compare strong{font:24px Georgia,serif}.bibo-seo-compare small{color:#625649;font-size:13px;line-height:1.5}.bibo-seo-compare span{font-size:14px;line-height:1.55}.bibo-card-family{font-size:14px!important;color:#5e4d37!important;line-height:1.4;min-height:2.8em;text-align:center;margin:5px 0}.bibo-seo-category .bibo-seo-content{padding-inline:0}.bibo-seo-category .bibo-seo-content h1{margin-top:0}html[data-bibo-content="erkek"] #collection .card img{scale:1.10;transform-origin:center 54%}.bibo-product-family{font-weight:600;color:inherit}.bibo-product-context{font-size:14px;line-height:1.6}.bibo-product-context a{text-decoration:underline;text-underline-offset:3px}@media(max-width:650px){.bibo-seo-content{padding:28px 5% 10px}.bibo-seo-compare{grid-template-columns:1fr}.bibo-seo-links{gap:0 16px}.bibo-card-family{font-size:12px!important}.bibo-seo-content .bibo-seo-lead{font-size:16px}}</style>';
  const footer=source.match(/<footer class="bibo-info-footer">[\s\S]*?<\/footer>/)?.[0];
  if(!footer)throw Error('Footer missing');
  const addFooterLinks=html=>html.replace('<footer class="bibo-info-footer">','<footer class="bibo-info-footer">'+guideLinks);
  const cardMatches=[...source.matchAll(/<article class="card">[\s\S]*?<\/article>/g)].map(m=>m[0]);
  if(cardMatches.length!==6)throw Error('Expected six collection cards');
  const crumb=(label,parent=false)=>'<nav class="bibo-crumb" aria-label="Sayfa konumu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span>'+(parent?'<a href="/koku-rehberi">Koku rehberi</a><span aria-hidden="true">/</span>':'')+'<span aria-current="page">'+escape(label)+'</span></nav>';
  const productLink=i=>'<a href="'+urls[i]+'">'+names[i]+'</a>';
  const compare=ids=>'<div class="bibo-seo-compare">'+ids.map(i=>'<a href="'+urls[i]+'"><strong>'+names[i]+'</strong><small>'+intent[i].label+'</small><span>'+intent[i].notes+'</span><span>Ürünü keşfet →</span></a>').join('')+'</div>';
  const actions='<div class="bibo-seo-choices"><button class="bibo-seo-action" type="button" onclick="biboOpenQuiz()">Kokunu bul →</button><a class="bibo-seo-action secondary" href="/#collection">Tüm koleksiyonu keşfet</a></div>';
  function contentPage(key,main,metadata){
    let page=source.slice(0,detailsStart)+source.slice(detailsEnd);
    page=page.replace(/<section class="bibo-welcome"[\s\S]*?<\/section>/,'').replace(/<main>[\s\S]*?<\/main>/,()=>main+footer);
    page=page.replace('<html lang="tr">','<html lang="tr" data-bibo-content="'+key+'">');
    page=page.replace('class="bibo-page-transition is-active"','class="bibo-page-transition"').replace('href="#story" onclick="biboShowProducts()"','href="/#story"').replace('href="#" onclick="event.preventDefault();biboShowHome()"','href="/" onclick="event.preventDefault();biboShowHome()"');
    page=addFooterLinks(common(page));
    page=applyMeta(page,metadata);
    return page.replace(/<\/html>$/,contentCss+'</html>');
  }
  function categorySchema(c,url){
    return {'@context':'https://schema.org','@type':'CollectionPage',name:c.name,description:c.desc,url,inLanguage:'tr-TR',mainEntity:{'@type':'ItemList',itemListElement:c.ids.map((i,j)=>({'@type':'ListItem',position:j+1,name:'BİBO '+names[i],url:info[i].url}))}};
  }
  const homeTitle='BİBO Parfüm | Kadın ve Erkek Extrait de Parfum 50 ml';
  let home=source.slice(0,detailsStart)+source.slice(detailsEnd);
  home=addFooterLinks(common(home));
  home=home.replace('href="#erkek"','href="/erkek-parfum"').replace('href="#kadin"','href="/kadin-parfum"');
  home=home.replace('Günlük hayatın içinde kendine ait bir iz bırak. BİBO’nun kadın ve erkek parfüm koleksiyonunu keşfet.','Günlük hayatın içinde kendine ait bir iz bırak. BİBO’nun kadın ve erkek Extrait de Parfum koleksiyonunu keşfet.');
  home=applyMeta(home,{title:homeTitle,desc:mainDesc,url:origin+'/',image:info[0].image,type:'website',schema:homeSchema});
  // The home heading describes the brand; product slide headings are subordinate.
  home=home.replace(/<h1>(REGALE|POTERE|ETERNO|AUREA|PERLA|FIORE)<\/h1>/g,'<h2 class="bibo-slide-heading">$1</h2>');
  home=home.replace(/(#hero[0-5]|\.hero-slide|\.hero) h1/g,'$1 :is(h1,h2.bibo-slide-heading)');
  home=home.replace(/<\/html>$/,'<style>.hero .bibo-slide-heading{font-size:clamp(48px,8vw,112px);line-height:.95;margin:24px 0}@media(max-width:650px){.hero .bibo-slide-heading{font-size:52px;margin:12px 0}}</style></html>');
  home=home.replace(/<\/html>$/,contentCss+'</html>');
  const files={'index.html':optimizeProductImages(home,'home')};
  for(let i=0;i<products.length;i++){
    let page=source.slice(0,detailsStart)+sections[i]+source.slice(detailsEnd);
    // A product page serves only the selected product, not six hidden product descriptions.
    page=page.replace(/<section class="bibo-welcome"[\s\S]*?<\/section>/,'').replace(/<main>[\s\S]*?<\/main>/,'');
    page=page.replace('<html lang="tr">','<html lang="tr" data-bibo-product="'+i+'">');
    const name=names[i];
    page=page.replace('<h2>'+name+'</h2>','<h1 class="bibo-product-title">'+name+'</h1>');
    const category=categories.find(c=>c.ids.includes(i));
    page=page.replace(/(<section class="guide-section bibo-about-product"><h3>Ürün hakkında<\/h3><p>[\s\S]*?<\/p>)(<\/section>)/,(_,start,end)=>'<section class="guide-section bibo-about-product"><h3>Ürün hakkında</h3><p>'+escape(descs[i])+'</p><p class="bibo-product-family">'+intent[i].label+'</p><p>'+intent[i].fit+'</p><p class="bibo-product-context"><a href="/'+category.slug+'">'+category.name+'</a> · <a href="/koku-rehberi">Koku seçme rehberi</a></p>'+end);
    page=page.replace(/\.product-info(\s*>\s*|\s+)h2/g,'.product-info$1:is(h2,h1.bibo-product-title)');
    page=page.replace(/href="#(collection|story|erkek|kadin|products)"/g,'href="/#$1"');
    // Direct product routes use normal links and keep the existing detail layout and colors.
    page=page.replace('class="bibo-page-transition is-active"','class="bibo-page-transition"');
    page=common(page);
    page=applyMeta(page,{...info[i],type:'product'});
    page=page.replace(/<\/html>$/,'<style id="bibo-seo-direct-product">html[data-bibo-product] .static-detail{display:block!important}html[data-bibo-product] .bibo-page-transition{display:none!important}html[data-bibo-product] .bibo-welcome{display:none!important}html[data-bibo-product] .bibo-product-title{line-height:normal}html[data-bibo-product] .guide-section.bibo-reveal{opacity:1!important;transform:none!important}</style></html>');
    page=page.replace(/<\/html>$/,contentCss+'</html>');
    if(!page.includes('<h1 class="bibo-product-title">'+name+'</h1>')||page.includes('<section class="static-detail" id="urun'+((i+1)%6)+'">'))throw Error('Incorrect product page: '+name);
    files['parfum/'+name.toLowerCase()+'.html']=optimizeProductImages(page,'product');
  }
  for(const c of categories){
    const url=origin+'/'+c.slug;
    const cards=c.ids.map(i=>cardMatches[i].replace('</a><p class="price">','</a><p class="bibo-card-family">'+intent[i].label+'<br>'+intent[i].notes+'</p><p class="price">')).join('');
    const main='<main class="bibo-seo-category"><section class="section" id="collection"><div class="bibo-seo-content">'+crumb(c.name)+'<h1>'+c.name+'</h1><p class="bibo-seo-lead">'+c.intro+'</p></div><div class="grid">'+cards+'</div><div class="bibo-seo-content"><div class="bibo-seo-prose"><h2>Hangi koku sana daha yakın?</h2><ul>'+c.ids.map(i=>'<li>'+productLink(i)+': '+intent[i].fit+'</li>').join('')+'</ul><p>Her üç parfüm de 50 ml Extrait de Parfum. Siparişlerde ücretsiz kargo uygulanır. Kokular arasında karar veremiyorsan kısa BİBO koku testini kullanabilirsin.</p>'+actions+'<p><a href="/'+categories.find(x=>x!==c).slug+'">'+categories.find(x=>x!==c).name+'</a> · <a href="/koku-rehberi">Koku rehberi</a></p></div></div></section></main>';
    files[c.slug+'.html']=optimizeProductImages(contentPage(c.key,main,{title:c.name+' | 50 ml Extrait de Parfum | BİBO',desc:c.desc,url,image:info[c.ids[0]].image,type:'website',schema:categorySchema(c,url)}),'category');
  }
  const articles=[
    {key:'rehber',path:guidePaths[0],title:'Parfüm nasıl seçilir? Koku rehberi',meta:'Parfüm nasıl seçilir? Koku aileleri ve günlük kullanım | BİBO',desc:'Günlük hayatta sevdiğin kokular, koku aileleri ve kullanım tercihlerine göre parfümünü seç. BİBO’nun altı kokusunu karşılaştır.',image:info[0].image,body:
      '<p class="bibo-seo-lead">Bir parfüm seçerken yalnızca ilk sıkıldığında nasıl koktuğuna değil, günlük hayatına ve sevdiğin koku karakterine de bak. Kendi imza kokunu bulmak için önce neyi sevdiğini anlamak iyi bir başlangıçtır.</p>'+
      '<h2>Günlük hayatından başla</h2><p>Taze limon, portakal veya temiz çiçek kokuları sana iyi geliyorsa ferah bir kompozisyonu keşfet. Şeftali ve ananas gibi meyveler daha ilgi çekici geliyorsa meyvemsi kokulara; kakao, vanilya ve sıcak baharatları seviyorsan daha sıcak karakterli kompozisyonlara yönel. Bu tercihler kesin bir kural değil, ilk seçim için bir yol göstericidir.</p>'+
      '<h2>Koku ailelerini ayırt et</h2><p>Ferah kokularda narenciye ve aromatik dokunuşlar; odunsu kokularda ağaç ve paçuli gibi notalar; çiçeksi kokularda yasemin ve portakal çiçeği gibi karakterler öne çıkabilir. Bir parfüm birden fazla aileyi bir arada taşıyabilir. Aileyi, kokunun nasıl geliştiğini anlatan kısa bir tarif olarak düşün.</p>'+
      '<h2>Altı BİBO kokusu arasında seçim</h2><p><a href="/erkek-parfum">Erkek koleksiyonu</a> ferah odunsu, sıcak aromatik ve meyvemsi üç farklı seçenek sunar.</p>'+compare([0,1,2])+
      '<p><a href="/kadin-parfum">Kadın koleksiyonu</a> beyaz çiçeklerin sıcaklığından aydınlık, miskli kompozisyonlara uzanır.</p>'+compare([3,4,5])+
      '<h2>Karar vermeden önce neye dikkat etmeli?</h2><p>Parfümü tercih ettiğin zaman ve ortamla birlikte düşün. İlk izlenim tek başına yeterli olmayabilir; <a href="/koku-rehberi/koku-piramidi-nedir">üst, orta ve alt notalar</a> kokunun zaman içindeki karakterini anlamanı sağlar. Mümkün olduğunda ürünü kendi teninde dene. Kişisel algı, cilt ve ortam farklılıkları nedeniyle aynı koku herkes üzerinde aynı şekilde hissedilmeyebilir.</p><p>Tüm BİBO koleksiyonu <a href="/koku-rehberi/extrait-de-parfum-nedir">Extrait de Parfum</a> formunda ve 50 ml. Koku testimiz sevdiğin gündelik kokuları, kullanım alışkanlıklarını ve kaçınmak istediğin özellikleri dikkate alarak bir öneri sunar.</p>'+actions},
    {key:'extrait',path:guidePaths[1],title:'Extrait de Parfum nedir?',meta:'Extrait de Parfum nedir? EDP ve EDT farkları | BİBO',desc:'Extrait de Parfum, Eau de Parfum ve Eau de Toilette arasındaki farkları öğren. Yoğunluk tek başına kalıcılığı belirlemez; koku karakterini keşfet.',image:info[1].image,body:
      '<p class="bibo-seo-lead">Extrait de Parfum, parfüm dünyasında genellikle daha yoğun bir koku konsantrasyonunu ifade eden bir sınıflandırmadır. Bir şişedeki mililitre, koku konsantrasyonundan farklı bir bilgidir.</p>'+
      '<h2>Extrait, Eau de Parfum ve Eau de Toilette arasındaki fark</h2><p>International Fragrance Association (IFRA), bu adların katı, dünya çapında sabit yüzdelerle tanımlanmadığını belirtir. Sektörde Eau de Toilette (EDT) çoğunlukla daha düşük konsantrasyon aralıklarında, Eau de Parfum (EDP) daha yoğun aralıklarda, Extrait ise genel olarak yüksek konsantrasyon aralıklarında kullanılır. Aralıklar örtüşebilir; ürünün formülü ve kompozisyonu kendi başına önemlidir.</p><p>Bu nedenle bir Extrait’i yalnızca konsantrasyon etiketiyle değerlendirmek yerine, nasıl bir koku karakteri aradığını ve hangi notaları sevdiğini düşün.</p>'+
      '<h2>Extrait de Parfum daha kalıcı mı?</h2><p>Konsantrasyon koku deneyimini etkileyen unsurlardan biridir, fakat tek başına herkes için aynı kalıcılık süresini garanti etmez. Formülün yapısı, uygulama miktarı, cilt ve ortam koşulları kişisel deneyimi değiştirebilir. Bu yüzden ölçülmemiş bir saat veya esans yüzdesi üzerinden ürün kıyaslaması yapmak doğru değildir.</p>'+
      '<h2>BİBO Extrait de Parfum koleksiyonu</h2><p>BİBO’nun altı parfümünün tamamı 50 ml Extrait de Parfum olarak sunulur. Konsantrasyon sınıflandırması aynı olsa da koku karakterleri farklıdır. '+productLink(0)+' ferah odunsu; '+productLink(1)+' sıcak aromatik; '+productLink(2)+' meyvemsi miskli; '+productLink(3)+' amber-çiçeksi; '+productLink(4)+' aromatik çiçeksi ve '+productLink(5)+' ferah çiçeksi bir profil sunar.</p>'+
      '<p>Hangi karakterin sana uygun olduğuna karar vermek için <a href="/koku-rehberi">parfüm seçme rehberimizi</a> inceleyebilir veya koku testini kullanabilirsin.</p><p><small>Kaynak: <a href="https://ifrafragrance.org/transparency-list/about-the-ifra-transparency-list" rel="noopener">IFRA – parfüm konsantrasyon sınıflandırmaları</a>.</small></p>'+actions},
    {key:'piramit',path:guidePaths[2],title:'Koku piramidi nedir?',meta:'Koku piramidi nedir? Üst, orta ve alt notalar | BİBO',desc:'Parfümde üst, orta ve alt notaların ne anlama geldiğini BİBO’nun gerçek koku piramitlerinden örneklerle öğren.',image:info[3].image,body:
      '<p class="bibo-seo-lead">Koku piramidi, bir parfümün ilk izleniminden tende gelişen karakterine kadar notalarını üç katmanda anlatan bir rehberdir. Kokunun bütününü anlamanı kolaylaştırır; her katman kesin bir süreyle sınırlı değildir.</p>'+
      '<h2>Üst notalar: ilk izlenim</h2><p>Parfüm ilk uygulandığında öne çıkan karakterlerdir. Örneğin '+productLink(0)+' bergamot, limon ve siyah frenk üzümü yaprağı akoruyla; '+productLink(4)+' neroli ve mandalinayla; '+productLink(5)+' ise bergamot, mandalina ve beyaz şeftaliyle açılır.</p>'+
      '<h2>Orta notalar: kokunun kalbi</h2><p>Koku geliştikçe kompozisyonun ana karakterini tanımaya başlarsın. '+productLink(3)+' için Sambac yasemini ve sümbülteber, '+productLink(0)+' için ananas, pembe biber ve yasemin, '+productLink(4)+' için Fransız lavantası, Fas portakal çiçeği ve Sambac yasemini orta notalarda yer alır.</p>'+
      '<h2>Alt notalar: kokunun derinliği</h2><p>Alt notalar kokunun kalan karakterini tarif eder. '+productLink(1)+' benzoin, '+productLink(3)+' kavrulmuş tonka fasulyesi ve kakao, '+productLink(2)+' heliotrop, sandal ağacı, vanilya, paçuli ve misk ile tamamlanır.</p>'+
      '<h2>Nota listesi ile içindekiler aynı şey mi?</h2><p>Hayır. Koku notaları, algılanan koku karakterini anlatır. Ürünün içerik listesi (INCI) ise ürün içeriğine ilişkin ayrı bir bilgidir. BİBO ürün sayfalarında koku piramidiyle içerik ve güvenlik bilgilerini ayrı bölümlerde görebilirsin.</p>'+
      '<h2>Koku piramidiyle nasıl seçim yapılır?</h2><p>Sadece ilk sevdiğin notaya değil, orta ve alt notaların oluşturduğu bütüne de bak. Ferah bir açılış istiyorsan '+productLink(5)+' veya '+productLink(0)+'; daha sıcak bir kompozisyon istiyorsan '+productLink(3)+' ya da '+productLink(1)+' profillerini araştır. Kişisel tercihler için <a href="/koku-rehberi">koku rehberi</a> ve koku testi de yardımcı olabilir.</p>'+actions}
  ];
  for(const article of articles){
    const url=origin+article.path;
    const main='<main class="bibo-seo-content"><article class="bibo-seo-prose">'+crumb(article.title,article.path!==guidePaths[0])+'<h1>'+article.title+'</h1>'+article.body+'<h2>Diğer koku rehberleri</h2><div class="bibo-seo-choices">'+articles.filter(a=>a!==article).map(a=>'<a class="bibo-seo-action secondary" href="'+a.path+'">'+a.title+'</a>').join('')+'</div></article></main>';
    const schema={'@context':'https://schema.org','@type':'Article',headline:article.title,description:article.desc,image:[article.image],url,mainEntityOfPage:{'@type':'WebPage','@id':url},inLanguage:'tr-TR',author:{'@type':'Organization',name:'BİBO Parfüm Evi'},publisher:{'@type':'Organization',name:'BİBO Parfüm',logo:{'@type':'ImageObject',url:origin+'/assets/bibo-logo.webp'}}};
    files[article.path.slice(1)+'.html']=optimizeProductImages(contentPage(article.key,main,{title:article.meta,desc:article.desc,url,image:article.image,type:'article',schema}),'guide');
  }

  const supportPage=require('./support-page.cjs');
  const contact=supportPage.contactContent(origin,indexing,support);
  contact.main=contact.main.replace('<div class="bibo-support-discover">',paymentReadiness.companyBlock()+'<div class="bibo-support-discover">');
  files['iletisim.html']=optimizeProductImages(contentPage('iletisim',contact.main,contact.metadata),'guide');
  const faqPage=require('./faq-page.cjs');
  const faq=faqPage.createFAQ(origin);
  files['sss.html']=optimizeProductImages(contentPage('sss',faq.main,faq.metadata),'guide');
  for(const page of paymentReadiness.pages(origin,indexing))files[page.slug+'.html']=optimizeProductImages(contentPage(page.slug,page.main,page.metadata),'guide');

  // V48: Google verification and analytics are explicitly live-only.
  const isLive=indexing===true&&origin==='https://www.biboparfum.com';
  const gaId=isLive&&measurement.enabled===true&&/^G-[A-Z0-9]{6,20}$/.test(measurement.id||'')?measurement.id:'';
  const gscToken=isLive&&/^[A-Za-z0-9_-]{10,256}$/.test(measurement.verification||'')?measurement.verification:'';
  const consentButton='<button class="bibo-consent-settings" type="button" onclick="biboMeasure.open()">Çerez tercihleri</button>';
  function addMeasurement(html,path){
    const productIndex=urls.indexOf('/'+path.replace(/\.html$/,''));
    const category=categories.find(c=>path===c.slug+'.html');
    const cfg={enabled:!!gaId,id:gaId,items:products.map((p,i)=>({item_id:'bibo-'+p.name.toLowerCase(),item_name:p.name,item_brand:'BİBO',item_category:p.cat,price:Number(info[i].price)})),productIndex:productIndex<0?null:productIndex,categoryIds:category?category.ids:[],categoryName:category?category.name:''};
    const script='<script id="bibo-measurement-v48">('+"function(config){\n  \"use strict\";\n  const live=config.enabled===true&&location.origin===\"https://www.biboparfum.com\"&&/^G-[A-Z0-9]{6,20}$/.test(config.id);\n  const key=\"bibo-analytics-consent-v1\";\n  const denied={analytics_storage:\"denied\",ad_storage:\"denied\",ad_user_data:\"denied\",ad_personalization:\"denied\"};\n  let consent=\"unset\",loaded=false,initialSent=false;\n  try{const pref=localStorage.getItem(key);if(pref===\"granted\"||pref===\"denied\")consent=pref}catch{}\n  function referrer(){try{return document.referrer?new URL(document.referrer).origin:\"\"}catch{return \"\"}}\n  const pageData=()=>({page_location:location.origin+location.pathname,page_title:document.title,page_referrer:referrer()});\n  function tag(){window.dataLayer.push(arguments)}\n  function canSend(){return live&&loaded&&consent===\"granted\"}\n  function emit(name,params={}){if(canSend())window.gtag(\"event\",name,{...params,...pageData()})}\n  function item(index,qty=1){\n    const p=config.items[Number(index)],q=Number(qty);\n    if(!p||!Number.isInteger(q)||q<=0||q>10000)return null;\n    return {...p,quantity:q}\n  }\n  function cartItems(basket){return Object.keys(basket||{}).map(k=>item(k,basket[k])).filter(Boolean)}\n  function commerce(name,items,extra={}){if(items.length)emit(name,{currency:\"TRY\",value:items.reduce((total,p)=>total+p.price*p.quantity,0),items,...extra})}\n  function firstEvents(){\n    if(initialSent||!canSend())return;\n    initialSent=true;emit(\"page_view\");\n    if(config.productIndex!==null)commerce(\"view_item\",[item(config.productIndex)].filter(Boolean));\n    else if(config.categoryIds.length)commerce(\"view_item_list\",config.categoryIds.map(i=>item(i)).filter(Boolean),{item_list_name:config.categoryName})\n  }\n  function activate(){\n    if(!live||consent!==\"granted\")return;\n    window[\"ga-disable-\"+config.id]=false;\n    if(!loaded){\n      window.dataLayer=window.dataLayer||[];\n      window.gtag=window.gtag||tag;\n      window.gtag(\"consent\",\"default\",denied);\n      window.gtag(\"consent\",\"update\",{...denied,analytics_storage:\"granted\"});\n      window.gtag(\"js\",new Date());\n      window.gtag(\"config\",config.id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,...pageData()});\n      const script=document.createElement(\"script\");\n      script.async=true;script.id=\"bibo-ga4\";script.src=\"https://www.googletagmanager.com/gtag/js?id=\"+encodeURIComponent(config.id);\n      document.head.appendChild(script);\n      loaded=true;\n    }else window.gtag(\"consent\",\"update\",{...denied,analytics_storage:\"granted\"});\n    firstEvents()\n  }\n  function removeAnalyticsCookies(){\n    try{for(const v of document.cookie.split(\";\")){const name=v.split(\"=\")[0].trim();if(name===\"_ga\"||/^_ga_[A-Z0-9]+$/.test(name)){\n      document.cookie=name+\"=; Max-Age=0; path=/\";\n      document.cookie=name+\"=; Max-Age=0; path=/; domain=.biboparfum.com\";\n    }}}catch{}\n  }\n  function save(value){\n    consent=value;try{localStorage.setItem(key,value)}catch{}\n    if(value===\"granted\")activate();\n    else if(live){window[\"ga-disable-\"+config.id]=true;if(loaded){window.gtag(\"consent\",\"update\",denied);removeAnalyticsCookies()}}\n    const panel=document.getElementById(\"bibo-consent-panel\");if(panel)panel.hidden=true;\n    updateStatus()\n  }\n  function updateStatus(){const el=document.getElementById(\"bibo-consent-status\");if(el)el.textContent=consent===\"granted\"?\"Analitik tercihi: izin verildi.\":consent===\"denied\"?\"Analitik tercihi: kapalı.\":\"Analitik tercihi henüz belirlenmedi.\"}\n  function open(){const panel=document.getElementById(\"bibo-consent-panel\");if(panel){panel.hidden=false;updateStatus();document.getElementById(\"bibo-consent-title\")?.focus({preventScroll:true})}}\n  window.biboMeasure={cartDelta:(i,delta)=>{const p=item(i,Math.abs(Number(delta)));if(p&&Number(delta)!==0)commerce(Number(delta)>0?\"add_to_cart\":\"remove_from_cart\",[p])},cartView:b=>commerce(\"view_cart\",cartItems(b)),checkout:b=>commerce(\"begin_checkout\",cartItems(b)),quizStart:()=>emit(\"bibo_quiz_start\"),quizComplete:()=>emit(\"bibo_quiz_complete\"),open};\n  function init(){\n    const panel=document.getElementById(\"bibo-consent-panel\");if(!panel)return;\n    panel.querySelector(\"[data-bibo-consent=yes]\").addEventListener(\"click\",()=>save(\"granted\"));\n    panel.querySelector(\"[data-bibo-consent=no]\").addEventListener(\"click\",()=>save(\"denied\"));\n    panel.querySelector(\"[data-bibo-consent=close]\").addEventListener(\"click\",()=>{panel.hidden=true});\n    updateStatus();\n    if(live&&consent===\"granted\")activate();\n    else if(live&&consent===\"unset\")panel.hidden=false;\n  }\n  if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",init,{once:true});else init()\n}"+')('+JSON.stringify(cfg).replace(/</g,'\\u003c')+');</script>';
    html=html.replace('<script id="bibo-seo-route">',script+'<script id="bibo-seo-route">');
    if(gscToken)html=html.replace('<meta charset="utf-8"/>','<meta charset="utf-8"/><meta name="google-site-verification" content="'+escape(gscToken)+'">');
    html=html.replace('<div class="bibo-menu-foot">','<div class="bibo-menu-foot">'+consentButton.replace('biboMeasure.open()','biboMenuClose();biboMeasure.open()'));
    html=html.replace('<p>BİBO · Görünmez, Unutulmaz.</p></footer>','<p>'+consentButton+'</p><p>BİBO · Görünmez, Unutulmaz.</p></footer>');
    if(productIndex>=0)html=html.replace('<p><a href="/#collection">Koleksiyona dön</a></p>','<p><a href="/#collection">Koleksiyona dön</a> · '+consentButton+'</p>');
    // Only allowlisted product, cart and anonymous quiz events; no text fields or quiz answers.
    html=html.replace('function add(i){basket[i]=(basket[i]||0)+1;update();','function add(i){basket[i]=(basket[i]||0)+1;update();window.biboMeasure.cartDelta(i,1);');
    html=html.replace('function change(i,d){basket[i]=(basket[i]||0)+d;if(basket[i]<=0)delete basket[i];update();cartOpen()}','function change(i,d){const before=Number(basket[i]||0);basket[i]=(basket[i]||0)+d;if(basket[i]<=0)delete basket[i];update();window.biboMeasure.cartDelta(i,Number(basket[i]||0)-before);cartOpen()}');
    html=html.replace('function cartOpen(productIndex){modal.classList.remove','function cartOpen(productIndex){if(!modal.open||!content.querySelector(".bibo-cart"))window.biboMeasure.cartView(basket);modal.classList.remove');
    html=html.replace('function guestCheckout(){content.innerHTML=','function guestCheckout(){window.biboMeasure.checkout(basket);content.innerHTML=');
    html=html.replace('window.biboOpenQuiz=()=>{if(!quizEl()','window.biboOpenQuiz=()=>{window.biboMeasure.quizStart();if(!quizEl()');
    html=html.replace('function renderResult(){const ranked=','function renderResult(){window.biboMeasure.quizComplete();const ranked=');
    const panel='<aside id="bibo-consent-panel" class="bibo-consent-panel" aria-labelledby="bibo-consent-title" hidden><button type="button" class="bibo-consent-close" data-bibo-consent="close" aria-label="Tercih panelini kapat">×</button><h2 id="bibo-consent-title" tabindex="-1">Çerez tercihleri</h2><p>Zorunlu depolama sepet ve site işlevleri için kullanılır. İzin verirseniz Google Analytics ile ziyaretleri ve ürün etkileşimlerini ölçebiliriz. Reklam amaçlı ölçümü etkinleştirmiyoruz.</p>'+(!gaId?'<p class="bibo-consent-note">Google Analytics şu anda etkin değil; Google’a analiz verisi gönderilmez.</p>':'')+'<p class="bibo-consent-status" id="bibo-consent-status" aria-live="polite"></p><div class="bibo-consent-actions"><button type="button" data-bibo-consent="no">Yalnızca zorunlu</button><button type="button" data-bibo-consent="yes">Analitiğe izin ver</button></div></aside>';
    const styles='<style id="bibo-consent-style-v48">.bibo-consent-panel[hidden]{display:none!important}.bibo-consent-panel{position:fixed;z-index:190;bottom:max(14px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(calc(100% - 28px),540px);max-height:calc(100dvh - 28px);overflow:auto;background:#f3efe7;color:#2e2720;border:1px solid #ae9879;border-radius:10px;padding:20px 22px 18px;box-shadow:0 10px 40px #30271d35;font-family:system-ui,sans-serif}.bibo-consent-panel h2{font:400 24px/1.15 Georgia,serif;margin:0 32px 12px 0;color:#30271d}.bibo-consent-panel p{font-size:14px;line-height:1.55;margin:8px 0;color:#443d32}.bibo-consent-panel .bibo-consent-note{font-size:13px;color:#675841}.bibo-consent-status{font-weight:600}.bibo-consent-close{position:absolute;right:10px;top:8px;min-height:44px;min-width:44px;background:transparent;border:0;font-size:25px;color:inherit}.bibo-consent-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.bibo-consent-actions button{background:#3b3026;color:#fffaf1;border:1px solid #3b3026;border-radius:5px;font:600 14px/1.2 system-ui,sans-serif;min-height:46px;padding:10px 7px}.bibo-consent-settings{background:none;border:0;text-decoration:underline;text-underline-offset:3px;color:inherit;font:inherit;min-height:44px;cursor:pointer}.bibo-menu-foot .bibo-consent-settings{color:inherit;display:block;text-align:left}@media(max-width:360px){.bibo-consent-actions{grid-template-columns:1fr}.bibo-consent-panel{padding:16px}}</style>';
    return html.replace(/<\/html>$/,panel+styles+'</html>');
  }

  const polish=require('./storefront-polish.cjs');
  const checkout=require('./checkout-preview.cjs');
  for(const path of Object.keys(files))if(path.endsWith('.html'))files[path]=paymentReadiness.decorate(faqPage.decorate(supportPage.decorate(checkout(polish(addMeasurement(files[path],path)),info.map(item=>Number(item.price))),path),path),path);
  // V71: one curated partner per fragrance, preview only. Nothing is added
  // automatically; the customer can inspect or explicitly add the companion.
  if(support.preview&&!indexing){
    const companion={
      REGALE:{name:"PERLA",why:"Özenli gündüzler ve şık buluşmalar için aromatik-çiçeksi bir eşlikçi."},
      PERLA:{name:"REGALE",why:"Özenli gündüzler ve şık buluşmalar için ferah-odunsu bir eşlikçi."},
      POTERE:{name:"AUREA",why:"Özel akşamların sıcak ve etkileyici havasına amber-çiçeksi bir eşlikçi."},
      AUREA:{name:"POTERE",why:"Özel akşamların sıcak havasına aromatik ve tonkalı bir eşlikçi."},
      ETERNO:{name:"FIORE",why:"Canlı gündüzlere aydınlık, meyvemsi-çiçeksi bir dokunuş."},
      FIORE:{name:"ETERNO",why:"Gündelik buluşmalara canlı meyveler ve miskli bir karakter."}
    };
    const thumb=(i)=>{
      const filename=products[i].img.split('/').pop(),spec=responsive?.[filename],v=spec?.variants?.[0];
      return v?'/assets/responsive/'+v.name:'/'+products[i].img.replace(/^\//,'');
    };
    const priceText=i=>Number(info[i].price).toLocaleString('tr-TR')+' TL';
    const pairedMarkup=(i,cart=false)=>{
      const entry=companion[names[i]],j=names.indexOf(entry?.name);
      if(j<0||j===i)throw Error('V71: invalid companion for '+names[i]);
      const img='<img class="bibo-pair-image" src="'+escape(thumb(j))+'" alt="" width="104" height="114" loading="lazy" decoding="async">';
      const link='<a class="bibo-pair-link" href="'+urls[j]+'">'+(cart?'İncele':'Kokuyu keşfet')+' <span aria-hidden="true">→</span></a>';
      const button=cart?'<button type="button" class="bibo-pair-add" onclick="add('+j+');cartOpen()">Sepete ekle</button>':'';
      return '<aside class="bibo-pair '+(cart?'bibo-pair-cart':'bibo-pair-product')+'" aria-label="'+(cart?'Sepetinize eşlik eden öneri':'Birlikte keşfet')+'"><h3>'+(cart?'Sepetinize eşlik edebilir':'Birlikte keşfet')+'</h3><div class="bibo-pair-body">'+img+'<div class="bibo-pair-copy"><h4>'+escape(names[j])+'</h4><p class="bibo-pair-family">'+escape(intent[j].label)+' · Extrait de Parfum</p><p>'+escape(entry.why)+'</p><strong class="bibo-pair-price">'+escape(priceText(j))+'</strong><div class="bibo-pair-actions">'+link+button+'</div></div></div></aside>';
    };
    const crossCss='<style id="bibo-cross-v71">'+`
      .bibo-pair{box-sizing:border-box;max-width:100%;margin:24px 0;padding:18px;border:1px solid #7a66533b;border-radius:7px;background:#fff9f1b8;color:#30291f}
      .bibo-pair h3{font-size:clamp(20px,3vw,25px)!important;margin:0 0 14px!important;line-height:1.2!important;letter-spacing:normal!important}
      .bibo-pair-body{display:grid;grid-template-columns:minmax(82px,116px) minmax(0,1fr);align-items:center;gap:16px}
      .bibo-pair .bibo-pair-image{display:block;width:100%!important;height:auto!important;max-height:142px!important;object-fit:contain;mix-blend-mode:normal!important;filter:none!important;position:static!important;margin:0!important}
      .bibo-pair-copy{min-width:0;display:grid;gap:6px}
      .bibo-pair-copy h4{font-family:Georgia,serif;font-size:24px;font-weight:500;line-height:1.15;margin:0!important;color:#30291f}
      .bibo-pair .bibo-pair-copy p{font-size:14px!important;line-height:1.5!important;margin:0!important;color:#554b3d;overflow-wrap:break-word}
      .bibo-pair .bibo-pair-family{font-weight:600}
      .bibo-pair-price{font-size:16px;font-weight:700;color:#30291f}
      .bibo-pair-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:2px}
      .bibo-pair .bibo-pair-link,.bibo-pair .bibo-pair-add{display:inline-flex!important;align-items:center;justify-content:center;min-height:44px!important;min-width:44px;padding:8px 12px;border-radius:4px;border:1px solid #735c3c;box-sizing:border-box;font-size:13px!important;font-weight:650!important;line-height:1.3!important;text-decoration:none!important;color:#493722!important;background:transparent!important;cursor:pointer}
      .bibo-pair .bibo-pair-add{background:#493722!important;color:#fff8e8!important}
      .bibo-pair .bibo-pair-link:focus-visible,.bibo-pair .bibo-pair-add:focus-visible{outline:2px solid #735c3c;outline-offset:3px}
      #modal .bibo-pair-cart{margin:16px 0 0;padding:14px;background:#fff8edb8;border-color:#7a66534d}
      #modal .bibo-pair-cart .bibo-pair-body{grid-template-columns:minmax(72px,95px) minmax(0,1fr);gap:12px}
      #modal .bibo-pair-cart h3{font-size:18px!important;margin-bottom:10px!important}
      #modal .bibo-pair-cart h4{font-size:21px}
      @media(max-width:650px){.bibo-pair{padding:13px;margin:18px 0}.bibo-pair-body{grid-template-columns:minmax(72px,94px) minmax(0,1fr);gap:11px}.bibo-pair-copy h4{font-size:22px}.bibo-pair .bibo-pair-copy p{font-size:14px!important}.bibo-pair .bibo-pair-link,.bibo-pair .bibo-pair-add{padding:8px 10px}.bibo-pair-actions{gap:6px}}
      @media(prefers-reduced-motion:reduce){.bibo-pair *{animation:none!important;transition:none!important}}
    `+'</style>';
    const cartCards=names.map((_,i)=>pairedMarkup(i,true));
    // Precompute safe markup once and insert only after the existing cart's
    // checkout controls. One distinct item gets one suggestion; multiple
    // items get none, including immediately after the companion is added.
    const runtimeStart="function checkoutRuntime(prices){\n  'use strict';";
    const runtimeEnd='<small>Üyelik zorunlu değildir.</small></div></div></div></div>';
    for(const path of Object.keys(files)){
      if(!path.endsWith('.html'))continue;
      let h=files[path];
      if(!h.includes(runtimeStart))continue;
      if(!h.includes(runtimeEnd))throw Error('V71 cart insertion anchor changed '+path);
      const runtimeDefinition=runtimeStart+'\n  const biboPairCards='+JSON.stringify(cartCards).replace(/</g,'\\u003c')+';\n  function biboPairCart(list){return Array.isArray(list)&&list.length===1&&/^[0-5]$/.test(String(list[0]))?biboPairCards[Number(list[0])]:"";}';
      h=h.replace(runtimeStart,()=>runtimeDefinition).replace(runtimeEnd,()=>'<small>Üyelik zorunlu değildir.</small></div></div></div>\'+biboPairCart(list)+\'</div>');
      h=h.replace(/<\/html>$/,crossCss+'</html>');
      files[path]=h;
    }
    for(let i=0;i<names.length;i++){
      const path='parfum/'+names[i].toLowerCase()+'.html',h=files[path],anchor=/<section class="guide-section bibo-about-product">[\s\S]*?<\/section>/;
      if(!anchor.test(h))throw Error('V71 missing product info '+names[i]);
      files[path]=h.replace(anchor,section=>section+pairedMarkup(i,false));
    }
  }
  // V72: one optional gift note, ephemeral and test-only.
  if(support.preview&&!indexing){const giftPreview=require('./gift-preview.cjs');for(const path of Object.keys(files))if(path.endsWith('.html'))files[path]=giftPreview(files[path],path);}
  // V78: second-order loyalty demo; no real authentication or payment.
  if(support.preview&&!indexing){const loyaltyPreview=require('./loyalty-preview.cjs');for(const path of Object.keys(files))if(path.endsWith('.html'))files[path]=loyaltyPreview(files[path],path);}
  files['robots.txt']=indexing?'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n';
  files['sitemap.xml']='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[origin+'/',...info.map(x=>x.url),...categories.map(c=>origin+'/'+c.slug),...guidePaths.map(p=>origin+p),origin+'/iletisim',origin+'/sss',...paymentReadiness.paths.map(p=>origin+p)].map(u=>'  <url><loc>'+escape(u)+'</loc></url>').join('\n')+'\n</urlset>\n';
  // V49: machine-readable draft only on non-indexable preview builds; never a submitted feed.
  if(!indexing){
    const catalog=require('./merchant-catalog.cjs').prepareMerchantCatalog(products,info,origin);
    files['merchant-catalog-preview.json']=JSON.stringify(catalog,null,2)+'\n';
  }
  const storefront=require('./content-audit.cjs')(require('./performance-pass.cjs')(files));
  // V64: isolated non-indexable test booklet library; not linked or generated in production.
  if(support.preview&&!indexing)require('./portrait-booklets.cjs')(storefront,{source,products,sections,responsive});
  // V76: customer feedback and real-review preview, isolated from live.
  if(support.preview&&!indexing)require('./feedback-preview.cjs')(storefront,{products});
  // V79: compact, scrollable mobile drawer footer and frame-free original mark.
  if(support.preview&&!indexing){
    const menuCss=String.raw`
#biboMenuPanel{box-sizing:border-box!important;min-height:0;overscroll-behavior:contain;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch}
#biboMenuPanel.is-open{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0}
#biboMenuPanel .bibo-menu-head{flex:0 0 auto;min-width:0;padding:0 0 14px!important}
#biboMenuPanel .bibo-menu-logo{position:relative;display:block;flex:0 0 auto;width:88px!important;height:88px!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;isolation:auto}
#biboMenuPanel .bibo-menu-logo img{display:block;width:100%!important;height:100%!important;object-fit:contain;background:transparent!important;border:0!important;box-shadow:none!important;mix-blend-mode:screen!important;filter:none!important}
@supports (mask-mode:luminance) and (mask-image:url("/assets/bibo-logo.webp")){
 #biboMenuPanel .bibo-menu-logo img{opacity:0!important}
 #biboMenuPanel .bibo-menu-logo::before,#biboMenuPanel .bibo-menu-logo::after{content:"";position:absolute;inset:0;pointer-events:none;mask-image:url("/assets/bibo-logo.webp");mask-mode:luminance;mask-size:contain;mask-position:center;mask-repeat:no-repeat}
 #biboMenuPanel .bibo-menu-logo::before{background:#e0b45e}
 #biboMenuPanel .bibo-menu-logo::after{background:linear-gradient(135deg,#e5b863 0%,#ffe3a2 29%,#d6a652 55%,#ffe5a9 75%,#c68f3d 100%)}
}
#biboMenuPanel .bibo-menu-links{flex:0 0 auto;align-self:stretch!important;margin:0!important;min-width:0;width:100%!important}
#biboMenuPanel .bibo-menu-foot{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:flex-start!important;justify-content:flex-start!important;flex:0 0 auto;gap:5px!important;width:100%;min-width:0;margin-top:auto!important;padding:18px 0 0!important;text-align:left;font-size:12px!important}
#biboMenuPanel .bibo-menu-foot .bibo-menu-slogan{font-weight:650;font-size:12px!important;line-height:1.45!important;letter-spacing:.085em;color:#e0c9a9;overflow-wrap:anywhere}
#biboMenuPanel .bibo-menu-foot .bibo-menu-descriptor{font-size:11px!important;line-height:1.45!important;letter-spacing:.075em;color:#cbb89e;overflow-wrap:anywhere}
#biboMenuPanel .bibo-menu-foot .bibo-consent-settings{display:inline-flex!important;align-items:center;align-self:flex-start;justify-content:flex-start;min-height:44px!important;line-height:1.4!important;padding:0!important;margin:0!important;background:none!important;border:0!important;text-decoration:underline;text-underline-offset:4px;color:#e0c9a9!important;font-size:12px!important;font-weight:500;text-transform:none!important;letter-spacing:0!important;white-space:normal}
@media(max-width:650px){
 #biboMenuPanel{top:0!important;bottom:auto!important;height:100vh!important;height:100dvh!important;max-height:100dvh!important;padding:14px 22px calc(12px + env(safe-area-inset-bottom,0px))!important}
 #biboMenuPanel .bibo-menu-logo{width:76px!important;height:76px!important}
 #biboMenuPanel .bibo-menu-head{padding-bottom:10px!important}
 #biboMenuPanel .bibo-menu-links button{min-height:50px!important;padding:12px 0!important}
 #biboMenuPanel .bibo-menu-links button span{font-size:clamp(21px,5.8vw,26px)!important;line-height:1.2!important;overflow-wrap:anywhere}
 #biboMenuPanel .bibo-menu-foot{padding-top:14px!important;gap:4px!important}
}
@media(max-width:360px){#biboMenuPanel{padding-left:18px!important;padding-right:18px!important}#biboMenuPanel .bibo-menu-links button{padding:10px 0!important}}
`;
    const oldFoot='<div class="bibo-menu-foot"><button class="bibo-consent-settings" type="button" onclick="biboMenuClose();biboMeasure.open()">Çerez tercihleri</button><span>Görünmez. Unutulmaz.</span><span>Extrait de Parfum · 50 ml</span></div>';
    const newFoot='<div class="bibo-menu-foot"><span class="bibo-menu-slogan">Görünmez, Unutulmaz.</span><span class="bibo-menu-descriptor">Extrait de Parfum · 50 ml</span><button class="bibo-consent-settings" type="button" onclick="biboMenuClose();biboMeasure.open()">Çerez tercihleri</button></div>';
    const oldLogo='<span class="bibo-menu-logo"><img src="/assets/bibo-logo.webp" alt="BİBO"></span>';
    const newLogo='<span class="bibo-menu-logo" role="img" aria-label="BİBO"><img src="/assets/bibo-logo.webp" alt=""></span>';
    for(const path of Object.keys(storefront)){
      if(!path.endsWith('.html')||!storefront[path].includes('id="biboMenuPanel"'))continue;
      const html=storefront[path];
      if(!html.includes(oldFoot)||!html.includes(oldLogo))throw Error('V79 menu anchor changed: '+path);
      storefront[path]=html.replace(oldFoot,()=>newFoot).replace(oldLogo,()=>newLogo).replace(/<\/html>$/,'<style id="bibo-menu-v79">'+menuCss+'</style></html>');
    }
  }
  // V80: reclaim vertical space on phones without shrinking text or touch targets.
  if(support.preview&&!indexing){
    const compactMobile=String.raw`
@media(max-width:650px){
 .bibo-site-header{box-sizing:border-box!important;min-height:78px!important;height:auto!important;padding:4px 4%!important;grid-template-columns:minmax(0,1fr) 80px minmax(0,1fr)!important;gap:4px!important}
 .bibo-site-header .bibo-brand-logo{width:80px!important;height:70px!important;align-self:center!important;justify-self:center!important}
 .bibo-site-header .bibo-brand-logo img{width:70px!important;height:70px!important}
 .bibo-site-header .bibo-menu-trigger,.bibo-site-header .bibo-cart-trigger{min-height:44px!important}
 body.bibo-home-view #biboWelcome .bibo-welcome-body{padding:18px 19px 22px!important;gap:3px!important;min-height:0!important;height:auto!important}
 body.bibo-home-view #biboWelcome .bibo-welcome-copy{margin:0!important;min-width:0}
 body.bibo-home-view #biboWelcome .bibo-welcome-copy h1{margin:10px 0 12px!important}
 body.bibo-home-view #biboWelcome .bibo-welcome-copy>p{margin:0 0 12px!important;line-height:1.55!important}
 body.bibo-home-view #biboWelcome .bibo-welcome-actions{margin:0!important}
 body.bibo-home-view #biboWelcome .bibo-welcome-actions button{min-height:48px!important}
 body.bibo-home-view #biboWelcome .bibo-cover-products{height:clamp(225px,73vw,350px)!important;min-height:0!important;margin:0!important}
}
@media(max-width:360px){
 .bibo-site-header{min-height:74px!important;grid-template-columns:minmax(0,1fr) 74px minmax(0,1fr)!important}
 .bibo-site-header .bibo-brand-logo{width:74px!important;height:66px!important}
 .bibo-site-header .bibo-brand-logo img{width:66px!important;height:66px!important}
 body.bibo-home-view #biboWelcome .bibo-welcome-body{padding:16px 17px 20px!important}
}
`;
    for(const path of Object.keys(storefront)){
      if(path.endsWith('.html')&&typeof storefront[path]==='string'&&storefront[path].includes('class="bibo-site-header"'))storefront[path]=storefront[path].replace(/<\/html>$/,'<style id="bibo-mobile-compact-v80">'+compactMobile+'</style></html>');
    }
  }
  // V81: personal fragrance collection — account design preview only.
  if(support.preview&&!indexing)require('./collection-preview.cjs')(storefront,{products,responsive});
  // V82: regional, separately priced fragrance visit request; test preview only.
  if(support.preview&&!indexing)require('./visit-preview.cjs')(storefront,{origin,support});
  // V85: two separately priced discovery set SKUs, canonical six perfumes unchanged.
  if(support.preview&&!indexing)require('./discovery-preview.cjs')(storefront,{origin});
  return storefront;
}
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path');
 const preview='https://bibo-parfum-test-git-bibo-tasarim-v1-bilkay-60-2616.vercel.app';
 const live='https://www.biboparfum.com';
 const explicitOrigin=process.env.BIBO_PUBLIC_ORIGIN;
 const indexing=process.env.BIBO_ENABLE_INDEXING==='1'&&process.env.VERCEL_ENV==='production'&&explicitOrigin===live;
 const origin=indexing?live:(process.env.VERCEL_URL?'https://'+process.env.VERCEL_URL:preview);
 const source=fs.readFileSync('index.html','utf8');
 const responsive=JSON.parse(fs.readFileSync('bibo-responsive-v47.json','utf8'));
 const measurement={enabled:process.env.BIBO_ENABLE_ANALYTICS==='1',id:process.env.BIBO_GA4_MEASUREMENT_ID||'',verification:process.env.BIBO_GSC_VERIFICATION||''};
 const support={preview:process.env.VERCEL_ENV==='preview'&&process.env.VERCEL_GIT_COMMIT_REF==='bibo-tasarim-v1',testWhatsapp:process.env.BIBO_TEST_WHATSAPP_NUMBER||''};
 const files=generateBiboSEO(source,origin,indexing,responsive,measurement,support);
 for(const [name,content] of Object.entries(files)){const target=path.join('dist',name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content)}
 console.log('BİBO SEO: '+Object.keys(files).length+' files, indexing '+(indexing?'enabled':'DISABLED'));
}
module.exports=generateBiboSEO;
