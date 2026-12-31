'use strict';
// V64 — single offline template and six original editorial stories. Preview only.
const BOOKS={
  "REGALE": {
    "tagline": "Duruşunla iz bırak.",
    "headline": "Gücün sakin hâli",
    "story": [
      "Bazı kokular ilk anda dikkat çekmek yerine zamanla kendini belli eder. REGALE, taze narenciyenin açık ve canlı hissiyle odunsu derinliği yan yana getirir. Ortaya ne yalnızca ferah ne de bütünüyle ağır bir karakter çıkar: ölçülü, dengeli bir bütün.",
      "Bu portre, gösterişten çok özenli bir duruşu ve sade detayların gücünü seviyorsan sana tanıdık gelebilir. Bazen bir ortamda bırakmak istediğin iz, fazlasını anlatmak değil; kendine uygun olanı seçmekten gelir."
    ],
    "quote": "Kendini anlatmak için her zaman daha fazlasına ihtiyacın yok.",
    "impressions": [
      "Bergamot ve limonun aydınlık başlangıcı, siyah frenk üzümü yaprağı akoruyla daha yeşil bir his kazanır.",
      "Ananasın meyvemsi karakteri pembe biberin canlılığı ve yasemin akoruyla buluşur.",
      "Huş ağacı, paçuli ve misk akoru kompozisyona odunsu, dengeli bir kapanış verir."
    ],
    "moments": [
      [
        "Gündelik duruş",
        "İşe giderken ya da özenli bir günlük kombinle temiz, ferah bir koku deneyimi aradığında."
      ],
      [
        "Özel bir buluşma",
        "Sade bir ceket veya gömlekle, kokunun tarzını desteklemesini istediğinde."
      ],
      [
        "Gündüzden akşama",
        "Tek bir koku seçip günün farklı anlarında onun karakterini gözlemlemek istediğinde."
      ]
    ],
    "prompts": [
      "Bir ortama girdiğinde nasıl bir izlenim bırakmak istersin?",
      "Güçlü bir duruş senin için sessizlik mi, görünürlük mü?",
      "REGALE'i ilk kez hangi anınla hatırlamak istersin?"
    ],
    "signoff": "Duruşun sana ait. Kokun da öyle."
  },
  "POTERE": {
    "tagline": "Sıcaklığın ardındaki güç.",
    "headline": "Derinliği olan bir enerji",
    "story": [
      "POTERE'nin karakteri iki farklı hissin karşılaşmasıdır. Nane, bergamot ve lavanta canlı bir başlangıç sunarken tonka fasulyesi ve benzoin daha sıcak bir derinlik oluşturur. Bu karşıtlık, ferahlıkla sıcaklığı aynı kokuda arayanlar için belirgin bir karakter yaratır.",
      "Eğer bir kokuda tanıdık bir sıcaklığın yanında dikkat çekici bir dokunuş seviyorsan POTERE'yi kendi tarzınla ilişkilendirebilirsin. Kokunun sana yakışıp yakışmadığını belirleyen şey yoğunluğu kadar, hangi anlarda onu seçmek istediğindir."
    ],
    "quote": "Bazen en güçlü iz, sıcaklığın içinden gelir.",
    "impressions": [
      "Nane ve bergamot, lavantanın aromatik dokusuyla canlı bir başlangıç kurar.",
      "Tonka fasulyesi kokunun daha sıcak ve yumuşak tarafını belirginleştirir.",
      "Benzoin, kompozisyonu sıcak ve reçinemsi bir izlenimle tamamlar."
    ],
    "moments": [
      [
        "Serin günler",
        "Sıcak koku karakterlerinden hoşlandığın sonbahar ve kış günlerinde."
      ],
      [
        "Akşam şıklığı",
        "Akşam buluşmaları ve kokunun kombininin belirgin bir parçası olmasını istediğin ortamlarda."
      ],
      [
        "Kendi ritmin",
        "Rahat bir akşamda, sıcak aromatik notaların tende nasıl değiştiğini keşfetmek için."
      ]
    ],
    "prompts": [
      "Bir kokuda seni daha çok ferahlık mı, sıcaklık mı kendine çeker?",
      "Özel bir akşamı unutulmaz yapan ayrıntı nedir?",
      "POTERE sana hangi mevsimi ya da anıyı çağrıştırıyor?"
    ],
    "signoff": "Kendine ait sıcaklığı taşı."
  },
  "ETERNO": {
    "tagline": "Kendi ritminde kal.",
    "headline": "Özgünlüğün canlı hâli",
    "story": [
      "ETERNO, alışılmış odunsu ve narenciye ağırlıklı açılışlardan farklı bir yol izler. Tropikal meyvelerin canlı dokusu, çiçeksi bir geçiş ve miskli, odunsu bir temel ile dengelenir. İlk izlenimde meyvemsi olan karakter, teninde farklı bir yön kazanabilir.",
      "Eğer kokularla yeni hatıralar biriktirmeyi, gündelik tarzına canlılık katmayı veya klasik seçeneklerin dışına çıkmayı seviyorsan bu portre sana yakın gelebilir. ETERNO'nun hikâyesini belirleyen asıl şey, ona eşlik ettirdiğin kendi yaşam ritmindir."
    ],
    "quote": "Her zaman aynı izden yürümek zorunda değilsin.",
    "impressions": [
      "Çarkıfelek meyvesi ve diğer meyveler, sıcak kum akoruyla renkli bir başlangıç oluşturur.",
      "Müge, meyvemsi açılışa ince ve çiçeksi bir geçiş sağlar.",
      "Heliotrop, sandal ağacı, vanilya, paçuli ve misk daha yumuşak bir temel kurar."
    ],
    "moments": [
      [
        "Şehirde bir gün",
        "Rahat, enerjik bir kombinle gündelik buluşmalarda."
      ],
      [
        "Hafta sonu",
        "Sevdiğin insanlarla geçirdiğin keyifli ve kendiliğinden anlarda."
      ],
      [
        "Farklı bir seçim",
        "Klasik kokuların dışına çıkmak ve meyvemsi bir karakter denemek istediğinde."
      ]
    ],
    "prompts": [
      "Gündelik hayatında kendine ayırdığın en keyifli an hangisi?",
      "Yeni bir koku denerken seni ne heyecanlandırır?",
      "ETERNO'yu bir renkle ilişkilendirsen hangi renk olurdu?"
    ],
    "signoff": "İzinin rengi sana ait."
  },
  "AUREA": {
    "tagline": "Zarafetin güçlü yanı.",
    "headline": "Sıcaklıkla derinleşen zarafet",
    "story": [
      "AUREA, acı bademin farklı açılışını beyaz çiçeklerin yumuşak karakteri ve kakaonun sıcaklığıyla buluşturur. Yasemin ve sümbülteberin çiçeksi dokusu, kavrulmuş tonka fasulyesi ve kakao ile daha derin bir izlenime dönüşür.",
      "Bu portre, zarafeti yalnızca hafif ve narin bir his olarak görmeyenler için yazıldı. Bir kokuda hem özenli bir detay hem de güçlü bir sıcaklık arıyorsan AUREA'yı özel anlarının bir parçası olarak düşünebilirsin."
    ],
    "quote": "Zarafet, kendini saklamak zorunda değildir.",
    "impressions": [
      "Acı badem, kendine özgü ve dikkat çekici bir başlangıç sunar.",
      "Sambac yasemini ile sümbülteber kokunun beyaz çiçekli yüzünü ortaya çıkarır.",
      "Kavrulmuş tonka ve kakao, çiçeksi karaktere sıcak bir derinlik verir."
    ],
    "moments": [
      [
        "Özel bir akşam",
        "Özenle hazırlandığın kutlamalar ve akşam buluşmalarında."
      ],
      [
        "Şık bir kombin",
        "Kokunu zarif ama belirgin bir aksesuar olarak düşünmek istediğinde."
      ],
      [
        "Kendine ait bir an",
        "Sıradan bir günü de özel hissettiren bir ritüelle tamamlamak istediğinde."
      ]
    ],
    "prompts": [
      "Bir gününü özel hissettiren küçük ayrıntı nedir?",
      "Zarafet senin için sadelik mi, ifade gücü mü?",
      "AUREA'yı hangi hatırayla özdeşleştirmek istersin?"
    ],
    "signoff": "Zarafetini kendi biçiminde yaşa."
  },
  "PERLA": {
    "tagline": "Dengenin özgür hâli.",
    "headline": "Ferahlık ve sıcaklık arasında",
    "story": [
      "PERLA'nın kendine özgü yönü, aromatik lavanta ile beyaz çiçeklerin aynı hikâyede buluşmasıdır. Neroli ve mandalina canlı bir başlangıç verirken vanilya, misk ve odunsu dokunuşlar daha yumuşak bir izlenime eşlik eder.",
      "Eğer tek bir kokuda hem ferahlık hem de sıcaklık arıyorsan PERLA'yı gününün farklı bölümlerine taşıyabilirsin. Bu portre, bir tarza sıkışmak zorunda olmadığını hatırlatan bir denge fikrinden yola çıkar."
    ],
    "quote": "Kendi dengen, başkasının kalıbına sığmak zorunda değil.",
    "impressions": [
      "Neroli ve mandalina, aydınlık ve narenciyeli bir başlangıç oluşturur.",
      "Fransız lavantası, Fas portakal çiçeği ve Sambac yasemini aromatik çiçeksi bir kalp kurar.",
      "Bourbon vanilyası, misk, gri amber ve sedir sıcak, yumuşak bir temel sağlar."
    ],
    "moments": [
      [
        "Gündelik özen",
        "İşe, okula ya da günlük planlarına hazırlanırken aromatik çiçeksi bir karakter aradığında."
      ],
      [
        "Gündüzden akşama",
        "Programın değişirken aynı kokuya farklı kombinlerle eşlik etmek istediğinde."
      ],
      [
        "Kendine ayırdığın zaman",
        "Kendi başına kahve içtiğin, yürüdüğün veya sakinleştiğin anlarda."
      ]
    ],
    "prompts": [
      "Senin için iyi hissetmek daha çok sakinlik mi, özgürlük mü?",
      "Bir günün içinde kendine ne kadar alan açıyorsun?",
      "PERLA'nın aromatik ve sıcak taraflarından hangisi sana daha yakın geliyor?"
    ],
    "signoff": "Dengen, senin seçimin."
  },
  "FIORE": {
    "tagline": "Aydınlık bir iz.",
    "headline": "Ferahlığın zarif hâli",
    "story": [
      "FIORE, narenciye ve beyaz şeftalinin aydınlık hissini portakal çiçeği, vetiver ve miskli bir temel ile birleştirir. Meyvemsi ve çiçeksi ayrıntıları, ferah bir koku karakterini keşfetmek isteyenler için bir araya gelir.",
      "Eğer sade bir kombin, temiz bir his ve hafifliği çağrıştıran kokular seni cezbediyorsa FIORE bu tercihlerinle bağ kurabileceğin bir portre sunar. Gösterişsiz bir ayrıntının da unutulmaz bir anıya dönüşebileceğini hatırlatır."
    ],
    "quote": "Bazen en kalıcı hatıralar en sade ayrıntılardan doğar.",
    "impressions": [
      "Bergamot, mandalina ve beyaz şeftali, meyvemsi ve aydınlık bir başlangıç kurar.",
      "Portakal çiçeği, su perisi ve vetiver kompozisyona çiçeksi bir geçiş kazandırır.",
      "Akigalawood, Ambrofix ve misk kokunun daha yumuşak, miskli temelini oluşturur."
    ],
    "moments": [
      [
        "Güne başlarken",
        "Temiz ve ferah bir koku karakteri istediğin günlük hazırlığında."
      ],
      [
        "İlkbahar ve yaz",
        "Aydınlık narenciye ve meyvemsi-çiçeksi hissi sevdiğin günlerde."
      ],
      [
        "Sade bir buluşma",
        "Hafif görünümlü bir kombinle, kokunun doğal bir ayrıntı olmasını istediğinde."
      ]
    ],
    "prompts": [
      "Ferahlık sana hangi yeri veya anıyı hatırlatıyor?",
      "Bir kokuda senin için en güzel ayrıntı nedir?",
      "FIORE ile kendine ait hangi yeni hatırayı biriktirmek istersin?"
    ],
    "signoff": "Işığını kendi biçiminde taşı."
  }
};
const CSS="\n:root{color-scheme:light;--ink:#29251f;--muted:#675f53;--paper:#fbf8f1;--back:#e9e3d7;--gold:#8a6b3e;--rule:#cbbdA8;--dark:#24211d}\n*{box-sizing:border-box}\nhtml{scroll-behavior:smooth;scroll-padding-top:90px}\nbody{margin:0;background:var(--back);color:var(--ink);font:16px/1.65 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-synthesis:none}\na{color:inherit;text-decoration:none}\nbutton{font:inherit;cursor:pointer}\na:focus-visible,button:focus-visible{outline:3px solid #b89755;outline-offset:3px}\nh1,h2,h3,p,blockquote{margin:0}\nh1,h2,h3{font-family:Georgia,\"Times New Roman\",serif;font-weight:400;line-height:1.12}\np{max-width:70ch}\n.topbar{position:sticky;top:0;z-index:10;background:#f7f3e9;border-bottom:1px solid var(--rule);padding:10px max(18px,calc((100% - 940px)/2));display:flex;justify-content:space-between;align-items:center;gap:12px}\n.topbar a,.topbar button{padding:10px 13px;min-height:44px;display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:600;border:1px solid transparent;border-radius:5px;white-space:normal;text-align:left}\n.topbar button{border-color:#a99575;background:transparent;color:#443520;white-space:nowrap}\n.topbar a:hover,.topbar button:hover{background:#e9dfcc}\n.book{max-width:930px;width:100%;margin:0 auto;padding:26px 18px 32px;display:grid;gap:20px}\n.sheet{background:var(--paper);border:1px solid #cfc4b1;border-radius:3px;padding:clamp(26px,6vw,66px);display:flex;flex-direction:column;gap:23px;box-shadow:0 6px 20px #352b1d09;min-width:0;overflow-wrap:break-word}\n.cover{background:var(--dark);color:#f9f1e1;padding:clamp(24px,5vw,58px);min-height:560px;overflow:hidden;position:relative}\n.cover-logo{width:72px;height:72px;object-fit:contain;align-self:flex-start}\n.cover-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,60px);align-items:center;flex:1}\n.kicker{display:block;text-transform:uppercase;letter-spacing:.19em;font-size:12px;font-weight:650;color:#7e6137}\n.cover .kicker{color:#d5bd8c;letter-spacing:.2em}\n.cover h1{font-size:clamp(49px,8vw,86px);letter-spacing:-.035em;margin:15px 0 20px;overflow-wrap:normal}\n.cover .tagline{font:italic clamp(24px,3.7vw,38px)/1.25 Georgia,serif;color:#e0c894;max-width:19ch}\n.cover .product-meta{color:#d8cdbb;margin-top:20px;font-size:14px}\n.photo{background:radial-gradient(ellipse at 50% 42%,var(--tone),#e7dfce 90%);padding:20px;border-radius:2px;display:grid;place-items:center;min-width:0;border:1px solid #d0be9d}\n.photo img{display:block;width:100%;height:clamp(285px,40vw,430px);object-fit:contain;mix-blend-mode:multiply}\n.cover-base{border-top:1px solid #9f8b6c66;padding-top:15px;color:#d6ccb8;font-size:13px;letter-spacing:.06em}\n.chapter-head{display:flex;flex-direction:column;gap:11px}\n.chapter-head h2{font-size:clamp(32px,5vw,51px);max-width:20ch;letter-spacing:-.02em}\n.rule{height:1px;background:var(--rule);width:100%}\n.character{display:flex;flex-wrap:wrap;gap:9px}\n.character span{border:1px solid #b6a68d;border-radius:2px;padding:5px 12px;font-size:14px;color:#5b482c;background:#f1ebdf}\n.prose{display:grid;gap:15px;color:#403a32}\n.quote{border-left:2px solid #a58653;padding:16px 0 16px 20px;font:italic clamp(22px,3.6vw,30px)/1.35 Georgia,serif;color:#755b34;max-width:29ch}\n.notes{display:grid;gap:14px}\n.note{border-bottom:1px solid var(--rule);display:grid;grid-template-columns:74px minmax(0,1fr);gap:18px;align-items:start;padding:14px 0 18px}\n.note:last-child{border:0;padding-bottom:0}\n.note-mark{color:#87643a;font:400 35px/1 Georgia,serif;text-align:center;margin-top:4px}\n.note h3{font-size:23px;margin-bottom:6px}\n.note .ingredients{font-size:14px;color:#72562f;font-weight:650;margin:0 0 8px}\n.note .impression{font-size:15px;line-height:1.55;color:#50483d}\n.note-caption,.small{font-size:13px;color:var(--muted);line-height:1.5}\n.moments{display:grid;gap:12px}\n.moment{border-top:1px solid var(--rule);padding-top:14px;display:grid;grid-template-columns: minmax(0,1fr) minmax(0,1.55fr);gap:16px}\n.moment h3{font-size:22px}\n.moment p{color:#51493f}\n.ritual{background:#f1ebdf;border:1px solid var(--rule);border-radius:3px;padding:18px;display:grid;gap:9px}\n.ritual h3{font-size:23px}\n.ritual p{font-size:14px;line-height:1.5}\n.reflect{display:grid;gap:16px;list-style:none;padding:0;margin:0;counter-reset:question}\n.reflect li{counter-increment:question;position:relative;padding:0 0 17px 42px;border-bottom:1px solid var(--rule);font-size:16px}\n.reflect li:before{content:counter(question,decimal-leading-zero);position:absolute;top:0;left:0;font:400 20px/1.3 Georgia,serif;color:#8a6b3e}\n.reflect li:last-child{border:0}\n.closing{margin-top:4px;border-top:1px solid var(--rule);padding-top:24px;display:grid;gap:13px}\n.closing .signoff{font:italic clamp(26px,4vw,35px)/1.25 Georgia,serif;color:#71562e}\n.closing .thanks{font-size:15px;color:#50483d}\n.book-end{display:flex;justify-content:center;padding:4px 10px 20px}\n.book-end a{min-height:44px;display:inline-flex;align-items:center;text-decoration:underline;text-underline-offset:4px;color:#65502f;font-size:14px;font-weight:600}\n.library{max-width:1000px;margin:auto;padding:clamp(30px,6vw,70px) 18px 50px}\n.library header{display:grid;gap:12px;margin-bottom:27px}\n.library h1{font-size:clamp(38px,6vw,60px)}\n.library .intro{color:#554d41;max-width:65ch}\n.book-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}\n.book-card{background:var(--paper);border:1px solid #cbbca4;border-radius:3px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0;transition:transform .2s ease,border-color .2s}\n.book-card:hover{transform:translateY(-3px);border-color:#8a6b3e}\n.book-card .photo{padding:10px}\n.book-card .photo img{height:220px}\n.book-card h2{font-size:29px}\n.book-card .tagline-mini{color:#735b36;font-size:15px;line-height:1.4;min-height:42px}\n.book-card .open{font-size:14px;font-weight:600;border-top:1px solid var(--rule);padding-top:12px;margin-top:auto;display:block;min-height:44px}\n@media(max-width:700px){\n .book{padding:12px 10px 20px;gap:12px}\n .sheet{padding:24px 20px;gap:19px}\n .cover{min-height:0;gap:20px;padding:25px 22px}\n .cover-logo{width:59px;height:59px}\n .cover-body{grid-template-columns:1fr;gap:19px}\n .cover h1{font-size:clamp(47px,12vw,66px);margin:10px 0 12px}\n .cover .tagline{font-size:25px}\n .cover .product-meta{margin-top:12px}\n .photo{padding:12px}\n .photo img{height:clamp(215px,65vw,290px)}\n .topbar{padding:8px 10px;gap:4px}\n .topbar button,.topbar a{padding:8px 9px;font-size:13px}\n .note{grid-template-columns:36px minmax(0,1fr);gap:12px}\n .note-mark{font-size:28px}\n .moment{grid-template-columns:1fr;gap:7px}\n .book-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n .book-card{padding:11px;gap:9px}\n .book-card .photo img{height:clamp(130px,41vw,220px)}\n .book-card h2{font-size:24px}\n .book-card .tagline-mini{font-size:14px;min-height:0}\n}\n@media(max-width:360px){.book-card h2{font-size:21px}.sheet{padding:22px 17px}.book{padding:10px 8px}.topbar a,.topbar button{font-size:12px;padding:8px}}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.book-card{transition:none}}\n@page{size:A5 portrait;margin:10mm}\n@media print{\n html,body{background:#fff;color:#222;font-size:10.5pt;line-height:1.45}\n *{-webkit-print-color-adjust:exact;print-color-adjust:exact}\n .topbar,.book-end{display:none!important}\n .book{display:block;margin:0;padding:0;max-width:none}\n .sheet{border:0;border-radius:0;box-shadow:none;padding:8mm;gap:4mm;break-after:page;break-inside:avoid;min-height:0;overflow:visible}\n .sheet:last-of-type{break-after:auto}\n .cover{min-height:175mm;padding:9mm;gap:5mm}\n .cover-logo{width:14mm;height:14mm}\n .cover-body{display:block}\n .cover h1{font-size:34pt;margin:3mm 0}\n .cover .tagline{font-size:22pt}\n .cover .product-meta{font-size:10pt;margin:3mm 0}\n .cover .photo{margin-top:4mm;padding:3mm;height:78mm}\n .cover .photo img{height:72mm;max-height:72mm}\n .cover-base{font-size:10pt;margin-top:4mm}\n .chapter-head{gap:2mm}\n .chapter-head h2{font-size:27pt}\n .kicker{font-size:9pt}\n .character{gap:2mm}\n .character span{font-size:10pt;padding:1.2mm 2mm}\n .prose{gap:3mm}\n .quote{font-size:18pt;padding:3mm 0 3mm 4mm}\n .note{grid-template-columns:10mm 1fr;gap:3mm;padding:2mm 0 3mm}\n .note-mark{font-size:21pt}\n .note h3,.moment h3,.ritual h3{font-size:17pt}\n .notes{gap:2mm}\n .note .ingredients,.note .impression,.ritual p,.closing .thanks{font-size:10pt;line-height:1.45}\n .note-caption,.small{font-size:9pt}\n .moments{gap:3mm}\n .moment{grid-template-columns:1fr;gap:1mm;padding-top:3mm}\n .moment p,.reflect li{font-size:10.5pt}\n .ritual{padding:3mm;gap:2mm}\n .reflect{gap:3mm}\n .reflect li{padding:0 0 4mm 10mm}\n .closing{gap:3mm;margin-top:2mm;padding-top:4mm}\n .closing .signoff{font-size:20pt}\n}\n";
function addPortraitBooklets(files,{source,products,sections,responsive}){
 const escape=v=>String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
 const decode=v=>v.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
 const match=source.match(/const quizProfiles=\[([\s\S]*?)\];/);
 if(!match)throw Error("V64: quiz profiles missing");
 const profiles=match[1].trim().split("\n").filter(line=>line.trim()).map(line=>[...line.matchAll(/'([^']*)'/g)].map(m=>m[1]));
 if(profiles.length!==products.length||profiles.some(x=>x.length!==5))throw Error("V64: portrait profile structure changed");
 const link=p=>"/koku-portresi/"+p.name.toLowerCase();
 const photo=(p,compact=false)=>{
  const filename=p.img.split("/").pop(),spec=responsive?.[filename],vs=spec?.variants||[];
  const src=vs.length?"/assets/responsive/"+(vs[1]||vs[0]).name:"/"+p.img.replace(/^\/+/,"");
  const srcset=vs.length?' srcset="'+vs.map(v=>"/assets/responsive/"+v.name+" "+v.width+"w").join(", ")+'" sizes="'+(compact?'(max-width:700px) 42vw, 260px':'(max-width:700px) 80vw, 400px')+'"':'';
  return '<div class="photo" style="--tone:'+escape(p.tone)+'"><img src="'+escape(src)+'"'+srcset+' alt="BİBO '+escape(p.name)+' Extrait de Parfum 50 ml şişesi" decoding="async" '+(compact?'loading="lazy"':'fetchpriority="high"')+'></div>';
 };
 const layout=(title,body)=>'<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="color-scheme" content="light"><title>'+escape(title)+'</title><style>'+CSS+'</style></head><body>'+body+'</body></html>';
 const head=(label,title)=>'<div class="chapter-head"><span class="kicker">'+escape(label)+'</span><h2>'+escape(title)+'</h2></div><div class="rule"></div>';
 const layers=["Üst notalar","Orta notalar","Alt notalar"];
 if(products.length!==6)throw Error("V64: expected six booklets");
 for(let i=0;i<products.length;i++){
  const p=products[i],data=BOOKS[p.name],profile=profiles[i];
  if(!data||data.impressions.length!==3||data.moments.length!==3||data.prompts.length!==3)throw Error("V64: booklet missing "+p.name);
  const layerBlock=sections[i].match(/<dl class="bibo-note-layers">([\s\S]*?)<\/dl>/)?.[1];
  if(!layerBlock)throw Error("V64: note pyramid missing "+p.name);
  const notes=[...layerBlock.matchAll(/<dd>([\s\S]*?)<\/dd>/g)].map(m=>decode(m[1]));
  if(notes.length!==3||notes.some(n=>!n||/<[^>]+>/.test(n)))throw Error("V64: note layers changed "+p.name);
  const bar='<nav class="topbar" aria-label="Kitapçık"><a href="/koku-portresi">← Kitaplığa dön</a><button type="button" onclick="window.print()">Yazdır / PDF kaydet</button></nav>';
  const cover='<section class="sheet cover" aria-label="Kapak"><img class="cover-logo" src="/assets/bibo-logo.webp" alt="BİBO" width="72" height="72"><div class="cover-body"><div><span class="kicker">BİBO Koku Portresi</span><h1>'+escape(p.name)+'</h1><p class="tagline">'+escape(data.tagline)+'</p><p class="product-meta">Extrait de Parfum · 50 ml</p></div>'+photo(p)+'</div><p class="cover-base">Görünmez, Unutulmaz.</p></section>';
  const character='<section class="sheet" aria-label="Kokunun karakteri">'+head("Kokunun karakteri",data.headline)+'<div class="character" aria-label="Koku karakteri">'+profile[3].split(" · ").map(x=>'<span>'+escape(x)+'</span>').join("")+'</div><div class="prose">'+data.story.map(x=>'<p>'+escape(x)+'</p>').join("")+'</div><blockquote class="quote">'+escape(data.quote)+'</blockquote></section>';
  const journey='<section class="sheet" aria-label="Kokunun yolculuğu">'+head("Koku yolculuğu","Üç farklı izlenim")+'<div class="notes">'+layers.map((l,j)=>'<article class="note"><span class="note-mark" aria-hidden="true">0'+(j+1)+'</span><div><h3>'+escape(l)+'</h3><p class="ingredients">'+escape(notes[j])+'</p><p class="impression">'+escape(data.impressions[j])+'</p></div></article>').join("")+'</div><p class="note-caption">Koku piramidi, kokunun zaman içindeki karakterini anlatır; notaların algılanışı tene ve kişisel deneyime göre değişebilir.</p></section>';
  const ritual='<section class="sheet" aria-label="Kokunu hayatına taşı">'+head("Kokunu hayatına taşı","Sana eşlik edebileceği anlar")+'<div class="moments">'+data.moments.map(([title,desc])=>'<article class="moment"><h3>'+escape(title)+'</h3><p>'+escape(desc)+'</p></article>').join("")+'</div><div class="ritual"><h3>Küçük bir koku ritüeli</h3><p>Temiz tene, bilek veya boyun gibi nabız noktalarına ölçülü şekilde uygulayabilirsin. Kokunun zamanla değişen karakterine dikkat et; tenindeki deneyim sana yol göstersin.</p><p>Şişeyi kapağı kapalı olarak, doğrudan güneş ışığından ve ısıdan uzak bir yerde sakla. Ürün üzerindeki güvenlik ve kullanım talimatlarına uy.</p></div></section>';
  const personal='<section class="sheet" aria-label="Kendi koku portren">'+head("Kendi koku portren","Hatıranı sen oluştur")+'<p>Bir kokunun senin için ne ifade ettiğini en iyi sen bilirsin. Bu üç soruyu kendi içinde yanıtlayarak bu portreyi sana ait bir hikâyeye dönüştürebilirsin.</p><ol class="reflect">'+data.prompts.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ol><div class="closing"><p class="signoff">'+escape(data.signoff)+'</p><p class="thanks">BİBO dünyasına hoş geldin. Kokunun güzel anlarına eşlik etmesi dileğiyle.</p><p class="small">Bu kitapçık, '+escape(p.name)+' kokusunun karakterinden ilham alan bir keşif rehberidir; kişilik testi veya kişisel psikolojik değerlendirme değildir.</p></div></section>';
  files[link(p).slice(1)+".html"]=layout("BİBO Koku Portresi | "+p.name,bar+'<main class="book">'+cover+character+journey+ritual+personal+'</main><footer class="book-end"><a href="/koku-portresi">Diğer BİBO Koku Portreleri</a></footer>');
 }
 const cards=products.map(p=>'<a class="book-card" href="'+link(p)+'">'+photo(p,true)+'<h2>'+escape(p.name)+'</h2><p class="tagline-mini">'+escape(BOOKS[p.name].tagline)+'</p><span class="open">Kitapçığı aç →</span></a>').join("");
 files["koku-portresi.html"]=layout("BİBO Koku Portreleri | Test kitaplığı",'<nav class="topbar" aria-label="Önizleme"><a href="/">← Test mağazasına dön</a></nav><main class="library"><header><span class="kicker">BİBO Koku Portresi · Test önizleme</span><h1>Altı koku, altı portre</h1><p class="intro">Her kokuya özel hazırlanan beş bölümlük dijital kitapçıkları inceleyebilirsin. Bu kitaplık şu anda yalnızca test sürümünde bulunur.</p></header><div class="book-grid">'+cards+'</div></main>');
 return files;
}
module.exports=addPortraitBooklets;
