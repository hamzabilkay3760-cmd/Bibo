'use strict';
// V77: separate gift selection and note per fragrance; no accidental card for unselected products.
// QR matrices (41×41, ECC M) encode only stable test booklet URLs, with four-module quiet zones.
// Production needs public booklet routes and regenerated QR matrices before fulfillment.
// The note lives only in the same ephemeral draft as delivery details.
// It must never be put into storage, query strings, analytics, or HTML.
const QR_ORIGIN="https://bibo-parfum-test-git-bibo-tasarim-v1-bilkay-60-2616.vercel.app";
const QR_ROWS={"REGALE":["1fcc8fa937f","1046388e541","17557cf915d","1755e1b485d","1752276175d","105611c3c41","1fd5555557f","001404c2500","17c0bd3d87c","052f9fa9757","176bd507570","0c0e528735b","1b4fcd59a0e","13b54c0237b","14d12973db2","1fb6e0e6742","16eb997e8a6","080b1324f7d","025fb542098","000091277d0","1bfb06f090f","10862b35fdb","15fd31c2538","193f02d41c9","027dfb4eaaf","1db65f6c6d9","1dc41197d80","010191e53fa","1ace4c4ca0c","111831177fd","17e98e00dca","118647d11db","15765a5c9f4","0014dafd713","1fcd899f354","10546ddb311","175dd0875fc","17546ff15a0","175f8cdbffc","1046e1a255a","1fdd125e874"],"POTERE":["1fdc8fa937f","10595538c41","17444a2275d","1755a1b485d","17490ad7e5d","104ba718a41","1fd5555557f","001f6974800","16ed0be6e4b","152f9fa9757","0870b8b18c6","1ea3e45c580","03cfcd59a0e","0d2d21b4ecd","0ffc9fa8a69","1fb4c0e6542","0070f4c8510","132e25ff1a6","0257b542c98","169bfc91a66","00ca702bfd4","10a22b35fdb","05765c7488e","0412b40f712","025dfb4eaaf","0b2d32dab6f","1f69a74cb5b","088191e53ba","0c5531fa6ba","02b597cc126","17e9ae00dca","071d3a67e6d","0e59ec87dff","001cdafd713","1fd62429f52","105d9b0051a","1741d0875fc","175b0247816","17523a00927","1046e1a255a","1fd67fe85c2"],"ETERNO":["1fcc8fa937f","104a388ed41","17557cf955d","175d61b485d","1752676175d","105611c3c41","1fd5555557f","001404c2500","17c0bd3d87c","152f9fa9757","1e6bd507570","1c0e528735b","0bcfdd59b0e","1bb57c023fb","14d30973db2","1fb5d0e6542","16ebb97e8a6","08039324f7d","02533542898","0000d1277d0","19eb46f090f","14b26b35fdb","11dd31c2538","1b0f02d41c9","027dfb4eaaf","0cb65f6c6d9","04c41197d00","098191e533a","0a4f4c4ca0c","1119011777d","17e99e00cca","118657d11db","15767a5c9f4","0014dafdf13","1fcd899fb54","105c2ddb311","175150875fc","17506ff15a0","175f8cdbffc","1046e1a255a","1fdd125e874"],"AUREA":["1fcc872137f","10467442141","1759f03515d","175525f085d","1752e32575d","1052d1c3c41","1fd5555557f","001444c2500","17c4bd3d87c","042bdfa9757","16eae507570","1c0d528735b","0acddc48a0e","03377d133fb","15510a40cb2","0e37f3d5642","0e7bbb5c8a6","0e9b9bac77d","0463398e498","04089deb3d0","1fe3c2b450f","148eaf71fdb","13f5b1c2538","1903c2d41cb","06593b4eaaf","0cb55f6c6d9","15c63197d80","190281e533a","034d6d5db0c","189a300677d","1669bd33dca","118444e21db","1566787e9f4","001cd275f13","1fc10553b54","105ca117f11","175154c31fc","175063b55a0","175384dbffc","104ee5a255a","1fdcde5e874"],"PERLA":["1fdc0721b7f","105919f4c41","174c06ee35d","175125f085d","1749ce93a5d","104f6718a41","1fd5555557f","001f2974800","16e90be6e4b","152bdfa9757","017188b18c6","1620e45c580","03cddc48a0e","1daf00a5ecd","0e7d8c9ba69","0e36c3d5642","18e2d6ea510","15bead771a6","046bb98e498","1293705de66","06daf46f3d4","149aef71fdb","037edc7488e","042e740f710","02593b4eaaf","1a2e32dab6f","0eeb874cb5b","008281e53ba","1c5700eb6ba","03b5b6dd126","166a9d33dca","071e0954c6d","0e49cea5fff","001c5275f13","1fd6e8e5752","105117cc91a","174dd4c31fc","175b4e03816","175e3200927","104ee5a255a","1fd7b3e85c2"],"FIORE":["1fcc872137f","10423442d41","1759703555d","1755a5f085d","1752e32575d","1052d1c3c41","1fd5555557f","001444c2500","17c4bd3d87c","052bdfa9757","1eeae507570","0d0d528735b","0b4cdc48b0e","03b65d133fb","15531a40db2","0e35f3d5742","0e79bb5caa6","0e9b1bac77d","046fb98e098","040c1deb3d0","1def42b450f","128aef71fdb","13d5b1c2538","1d33c2d41cb","02593b4eaaf","1db55f6c6d9","05463197d00","008281e53fa","0a4d6d5da0c","109b00067fd","16699d33dca","118744e20db","1564587ebf4","00145275f13","1fcd4553b54","1050a117f11","175114c31fc","175463b55a0","175384dbffc","104ee5a255a","1fdcde5e874"]};
const printCss=String.raw`
*{box-sizing:border-box}html{color-scheme:light}body{margin:0;background:#f3efe6;color:#392f23;font:15px/1.5 system-ui,sans-serif}header{max-width:680px;padding:20px;margin:auto}h1{font:600 28px Georgia,serif;margin:0 0 12px}header p{margin:0 0 10px}button{background:#292219;color:white;font:600 15px system-ui,sans-serif;padding:12px 18px;border:0;border-radius:4px;cursor:pointer}
main{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:18px;padding:12px 10px 30px}.gift-print-page{width:90mm;flex:none;margin:0}.gift-print-card{width:90mm;height:60mm;border:.25mm solid #93764a;background:white;display:grid;grid-template-columns:minmax(0,1fr) 28mm;grid-template-rows:8mm minmax(0,1fr) 5mm;gap:1mm 3mm;text-align:center;color:#3f301d;padding:3mm 4mm;font-family:Georgia,'Times New Roman',serif;print-color-adjust:exact;-webkit-print-color-adjust:exact;overflow:hidden}
.brand{grid-row:1;grid-column:1/-1;font-size:15pt;font-weight:bold;letter-spacing:.24em;color:#86612b;line-height:1.1;padding-left:.24em;align-self:center}.message{grid-column:1;grid-row:2;align-self:center;width:100%;margin:0;font-size:11pt;line-height:1.2;overflow-wrap:anywhere;word-break:break-word;white-space:normal;font-style:italic}.message.medium{font-size:9.5pt}.message.long{font-size:8.5pt;line-height:1.16}.motto{grid-column:1;grid-row:3;align-self:end;font-size:7pt;letter-spacing:.02em;line-height:1.15;margin:0;color:#775b35}
.gift-qr-panel{grid-column:2;grid-row:2/4;align-self:end;display:flex;flex-direction:column;align-items:center;gap:1mm;min-width:0}.gift-qr-panel strong{font-size:8.5pt;letter-spacing:.045em;line-height:1.1}.qr{display:block;width:27mm;height:27mm;flex:none;line-height:0}.qr svg{display:block;width:100%;height:100%}.scan{font-size:7pt;line-height:1.1;margin:0;color:#382d1e}.side-label{margin:5px 0 0;text-align:center;font-size:13px;color:#655b4f}
@media screen and (max-width:370px){main{display:block;overflow-x:auto}.gift-print-page{margin:0 0 14px}}
@page{size:auto;margin:12mm}
@media print{html,body{background:white!important;padding:0;margin:0}header,.side-label{display:none!important}main{display:flex;flex-wrap:wrap;justify-content:flex-start;align-items:flex-start;gap:2mm;padding:0;margin:0}.gift-print-page{width:90mm;flex:0 0 90mm;break-inside:avoid;page-break-inside:avoid;margin:0}.gift-print-card{width:90mm!important;height:60mm!important;margin:0;border:.25mm solid #93764a}}
`;
const giftRuntime='  const giftPrintCss='+JSON.stringify(printCss)+';\n  const giftQrOrigin='+JSON.stringify(QR_ORIGIN)+';\n  const giftQrRows='+JSON.stringify(QR_ROWS)+';\n'+String.raw`
  function giftCartNames(){
    return [...new Set(keys().map(i=>products[i].name).filter(n=>Object.prototype.hasOwnProperty.call(giftQrRows,n)))];
  }
  function normalizedGiftNote(value){return String(value||'').slice(0,180);}
  function giftNoteFor(name){return normalizedGiftNote(draft.giftCards?.[name]).trim();}
  function giftPreviewCard(name,noteId,placeholder){
    const qr='<div class="bibo-gift-qr-panel"><strong>'+name+'</strong><a class="bibo-gift-qr" href="'+giftQrOrigin+'/koku-portresi/'+name.toLowerCase()+'" target="_blank" rel="noopener" aria-label="'+name+' dijital kitapçığını aç">'+giftQrSvg(name)+'</a><small>Koku portreni keşfet</small></div>';
    return '<div class="bibo-gift-paper bibo-gift-paper-qr" aria-label="'+name+' not kartı önizlemesi"><span class="bibo-gift-signature">BİBO</span><p id="'+noteId+'" class="bibo-gift-message">'+placeholder+'</p><span class="bibo-gift-motto">Görünmez, Unutulmaz.</span>'+qr+'</div>';
  }
  function giftProductOption(name,single){
    const choice=single?'':'<label class="bibo-gift-item-label" for="biboGiftItem-'+name+'"><input type="checkbox" id="biboGiftItem-'+name+'" disabled><strong>'+name+'</strong><span>Hediye olarak seç</span></label>';
    return '<section class="bibo-gift-product" aria-label="'+name+' hediye seçeneği">'+choice+'<div class="bibo-gift-product-details" id="biboGiftProduct-'+name+'" hidden><label class="bibo-gift-note-label" for="biboGiftNote-'+name+'">'+(single?'Not kartın':name+' için not')+' <span>(isteğe bağlı)</span></label><textarea id="biboGiftNote-'+name+'" maxlength="180" rows="3" disabled autocomplete="off" placeholder="Örneğin: İyi ki varsın…"></textarea><span class="bibo-gift-count" id="biboGiftCount-'+name+'">0 / 180</span>'+giftPreviewCard(name,'biboGiftPreview-'+name,'Notunuz burada görünecek.')+'</div></section>';
  }
  function giftOption(){
    const names=giftCartNames(),single=names.length===1;
    return '<section class="bibo-gift-option" aria-label="Hediye seçeneği"><label class="bibo-gift-choice" for="biboGiftSelected"><input type="checkbox" id="biboGiftSelected"><span><strong>Hediye olarak gönder</strong><small>Dilersen seçtiğin kokuya kişisel bir mesaj ekle. Hediye paketinde fiyat bilgisi yer almayacak.</small></span></label><div class="bibo-gift-details" id="biboGiftDetails" hidden>'+(single?'':'<p class="bibo-gift-prompt">Hangi kokuyu hediye etmek istersin?</p><p class="bibo-gift-help">Bir veya daha fazla koku seçebilirsin.</p>')+names.map(name=>giftProductOption(name,single)).join('')+'<p class="bibo-gift-help" id="biboGiftSelectionStatus" role="status"></p><p class="bibo-gift-help">Tüm sipariş aynı teslimat adresine gönderilir. Teslimat alıcısının adını, adresini ve telefonunu; sipariş iletişimi için kendi e-postanı gir. Her seçilen koku için kendine ait QR kodlu bir kart hazırlanır.</p></div></section>';
  }
  function giftControls(form){
    const names=giftCartNames(),single=names.length===1;
    return names.map(name=>({name,single,pick:single?null:form.querySelector('#biboGiftItem-'+name),panel:form.querySelector('#biboGiftProduct-'+name),note:form.querySelector('#biboGiftNote-'+name),count:form.querySelector('#biboGiftCount-'+name),preview:form.querySelector('#biboGiftPreview-'+name)}));
  }
  function bindGift(form){
    const checkbox=form.querySelector('#biboGiftSelected'),details=form.querySelector('#biboGiftDetails'),status=form.querySelector('#biboGiftSelectionStatus'),items=giftControls(form);
    if(!checkbox||!details||!items.length||items.some(x=>!x.panel||!x.note||!x.count||!x.preview||(!x.single&&!x.pick)))return;
    const labels={fullName:['Ad Soyad','Teslimat alıcısının adı ve soyadı'],phone:['Telefon','Alıcının teslimat telefonu'],email:['E-posta','Sipariş e-postanız'],address:['Teslimat adresi','Alıcının teslimat adresi']};
    // If the shopper removed every selected gift, never silently gift a different product.
    const previousNames=Object.keys(draft.giftCards||{});
    if(previousNames.length&&!items.some(item=>previousNames.includes(item.name))){draft.giftSelected=false;draft.giftCards=Object.create(null);}
    checkbox.checked=draft.giftSelected===true;
    for(const item of items){
      const selected=checkbox.checked&&Object.prototype.hasOwnProperty.call(draft.giftCards||{},item.name);
      if(item.pick)item.pick.checked=selected;
      item.note.value=selected?normalizedGiftNote(draft.giftCards[item.name]):'';
    }
    function syncChoice(){
      const active=checkbox.checked,cards=Object.create(null);
      draft.giftSelected=active;details.hidden=!active;
      for(const item of items){
        if(item.pick){item.pick.disabled=!active;if(!active)item.pick.checked=false;}
        const selected=active&&(item.single||item.pick?.checked===true);
        item.panel.hidden=!selected;item.note.disabled=!selected;
        if(!selected)item.note.value='';
        const value=normalizedGiftNote(item.note.value);
        if(item.note.value!==value)item.note.value=value;
        if(selected)cards[item.name]=value;
        item.count.textContent=value.length+' / 180';
        item.preview.textContent=value.trim()||'Notunuz burada görünecek.';
      }
      draft.giftCards=cards;
      const amount=Object.keys(cards).length;
      const missing=active&&amount===0;
      checkbox.setCustomValidity(missing?'Lütfen hediye etmek istediğin en az bir kokuyu seç.':'');
      if(status)status.textContent=active?(missing?'Hediye etmek istediğin kokuyu seç.':(items.length>1?amount+' hediye kartı hazırlanacak.':'')):'';
      for(const [field,names] of Object.entries(labels)){
        const label=form.querySelector('[data-gift-label="'+field+'"]');
        if(label)label.textContent=names[active?1:0];
      }
      const name=form.querySelector('[data-delivery-field="fullName"]');
      if(name)name.placeholder=active?'Teslimat alıcısının adı ve soyadı':'Adınız ve soyadınız';
    }
    checkbox.addEventListener('change',syncChoice);
    for(const item of items){
      if(item.pick)item.pick.addEventListener('change',syncChoice);
      item.note.addEventListener('input',syncChoice);
    }
    syncChoice();
  }
  function captureGift(form){
    const checkbox=form.querySelector('#biboGiftSelected'),items=giftControls(form),cards=Object.create(null);
    draft.giftSelected=checkbox?.checked===true;
    if(draft.giftSelected)for(const item of items)if(item.note&&(item.single||item.pick?.checked===true))cards[item.name]=normalizedGiftNote(item.note.value).trim();
    draft.giftCards=cards;
    const missing=draft.giftSelected&&Object.keys(cards).length===0;
    if(checkbox)checkbox.setCustomValidity(missing?'Lütfen hediye etmek istediğin en az bir kokuyu seç.':'');
    if(missing){checkbox.reportValidity();return false;}
    return true;
  }
  function giftReviewMarkup(){
    const names=giftPrintNames();
    if(!names.length)return '';
    const cards=names.map(name=>'<section class="bibo-gift-review-product"><h4>'+name+' · Hediye</h4>'+giftPreviewCard(name,'biboGiftReviewText-'+name,'')+(giftNoteFor(name)?'':'<p class="bibo-gift-help">Kişisel not eklenmedi.</p>')+'</section>').join('');
    return '<section class="bibo-gift-review" aria-label="Hediye siparişi"><div class="bibo-review-top"><h3>Hediye olarak gönderilecek</h3><button class="bibo-edit-link" type="button" onclick="guestCheckout()">Düzenle</button></div>'+cards+'<p class="bibo-gift-help">Yalnızca seçilen kokular için kart hazırlanır. Hediye paketinde fiyat bulunmaz.</p><div class="bibo-gift-test-tools"><small>Yalnızca test · Paket hazırlama önizlemesi</small><button type="button" id="biboGiftPrintPreview" class="bibo-member-button">Hediye kartlarını önizle / yazdır</button><p id="biboGiftPrintStatus" role="status" class="bibo-gift-help"></p></div></section>';
  }
  function bindGiftReview(){
    for(const name of giftPrintNames()){
      const note=content.querySelector('#biboGiftReviewText-'+name);
      if(note)note.textContent=giftNoteFor(name);
    }
    const button=content.querySelector('#biboGiftPrintPreview');
    if(button)button.addEventListener('click',openGiftPrint);
  }
  function giftQrSvg(name){
    const rows=giftQrRows[name];
    if(!Array.isArray(rows)||rows.length!==41)return '';
    let path='';
    rows.forEach((hex,y)=>{
      const bits=parseInt(hex,16).toString(2).padStart(41,'0');
      for(let x=0;x<41;x++)if(bits[x]==='1')path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" shape-rendering="crispEdges" role="img" aria-label="'+name+' koku portresi QR kodu"><rect width="49" height="49" fill="white"/><path d="'+path+'" fill="#000"/></svg>';
  }
  function giftPrintNames(){
    return draft.giftSelected===true?giftCartNames().filter(name=>Object.prototype.hasOwnProperty.call(draft.giftCards||{},name)):[];
  }
  function giftPrintMarkup(names){
    return names.map(name=>'<section class="gift-print-page"><article class="gift-print-card" aria-label="'+name+' tek yüzlü hediye kartı"><div class="brand">BİBO</div><p class="message" data-gift-print-note="'+name+'"></p><p class="motto">Görünmez, Unutulmaz.</p><div class="gift-qr-panel"><strong>'+name+'</strong><a class="qr" href="'+giftQrOrigin+'/koku-portresi/'+name.toLowerCase()+'" target="_blank" rel="noopener" aria-label="'+name+' dijital kitabını aç">'+giftQrSvg(name)+'</a><p class="scan">Koku portreni keşfet</p></div></article><p class="side-label">'+name+'</p></section>').join('');
  }
  function openGiftPrint(){
    if(draft.giftSelected!==true)return;
    const status=content.querySelector('#biboGiftPrintStatus'),names=giftPrintNames();
    if(!names.length){if(status)status.textContent='Sepete uygun bir koku ekleyin.';return;}
    const w=window.open('','_blank');
    if(!w){if(status)status.textContent='Yeni pencereye izin verip tekrar deneyin.';return;}
    w.opener=null;
    const d=w.document;
    // Only allowlisted product names and pre-generated QR matrices enter markup.
    // The personal note enters the transient document by textContent only.
    d.open();
    d.write('<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>BİBO · Hediye kartı baskı önizlemesi</title><style>'+giftPrintCss+'</style></head><body><header><h1>Hediye kartı</h1><p>Test baskısı · 90 × 60 mm · Tek yüz · Her seçilen hediye kokusu için ayrı kart.</p><p>Alıcının paketine fiyat içeren sipariş özeti koymayın. Fatura ve ödeme bilgileri alıcıya değil, sipariş sahibine yönelik ayrı akışta hazırlanmalıdır.</p><p>A4 veya A3, dikey, gerçek boyut (%100), tek taraflı baskı. Kartlar aynı sayfaya sığdığı kadar dizilir. Tarayıcı üstbilgi ve altbilgilerini kapatın; kartları çerçevelerinden kesebilirsiniz. Önce bir deneme baskısıyla ölçüleri ve QR kodunu kontrol edin. QR kodları şu an test kitapçıklarına gider.</p><button type="button" id="giftPrint">Yazdır / PDF kaydet</button></header><main>'+giftPrintMarkup(names)+'</main></body></html>');
    d.close();
    for(const element of d.querySelectorAll('[data-gift-print-note]')){
      const name=element.getAttribute('data-gift-print-note');
      const message=giftNoteFor(name).replace(/\s+/gu,' ').trim();
      element.textContent=message;
      if(message.length>125)element.classList.add('long');
      else if(message.length>80)element.classList.add('medium');
    }
    d.getElementById('giftPrint').addEventListener('click',()=>w.print());
    if(status)status.textContent='Baskı önizlemesi yeni pencerede açıldı.';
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
#modal .bibo-gift-prompt{font-size:15px!important;font-weight:650;color:#392e21;margin:0!important}
#modal .bibo-gift-product{display:grid;gap:8px;min-width:0}
#modal .bibo-gift-item-label{display:flex;align-items:center;min-height:46px;gap:9px;padding:10px 9px!important;margin:0!important;border:1px solid #b7a68b;border-radius:5px;background:#fffdf7;cursor:pointer;font-size:14px!important;letter-spacing:normal!important;text-transform:none!important;color:#392e21}
#modal .bibo-gift-item-label input[type="checkbox"]{appearance:auto!important;-webkit-appearance:checkbox!important;flex:none;accent-color:#71562e;width:20px!important;min-width:20px!important;height:20px!important;margin:0!important;padding:0!important}
#modal .bibo-gift-item-label strong{font-size:14px;letter-spacing:.03em}
#modal .bibo-gift-item-label span{font-size:11px;color:#6b5944;margin-left:auto;text-align:right;line-height:1.3}
#modal .bibo-gift-product-details{display:grid;min-width:0;gap:7px;padding-bottom:8px}
#modal .bibo-gift-product-details[hidden]{display:none!important}
#modal .bibo-gift-review-product{border-top:1px solid #d9c9b2;margin-top:12px;padding-top:10px}
#modal .bibo-gift-review-product h4{margin:0 0 6px!important;font-size:14px!important;letter-spacing:.03em;color:#463725}

#modal .bibo-gift-note-label{font-size:14px!important;font-weight:650;letter-spacing:0!important;text-transform:none!important;margin:0!important;color:#392e21}
#modal .bibo-gift-note-label span{font-weight:400;color:#665844}
#modal textarea[id^="biboGiftNote-"]{display:block;box-sizing:border-box;width:100%!important;max-width:100%;min-height:88px;resize:vertical;padding:12px!important;background:#fffcf6!important;color:#30291f!important;border:1px solid #a38b68!important;border-radius:5px!important;font:400 16px/1.5 system-ui,sans-serif!important;letter-spacing:normal!important;overflow-wrap:anywhere}
#modal textarea[id^="biboGiftNote-"]:focus-visible,#modal #biboGiftSelected:focus-visible{outline:2px solid #71562e;outline-offset:3px}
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
#modal .bibo-gift-paper-qr{display:grid;grid-template-columns:minmax(0,1fr) minmax(78px,30%);grid-template-rows:auto minmax(66px,1fr) auto;gap:8px 10px;align-items:center;min-height:170px;padding:13px 12px}
#modal .bibo-gift-paper-qr .bibo-gift-signature{grid-row:1;grid-column:1/-1;justify-self:center}
#modal .bibo-gift-paper-qr .bibo-gift-message{grid-row:2;grid-column:1;min-width:0;align-self:center;font:italic 400 16px/1.4 Georgia,serif!important;line-height:1.4!important}
#modal .bibo-gift-paper-qr .bibo-gift-motto{grid-row:3;grid-column:1;align-self:end;font-size:9px;letter-spacing:.02em}
#modal .bibo-gift-qr-panel{grid-column:2;grid-row:2/4;display:flex;min-width:0;flex-direction:column;align-items:center;justify-content:flex-end;align-self:end;gap:4px;text-align:center}
#modal .bibo-gift-qr-panel strong{font:650 10px/1.15 system-ui,sans-serif;letter-spacing:.04em;color:#60451f}
#modal .bibo-gift-qr-panel small{font:400 9px/1.3 system-ui,sans-serif;color:#60451f;display:block;overflow-wrap:normal}
#modal .bibo-gift-qr{width:100%;max-width:108px;min-width:72px;aspect-ratio:1;display:block;line-height:0!important;background:white!important;border:0!important;padding:0!important;margin:0!important;border-radius:0!important}
#modal .bibo-gift-qr svg{display:block;width:100%;height:100%;max-width:100%;aspect-ratio:1}
#modal .bibo-gift-qr:focus-visible{outline:2px solid #71562e;outline-offset:3px}
#modal .bibo-gift-test-tools{display:grid;gap:7px;margin-top:12px;padding:12px;border:1px dashed #ad9671;border-radius:5px}
#modal .bibo-gift-test-tools small{font-size:12px;color:#625749}
#modal .bibo-gift-test-tools button{margin:0!important;min-height:44px}
@media(max-width:650px){#modal .bibo-gift-option{padding:13px}#modal .bibo-gift-paper{padding:19px 15px;min-height:135px}#modal .bibo-gift-message{font-size:17px!important}#modal .bibo-gift-paper-qr{padding:12px 9px;gap:7px 8px;grid-template-columns:minmax(0,1fr) minmax(76px,31%)}#modal .bibo-gift-paper-qr .bibo-gift-message{font-size:15px!important}}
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
  once(submitAnchor,'      if(!form.reportValidity())return;\n      if(!captureGift(form))return;\n      renderReview();');
  const reviewAnchor='<p data-review="contact"></p></section><section class="bibo-payment-preview">';
  once(reviewAnchor,'<p data-review="contact"></p></section>\'+giftReviewMarkup()+\'<section class="bibo-payment-preview">');
  // Anchor the final textContent-only rendering, not a dynamic field string.
  const endReview="  }\n  window.biboGuestContinue=function(){";
  once(endReview,'    bindGiftReview();\n'+endReview);
  return html.replace(/<\/html>$/,'<style id="bibo-gift-v72">'+css+'</style></html>');
}
module.exports=decorateGiftPreview;
