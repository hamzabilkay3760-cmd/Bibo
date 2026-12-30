'use strict';
function optimizeStorefront(files){
  const {createHash}=require("node:crypto");
  const mainPattern=/<script>(const products=\[[\s\S]*?)<\/script>/;
  const pages=Object.keys(files).filter(name=>name.endsWith(".html"));
  const shared=files["index.html"].match(mainPattern)?.[1];
  if(!shared||pages.some(name=>files[name].match(mainPattern)?.[1]!==shared))throw Error("V56 ortak mağaza scripti eşleşmiyor; güvenli build durduruldu");
  if(/document\.(?:currentScript|write)\b/.test(shared))throw Error("V56 ortak script inline bağlamına bağımlı");
  const hash=createHash("sha256").update(shared).digest("hex").slice(0,16);
  const jsPath="assets/runtime/storefront-"+hash+".js";
  files[jsPath]=shared;
  for(const name of pages){
    let html=files[name];
    // Synchronous external classic script in the original execution position; early preload avoids a late network discovery.
    html=html.replace(mainPattern,'<script src="/'+jsPath+'"></script>');
    // V57: reveal contents immediately; keep only a gentle positional movement on scroll.
    const oldReveal='.bibo-reveal{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.22,.61,.36,1),transform 1s cubic-bezier(.22,.61,.36,1)}';
    const newReveal='.bibo-reveal{opacity:1;transform:translateY(6px);transition:transform .35s cubic-bezier(.22,.61,.36,1)}';
    if(!html.includes(oldReveal))throw Error("V57 reveal selector changed: "+name);
    html=html.replace(oldReveal,newReveal);
    const preload=['<link rel="preload" as="script" href="/'+jsPath+'">'];
    // Product detail image already has an exact responsive candidate list. Older browsers simply load the normal img.
    if(name.startsWith("parfum/")){
      const tag=[...html.matchAll(/<img\b[^>]*>/g)].map(m=>m[0]).find(t=>t.includes('srcset="')&&t.includes('fetchpriority="high"'));
      if(!tag)throw Error("V56 ürün görseli bulunamadı: "+name);
      const set=tag.match(/\bsrcset="([^"]+)"/)?.[1],sizes=tag.match(/\bsizes="([^"]+)"/)?.[1];
      if(set&&sizes)preload.unshift('<link rel="preload" as="image" imagesrcset="'+set+'" imagesizes="'+sizes+'" fetchpriority="high">');
      preload.push("<style id=\"bibo-direct-entry-v57\">\n/* Direct product routes must never fade the content out while the new page appears. */\nhtml[data-bibo-product] .static-detail{display:block!important}\nhtml[data-bibo-product] .bibo-page-transition,html[data-bibo-product] .bibo-welcome,html[data-bibo-product] .bibo-site-header{display:none!important}\nhtml[data-bibo-product] .static-detail .product-stage{animation:none!important;opacity:1!important;transform:none!important}\nhtml[data-bibo-product] .static-detail .product-art,html[data-bibo-product] .static-detail .product-info>*{opacity:1!important;transform:none!important;transition:none!important;animation:none!important}\nhtml[data-bibo-product] .static-detail .product-art img{opacity:1!important;animation:photoV8 .35s ease-out both!important}\n@media(prefers-reduced-motion:reduce){html[data-bibo-product] .static-detail .product-art img{animation:none!important}}\n</style>");
    }
    html=html.replace('<meta charset="utf-8"/>','<meta charset="utf-8"/>'+preload.join(""));
    if(name==="index.html"){
      html=html.replace('bibo-intro-v26 900ms','bibo-intro-v26 700ms').replace('setTimeout(close,900)','setTimeout(close,700)');
    }else{
      // Deep links never show the splash; the embedded logo is identical to the existing cached asset.
      html=html.replace('class="bibo-page-transition is-active" id="biboPageTransition"','class="bibo-page-transition" id="biboPageTransition"');
      html=html.replace(/src="data:image\/webp;base64,[A-Za-z0-9+/=]+"/,'src="/assets/bibo-logo.webp"');
    }
    files[name]=html;
  }
  return files;
}
module.exports=optimizeStorefront;
