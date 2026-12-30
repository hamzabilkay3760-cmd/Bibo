'use strict';
const CSS="\n/* V51: responsive constraints, focus and safe scrolling. No palette/logo changes. */\nhtml.bibo-layer-open,html.bibo-layer-open body{overflow:hidden!important;overscroll-behavior:none}\nhtml.bibo-layer-open .static-detail{overflow:hidden!important}\n#modal[open],#biboMenuPanel.is-open,#biboQuiz .bibo-quiz-shell{overscroll-behavior:contain}\n#modal[open]{max-height:90vh;max-height:90dvh;max-width:min(960px,calc(100% - 24px));overflow-x:hidden;overflow-y:auto}\n#modal>.close{min-width:44px;min-height:44px;line-height:1;position:sticky;top:0;margin:6px 6px 0 0}\n#modal .bibo-cart .line{grid-template-columns:64px minmax(0,1fr) auto auto!important}\n#modal .bibo-cart .line strong,#modal .bibo-guest-form label{min-width:0;overflow-wrap:anywhere}\n#modal .bibo-qty button{width:44px;height:44px;min-width:44px;min-height:44px}\n#modal .bibo-cart-total{gap:12px;flex-wrap:wrap}\n#modal .bibo-cart-total strong{white-space:normal;overflow-wrap:anywhere}\n#modal .bibo-guest-form input,#modal .bibo-guest-form textarea{min-width:0;max-width:100%}\n#modal .bibo-guest-button{gap:10px;white-space:normal;text-align:left;padding-block:12px}\n#modal .bibo-cart-head h2,#modal .bibo-guest-checkout h2{font-size:clamp(27px,7vw,38px);line-height:1.15;overflow-wrap:anywhere}\n#biboMenuPanel .bibo-menu-head{flex-shrink:0}\n#biboMenuPanel .bibo-menu-links{min-width:0}\n#biboMenuPanel .bibo-menu-foot{padding-bottom:env(safe-area-inset-bottom,0px)}\n#biboMenuPanel .bibo-menu-links button:focus-visible{outline-color:#e6c78d;outline-offset:2px}\nhtml[data-bibo-product] .bibo-site-header{display:none!important}\n.static-detail .product-layout{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}\n.static-detail .product-info,.static-detail .product-art,.static-detail .product-tabs{min-width:0}\n.static-detail .facts{grid-template-columns:repeat(3,minmax(0,1fr))}\n.static-detail .facts>div{min-width:0;overflow-wrap:anywhere}\n.static-detail .product-buy{grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr)!important}\n.static-detail .product-buy>.primary{min-width:0;white-space:normal}\n.static-detail .product-buy>strong{white-space:normal;overflow-wrap:anywhere}\n.static-detail .spin-stage{touch-action:pan-y pinch-zoom!important}\n.static-detail .product-tabs a{min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.static-detail .product-switch>.arrow{min-width:44px;min-height:44px}\n.static-detail .product-tabs .selected{font-weight:650}\n.bibo-slider-controls{flex-wrap:nowrap}\n.bibo-slider-controls #biboAuto{min-width:0;white-space:normal;line-height:1.3}\n.bibo-slider-controls #biboPrev,.bibo-slider-controls #biboNext{flex:0 0 46px}\n#collection,.collection-heading,#story{scroll-margin-top:100px}\n#collection .card .primary,#collection .card .bibo-buy-now,.bibo-card-family{min-width:0;overflow-wrap:anywhere}\n.bibo-info-footer,.bibo-info-footer a,.bibo-safety-body{overflow-wrap:anywhere}\n.bibo-quiz-options button>span:first-child{overflow-wrap:anywhere}\n@media(max-width:900px){\n .static-detail .product-layout{grid-template-columns:minmax(0,1fr)!important;gap:clamp(12px,3vw,28px)!important;max-width:650px}\n .static-detail .product-art{position:relative!important;top:auto!important;height:auto!important;max-height:none!important;min-height:0!important}\n .static-detail .product-art .spin-stage{height:auto!important;min-height:0!important}\n .static-detail .product-art .spin-stage img{height:clamp(220px,45vh,420px)!important;height:clamp(220px,45dvh,420px)!important;min-height:0!important;width:100%!important;object-fit:contain!important}\n .static-detail .product-info{text-align:center}\n .static-detail .bibo-product-title{font-size:clamp(42px,7vw,66px)!important}\n .static-detail .product-buy{max-width:540px;margin-inline:auto!important}\n}\n@media(max-width:650px){\n #collection,.collection-heading,#story{scroll-margin-top:116px}\n #modal[open]{width:calc(100% - 20px);max-width:calc(100% - 20px);max-height:92vh;max-height:92dvh}\n #modal .cart{padding:14px 16px 22px}\n #modal .bibo-cart .line{grid-template-columns:54px minmax(0,1fr) auto!important;gap:8px!important}\n #modal .bibo-cart .line strong small{white-space:normal}\n #modal .bibo-cart .line>b{grid-column:2/4;white-space:normal;overflow-wrap:anywhere}\n #modal .bibo-cart-total{padding-block:16px}\n .static-detail .product-stage{padding-inline:5%!important}\n .static-detail>.close{top:calc(10px + env(safe-area-inset-top,0px))!important}\n .static-detail .product-tabs{gap:4px}\n .static-detail .product-tabs a{padding:8px}\n .static-detail .product-switch{gap:6px}\n .bibo-welcome-copy,.bibo-welcome-actions{min-width:0}\n .bibo-welcome h1{overflow-wrap:break-word}\n}\n@media(max-width:480px){\n #modal .bibo-cart .line{grid-template-columns:50px minmax(0,1fr)!important;gap:6px 12px!important}\n #modal .bibo-cart .line img{grid-column:1;grid-row:1/4;align-self:start;width:50px}\n #modal .bibo-cart .line strong{grid-column:2;grid-row:1}\n #modal .bibo-cart .line .bibo-qty{grid-column:2;grid-row:2;justify-self:start}\n #modal .bibo-cart .line>b{grid-column:2;grid-row:3;justify-self:start}\n .static-detail .product-buy{grid-template-columns:minmax(0,1fr)!important}\n .static-detail .product-buy>strong{align-items:center;text-align:center}\n .static-detail .product-info .facts>div{font-size:14px!important;padding-inline:5px}\n .static-detail .product-tabs a{font-size:12px!important}\n}\n@media(max-width:360px){\n #collection .grid{grid-template-columns:minmax(0,1fr)!important;max-width:300px}\n #collection .grid .card:last-child:nth-child(odd){grid-column:auto;width:100%}\n #collection .card img{height:220px!important}\n .bibo-welcome-actions{display:grid!important;grid-template-columns:minmax(0,1fr)}\n .bibo-welcome-actions button{width:100%;justify-content:space-between}\n .bibo-slider-controls{padding-inline:8px;gap:6px}\n .static-detail .product-switch .product-tabs{gap:2px}\n}\n@media(prefers-reduced-motion:reduce){html.bibo-layer-open *,#modal,.static-detail,.bibo-slider-controls *{scroll-behavior:auto!important}}\n";
const patches=[
  [
    "<dialog id=\"modal\"><button class=\"close\" onclick=\"closePanel()\">",
    "<dialog id=\"modal\" aria-modal=\"true\" aria-label=\"Sepet ve teslimat bilgileri\"><button class=\"close\" type=\"button\" aria-label=\"Sepeti kapat\" onclick=\"closePanel()\">"
  ],
  [
    "<div class=\"bibo-menu-panel\" id=\"biboMenuPanel\" aria-hidden=\"true\">",
    "<div class=\"bibo-menu-panel\" id=\"biboMenuPanel\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Site menüsü\" aria-hidden=\"true\">"
  ],
  [
    "<div class=\"toast\" id=\"toast\">",
    "<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\" aria-atomic=\"true\">"
  ],
  [
    "<button type=\"button\" onclick=\"biboMenuClose();cartOpen()\"><small>04</small><span>Sepet</span></button>",
    "<button type=\"button\" onclick=\"biboMenuClose();location.assign('/#story')\"><span>Hakkımızda</span></button><button type=\"button\" onclick=\"biboMenuClose();cartOpen()\"><small>04</small><span>Sepet</span></button>"
  ],
  [
    "function openPanel(){modal.setAttribute('open','');document.body.style.overflow='hidden'}",
    "let biboCartOrigin=null;function openPanel(){if(modal.open)return;biboCartOrigin=document.activeElement;modal.setAttribute('open','');window.biboLayers?.sync();modal.querySelector('.close')?.focus({preventScroll:true})}"
  ],
  [
    "function closePanel(){modal.removeAttribute('open');delete modal.dataset.orderTheme;document.body.style.overflow='';modal.classList.remove('product-mode');content.innerHTML=''}document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanel()})",
    "function closePanel(){if(!modal.open)return;modal.removeAttribute('open');delete modal.dataset.orderTheme;modal.classList.remove('product-mode');content.innerHTML='';window.biboLayers?.sync();if(biboCartOrigin?.isConnected&&biboCartOrigin.getClientRects().length)biboCartOrigin.focus({preventScroll:true});biboCartOrigin=null}document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.open)closePanel()})"
  ],
  [
    "let previousOverflow='',previousFocus=null;window.biboMenuOpen=function(){previousFocus=document.activeElement;previousOverflow=document.body.style.overflow;open();backdrop.classList.add('is-open');document.body.style.overflow='hidden';panel.querySelector('.bibo-menu-head button')?.focus()};window.biboMenuClose=function(){close();backdrop.classList.remove('is-open');document.body.style.overflow=previousOverflow;previousFocus?.focus({preventScroll:true})}",
    "let previousFocus=null;window.biboMenuOpen=function(){if(panel.classList.contains('is-open'))return;previousFocus=document.activeElement;open();backdrop.classList.add('is-open');window.biboLayers?.sync();panel.querySelector('.bibo-menu-head button')?.focus({preventScroll:true})};window.biboMenuClose=function(){if(!panel.classList.contains('is-open'))return;close();backdrop.classList.remove('is-open');window.biboLayers?.sync();if(previousFocus?.isConnected&&previousFocus.getClientRects().length)previousFocus.focus({preventScroll:true});previousFocus=null}"
  ],
  [
    "document.body.classList.add('bibo-quiz-open');renderQuiz()",
    "document.body.classList.add('bibo-quiz-open');window.biboLayers?.sync();renderQuiz()"
  ],
  [
    "document.body.classList.remove('bibo-quiz-open');if(restore",
    "document.body.classList.remove('bibo-quiz-open');window.biboLayers?.sync();if(restore"
  ],
  [
    "<button class=\"plain\" onclick=\"change(${i},-1)\">−</button>",
    "<button class=\"plain\" type=\"button\" data-qty=\"${i}-1\" aria-label=\"${products[i].name} adedini azalt\" onclick=\"change(${i},-1)\">−</button>"
  ],
  [
    "<button class=\"plain\" onclick=\"change(${i},1)\">+</button>",
    "<button class=\"plain\" type=\"button\" data-qty=\"${i}+1\" aria-label=\"${products[i].name} adedini artır\" onclick=\"change(${i},1)\">+</button>"
  ],
  [
    ";cartOpen()}function setOrderTheme",
    ";cartOpen();const next=content.querySelector('[data-qty=\"'+i+(d>0?'+1':'-1')+'\"]')||modal.querySelector('.close');next?.focus({preventScroll:true})}function setOrderTheme"
  ],
  [
    "</div>`;if(!modal.open)openPanel()}function guestCheckout()",
    "</div>`;if(!modal.open)openPanel();else{const h=content.querySelector(\"h2\");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}}function guestCheckout()"
  ],
  [
    "Bu test sürümünde ödeme işlemi alınmaz.</small></div>`}",
    "Bu test sürümünde ödeme işlemi alınmaz.</small></div>`;modal.scrollTop=0;const h=content.querySelector(\"h2\");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}"
  ]
];
const client="function layerClient(){\n const root=document.documentElement,menu=document.getElementById('biboMenuPanel'),quiz=document.getElementById('biboQuiz'),cart=document.getElementById('modal');\n const background=[...document.querySelectorAll('body > .bibo-site-header,body > .bibo-welcome,body > main,body > footer,body > .static-detail')];\n const triggers=[...document.querySelectorAll('.bibo-menu-trigger,.bibo-welcome-menu')];\n const current=()=>cart.open?cart:quiz.classList.contains('is-open')?quiz:menu.classList.contains('is-open')?menu:null;\n function sync(){\n   const layer=current();root.classList.toggle('bibo-layer-open',!!layer);\n   for(const el of background)el.inert=!!layer;\n   const menuOpen=menu.classList.contains('is-open');for(const trigger of triggers){trigger.setAttribute('aria-expanded',String(menuOpen));trigger.setAttribute('aria-controls','biboMenuPanel')}\n }\n window.biboLayers={sync};\n const observer=new MutationObserver(sync);\n for(const el of [menu,quiz,cart])observer.observe(el,{attributes:true,attributeFilter:['class','open']});\n document.addEventListener('keydown',e=>{\n   if(e.key!=='Tab')return;\n   const layer=current();if(!layer||layer===quiz)return;\n   const nodes=[...layer.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex=\"0\"]')].filter(el=>el.getClientRects().length);\n   if(!nodes.length){e.preventDefault();return}\n   const first=nodes[0],last=nodes[nodes.length-1],active=document.activeElement;\n   if(!layer.contains(active)||(!e.shiftKey&&active===last)||(e.shiftKey&&active===first)){e.preventDefault();(e.shiftKey?last:first).focus()}\n });\n // Default fragment scrolling can run before the welcome area is hidden.\n function anchorScroll(){\n   if(root.hasAttribute('data-bibo-product')||root.hasAttribute('data-bibo-content'))return;\n   const id=location.hash.slice(1);\n   if(['story','collection','erkek','kadin'].includes(id))requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));\n }\n window.addEventListener('hashchange',anchorScroll);sync();\n}";
function applyStorefrontPolish(html){
  for(const [before,after] of patches){if(!html.includes(before))throw Error('V51 storefront markup changed: '+before.slice(0,100));html=html.replace(before,after)}
  html=html.replace(/<a class="bibo-header-about"[^>]*>/,'<a class="bibo-header-about" href="/#story">');
  html=html.replace(/<a aria-label="Kapat" class="close" href="\/#collection">/g,'<a aria-label="Koleksiyona dön" class="close" href="/#collection">');
  html=html.replace(/<a class="arrow" (href="\/parfum\/[^"]+")>←<\/a>/g,'<a class="arrow" aria-label="Önceki parfüm" $1>←</a>').replace(/<a class="arrow" (href="\/parfum\/[^"]+")>→<\/a>/g,'<a class="arrow" aria-label="Sonraki parfüm" $1>→</a>').replace(/<a class="selected" (href="\/parfum\/[^"]+")>/g,'<a class="selected" aria-current="page" $1>');
  // Do not advance the carousel while keyboard focus is inside a product slide.
  html=html.replace('return !paused&&!dragging&&!document.hidden&&r.top','return !paused&&!dragging&&!document.hidden&&!track.contains(document.activeElement)&&r.top');
  return html.replace(/<\/html>$/,'<style id="bibo-storefront-v51">'+CSS+'</style><script id="bibo-layer-v51">('+client+')();</script></html>');
}
module.exports=applyStorefrontPolish;
