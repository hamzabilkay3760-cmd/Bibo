'use strict';
const MOTION_CSS = `
/* V61: cinematic motion only. Existing art, theme, dimensions and links stay intact. */
@media (prefers-reduced-motion: no-preference) {
  /* Opening: original emblem and Parfüm Evi only; never add a progress line. */
  #biboPageTransition.is-active .bibo-loader-emblem img {
    animation: biboV60Emblem .53s cubic-bezier(.16,1,.3,1) both !important;
  }
  #biboPageTransition.is-active .bibo-loader-sub {
    animation: biboV60Text .42s cubic-bezier(.16,1,.3,1) .12s both !important;
  }
  #biboPageTransition .bibo-loader-sub::before,
  #biboPageTransition .bibo-loader-sub::after {content:none!important;display:none!important}
  /* The two cover bottles enter individually; typography follows without hiding controls. */
  html.bibo-v60-ready body.bibo-home-view .bibo-welcome-copy>span,
  html.bibo-v60-ready body.bibo-home-view .bibo-welcome-copy>h1,
  html.bibo-v60-ready body.bibo-home-view .bibo-welcome-copy>p {
    animation:biboV60Text .68s cubic-bezier(.16,1,.3,1) both!important;
  }
  html.bibo-v60-ready body.bibo-home-view .bibo-welcome-copy>h1 {animation-delay:.08s!important}
  html.bibo-v60-ready body.bibo-home-view .bibo-welcome-copy>p {animation-delay:.14s!important}
  html.bibo-v60-ready body.bibo-home-view .bibo-cover-bottle {
    animation:biboV60Bottle .83s cubic-bezier(.16,1,.3,1) both!important;
  }
  html.bibo-v60-ready body.bibo-home-view .bibo-cover-bottle:nth-of-type(2) {animation-delay:.10s!important}
  /* Keep swipe and arrow carousel navigation. Only the motion of the existing slide contents changes. */
  .hero-track .hero-slide .copy>* {
    opacity:.78;transform:translateY(11px);
    transition:opacity .65s cubic-bezier(.16,1,.3,1),transform .76s cubic-bezier(.16,1,.3,1);
  }
  .hero-track .hero-slide.is-current .copy>* {opacity:1;transform:none}
  .hero-track .hero-slide .visual img {
    opacity:.53;transform:scale(.97)!important;
    transition:opacity .72s cubic-bezier(.16,1,.3,1),transform .89s cubic-bezier(.16,1,.3,1)!important;
  }
  .hero-track .hero-slide.is-current .visual img {opacity:1;transform:scale(1)!important}
  /* Do not hide cards or their purchase buttons while scrolling. Only photography and headings reveal. */
  html.bibo-v60-ready .bibo-reveal {opacity:1;transform:translateY(14px);transition:transform .68s cubic-bezier(.16,1,.3,1)}
  html.bibo-v60-ready .bibo-reveal.is-visible {transform:none}
  html.bibo-v60-ready .bibo-reveal.card>a:first-child img {
    opacity:.58;transition:opacity .65s cubic-bezier(.16,1,.3,1),translate .65s cubic-bezier(.16,1,.3,1);translate:0 12px;
  }
  html.bibo-v60-ready .bibo-reveal.card.is-visible>a:first-child img {opacity:1;translate:none}
  /* Direct product URLs: art and text enter independently, without a blocking page overlay. */
  html[data-bibo-product].bibo-v60-ready .static-detail .product-art .spin-stage.bibo-v60-art {
    animation:biboV60Bottle .86s cubic-bezier(.16,1,.3,1) both!important;
  }
  html[data-bibo-product] .static-detail .product-art img {animation:none!important}
  html[data-bibo-product].bibo-v60-ready .static-detail .product-info>.eyebrow,
  html[data-bibo-product].bibo-v60-ready .static-detail .product-info>.bibo-product-title,
  html[data-bibo-product].bibo-v60-ready .static-detail .product-info>p,
  html[data-bibo-product].bibo-v60-ready .static-detail .product-info>.facts {
    animation:biboV60Text .55s cubic-bezier(.16,1,.3,1) .13s both!important;
  }
  html[data-bibo-product].bibo-v60-ready .static-detail .product-info>.bibo-product-title {animation-delay:.21s!important}
  html[data-bibo-product].bibo-v60-ready .static-detail .product-info>p {animation-delay:.29s!important}
  html[data-bibo-product].bibo-v60-ready .static-detail .product-info>.facts {animation-delay:.34s!important}
  /* The new page is immediately readable; an incoming motion replaces a blocking veil. */
  html[data-bibo-content].bibo-v60-ready .bibo-seo-content h1 {
    animation:biboV60Text .55s cubic-bezier(.16,1,.3,1) both!important;
  }
  /* Reproduce the gentle header logo contraction on scroll without changing header height or button targets. */
  .bibo-site-header .bibo-brand-logo img,
  .bibo-site-header .bibo-brand-logo::before,
  .bibo-site-header .bibo-brand-logo::after {
    transition:scale .35s cubic-bezier(.16,1,.3,1);transform-origin:center;
  }
  html.bibo-v60-scrolled .bibo-site-header .bibo-brand-logo img,
  html.bibo-v60-scrolled .bibo-site-header .bibo-brand-logo::before,
  html.bibo-v60-scrolled .bibo-site-header .bibo-brand-logo::after {scale:.82}
}
@keyframes biboV60Emblem{from{opacity:.86;transform:scale(.96)}to{opacity:1;transform:none}}
@keyframes biboV60Bottle{from{opacity:.48;translate:0 14px;transform:scale(.965)}to{opacity:1;translate:0 0;transform:none}}
@keyframes biboV60Text{from{opacity:.76;translate:0 10px}to{opacity:1;translate:0 0}}
@media(prefers-reduced-motion:reduce){
  .hero-track .hero-slide .copy>*,.hero-track .hero-slide .visual img{opacity:1!important;transform:none!important;transition:none!important}
}
`;
const MOTION_JS = `
(()=> {
  const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
  if(reduce.matches)return;
  const start=()=>{
    root.classList.add('bibo-v60-ready');
    const stage=document.querySelector('html[data-bibo-product] .static-detail .spin-stage');
    if(stage){
      const image=stage.querySelector('img');
      if(image?.complete && image.naturalWidth)stage.classList.add('bibo-v60-art');
      else image?.addEventListener('load',()=>stage.classList.add('bibo-v60-art'),{once:true});
    }
  };
  const overlay=document.getElementById('biboPageTransition');
  if(overlay?.classList.contains('is-active')){
    let finished=false;
    const finish=()=>{if(finished)return;finished=true;overlay.removeEventListener('animationend',onEnd);overlay.classList.remove('is-active');start()};
    const onEnd=event=>{if(event.target===overlay)finish()};
    overlay.addEventListener('animationend',onEnd);
    // Even if the user returns to the tab or animations are interrupted, no content is blocked.
    setTimeout(finish,930);
  }else start();
  if(document.querySelector('.bibo-site-header')){
    let scheduled=false,scrolled=false;
    const update=()=>{scheduled=false;const next=scrolled?scrollY>16:scrollY>48;if(next!==scrolled){scrolled=next;root.classList.toggle('bibo-v60-scrolled',next)}};
    addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});update();
  }
})();
`;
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
      preload.push("<style id=\"bibo-direct-entry-v57\">\n/* Direct product routes must never fade the content out while the new page appears. */\nhtml[data-bibo-product] .static-detail{display:block!important}\nhtml[data-bibo-product] .bibo-page-transition,html[data-bibo-product] .bibo-welcome,html[data-bibo-product] .bibo-site-header{display:none!important}\nhtml[data-bibo-product] .static-detail .product-stage{animation:none!important;opacity:1!important;transform:none!important}\nhtml[data-bibo-product] .static-detail .product-art,html[data-bibo-product] .static-detail .product-info>*{opacity:1;transform:none!important;transition:none!important;animation:none!important}\nhtml[data-bibo-product] .static-detail .product-art img{opacity:1!important;animation:photoV8 .35s ease-out both!important}\n@media(prefers-reduced-motion:reduce){html[data-bibo-product] .static-detail .product-art img{animation:none!important}}\n</style>");
    }
    html=html.replace('<meta charset="utf-8"/>','<meta charset="utf-8"/>'+preload.join(""));
    if(name==="index.html"){
      html=html.replace('bibo-intro-v26 900ms','bibo-intro-v26 880ms').replace('setTimeout(close,900)','setTimeout(close,880)');
    }else{
      // Deep links never show the splash; the embedded logo is identical to the existing cached asset.
      html=html.replace('class="bibo-page-transition is-active" id="biboPageTransition"','class="bibo-page-transition" id="biboPageTransition"');
      html=html.replace(/src="data:image\/webp;base64,[A-Za-z0-9+/=]+"/,'src="/assets/bibo-logo.webp"');
    }
    // Append after all existing design rules; this layer changes only transient motion.
    html=html.replace(/<\/html>$/, '<style id="bibo-motion-v60">'+MOTION_CSS+'</style><script id="bibo-motion-v60-client">'+MOTION_JS+'</script></html>');
    files[name]=html;
  }
  return files;
}
module.exports=optimizeStorefront;

