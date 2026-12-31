'use strict';
// V66 — concrete preference-based portraits, no open-ended questionnaires.
const BOOKS={
  "REGALE": {
    "tagline": "Duruşunla iz bırak.",
    "headline": "Kendini hissettirmek, kendini göstermekten başka bir şey",
    "story": [
      "Dolabında birbiriyle kolayca uyum sağlayan birkaç iyi parça olması, her sabah ne giyeceğini düşünmekten daha hoş gelebilir. İyi ütülenmiş bir gömlek, bakımlı ayakkabılar ve temiz bir koku yeterlidir. Her ayrıntının konuşmasına gerek yoktur; bir araya geldiklerinde zaten bir şey anlatırlar.",
      "REGALE bu tür bir özenin koku karşılığı. Narenciyeyle gelen temiz başlangıcı, ananasın canlılığı ve odunsu derinliğiyle dengeleniyor. Ferah ama sıradan olmayan, iş ortamına da akşam yemeğine de yakışan bir imza arayanlara yakın duruyor."
    ],
    "quote": "En güçlü duruş bazen en az şey söyleyendir.",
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
      "Yeni tanıştığın birinin parfümünün adını hemen sormasından çok, bir sonraki karşılaşmada temiz ve karakterli kokunu hatırlaması senin için daha anlamlı olabilir.",
      "Kokunda fazla tatlılık yerine, ferah notaların ardından gelen odunsu karakteri arıyorsan, seçimin hem düzenli hem de kendine özgü bir görünüm isteğinle örtüşür.",
      "Klasik bir kombinle bile sana ait bir ayrıntı olmasını seviyorsan, REGALE o ayrıntıyı kıyafetlerinden bağımsız taşımanın bir yolu."
    ],
    "signoff": "Duruşunu başkalarına anlatmak zorunda değilsin.",
    "recognition": [
      "Gösterişli görünmek ile özenli görünmek aynı şey değil. Bir davete hazırlanırken yeni bir aksesuar eklemektense gömleğinin düzgün oturmasına, ayakkabının temizliğine ve kokunun yerinde olmasına önem veren bir tarz bu.",
      "İlk karşılaşmada bütün ilgiyi üzerine çekmek yerine, yanından ayrıldıktan sonra iyi bir iz bırakma fikri daha çekici. REGALE'nin ferah ve odunsu dengesi bu isteğe karşılık geliyor.",
      "Bu tarzda tek bir iyi seçilmiş ayrıntı, birçok dikkat çekici ayrıntıdan daha değerli. Koku da kıyafetle yarışan değil, görünümü tamamlayan parça."
    ],
    "reflectionIntro": "REGALE'nin anlattığı duruş, dışarıdan kusursuz görünme çabasından çok, özenin günlük hayatta nasıl hissedildiğiyle ilgili.",
    "thanks": "REGALE'yi seçtiğin için teşekkür ederiz. İster sıradan bir iş günü ister yıllarca hatırlayacağın bir akşam olsun, dileriz bu koku sana kendin gibi hissettiğin anları hatırlatır."
  },
  "POTERE": {
    "tagline": "Sıcaklığın ardındaki güç.",
    "headline": "Biraz sıcaklık, biraz cesaret",
    "story": [
      "Günün sonunda gündüz giydiğin kıyafeti değiştirip akşama hazırlanmanın ayrı bir keyfi vardır. Koyu renk bir üst, daha özenli bir kombin, sevdiğin bir mekân… O gün seçtiğin kokunun sabah kullandığın hafif kokudan farklı olmasını isteyebilirsin.",
      "POTERE'nin nane ve lavantadan tonka ile benzoinin sıcaklığına uzanan yapısı bu geçişe yakışıyor. Açılışı canlı olsa da asıl karakteri, sıcak ve belirgin kokulara yakınsan sende karşılık bulabilir."
    ],
    "quote": "Güçlü durmanın en güzel tarafı, yanında sıcaklığı da taşıyabilmektir.",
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
      "Sıcak kakao, vanilyalı bir tatlı ya da serin havada içilen sıcak bir içeceğin çağrıştırdığı rahatlık hoşuna gidiyorsa, tonkanın ve benzoinin kokudaki sıcaklığı sana yabancı gelmeyebilir.",
      "Gündüz işine uygun daha nötr parçaları seçip akşam kendini daha belirgin bir tarzla ifade etmek istiyorsan, POTERE bu ayrımı kokuya da taşır.",
      "Sevdiğin bir akşamı hatırladığında sadece mekânı değil, ışığı, sohbeti ve atmosferi de düşünüyorsan, bu kokuyu o anlardan birine eşlik eden küçük bir hatıraya dönüştürebilirsin."
    ],
    "signoff": "Kendi sıcaklığını da gücünü de saklama.",
    "recognition": [
      "Sabah kullandığın parfüm ile özel bir akşam için seçtiğin koku aynı olmak zorunda değil. Günün bitip kendine ayırdığın zamanın başladığını hissettiren küçük değişiklikler var.",
      "Serin bir akşamda koyu renk bir kombin, sıcak ışıklı bir mekân ve belirgin bir parfüm aynı havanın parçaları. POTERE bu atmosferi kokuya taşıyor.",
      "Bu tarz ferahlıkla yetinmiyor; kokunun sonradan ısınmasını, derinleşmesini ve akşamın havasına belirgin bir karakter katmasını önemsiyor."
    ],
    "reflectionIntro": "POTERE, kokuyu günün sıradan bir tamamlayıcısından çok, özel bir akşamın havasını kuran ayrıntı olarak görenlere yakın bir portre çiziyor.",
    "thanks": "POTERE'yi seçtiğin için teşekkür ederiz. Dileriz şişeni her açtığında, sana iyi gelen o özel anların havasını yeniden hatırlarsın."
  },
  "ETERNO": {
    "tagline": "Kendi ritminde kal.",
    "headline": "Bir kalıba sığmak zorunda değilsin",
    "story": [
      "Bir hafta sonu arkadaşlarınla buluşmaya hazırlanırken her zaman aynı gömleği, aynı ayakkabıyı, aynı kokuyu seçmek zorunda değilsin. Bazen renkli bir ayrıntı ya da daha önce kullanmadığın bir parfüm, bütün kombinin havasını değiştirir.",
      "ETERNO'nun çarkıfelek meyvesi ve şeftali gibi canlı notaları, misk ve odunsu karakterle tamamlanıyor. Alışıldık odunsu ya da keskin ferah parfümlerden biraz uzaklaşmak istiyorsan, bu meyvemsi başlangıç aradığın farkı yaratabilir."
    ],
    "quote": "Kendin olmak, her gün aynı kişi gibi davranmak demek değildir.",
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
      "Bir parfümü denediğinde ilk fark ettiğin şey bütün kokuları birbirine benzeten tanıdık bir taban değil de açılıştaki canlı meyvelerse, ETERNO'nun meyvemsi tarafı senin için önemli bir ayrıntıdır.",
      "Arkadaşlarınla gündüz buluşup akşam planlarını kesinleştirmeden dışarı çıktığın günlerde, tek bir kokuya hem rahat hem de canlı bir karakter yüklemek isteyebilirsin.",
      "Parfüm seçerken etiketinden veya başkalarının beklentisinden önce teninde nasıl hissettirdiğini önemsiyorsan, ETERNO'yu kendi tarzına göre yorumlayabilirsin."
    ],
    "signoff": "Kendi ritminde, kendi izinde.",
    "recognition": [
      "Arkadaşlarla buluşurken hep aynı güvenli kombine dönmek yerine bir renk, bir aksesuar veya alışılmadık bir koku seçmek bu portreye yakın bir davranış.",
      "Bir parfümün ilk anda tanıdık odunsu kokulardan farklı gelmesi eksi değil; aksine onu yeniden denemek için bir neden. ETERNO'nun tropikal meyveleri tam bu noktada ayrışıyor.",
      "Koku, günün havasını değiştiren küçük bir ayrıntı. Rahat bir hafta sonu kombinine bile canlı ve beklenmedik bir dokunuş katabiliyor."
    ],
    "reflectionIntro": "ETERNO'nun portresi, alışılmışın dışında bir koku arayan ama farklılığı uğruna kendi tarzından vazgeçmek istemeyenlere sesleniyor.",
    "thanks": "ETERNO'yu seçtiğin için teşekkür ederiz. Bu koku sana biraz neşe, biraz özgürlük ve kendine ait yepyeni hatıralar çağrıştırsın."
  },
  "AUREA": {
    "tagline": "Zarafetin güçlü yanı.",
    "headline": "Zarif olmak, geri planda kalmak demek değil",
    "story": [
      "Bazen bir akşam için hazırlanırken sade bir elbiseyi seçer, bütün görünümün etkisini bir ruj, bir takı ya da parfüme bırakırsın. Bazen de aynı özeni hiçbir davetin olmadığı bir gün kendin için göstermek hoşuna gider.",
      "AUREA'nın acı bademle başlayan, yasemin ve sümbülteberle çiçeksi bir yön kazanan, kakao ve tonkayla ısınan karakteri tam bu kontrastı taşır. Zarif çiçekler seviyorsan ama kokunun sadece hafif ve romantik olmasını istemiyorsan, bu kompozisyon ilgini çekebilir."
    ],
    "quote": "Zarafet, kendinden vazgeçmeden de gösterilebilir.",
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
      "Çiçeksi bir parfümü denediğinde yalnızca ilk anda güzel kokması değil, sonrasında kakaoya veya tonkaya yaklaşan sıcak bir temel de seni cezbediyorsa, AUREA'nın karakteri bu isteğinle örtüşür.",
      "Bazen tüm kıyafetlerin sade olsa bile kokunun gecenin en özenli ayrıntısı olmasını isteyebilirsin. Bu, daha fazla aksesuar eklemekten farklı bir ifade biçimidir.",
      "Bir akşam hazırlanırken kendini rahat ve zarif hissetmek, trend olduğu için tercih ettiğin bir görünümden daha önemliyse, kokunun seçiminde de aynı özgürlük alanını koruyabilirsin."
    ],
    "signoff": "Kendine iyi hissettiren zarafeti seç.",
    "recognition": [
      "Bütün görünümü değiştirmek için bazen yalnızca bir ayrıntı yeter: bir ruj, bir takı, bir parfüm. AUREA'nın portresinde zarafet, dikkat çekmekten vazgeçme anlamına gelmiyor.",
      "Beyaz çiçeklerle başlayan ama sonradan kakaonun sıcaklığına ulaşan bir koku, yalnızca romantik ve hafif bir çiçek kokusundan daha ilgi çekici.",
      "Özenli hazırlanmanın keyfi yalnızca başkalarının beğenisinde değil. Aynaya son kez baktığında kendini iyi hissetmeni sağlayan kokuyu seçmek de bu hazırlığın bir parçası."
    ],
    "reflectionIntro": "AUREA, zarafeti hafiflikten ibaret görmeyen, çiçeksi bir koku içinde sıcak ve etkileyici bir derinlik de arayanlara yakın duruyor.",
    "thanks": "AUREA'yı seçtiğin için teşekkür ederiz. Dileriz kokun sana özenin sadece özel günlere değil, kendine ayırdığın her güzel ana yakıştığını hatırlatır."
  },
  "PERLA": {
    "tagline": "Dengenin özgür hâli.",
    "headline": "Her ortama uyum sağlamak, kendinden uzaklaşmak değil",
    "story": [
      "Sabah evden çıkarken çantana alacağın şeyleri seçip programına yetiştiğin, öğleden sonra bir görüşmeye, akşam da bir buluşmaya geçtiğin günler vardır. Böyle bir günde her ortam için ayrı bir parfüm düşünmek yerine, baştan sana yakışan tek bir koku seçmek daha kolay gelebilir.",
      "PERLA'nın mandalina ve nerolisine eşlik eden lavanta, beyaz çiçekler ve vanilya bu geçişleri bir araya getiriyor. Ferah ve aromatik bir açılışın ardından yumuşak bir çiçeksi sıcaklık arıyorsan, kokunun iki tarafı da sende karşılık bulabilir."
    ],
    "quote": "Kendi dengeni bulmak, her şeyi aynı anda mükemmel yapmak değildir.",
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
      "Bir iş görüşmesinden sonra arkadaşlarınla kahve içmeye gittiğinde yalnızca kıyafetinin bir parçasını değiştirip parfümünü aynı tutmak sana pratik gelebilir.",
      "Çok tatlı vanilyalı kokulara göre lavantayla dengelenen çiçeksi bir sıcaklığı tercih ediyorsan, PERLA'nın ferah ve yumuşak tarafı birlikte anlam kazanır.",
      "Kokunun farklı ortamlarda da sana yakışmasını, sadece davet günlerinde kullanılacak kadar özel bir seçim olmamasını istiyorsan PERLA'yı günlük bir imza olarak düşünebilirsin."
    ],
    "signoff": "Günün değişse de kendine ait kal.",
    "recognition": [
      "Sabah özenli hazırlanıp gün içinde farklı ortamlara geçerken her seferinde başka bir parfüm düşünmek istemeyen bir tarz. Aynı koku, değişen programın içinde sana ait bir sabit.",
      "Çiçeksi kokularda tek başına tatlılık yeterli değil. Lavanta gibi ferah ve aromatik bir ayrıntı, vanilyalı sıcaklıkla birlikte aranan dengeyi sağlıyor.",
      "Klasik bir ceketle de rahat bir kazakla da doğal duran bir koku tercih etmek, her duruma ayrı bir görünüm hazırlamaktan daha pratik."
    ],
    "reflectionIntro": "PERLA, günün farklı ortamları arasında kokunu değiştirmeden kendi tarzına sadık kalma fikrini anlatıyor.",
    "thanks": "PERLA'yı seçtiğin için teşekkür ederiz. Dileriz bu koku hem yoğun günlerinde hem de kendine ayırdığın sakin anlarda sana eşlik eder."
  },
  "FIORE": {
    "tagline": "Aydınlık bir iz.",
    "headline": "Küçük şeylerin insana iyi gelen tarafı",
    "story": [
      "Temiz bir pamuklu gömleği dolaptan çıkarmak, sabah pencereyi açmak ya da güneş alan bir masada kahve içmek gibi küçük ayrıntılar bazen bir günün tamamının havasını değiştirir. Parfümünde de böyle bir ferahlık arıyor olabilirsin.",
      "FIORE'nin bergamot, mandalina ve beyaz şeftaliyle açılan yapısı, portakal çiçeği ve miskle tamamlanıyor. Yoğun bir tatlılık yerine taze ve aydınlık bir çiçeksi karakter seni çekiyorsa, bu koku o temiz ve özenli hissin bir parçası olabilir."
    ],
    "quote": "Sade olan şeylerin de insanın içinde uzun bir hikâyesi olabilir.",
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
      "Bir sahil yürüyüşünde ya da açık pencereli bir odada hissettiğin ferahlık, ağır ve çok tatlı kokulardan daha cazipse, FIORE'nin narenciye ve miskli yönü o izlenime yakındır.",
      "Günlük bir kahve buluşmasında abartılı bir hazırlıktan ziyade temiz saç, rahat kıyafet ve sevdiğin bir parfümle kendini iyi hissetmek sana daha doğal gelebilir.",
      "Meyvemsi bir parfümü denediğinde şekerli bir tatlıdan ziyade taze şeftali ve çiçek çağrışımı arıyorsan, FIORE bu tercihini somut bir koku karakterine dönüştürür."
    ],
    "signoff": "Küçük güzellikleri kendine hatırlat.",
    "recognition": [
      "Yeni yıkanmış bir gömlek, açık bir pencere, temiz saçların verdiği his: bu portrede iyi görünmenin ölçüsü gösteriş değil, ferahlık ve özen.",
      "Sıcak bir günde açık renkler ve rahat kumaşlar seçildiğinde ağır, şekerli bir parfüm bu görünümle aynı hissi vermeyebilir. FIORE'nin aydınlık tarafı bu tercihi tamamlıyor.",
      "Bir kokunun varlığı bütün ortamı kaplamadan da hissedilebilir. Kendi görünümünle bütünleşen temiz bir iz, bu tarzın daha doğal görünen bir ayrıntısı."
    ],
    "reflectionIntro": "FIORE, kokuda aydınlığı ve temiz bir his uyandıran ayrıntıları önemseyenler için sade ama belirgin bir portre çiziyor.",
    "thanks": "FIORE'yi seçtiğin için teşekkür ederiz. Dileriz kokun, hayatındaki güzel ve sade ayrıntıları biraz daha fazla fark ettiğin anlara eşlik eder."
  }
};
const CSS="\n:root{color-scheme:light;--ink:#29251f;--muted:#675f53;--paper:#fbf8f1;--back:#e9e3d7;--gold:#8a6b3e;--rule:#cbbdA8;--dark:#24211d}\n*{box-sizing:border-box}\nhtml{scroll-behavior:smooth;scroll-padding-top:90px}\nbody{margin:0;background:var(--back);color:var(--ink);font:16px/1.65 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-synthesis:none}\na{color:inherit;text-decoration:none}\nbutton{font:inherit;cursor:pointer}\na:focus-visible,button:focus-visible{outline:3px solid #b89755;outline-offset:3px}\nh1,h2,h3,p,blockquote{margin:0}\nh1,h2,h3{font-family:Georgia,\"Times New Roman\",serif;font-weight:400;line-height:1.12}\np{max-width:70ch}\n.topbar{position:sticky;top:0;z-index:10;background:#f7f3e9;border-bottom:1px solid var(--rule);padding:10px max(18px,calc((100% - 940px)/2));display:flex;justify-content:space-between;align-items:center;gap:12px}\n.topbar a,.topbar button{padding:10px 13px;min-height:44px;display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:600;border:1px solid transparent;border-radius:5px;white-space:normal;text-align:left}\n.topbar button{border-color:#a99575;background:transparent;color:#443520;white-space:nowrap}\n.topbar a:hover,.topbar button:hover{background:#e9dfcc}\n.book{max-width:930px;width:100%;margin:0 auto;padding:26px 18px 32px;display:grid;gap:20px}\n.sheet{background:var(--paper);border:1px solid #cfc4b1;border-radius:3px;padding:clamp(26px,6vw,66px);display:flex;flex-direction:column;gap:23px;box-shadow:0 6px 20px #352b1d09;min-width:0;overflow-wrap:break-word}\n.cover{background:var(--dark);color:#f9f1e1;padding:clamp(24px,5vw,58px);min-height:560px;overflow:hidden;position:relative}\n.cover-logo{width:72px;height:72px;object-fit:contain;align-self:flex-start}\n.cover-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,60px);align-items:center;flex:1}\n.kicker{display:block;text-transform:uppercase;letter-spacing:.19em;font-size:12px;font-weight:650;color:#7e6137}\n.cover .kicker{color:#d5bd8c;letter-spacing:.2em}\n.cover h1{font-size:clamp(49px,8vw,86px);letter-spacing:-.035em;margin:15px 0 20px;overflow-wrap:normal}\n.cover .tagline{font:italic clamp(24px,3.7vw,38px)/1.25 Georgia,serif;color:#e0c894;max-width:19ch}\n.cover .product-meta{color:#d8cdbb;margin-top:20px;font-size:14px}\n.photo{background:radial-gradient(ellipse at 50% 42%,var(--tone),#e7dfce 90%);padding:20px;border-radius:2px;display:grid;place-items:center;min-width:0;border:1px solid #d0be9d}\n.photo img{display:block;width:100%;height:clamp(285px,40vw,430px);object-fit:contain;mix-blend-mode:multiply}\n.cover-base{border-top:1px solid #9f8b6c66;padding-top:15px;color:#d6ccb8;font-size:13px;letter-spacing:.06em}\n.chapter-head{display:flex;flex-direction:column;gap:11px}\n.chapter-head h2{font-size:clamp(32px,5vw,51px);max-width:20ch;letter-spacing:-.02em}\n.rule{height:1px;background:var(--rule);width:100%}\n.character{display:flex;flex-wrap:wrap;gap:9px}\n.character span{border:1px solid #b6a68d;border-radius:2px;padding:5px 12px;font-size:14px;color:#5b482c;background:#f1ebdf}\n.prose{display:grid;gap:15px;color:#403a32}\n.quote{border-left:2px solid #a58653;padding:16px 0 16px 20px;font:italic clamp(22px,3.6vw,30px)/1.35 Georgia,serif;color:#755b34;max-width:29ch}\n.notes{display:grid;gap:14px}\n.note{border-bottom:1px solid var(--rule);display:grid;grid-template-columns:74px minmax(0,1fr);gap:18px;align-items:start;padding:14px 0 18px}\n.note:last-child{border:0;padding-bottom:0}\n.note-mark{color:#87643a;font:400 35px/1 Georgia,serif;text-align:center;margin-top:4px}\n.note h3{font-size:23px;margin-bottom:6px}\n.note .ingredients{font-size:14px;color:#72562f;font-weight:650;margin:0 0 8px}\n.note .impression{font-size:15px;line-height:1.55;color:#50483d}\n.note-caption,.small{font-size:13px;color:var(--muted);line-height:1.5}\n.moments{display:grid;gap:12px}\n.moment{border-top:1px solid var(--rule);padding-top:14px;display:grid;grid-template-columns: minmax(0,1fr) minmax(0,1.55fr);gap:16px}\n.moment h3{font-size:22px}\n.moment p{color:#51493f}\n.ritual{background:#f1ebdf;border:1px solid var(--rule);border-radius:3px;padding:18px;display:grid;gap:9px}\n.ritual h3{font-size:23px}\n.ritual p{font-size:14px;line-height:1.5}\n.reflect{display:grid;gap:16px;list-style:none;padding:0;margin:0;counter-reset:observation}\n.reflect li{counter-increment:observation;position:relative;padding:0 0 17px 42px;border-bottom:1px solid var(--rule);font-size:16px}\n.reflect li:before{content:counter(observation,decimal-leading-zero);position:absolute;top:0;left:0;font:400 20px/1.3 Georgia,serif;color:#8a6b3e}\n.reflect li:last-child{border:0}\n.closing{margin-top:4px;border-top:1px solid var(--rule);padding-top:24px;display:grid;gap:13px}\n.closing .signoff{font:italic clamp(26px,4vw,35px)/1.25 Georgia,serif;color:#71562e}\n.closing .thanks{font-size:15px;color:#50483d}\n.book-end{display:flex;justify-content:center;padding:4px 10px 20px}\n.book-end a{min-height:44px;display:inline-flex;align-items:center;text-decoration:underline;text-underline-offset:4px;color:#65502f;font-size:14px;font-weight:600}\n.library{max-width:1000px;margin:auto;padding:clamp(30px,6vw,70px) 18px 50px}\n.library header{display:grid;gap:12px;margin-bottom:27px}\n.library h1{font-size:clamp(38px,6vw,60px)}\n.library .intro{color:#554d41;max-width:65ch}\n.book-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}\n.book-card{background:var(--paper);border:1px solid #cbbca4;border-radius:3px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0;transition:transform .2s ease,border-color .2s}\n.book-card:hover{transform:translateY(-3px);border-color:#8a6b3e}\n.book-card .photo{padding:10px}\n.book-card .photo img{height:220px}\n.book-card h2{font-size:29px}\n.book-card .tagline-mini{color:#735b36;font-size:15px;line-height:1.4;min-height:42px}\n.book-card .open{font-size:14px;font-weight:600;border-top:1px solid var(--rule);padding-top:12px;margin-top:auto;display:block;min-height:44px}\n@media(max-width:700px){\n .book{padding:12px 10px 20px;gap:12px}\n .sheet{padding:24px 20px;gap:19px}\n .cover{min-height:0;gap:20px;padding:25px 22px}\n .cover-logo{width:59px;height:59px}\n .cover-body{grid-template-columns:1fr;gap:19px}\n .cover h1{font-size:clamp(47px,12vw,66px);margin:10px 0 12px}\n .cover .tagline{font-size:25px}\n .cover .product-meta{margin-top:12px}\n .photo{padding:12px}\n .photo img{height:clamp(215px,65vw,290px)}\n .topbar{padding:8px 10px;gap:4px}\n .topbar button,.topbar a{padding:8px 9px;font-size:13px}\n .note{grid-template-columns:36px minmax(0,1fr);gap:12px}\n .note-mark{font-size:28px}\n .moment{grid-template-columns:1fr;gap:7px}\n .book-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n .book-card{padding:11px;gap:9px}\n .book-card .photo img{height:clamp(130px,41vw,220px)}\n .book-card h2{font-size:24px}\n .book-card .tagline-mini{font-size:14px;min-height:0}\n}\n@media(max-width:360px){.book-card h2{font-size:21px}.sheet{padding:22px 17px}.book{padding:10px 8px}.topbar a,.topbar button{font-size:12px;padding:8px}}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.book-card{transition:none}}\n@page{size:A5 portrait;margin:10mm}\n@media print{\n html,body{background:#fff;color:#222;font-size:10.5pt;line-height:1.45}\n *{-webkit-print-color-adjust:exact;print-color-adjust:exact}\n .topbar,.book-end{display:none!important}\n .book{display:block;margin:0;padding:0;max-width:none}\n .sheet{border:0;border-radius:0;box-shadow:none;padding:8mm;gap:4mm;break-after:page;break-inside:avoid;min-height:0;overflow:visible}\n .sheet:last-of-type{break-after:auto}\n .cover{min-height:175mm;padding:9mm;gap:5mm}\n .cover-logo{width:14mm;height:14mm}\n .cover-body{display:block}\n .cover h1{font-size:34pt;margin:3mm 0}\n .cover .tagline{font-size:22pt}\n .cover .product-meta{font-size:10pt;margin:3mm 0}\n .cover .photo{margin-top:4mm;padding:3mm;height:78mm}\n .cover .photo img{height:72mm;max-height:72mm}\n .cover-base{font-size:10pt;margin-top:4mm}\n .chapter-head{gap:2mm}\n .chapter-head h2{font-size:27pt}\n .kicker{font-size:9pt}\n .character{gap:2mm}\n .character span{font-size:10pt;padding:1.2mm 2mm}\n .prose{gap:3mm}\n .quote{font-size:18pt;padding:3mm 0 3mm 4mm}\n .note{grid-template-columns:10mm 1fr;gap:3mm;padding:2mm 0 3mm}\n .note-mark{font-size:21pt}\n .note h3,.moment h3,.ritual h3{font-size:17pt}\n .notes{gap:2mm}\n .note .ingredients,.note .impression,.ritual p,.closing .thanks{font-size:10pt;line-height:1.45}\n .note-caption,.small{font-size:9pt}\n .moments{gap:3mm}\n .moment{grid-template-columns:1fr;gap:1mm;padding-top:3mm}\n .moment p,.reflect li{font-size:10.5pt}\n .ritual{padding:3mm;gap:2mm}\n .reflect{gap:3mm}\n .reflect li{padding:0 0 4mm 10mm}\n .closing{gap:3mm;margin-top:2mm;padding-top:4mm}\n .closing .signoff{font-size:20pt}\n}\n\n/* V65 — sincere, concrete points of recognition, not personality diagnoses. */\n.recognition{background:#f0e9dc;border:1px solid #d2c6b2;border-radius:3px;padding:18px 20px;display:grid;gap:11px}\n.recognition h3{font:400 23px/1.25 Georgia,serif;color:#624b2b}\n.recognition ul{padding:0;margin:0;list-style:none;display:grid;gap:10px}\n.recognition li{position:relative;padding-left:17px;color:#443c31;font-size:15px;line-height:1.55}\n.recognition li:before{content:\"\";position:absolute;left:0;top:.65em;width:5px;height:5px;border-radius:50%;background:#98764b}\n.sheet[aria-label=\"Kokunun karakteri\"] .chapter-head h2{max-width:26ch}\n@media(max-width:700px){.recognition{padding:16px}.recognition h3{font-size:22px}}\n@media print{\n .sheet[aria-label=\"Kokunun karakteri\"]{gap:3mm;padding:7mm}\n .sheet[aria-label=\"Kokunun karakteri\"] .chapter-head h2{font-size:24pt}\n .sheet[aria-label=\"Kokunun karakteri\"] .quote{font-size:16pt;padding:2mm 0 2mm 3mm}\n .recognition{padding:3mm;gap:2mm}\n .recognition h3{font-size:14pt}\n .recognition ul{gap:1.5mm}\n .recognition li{font-size:9.5pt;line-height:1.35;padding-left:3mm}\n}\n";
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
  if(!data||data.impressions.length!==3||data.moments.length!==3||data.prompts.length!==3||data.recognition.length!==3||!data.reflectionIntro||!data.thanks)throw Error("V64: booklet missing "+p.name);
  const layerBlock=sections[i].match(/<dl class="bibo-note-layers">([\s\S]*?)<\/dl>/)?.[1];
  if(!layerBlock)throw Error("V64: note pyramid missing "+p.name);
  const notes=[...layerBlock.matchAll(/<dd>([\s\S]*?)<\/dd>/g)].map(m=>decode(m[1]));
  if(notes.length!==3||notes.some(n=>!n||/<[^>]+>/.test(n)))throw Error("V64: note layers changed "+p.name);
  const bar='<nav class="topbar" aria-label="Kitapçık"><a href="/koku-portresi">← Kitaplığa dön</a><button type="button" onclick="window.print()">Yazdır / PDF kaydet</button></nav>';
  const cover='<section class="sheet cover" aria-label="Kapak"><img class="cover-logo" src="/assets/bibo-logo.webp" alt="BİBO" width="72" height="72"><div class="cover-body"><div><span class="kicker">BİBO Koku Portresi</span><h1>'+escape(p.name)+'</h1><p class="tagline">'+escape(data.tagline)+'</p><p class="product-meta">Extrait de Parfum · 50 ml</p></div>'+photo(p)+'</div><p class="cover-base">Görünmez, Unutulmaz.</p></section>';
  const character='<section class="sheet" aria-label="Kokunun karakteri">'+head("Kokunun karakteri",data.headline)+'<div class="character" aria-label="Koku karakteri">'+profile[3].split(" · ").map(x=>'<span>'+escape(x)+'</span>').join("")+'</div><div class="prose">'+data.story.map(x=>'<p>'+escape(x)+'</p>').join("")+'</div><aside class="recognition" aria-label="Koku karakterinin günlük hayattaki karşılığı"><h3>Bu portrenin günlük hayattaki karşılığı</h3><ul>'+data.recognition.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ul></aside><blockquote class="quote">'+escape(data.quote)+'</blockquote></section>';
  const journey='<section class="sheet" aria-label="Kokunun yolculuğu">'+head("Koku yolculuğu","Üç farklı izlenim")+'<div class="notes">'+layers.map((l,j)=>'<article class="note"><span class="note-mark" aria-hidden="true">0'+(j+1)+'</span><div><h3>'+escape(l)+'</h3><p class="ingredients">'+escape(notes[j])+'</p><p class="impression">'+escape(data.impressions[j])+'</p></div></article>').join("")+'</div><p class="note-caption">Koku piramidi, kokunun zaman içindeki karakterini anlatır; notaların algılanışı tene ve kişisel deneyime göre değişebilir.</p></section>';
  const ritual='<section class="sheet" aria-label="Kokunu hayatına taşı">'+head("Kokunu hayatına taşı","Sana eşlik edebileceği anlar")+'<div class="moments">'+data.moments.map(([title,desc])=>'<article class="moment"><h3>'+escape(title)+'</h3><p>'+escape(desc)+'</p></article>').join("")+'</div><div class="ritual"><h3>Küçük bir koku ritüeli</h3><p>Temiz tene, bilek veya boyun gibi nabız noktalarına ölçülü şekilde uygulayabilirsin. Kokunun zamanla değişen karakterine dikkat et; tenindeki deneyim sana yol göstersin.</p><p>Şişeyi kapağı kapalı olarak, doğrudan güneş ışığından ve ısıdan uzak bir yerde sakla. Ürün üzerindeki güvenlik ve kullanım talimatlarına uy.</p></div></section>';
  const personal='<section class="sheet" aria-label="Kendi koku portren">'+head("Kendi koku portren","Kokunun sende karşılığı")+'<p>'+escape(data.reflectionIntro)+'</p><ol class="reflect">'+data.prompts.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ol><div class="closing"><p class="signoff">'+escape(data.signoff)+'</p><p class="thanks">'+escape(data.thanks)+'</p><p class="small">Bu kitapçık, '+escape(p.name)+' kokusunun karakterinden ilham alan bir keşif rehberidir; kişilik testi veya kişisel psikolojik değerlendirme değildir.</p></div></section>';
  files[link(p).slice(1)+".html"]=layout("BİBO Koku Portresi | "+p.name,bar+'<main class="book">'+cover+character+journey+ritual+personal+'</main><footer class="book-end"><a href="/koku-portresi">Diğer BİBO Koku Portreleri</a></footer>');
 }
 const cards=products.map(p=>'<a class="book-card" href="'+link(p)+'">'+photo(p,true)+'<h2>'+escape(p.name)+'</h2><p class="tagline-mini">'+escape(BOOKS[p.name].tagline)+'</p><span class="open">Kitapçığı aç →</span></a>').join("");
 files["koku-portresi.html"]=layout("BİBO Koku Portreleri | Test kitaplığı",'<nav class="topbar" aria-label="Önizleme"><a href="/">← Test mağazasına dön</a></nav><main class="library"><header><span class="kicker">BİBO Koku Portresi · Test önizleme</span><h1>Altı koku, altı portre</h1><p class="intro">Her kokuya özel hazırlanan beş bölümlük dijital kitapçıkları inceleyebilirsin. Bu kitaplık şu anda yalnızca test sürümünde bulunur.</p></header><div class="book-grid">'+cards+'</div></main>');
 return files;
}
module.exports=addPortraitBooklets;
