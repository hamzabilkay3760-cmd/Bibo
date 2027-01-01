'use strict';
// V72: optional gift card in the existing, preview-only checkout draft.
// The note lives only in the same ephemeral draft as delivery details.
// It must never be put into storage, query strings, analytics, or HTML.
const giftRuntime=String.raw`
  function giftOption(){
    return '<section class="bibo-gift-option" aria-label="Hediye seçeneği"><label class="bibo-gift-choice" for="biboGiftSelected"><input type="checkbox" id="biboGiftSelected"><span><strong>Hediye olarak gönder</strong><small>Dilersen BİBO not kartına kişisel bir mesaj ekle.</small></span></label><div class="bibo-gift-details" id="biboGiftDetails" hidden><label class="bibo-gift-note-label" for="biboGiftNote">Not kartın <span>(isteğe bağlı)</span></label><textarea id="biboGiftNote" maxlength="180" rows="3" disabled autocomplete="off" placeholder="Örneğin: İyi ki varsın…"></textarea><span class="bibo-gift-count" id="biboGiftCount">0 / 180</span><div class="bibo-gift-paper" aria-label="Not kartı önizlemesi"><span class="bibo-gift-signature">BİBO</span><p id="biboGiftPreview" class="bibo-gift-message">Notunuz burada görünecek.</p><span class="bibo-gift-motto">Görünmez, Unutulmaz.</span></div><p class="bibo-gift-help">Teslimat için alıcının adını, adresini ve telefonunu; sipariş iletişimi için kendi e-postanı gir.</p></div></section>';
  }
  function normalizedGiftNote(value){return String(value||'').slice(0,180);}
  function bindGift(form){
    const checkbox=form.querySelector('#biboGiftSelected'),details=form.querySelector('#biboGiftDetails'),note=form.querySelector('#biboGiftNote'),count=form.querySelector('#biboGiftCount'),preview=form.querySelector('#biboGiftPreview');
    if(!checkbox||!details||!note||!count||!preview)return;
    const labels={fullName:['Ad Soyad','Alıcının adı ve soyadı'],phone:['Telefon','Alıcının teslimat telefonu'],email:['E-posta','Sipariş e-postanız'],address:['Teslimat adresi','Alıcının teslimat adresi']};
    function paintNote(){
      const value=normalizedGiftNote(note.value);
      if(note.value!==value)note.value=value;
      draft.giftNote=checkbox.checked?value:'';
      count.textContent=value.length+' / 180';
      preview.textContent=value.trim()||'Notunuz burada görünecek.';
    }
    function syncChoice(clearWhenOff){
      draft.giftSelected=checkbox.checked;
      details.hidden=!checkbox.checked;
      note.disabled=!checkbox.checked;
      if(!checkbox.checked&&clearWhenOff){note.value='';draft.giftNote='';}
      for(const [field,names] of Object.entries(labels)){
        const label=form.querySelector('[data-gift-label="'+field+'"]');
        if(label)label.textContent=names[checkbox.checked?1:0];
      }
      const name=form.querySelector('[data-delivery-field="fullName"]');
      if(name)name.placeholder=checkbox.checked?'Alıcının adı ve soyadı':'Adınız ve soyadınız';
      paintNote();
    }
    checkbox.checked=draft.giftSelected===true;
    note.value=checkbox.checked?normalizedGiftNote(draft.giftNote):'';
    checkbox.addEventListener('change',()=>syncChoice(true));
    note.addEventListener('input',paintNote);
    syncChoice(false);
  }
  function captureGift(form){
    const checkbox=form.querySelector('#biboGiftSelected'),note=form.querySelector('#biboGiftNote');
    draft.giftSelected=checkbox?.checked===true;
    draft.giftNote=draft.giftSelected?normalizedGiftNote(note?.value).trim():'';
  }
  function giftReviewMarkup(){
    if(draft.giftSelected!==true)return '';
    const note=normalizedGiftNote(draft.giftNote).trim();
    return '<section class="bibo-gift-review" aria-label="Hediye siparişi"><div class="bibo-review-top"><h3>Hediye olarak gönderilecek</h3><button class="bibo-edit-link" type="button" onclick="guestCheckout()">Düzenle</button></div>'+(note?'<div class="bibo-gift-paper" aria-label="Not kartı"><span class="bibo-gift-signature">BİBO</span><p id="biboGiftReviewText" class="bibo-gift-message"></p><span class="bibo-gift-motto">Görünmez, Unutulmaz.</span></div>':'<p class="bibo-gift-help">Kişisel not kartı eklenmedi.</p>')+'</section>';
  }
  function bindGiftReview(){
    const note=content.querySelector('#biboGiftReviewText');
    if(note)note.textContent=normalizedGiftNote(draft.giftNote).trim();
  }
`;
const css=String.raw`
#modal .bibo-gift-option{box-sizing:border-box;min-width:0;margin:16px 0;padding:15px;border:1px solid var(--checkout-rule,#b7a68b);border-radius:8px;background:#fff9f0a6;color:#30291f}
#modal .bibo-gift-choice{display:flex;align-items:flex-start;gap:11px;min-height:44px;cursor:pointer;margin:0!important;font-size:15px!important;letter-spacing:0!important;text-transform:none!important;color:#30291f}
#modal .bibo-gift-choice input[type="checkbox"]{appearance:auto!important;-webkit-appearance:checkbox!important;width:21px!important;height:21px!important;min-width:21px;min-height:21px!important;flex:none;margin:3px 0 0!important;padding:0!important;accent-color:#71562e;border-radius:4px}
#modal .bibo-gift-choice>span{display:grid;gap:4px;min-width:0}
#modal .bibo-gift-choice strong{font-size:16px;line-height:1.35;font-weight:650}
#modal .bibo-gift-choice small{display:block;font-size:13px;line-height:1.5;color:#625749;font-weight:400}
#modal .bibo-gift-details{display:grid;gap:8px;margin-top:10px;padding-top:14px;border-top:1px solid var(--checkout-rule,#b7a68b)}
#modal .bibo-gift-details[hidden]{display:none!important}
#modal .bibo-gift-note-label{font-size:14px!important;font-weight:650;letter-spacing:0!important;text-transform:none!important;margin:0!important;color:#392e21}
#modal .bibo-gift-note-label span{font-weight:400;color:#665844}
#modal #biboGiftNote{display:block;box-sizing:border-box;width:100%!important;max-width:100%;min-height:88px;resize:vertical;padding:12px!important;background:#fffcf6!important;color:#30291f!important;border:1px solid #a38b68!important;border-radius:5px!important;font:400 16px/1.5 system-ui,sans-serif!important;letter-spacing:normal!important;overflow-wrap:anywhere}
#modal #biboGiftNote:focus-visible,#modal #biboGiftSelected:focus-visible{outline:2px solid #71562e;outline-offset:3px}
#modal .bibo-gift-count{display:block;text-align:right;font-size:12px;font-variant-numeric:tabular-nums;color:#665844}
#modal .bibo-gift-paper{position:relative;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;width:100%;min-height:150px;margin:3px 0;padding:22px 19px 20px;border:1px solid #ae8d53;border-radius:3px;background:linear-gradient(140deg,#fffdf5,#f5ecdb 60%,#e8d8bb);box-shadow:0 4px 10px #4a351919;text-align:center;overflow-wrap:anywhere;color:#4b3820}
#modal .bibo-gift-paper:before{content:none}
#modal .bibo-gift-signature{display:block;font:500 18px/1.1 Georgia,serif;letter-spacing:.22em;color:#795728;padding-left:.22em}
@supports (mask-mode:luminance) and (mask-image:url("/assets/bibo-logo.webp")){#modal .bibo-gift-signature{position:relative;width:56px;height:56px;color:transparent;padding:0;letter-spacing:0}#modal .bibo-gift-signature::after{content:"";position:absolute;inset:0;background:#7c521e;mask-image:url("/assets/bibo-logo.webp");mask-mode:luminance;mask-size:contain;mask-position:center;mask-repeat:no-repeat}}
#modal .bibo-gift-message{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;text-align:center;width:100%;margin:0!important;padding:3px 0!important;font:italic 400 17px/1.5 Georgia,serif!important;color:#352a1b!important;line-height:1.5!important}
#modal .bibo-gift-motto{font-size:10px;letter-spacing:.09em;color:#7d6341;text-align:center}
#modal .bibo-gift-help{font-size:13px!important;font-weight:400;line-height:1.5!important;color:#625749!important;margin:3px 0 0!important}
#modal .bibo-gift-review{padding:18px 0;border-top:1px solid var(--checkout-rule,#b7a68b);margin:0;color:#30291f;overflow-wrap:anywhere}
#modal .bibo-gift-review h3{font-size:18px!important;line-height:1.3!important;margin:0!important}
#modal .bibo-gift-review .bibo-gift-paper{margin-top:12px}
@media(max-width:650px){#modal .bibo-gift-option{padding:13px}#modal .bibo-gift-paper{padding:19px 15px;min-height:135px}#modal .bibo-gift-message{font-size:17px!important}}
`;
function decorateGiftPreview(html,path){
  // Only called on the authorized preview branch, before runtime externalization.
  if(!html.includes('function checkoutRuntime(prices){'))return html;
  function once(from,to){
    if(!html.includes(from))throw Error('V72 gift anchor missing in '+path+': '+from.slice(0,75));
    html=html.replace(from,()=>to);
  }
  const draftLine='  let draft=Object.create(null);';
  once(draftLine,draftLine+giftRuntime);
  const notice='Bu test formuna gerçek kişi bilgisi girmeyin.</p><div class="bibo-guest-form bibo-delivery-fields">';
  once(notice,'Bu test formuna gerçek kişi bilgisi girmeyin.</p>\'+giftOption()+\'<div class="bibo-guest-form bibo-delivery-fields">');
  for(const [field,label] of [['fullName','Ad Soyad'],['phone','Telefon'],['email','E-posta'],['address','Teslimat adresi']]){
    const lead=label+(field==='address'?'<textarea rows="3"':'<input type="'+({fullName:'text',phone:'tel',email:'email'}[field])+'"')+' data-delivery-field="'+field+'"';
    once(lead,'<span data-gift-label="'+field+'">'+label+'</span>'+lead.slice(label.length));
  }
  const formAnchor="    const error=content.querySelector('#biboDeliveryError');";
  once(formAnchor,formAnchor+'\n    bindGift(form);');
  const submitAnchor='      if(!form.reportValidity())return;\n      renderReview();';
  once(submitAnchor,'      if(!form.reportValidity())return;\n      captureGift(form);\n      renderReview();');
  const reviewAnchor='<p data-review="contact"></p></section><section class="bibo-payment-preview">';
  once(reviewAnchor,'<p data-review="contact"></p></section>\'+giftReviewMarkup()+\'<section class="bibo-payment-preview">');
  // Anchor the final textContent-only rendering, not a dynamic field string.
  const endReview="  }\n  window.biboGuestContinue=function(){";
  once(endReview,'    bindGiftReview();\n'+endReview);
  return html.replace(/<\/html>$/,'<style id="bibo-gift-v72">'+css+'</style></html>');
}
module.exports=decorateGiftPreview;
