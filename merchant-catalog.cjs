'use strict';
// V49: Merchant Center preparation. Never submits data or publishes live XML.
// Catalog input is a snapshot; inventory/checkout must be synchronized before export.
const LIVE='https://www.biboparfum.com';
// V50: product-to-GTIN assignment explicitly confirmed by the brand owner.
// Reserved, unassigned GTINs are deliberately excluded from this public repository.
const assignedGtins=Object.freeze({
  "REGALE": "8685373829001",
  "POTERE": "8685373829018",
  "ETERNO": "8685373829025",
  "AUREA": "8685373829032",
  "PERLA": "8685373829049",
  "FIORE": "8685373829056"
});
function productGtin(name){
  const code=assignedGtins[name];
  if(!validGtin(code)||code.length!==13)throw Error('Missing or invalid assigned GTIN: '+name);
  return code;
}
const stockConfirmedOn='2026-12-30';
const available=new Set(['REGALE','POTERE','ETERNO','AUREA','PERLA','FIORE']);
const xml=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
function prepareMerchantCatalog(products,info,origin){
  return {
    status:'draft-not-for-submission',
    stock_snapshot_date:stockConfirmedOn,
    stock_note:'Başlangıç stoğunun mevcut olduğu marka sahibi tarafından bildirildi. Anlık stok veya satış entegrasyonu değildir.',
    target_country:'TR',language:'tr',currency:'TRY',
    shipping:{country:'TR',price:'0.00 TRY',dispatch:'1–3 iş günü içinde kargoya teslim; taşıma süresi ayrıca doğrulanacak.'},
    missing:['Canlı alan adı doğrulaması','Çalışan ödeme, sipariş ve güncel stok entegrasyonu','Canlı ürün sayfalarında fiyat ve stok uyumu','Merchant Center teslimat ve iade ayarlarının doğrulanması'],
    products:products.map((p,i)=>{
      const item=info[i],slug=p.name.toLowerCase();
      return {
        id:'bibo-'+slug,
        title:'BİBO '+p.name+' '+p.cat+' Parfümü Extrait de Parfum 50 ml',
        description:item.schema.description,
        brand:'BİBO',product_type:'Parfüm > '+p.cat+' Parfümleri',
        price:Number(item.price).toFixed(2)+' TRY',
        availability:available.has(p.name)?'in_stock':null,
        gtin:productGtin(p.name),condition:'new',
        intended_live_link:LIVE+'/parfum/'+slug,
        intended_live_image_link:LIVE+'/'+p.img,
        preview_link:item.url,preview_image_link:item.image
      };
    })
  };
}
function validGtin(code){
  if(typeof code!=='string'||! /^(?:\d{8}|\d{12}|\d{13}|\d{14})$/.test(code)||/^0+$/.test(code))return false;
  let sum=0,weight=3;
  for(let i=code.length-2;i>=0;i--){sum+=Number(code[i])*weight;weight=weight===3?1:3}
  return (10-sum%10)%10===Number(code.at(-1));
}
// Offline exporter only; not invoked by Vercel builds. Future integration must supply
// real catalog rows and explicit launch confirmations; it must never use the draft.
function buildMerchantFeed(catalog,checks={}){
  const required=['domainVerified','checkoutVerified','inventorySynchronized','landingPagesVerified','shippingAndReturnsVerified','gtinsVerified'];
  if(catalog.status!=='verified-live'||required.some(k=>checks[k]!==true))throw Error('Merchant export blocked: launch verification required');
  const rows=catalog.products;
  if(!Array.isArray(rows)||rows.length!==6)throw Error('Merchant export blocked: expected six products');
  const ids=new Set(),gtins=new Set();
  for(const row of rows){
    const slug=row.id?.slice(5);
    if(!available.has(slug?.toUpperCase())||row.id!=='bibo-'+slug||ids.has(row.id)||!validGtin(row.gtin)||row.gtin!==productGtin(slug.toUpperCase())||gtins.has(row.gtin.replace(/^0+/,'')))throw Error('Merchant export blocked: invalid or duplicate ID/GTIN');
    ids.add(row.id);gtins.add(row.gtin.replace(/^0+/,''));
    if(row.brand!=='BİBO'||!row.title||row.title.length>150||!row.description||row.description.length>5000||!row.product_type||!/^\d+\.\d{2} TRY$/.test(row.price)||Number.parseFloat(row.price)<=0||!['in_stock','out_of_stock'].includes(row.availability)||row.condition!=='new')throw Error('Merchant export blocked: invalid product data: '+row.id);
    if(row.link!==LIVE+'/parfum/'+slug||typeof row.image_link!=='string'||!row.image_link.startsWith(LIVE+'/assets/'))throw Error('Merchant export blocked: invalid live URL: '+row.id);
  }
  if(catalog.shipping?.country!=='TR'||catalog.shipping?.price!=='0.00 TRY')throw Error('Merchant export blocked: verify shipping terms');
  const tags=['id','title','description','link','image_link','price','availability','condition','brand','gtin','product_type'];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>BİBO Parfüm</title><link>'+LIVE+'</link><description>BİBO Extrait de Parfum koleksiyonu</description>\n'+rows.map(row=>'<item>'+tags.map(k=>'<g:'+k+'>'+xml(row[k])+'</g:'+k+'>').join('')+'<g:shipping><g:country>TR</g:country><g:price>0.00 TRY</g:price></g:shipping></item>').join('\n')+'\n</channel></rss>\n';
}
module.exports={prepareMerchantCatalog,buildMerchantFeed,validGtin,productGtin};
