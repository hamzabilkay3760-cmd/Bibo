function generateBiboSEO(source, origin, indexing=false){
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
  const descs=sections.map((part,i)=>{
    const p=part.match(/<section class="guide-section bibo-about-product"><h3>Ürün hakkında<\/h3><p>([\s\S]*?)<\/p>/);
    if(!p)throw Error('Description missing: '+names[i]);
    return textOnly(p[1]);
  });
  const brandschema={'@type':'Brand',name:'BİBO'};
  const mainDesc='BİBO Parfüm Evi’nin altı imza kokusunu keşfet. Kadın ve erkek Extrait de Parfum koleksiyonu, 50 ml parfümler ve kişisel koku testi.';
  const typeLabel=p=>p.cat+' Parfümü';
  const info=products.map((p,i)=>{
    const title='BİBO '+p.name+' '+typeLabel(p)+' 50 ml | Extrait de Parfum';
    const desc=descs[i];
    const url=origin+urls[i];
    const image=origin+'/'+p.img;
    const price=sections[i].match(/<div class="product-buy"><strong>([^<]+)<\/strong>/)?.[1].replace(/[^\d,]/g,'').replace(',','.');
    if(!price||!Number.isFinite(Number(price)))throw Error('Price missing: '+p.name);
    return {title,desc,url,image,price,schema:{'@context':'https://schema.org','@type':'Product','@id':url+'#product',name:'BİBO '+p.name+' Extrait de Parfum 50 ml',description:desc,image:[image],url,brand:brandschema,category:typeLabel(p),additionalProperty:[{'@type':'PropertyValue',name:'Parfüm türü',value:'Extrait de Parfum'},{'@type':'PropertyValue',name:'Hacim',value:'50 ml'}],offers:{'@type':'Offer',url,price,priceCurrency:'TRY'}}};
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
    const boot='<script id="bibo-seo-route">window.biboProductPaths='+paths+';window.biboProductPage=document.documentElement.hasAttribute("data-bibo-product");if(!window.biboProductPage){const old=location.hash.match(/^#urun([0-5])$/);if(old)location.replace(window.biboProductPaths[Number(old[1])])}</script>';
    html=html.replace(/(<html lang="tr"(?: data-bibo-product="\d+")?>)/,'$1'+boot);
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
  const homeTitle='BİBO Parfüm | Kadın & Erkek Extrait de Parfum 50 ml';
  let home=source.slice(0,detailsStart)+source.slice(detailsEnd);
  home=common(home);
  home=applyMeta(home,{title:homeTitle,desc:mainDesc,url:origin+'/',image:info[0].image,type:'website',schema:homeSchema});
  // The home heading describes the brand; product slide headings are subordinate.
  home=home.replace(/<h1>(REGALE|POTERE|ETERNO|AUREA|PERLA|FIORE)<\/h1>/g,'<h2 class="bibo-slide-heading">$1</h2>');
  home=home.replace(/(#hero[0-5]|\.hero-slide|\.hero) h1/g,'$1 :is(h1,h2.bibo-slide-heading)');
  home=home.replace(/<\/html>$/,'<style>.hero .bibo-slide-heading{font-size:clamp(48px,8vw,112px);line-height:.95;margin:24px 0}@media(max-width:650px){.hero .bibo-slide-heading{font-size:52px;margin:12px 0}}</style></html>');
  const files={'index.html':home};
  for(let i=0;i<products.length;i++){
    let page=source.slice(0,detailsStart)+sections[i]+source.slice(detailsEnd);
    // A product page serves only the selected product, not six hidden product descriptions.
    page=page.replace(/<section class="bibo-welcome"[\s\S]*?<\/section>/,'').replace(/<main>[\s\S]*?<\/main>/,'');
    page=page.replace('<html lang="tr">','<html lang="tr" data-bibo-product="'+i+'">');
    const name=names[i];
    page=page.replace('<h2>'+name+'</h2>','<h1 class="bibo-product-title">'+name+'</h1>');
    page=page.replace(/\.product-info(\s*>\s*|\s+)h2/g,'.product-info$1:is(h2,h1.bibo-product-title)');
    page=page.replace(/href="#(collection|story|erkek|kadin|products)"/g,'href="/#$1"');
    // Direct product routes use normal links and keep the existing detail layout and colors.
    page=page.replace('class="bibo-page-transition is-active"','class="bibo-page-transition"');
    page=common(page);
    page=applyMeta(page,{...info[i],type:'product'});
    page=page.replace(/<\/html>$/,'<style id="bibo-seo-direct-product">html[data-bibo-product] .static-detail{display:block!important}html[data-bibo-product] .bibo-page-transition{display:none!important}html[data-bibo-product] .bibo-welcome{display:none!important}html[data-bibo-product] .bibo-product-title{line-height:normal}html[data-bibo-product] .guide-section.bibo-reveal{opacity:1!important;transform:none!important}</style></html>');
    if(!page.includes('<h1 class="bibo-product-title">'+name+'</h1>')||page.includes('<section class="static-detail" id="urun'+((i+1)%6)+'">'))throw Error('Incorrect product page: '+name);
    files['parfum/'+name.toLowerCase()+'.html']=page;
  }
  files['robots.txt']=indexing?'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n';
  files['sitemap.xml']='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[origin+'/',...info.map(x=>x.url)].map(u=>'  <url><loc>'+escape(u)+'</loc></url>').join('\n')+'\n</urlset>\n';
  return files;
}
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path');
 const preview='https://bibo-parfum-test-git-bibo-tasarim-v1-bilkay-60-2616.vercel.app';
 const live='https://www.biboparfum.com';
 const explicitOrigin=process.env.BIBO_PUBLIC_ORIGIN;
 const indexing=process.env.BIBO_ENABLE_INDEXING==='1'&&process.env.VERCEL_ENV==='production'&&explicitOrigin===live;
 const origin=indexing?live:(process.env.VERCEL_URL?'https://'+process.env.VERCEL_URL:preview);
 const source=fs.readFileSync('index.html','utf8');
 const files=generateBiboSEO(source,origin,indexing);
 for(const [name,content] of Object.entries(files)){const target=path.join('dist',name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content)}
 console.log('BİBO SEO: '+Object.keys(files).length+' files, indexing '+(indexing?'enabled':'DISABLED'));
}
module.exports=generateBiboSEO;
