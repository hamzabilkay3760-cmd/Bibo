'use strict';
// V78 — the second-purchase offer. Test mode only: the demo state lives in
// the existing ephemeral checkout draft. No login, order, or payment is made.
// In production, never trust client totals or the demo flag. The authenticated
// order backend must link the verified account/phone to paid prior purchases,
// exclude cancelled/refunded orders, and reserve/redeem this one-time benefit
// atomically when creating/confirming payment. Guest checkout remains available.
const RATE=5;
const runtime=String.raw`
  function loyaltyPreviewActive(){return draft.loyaltySecondOrderDemo===true;}
  function loyaltyDiscount(){return loyaltyPreviewActive()?Math.round(subtotal()*5)/100:0;}
  function loyaltyMoney(value){return value.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL';}
  function loyaltyTotalText(){return loyaltyPreviewActive()?loyaltyMoney(total()):money(total());}
  function loyaltySummaryRow(){
    const discount=loyaltyDiscount();
    return discount>0?'<div class="bibo-summary-row bibo-loyalty-saving"><span>2. alışveriş indirimi (%5)<small>Test önizlemesi</small></span><strong>−'+loyaltyMoney(discount)+'</strong></div>':'';
  }
  function loyaltyCartChoices(){
    if(loyaltyPreviewActive())return '<div class="bibo-checkout-choice"><button class="bibo-guest-button" type="button" onclick="guestCheckout()">Teslimata devam et <span aria-hidden="true">→</span></button><p class="bibo-loyalty-active">Test: ikinci alışveriş indirimin uygulandı.</p><button class="bibo-member-button" type="button" onclick="biboLoyaltyGuest()">İndirimsiz misafir olarak devam et</button></div>';
    return '<div class="bibo-checkout-choice"><button class="bibo-guest-button" type="button" onclick="guestCheckout()">Üye olmadan devam et <span aria-hidden="true">→</span></button><div class="bibo-loyalty-hint"><strong>Yeniden görmek güzel.</strong><p>İkinci alışverişinse %5 indiriminden yararlanmak için hesabına giriş yap.</p><button class="bibo-member-button" type="button" onclick="biboMemberPreview()">Üye ol / Giriş yap</button></div><small>Üyelik zorunlu değildir.</small></div>';
  }
  function loyaltyDeliveryNotice(){
    if(loyaltyPreviewActive())return '<div class="bibo-loyalty-hint bibo-loyalty-delivery"><strong>2. alışverişe özel %5 indirim · Test</strong><p>İndirim, sipariş toplamına yansıtıldı.</p><button class="bibo-loyalty-link" type="button" onclick="biboLoyaltyGuest()">Misafir olarak indirimsiz devam et</button></div>';
    return '<div class="bibo-loyalty-hint bibo-loyalty-delivery"><strong>Bu ikinci BİBO alışverişin mi?</strong><p>%5 indiriminden yararlanmak için hesabına giriş yapabilirsin.</p><button class="bibo-loyalty-link" type="button" onclick="biboMemberPreview()">Giriş yap / Üye ol</button></div>';
  }
  function loyaltyMemberMarkup(){
    return '<section class="bibo-loyalty-member"><h3>İkinci alışverişin daha özel.</h3><p>İlk siparişinden sonra BİBO’ya yeniden geldiğinde, doğrulanan hesabınla ikinci alışverişinde %5 indirim otomatik uygulanır.</p><p>İlk siparişini üye olmadan verdiysen de önceki alışverişin hesabına güvenli şekilde bağlandığında bu haktan yararlanabilirsin.</p><div class="bibo-loyalty-test"><strong>Test önizlemesi</strong><p>Gerçek hesap girişi henüz bağlı değil. İkinci alışveriş senaryosunu kişisel bilgi girmeden deneyebilirsin.</p><button class="bibo-member-button" type="button" onclick="biboLoyaltyDemo()">%5 indirimli ikinci alışverişi dene</button></div><button class="bibo-guest-button" type="button" onclick="biboLoyaltyGuest()">Üye olmadan devam et <span aria-hidden="true">→</span></button></section>';
  }
  window.biboLoyaltyDemo=function(){
    if(!keys().length){window.cartOpen();return;}
    // Explicitly simulated and never persisted. Server authorization is absent.
    draft.loyaltySecondOrderDemo=true;
    window.guestCheckout();
  };
  window.biboLoyaltyGuest=function(){
    delete draft.loyaltySecondOrderDemo;
    window.guestCheckout();
  };
`;
const css=String.raw`
#modal .bibo-loyalty-hint{display:grid;gap:5px;padding:13px 12px;margin:2px 0;border:1px solid #bcaa8b;border-radius:6px;background:#fffaf1bc;color:#3c3020;overflow-wrap:anywhere}
#modal .bibo-loyalty-hint strong{font-size:14px;line-height:1.35;letter-spacing:0;color:#49371e}
#modal .bibo-loyalty-hint p,#modal .bibo-loyalty-member p{margin:0!important;font-size:13px!important;line-height:1.55!important;color:#5c5040!important}
#modal .bibo-loyalty-hint .bibo-member-button{margin:5px 0 0!important;min-height:44px}
#modal .bibo-loyalty-delivery{margin:10px 0 15px}
#modal .bibo-loyalty-link{display:inline-flex;justify-self:start;align-items:center;min-height:44px;padding:0 2px;border:0;background:none;color:#694b28;text-decoration:underline;text-underline-offset:4px;font:650 13px/1.3 system-ui,sans-serif;cursor:pointer}
#modal .bibo-loyalty-saving{color:#315338!important;align-items:flex-start;gap:8px}
#modal .bibo-loyalty-saving strong{color:#315338!important;white-space:nowrap}
#modal .bibo-loyalty-saving small{display:block;color:#625747!important;font-size:11px!important;line-height:1.4;font-weight:400}
#modal .bibo-loyalty-active{font-size:13px!important;line-height:1.45!important;margin:0!important;color:#315338!important}
#modal .bibo-loyalty-member{display:grid;gap:13px;min-width:0}
#modal .bibo-loyalty-member h3{font:500 24px/1.2 Georgia,serif!important;margin:0!important;color:#3b3023}
#modal .bibo-loyalty-test{display:grid;gap:8px;padding:14px 12px;border:1px dashed #a58c66;border-radius:5px;background:#fffaf2aa}
#modal .bibo-loyalty-test strong{font-size:13px;color:#66543b}
#modal .bibo-loyalty-test button{margin:0!important;min-height:46px}
#modal .bibo-loyalty-member>.bibo-guest-button{margin:0!important}
`;
function decorateLoyalty(html,path){
 if(!html.includes('function checkoutRuntime(prices){'))return html;
 function once(a,b){if(!html.includes(a))throw Error('V78 loyalty anchor missing: '+path+' '+a.slice(0,100));html=html.replace(a,()=>b);}
 once('  const total=()=>keys().reduce((n,i)=>n+prices[i]*basket[i],0);','  const subtotal=()=>keys().reduce((n,i)=>n+prices[i]*basket[i],0);\n  const total=()=>Math.round((subtotal()-loyaltyDiscount())*100)/100;\n'+runtime);
 once('<span>Ara toplam</span><strong>\'+money(total())+\'</strong></div><div class="bibo-summary-row"><span>Kargo</span>','<span>Ara toplam</span><strong>\'+money(subtotal())+\'</strong></div>\'+loyaltySummaryRow()+\'<div class="bibo-summary-row"><span>Kargo</span>');
 once('<span>Toplam</span><strong>\'+money(total())+\'</strong>', '<span>Toplam</span><strong>\'+loyaltyTotalText()+\'</strong>');
 once('<span>Ödenecek toplam</span><strong>\'+money(total())+\'</strong>', '<span>Ödenecek toplam</span><strong>\'+loyaltyTotalText()+\'</strong>');
 once('<div class="bibo-checkout-choice"><button class="bibo-guest-button" type="button" onclick="guestCheckout()">Üye olmadan devam et <span aria-hidden="true">→</span></button><button class="bibo-member-button" type="button" onclick="biboMemberPreview()">Üye ol / Giriş yap</button><small>Üyelik zorunlu değildir.</small></div>', "'+loyaltyCartChoices()+'");
 once('<p class="bibo-checkout-lead">Üye olmadan devam ediyorsunuz. Türkiye içi teslimat adresinizi girin.</p>','<p class="bibo-checkout-lead">Türkiye içi teslimat adresinizi girin.</p>\'+loyaltyDeliveryNotice()+\'');
 once('<p>Üyelik ve giriş sistemi henüz test sürümüne bağlanmadı. Üye olmadan teslimat adımını inceleyebilirsiniz.</p><button class="bibo-guest-button" type="button" onclick="guestCheckout()">Üye olmadan devam et <span aria-hidden="true">→</span></button>', "'+loyaltyMemberMarkup()+'");
 return html.replace(/<\/html>$/,'<style id="bibo-loyalty-v78">'+css+'</style></html>');
}
// Server-side handoff only. All flags/counts must be derived from the trusted
// backend (authentication, verified phone + prior order ownership, paid order
// ledger, benefit ledger). Prices in integer kuruş; never trust browser prices.
// A server transaction must reserve/redeem atomically; this helper is pure.
function quoteSecondOrderLoyalty({authenticated=false,verifiedPhone=false,verifiedCustomerLink=false,priorQualifyingPaidOrders,benefitAlreadyRedeemed,subtotalKurus}={}){
 if(!Number.isSafeInteger(subtotalKurus)||subtotalKurus<0)throw Error('Trusted subtotal in integer kuruş required');
 const eligible=authenticated===true&&verifiedPhone===true&&verifiedCustomerLink===true&&priorQualifyingPaidOrders===1&&benefitAlreadyRedeemed===false&&subtotalKurus>0;
 const discountKurus=eligible?Math.round(subtotalKurus/20):0;
 return {eligible,rate:eligible?RATE:0,discountKurus,totalKurus:subtotalKurus-discountKurus};
}
module.exports=decorateLoyalty;
module.exports.quoteSecondOrderLoyalty=quoteSecondOrderLoyalty;
