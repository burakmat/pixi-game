/** Everything a fight says about itself, in Turkish. What a move does is written from its numbers, in screens/say.ts. */
export const move: Record<string, string> = {
  strike: "Vuruş", shove: "İtiş", brace: "Sıkı dur", bolt: "Alev oku", burst: "Patlama", frost: "Kırağı", smite: "Ceza", mend: "Onar", ward: "Muska", stab: "Saplama", knife: "Atılan bıçak", slip: "Sıyrıl", shot: "Atış",
  // Paths
  getBehind: "Arkama geçin", redHour: "Kızıl saat", whiteHeat: "Akkor", forked: "Çatal şimşek", overThem: "Üstüne kalkan", onYourFeet: "Ayağa kalk", oneBreath: "Tek nefes", sandInTheEyes: "Göze kum",
  // Warriors
  barway: "Yolu kes", dig: "Kaz", millburner: "Üstüne in", inHisPlace: "Yerine geç", longBlade: "Uzun kılıç", noMaam: "\"Hayır hanımefendi\"",
  gateShut: "Kapanan Kapı", belowFrost: "Donun Altı", allOfThem: "Değirmen Kapısı", whereHeStood: "Durduğu Yer", theOath: "Yol Kapalı", answerHer: "Cevap Vermiyor",
  // Mages
  shutDoors: "Ateşten çizgi", seenTheDay: "Günü belli", footnote: "Dipnot", otherDoor: "Öteki kapı", oneBean: "Tek fasulye", otherVoice: "Öteki ses",
  schoolFire: "Kapalı Kapılar", threeNames: "Günü ve Saati", lastPage: "Yedi Dipnot", twentieth: "Saklanan Köz", aYear: "Sondan Bir Yıl", lullaby: "İkinci Kıta",
  // Clerics
  toll: "Çan", patentCure: "Şişelik derman", untie: "Çöz", wash: "Yıka", lampLit: "Elde fener", shortStraw: "Hadi bakalım",
  comeHome: "Sisten Çağıran Çan", oneOfThem: "Mavi Şişe", notYet: "Nefes Al, Şimdi", layOut: "Son Bir Söz", behindMe: "Yanık Bırakılan Işık", markedStraw: "Kısa Çöp",
  // Rogues
  snare: "Tuzak", runOn: "İçinden geç", politeWord: "Kibar bir söz", tunnel: "Alttan geç", collect: "Tahsilat", fiveNotes: "Beş nota",
  lastFarm: "Son Çiftlik", ownGrave: "Gününden Önce", contract: "Kalan Son İş", roofFall: "Direkleri Çek", inFull: "Borç Kapanır", endPart: "İkimiz Birden",
  // You
  halberd: "Teber", hook: "Kancayla çek", breakRanks: "Safı Boz", headstone: "Mezar taşı", fillItIn: "Üstünü Ört", pin: "Mıhla", openSeason: "Av Mevsimi", bramble: "Böğürtlen", letItBurn: "Bırak Yansın",
  pole: "Fener sırığı", setLamp: "Yere fener koy", allLamps: "Sokağın Bütün Fenerleri", oneMoreVerse: "Bir kıta daha", sourNote: "Bozuk nota", unfinishedSong: "Yarım Kalan Türkü", lastVerse: "Son Kıta",
  wideSwing: "Geniş savuruş", onMe: "Bana gelin", carryFlame: "Alevi Taşı", bothHands: "İki Eliyle", highNoon: "Tam Öğle", blueFlame: "Mavi Alev",
  // Them
  bite: "Saldırı", venomBite: "Zehirli ısırık", chill: "Donduran ısırık", sling: "Atış", darkBolt: "Kara ok", touch: "Soğuk el", gnaw: "Kemirme", mendAlly: "Bataklık ilacı", web: "Ağ", hex: "Büyü", beckon: "Çağırma", hurl: "Fırlatma", cudgel: "Sopa",
  charge: "Hücum", slam: "Ezme", sweep: "Geniş savuruş", volley: "Ok yağmuru", aimed: "Nişan alıyor", blizzard: "Tipi", gaze: "Bakış", warcry: "Savaş narası", shadowstep: "Karanlıktan", raiseDead: "\"Kalk.\"", greatSweep: "Kral savuruşu",
  keepHouse: "Eskisi gibi", longNight: "Uzun Gece", byTheHand: "El ele",
  bury: "Gömme", pourOut: "Boca etme", emberRain: "Kor yağmuru", shortenDay: "Günü kısaltma", longCut: "Uzun kesik", verse: "Kıta", joinIn: "Eşlik edin", riseForMe: "\"Kalkın.\"", hisWord: "O ses",
  // What the great ones wind up for
  lieDown: "\"Yatın.\"", oneEach: "Herkese Bir Tane", littleMore: "Biraz Daha", endOfDay: "Günün Sonu", lastQuestion: "Son Soru", putDown: "Yere Bırakıyor", first: "Birinci", wholeVerse: "Kıtanın Tamamı", lookAtMe: "Yüzüme Bak",
  // You, on the last night
  flameStrike: "Alev", letThereBe: "Işık Olsun", getUp: "Kalkın", giveMeYourFear: "Korkunu Bana Ver", giveYourself: "Feda",
};
/** Name, and what it means. */
export const status: Record<string, [string, string]> = {
  stun: ["Sersem", "Sıradaki turunu kaçırır. Ne yapmak üzereyse yarım kalır."],
  root: ["Mıhlı", "Yürüyemez."],
  slow: ["Ağırlaşmış", "Yarısı kadar yürür."],
  weak: ["Güçsüz", "%40 daha az hasar verir."],
  mark: ["İşaretli", "%35 daha çok hasar alır."],
  poison: ["Zehirli", "Her turun sonunda can yakar."],
  burn: ["Yanıyor", "Her turun sonunda can yakar."],
  hidden: ["Gizli", "Kimse onu seçemez."],
  taunt: ["Göz önünde", "Dört adım içindeki herkes ona gelir."],
  brace: ["Siperde", "Yarı hasar alır."],
  roused: ["Bilenmiş", "%30 daha çok hasar verir, daha uzağa yürür."],
};
export const ground: Record<string, [string, string]> = {
  open: ["Açık zemin", ""],
  rock: ["Kaya", "Adımı, oku, büyüyü durdurur. Birini üstüne itersen canı yanar."],
  wall: ["Barikat", "Adımı, oku, büyüyü bir süre durdurur."],
  stone: ["Mezar taşı", "Adımı, oku, büyüyü bir süre durdurur."],
  lamp: ["Fener", "Yanında duran her tur %10 iyileşir. Karanlık yaklaşamaz."],
  brazier: ["Mangal", "Geçilmez, etrafı aydınlatır."],
  bog: ["Bataklık", "Bir adım iki adım sayılır. Burada hiçbir şey yanmaz."],
  thorn: ["Diken", "Bir adım iki adım sayılır, üstelik keser."],
  pit: ["Çukur", "Birini içine it: sert düşer, bir turunu kaybeder. Sonra çukur dolar."],
  ice: ["Buz", "Üstüne itilen, kaymaya devam eder."],
  trap: ["Tuzak", "Buraya ilk basan düşmanın ayağında kapanır."],
  fire: ["Ateş", "Basanı yakar. {n} tur daha."],
};
export const does = {
  hit: "{n} hasar", pierce: "zırhı tanımaz", drain: "hasarın %{n} kadarı kendisine can olur", execute: "canı %40'ın altındakine %{n} fazla",
  push: "{n} kare iter", pull: "{n} kare yakına çeker",
  set: "{n} tur {what}", setSelf: "kendisi {n} tur {what}",
  heal: "canın %{n} kadarını iyileştirir", healSelf: "kendi canının %{n} kadarını iyileştirir", shield: "canın %{n} kadarı değerinde kalkan", shieldAll: "seninkilerin hepsine, canlarının %{n} kadarı değerinde kalkan", shieldSelf: "kendine, canının %{n} kadarı değerinde kalkan", raise: "düşeni %{n} canla geri getirir",
  ward: "sıradaki darbeyi savuşturan bir muska", wardSelf: "kendine bir muska", again: "bir hamle daha yapabilir", againOther: "ona bir hamle daha verir", clear: "üstündeki bütün dertleri alır", fleet: "yeniden yürüyebilir", fleetSelf: "yeniden yürüyebilir",
  fire: "{n} tur yanan bir ateş bırakır", lay: { pit: "bir çukur açar", wall: "{n} tur duran bir barikat kurar", stone: "{n} tur duran bir mezar taşı diker", trap: "bir tuzak bırakır", thorn: "{n} tur kalan dikenler bırakır", lamp: "{n} tur yanan bir fener bırakır" },
  leap: "oraya sıçrar", swap: "onunla yer değiştirir", ember: "bir kor geri verir", pay: "kendi canının %{n} kadarına mal olur", cool: "öteki hamleleri {n} tur erken hazır olur", call: "{n} kişi daha çağırır", given: "kendini feda edersin, o da seninle söner. Gece biter",
};
export const area: Record<string, string> = {
  cross: "O kare ve yanındaki dört kare", square: "Üçe üç kare", ring: "Çevresindeki herkes", disc: "İki adım içindeki herkes", line: "Düz çizgide {n} kare", path: "Yolunun üstündeki herkes", bolt: "Çizgideki ilk kişi", row: "Bütün sıra",
  arc: "Önündeki üç kare", foes: "Bütün düşmanlar", few: "En zayıf {n} düşman", party: "Bütün ekip", dark: "Işığın ulaşmadığı her kare", rest: "Halkaların dışında her yer",
};
export const fightUi = {
  reach: "Menzil {lo} ile {hi} arası", close: "Yakından", cd: "{n} turda bir", once: "Dövüşte bir kez", free: "Hamlesini harcamaz", key: "{key} tuşu", used: "Kullanıldı", low: "Ancak canı yarının altına inince",
  end: "Turu bitir", undo: "Geri al", auto: "Onlara bırak", autoTip: "Kendi başlarına dövüşürler, her biri kendi hesabına. Korların, şişelerin ve yerde yatan şey seni bekler, kimin kimin yanında durduğunu da kimse düşünmez. Böyle kazanılacak olanı kazanırlar ama eve daha çok yara getirirler. Yeniden basarsan yönetimi sen alırsın.", skip: "Sona geç", won: "Kazandık, bitir", wonTip: "Gerisi onların işi. Kimse düşmez, senden bir şey harcanmaz, dövüş bitince toplam canlarının %{n} kadarı kalır. Eve dönüş yolu ayrı.", retreat: "Geri çekil", stay: "Yok, kal",
  retreatTip: "Bir tur daha darbe yerler, sonra ayakta kalan herkes eve döner. İş kaybedilir.",
  tollTip: "Biri dışında herkes hemen kurtulur. Kim olduğunu senin söylemen gerekecek.", tollTitle: "Yolda en son birinin kalması lazım", tollText: "Kimse onu geçemeden ötekiler tepeyi aşmış olur. Kimi söylersen eve dönmeyecek.", tollNo: "Hiç kimse. Duruyoruz", mark: "Yalnız biri düşmeli: {name}", dark: "Burada yıldız yok. Işıkta kal",
  mend: ["Onar", "Bir kor harca: seninkilerden biri %40 iyileşir, üstündeki dertlerden kurtulur."], again: ["Bir daha", "Bir kor harca: hamlesini yapmış biri bir hamle daha yapar."],
  shade: "{name'e} benzeyen", round: "{n}. tur", theirs: "Sıra onlarda", hold: "{n} tur daha dayan", holdLast: "Son tur. Dayan", door: "Kapı ayakta kalmalı", doorStill: "Kapı hâlâ yıkılabilir", impatient: "Sabırları tükendi. Her tur %15 daha sert vuruyorlar", waves: "{n} dalga daha yolda",
  hp: "{n}/{of} can", onWhom: "{move}, hedef: {who}", onGround: "{move}, işaretli zemine", nothing: "Sıradaki tur bir şey yapamaz", tooFar: "Bu tur yetişemez", lantern: "Fener: 3 fitilden {n} yanıyor.", lanternOut: "Fener söndü. Burada kor yok.",
  bandage: "Bu canın {n} puanı yalnızca sargı",
  great: ["{move}: sıradaki turun sonunda, halkaların dışında her yere. Ona {n} hasar daha verirsen hiç gelmez.", "{move}: bu turun sonunda, halkaların dışında her yere. Ona {n} hasar daha verirsen hiç gelmez."],
  greatAll: ["{move}: sıradaki turun sonunda, her yere. Ona {n} hasar daha verirsen hiç gelmez.", "{move}: bu turun sonunda, her yere. Ona {n} hasar daha verirsen hiç gelmez."],
  ring: ["Halkanın içi", "Darbe indiğinde burada duran kurtulur: {move}."],
  steps1: "Ayak sesleri", stepsWhy: "{n} tur sonra buradan biri gelecek: {foe}. O sırada üstünde duran, onu bir kereliğine bir tur geri tutar, darbesini de yer. Ateş, diken, çukur, kapan ya da kendilerinden biri canını yakar, ama yine de gelir.",
  stepsHeld: "Bir kere geri tutuldu, bir daha tutulmaz: {foe}, {n} tur.",
  left: "Karşıda bir şey yatıyor. {n} tur daha bulunur.", leftLast: "Bu turdan sonra orada yatanı kimse bulamaz.",
  lying: { chest: "Birinin sandığı", bottle: "Birinin çantası, yanında dolu bir şişe", ember: "Birinin çantası, yanında tam sönmemiş bir lamba" },
  lyingWhy: "Senden önce gelmişler, kaçamamışlar. Seninkilerden biri tur biterken üstünde dursun, hamlesini harcamamış olsun: kazanırsan seninle eve gelir. {n}. turdan sonra kar örter.",
  wicks: "3 fitilden {n} yanıyor", wicksWhy: "Seninkilerden birine ulaşamayan ona saldırır. Hangi darbe olursa olsun bir fitil söndürür. Sonuncusu da sönerse burası karanlıkta kalır, kor kullanılamaz, evdeki korlardan da biri eksilir.", snuffed: "Söndü. Bir an iki taraftan da kimse kıpırdamıyor.",
  steps: "{n} adım", armor: "yakın darbelerden %{n} az", dodge: "ok ve büyüden %{n} az", shield: "{n} kalkan",
  smart: { near: "En yakındakine gider", alone: "Yalnız duranın üstüne gider", frail: "En çelimsize gider", hurt: "En ağır yaralıya gider", door: "Kapıya gider" },
  lastOfThese: "Bunların sonuncusu bu. Arkalarında dahası var.",
  flanked: "iki yandan", with: "{name'le}", who: "Sıra kimde?", where: "{move}: yerini seç", onSelf: "{move}: ışıklı kareye bas", whoMend: "Kimin ihtiyacı var?", whoAgain: "Kim bir daha oynasın?", whoDrink: "Kim içsin?", doneAll: "Herkes hamlesini yaptı", noTarget: "Menzilde kimse yok",
  class: { warrior: "Bir savaşçının yanından kimse yürüyüp geçemez.", mage: "Yerinden kıpırdamamış büyücü %25 daha sert vurur.", cleric: "Rahibin yanında duran her tur biraz iyileşir.", rogue: "Düzenbaz vurduktan sonra yine yürüyebilir. Birini öldürürse adımları tazelenir." },
  clean: "Şimdilik tertemiz", stillTurn: "{n} kişinin hamlesi var. Bitsin mi?", willFall: "{name} düşecek. Bitsin mi?", begin: "Başla",
};
/** One at a time, the first time each of them matters. */
export const coach: Record<string, string> = {
  walk: "Önce birini seç, sonra mavi bir kareyi. Herkes turda bir kez yürür, bir kez hamle yapar. Sırası sana kalmış.",
  strike: "Aşağıdan bir hamle seç, ya da bir düşmana tıkla: yanına yürüyüp vursun. Gördüğün sayı neyse olacak olan odur. Burada hiçbir şey şansa kalmaz.",
  intent: "Kırmızı çizgiler kimin peşinde olduklarını, kırmızı sayılar neye mal olacağını gösterir. İmleci mavi bir karenin üstüne getir: daha adım atmadan değişirler.",
  dark: "Işık olmayan yerde seninkilerin her biri tur sonunda biraz can kaybeder. Ateş de, fener de ışıktır.",
  marked: "Kırmızı zemine ağır bir darbe inecek. Çekil oradan. Ya da hazırlananı it, darbe hiç gelmesin.",
  great: "Bu, hepinize birden. İndiği anda halkada durmayan herkesi bulur, halkalar da hiçbir zaman herkese yetmez. Ondan önce canını yeterince yakarsan, çubuğundaki soluk kısım kadar, hiç gelmez. Ya da kimin dayanacağına karar ver.",
  bandage: "Burada sarılan yara eve kadar dayanır. Yarısı evde yeniden iyileşmek zorunda: çubuğun soluk ucu. Kor ya da şişe ise gerçekten iyileştirir.",
  steps: "Ayak sesleri. Sayı, oradan birinin kaç tur sonra geleceğini söyler. Üstünde duran onu bir kere geri tutar, bedeli bir darbe. Ya da basacağı yere bir şey bırak.",
  left: "Buraya senden önce biri gelmiş, yanındakiler hâlâ orada yatıyor. Seninkilerden biri tur bitene kadar üstünde dursun, başka bir şey yapmasın, senindir. Bedeli, o tur yapabileceği iştir.",
  lantern: "Seninkilerden birine ulaşamayan fenere saldırır. Üç darbede söner, korların da onun içinde. Ya darbeden çekil, ya önünde dur.",
  end: "Herkes hamlesini yaptı. Turu bitir, gördüğün gibi olacak.",
  shove: "Kayaya it, birbirlerine it, ateşe ya da çukura it. Darbenin kendisinden çok can yakar.",
  flank: "Aynı düşmanın yanında seninkilerden ikisi varsa %25 daha sert vururlar.",
  set: "Bu tur yerinden kıpırdamayan, kendisine yakından ilk vurana karşılığını verir. Kim olduğunu ayaklarının iki yanındaki işaret söyler. Ya durup bedelini ödersin, ya çekilip susarsın.",
  own: "Altın sayı, birbirlerine yapacakları. Ağır darbe nişan aldığı yere iner, o sırada orada kim durursa dursun.",
  ends: "Şunun başındaki işaret: biri orada bir şey başlattı, {name} bitirebilir. İmleci üstüne getir, ne olacağını gör.",
  ember: "Kuru kafa, turu şimdi bitirirsen düşecek olandır. Oradan yürüt, peşindekini durdur, ya da bir kor harcayıp onar.",
};
export const mod: Record<string, string> = {
  str: "{n} Güç", dex: "{n} Çeviklik", con: "{n} Dayanıklılık", int: "{n} Akıl", fai: "{n} İnanç", cha: "{n} Karizma",
  hpPct: "%{n} can", dmgPct: "%{n} hasar", armor: "yakın darbelerden korunma %{n}", dodge: "ok ve büyüden korunma %{n}", crit: "%{n} yandan vuruş hasarı", critDmg: "%{n} yandan vuruş hasarı",
  hungry: "Birini öldürünce, en çok bekleyen hamlesi hazır olur", oath: "Siperdeyken, yanında duran da siperde sayılır", candle: "Yanında durana karanlık yaklaşamaz", deadkin: "Ölüler ve Kovuklar, başkası varken ona gitmez", alone: "İki adım içinde dostu yoksa %{u} fazla hasar verir, %{u} az hasar alır", paid: "Dövüşte bir kez, öldürücü darbenin bedeli ödenir: 60 altın",
  warded: "Dövüşün ilk darbesi boşa gider", holds: "Kimse yanından geçemez", light: "Hamlesinden sonra yürüyebilir", move: "Turda {n} adım", lifesteal: "Verdiği hasarın %{u} kadarı can olur", regen: "Her tur canının %{u} kadarı iyileşir", thorns: "Yakın darbelerin %{u} kadarını geri verir",
  healPct: "%{n} iyileştirme", startShield: "Dövüşe canının %{u} kadarı değerinde kalkanla başlar", mana: "Hamleler bir tur erken hazır olur", stunResist: "Sersemletilemez, itmesi daha zordur",
  shieldBreak: "Her vuruş zırh düşürür", rage: "Canı azaldıkça hasarı artar, en çok %{n}", payback: "Yakından vuran herkese, adım atmış olsa da hafif bir karşılık verir", execute: "Canı %40'ın altındakine %{n} hasar", opening: "Hiç yara almamış olana %{n} hasar",
  burn: "Vurduğunu tutuşturur", poison: "Vurduğunu zehirler", slow: "Adım atmadıysa, vurduğunu ağırlaştırır", cleave: "Darbeler ikinci bir düşmanı da %{u} hasarla yakalar", taunt: "Üç adım içindeki düşmanlar önce ona gider", lastStand: "Her dövüşte öldürücü bir darbeden sağ çıkar",
  dive: "Düşmanların arasından geçer, hep yandan vurur", healShield: "İyileştirmesi, %{u} büyüklüğünde bir kalkan da bırakır", revive: "Dövüşte bir kez, birinin düşmesini önler", soloPct: "Tek başına gönderilirse %{n} hasar ve can",
  vsUndead: "Ölülere ve Kovuklara %{n} hasar", vsBeast: "Yabana ve ayazın yaratıklarına %{n} hasar", vsBoss: "Büyük düşmanlara %{n} hasar", still: "Yürümediyse %{n} hasar", jolt: "Bir şeye çarptırdığında %{n} acı",
  partyRegen: "Bütün ekip her tur %{u} iyileşir", partyDmg: "Bütün ekip %{u} daha çok hasar verir", partyDodge: "Bütün ekip ok ve büyüden %{u} az hasar alır", freeOrder: "Her dövüşte bir kor bedava", frenzy: "Yakında, yanındaki dostlara da değer",
  pack: "Hedefin yanındaki her dost için %{n} hasar", guards: "Yanında duran %{u} az hasar alır", ghost: "Her şeyin içinden geçer", rises: "Başında düşman durmuyorsa ve onu düşüren ateş değilse, yeniden kalkar",
  nimble: "Turu başladığı yerden başka bir yerde bitirirse her darbeden %{u} az hasar alır", quick: "Yerde yatan şey, üstüne bastığı anda onundur, hamlesi de durur", firm: "Dövüşte onardığı yara eve de onarılmış gelir", partyShield: "Bütün ekip dövüşe canının %{u} kadarı değerinde kalkanla başlar",
  goldPct: "%{n} iş kazancı", xpPct: "%{n} tecrübe", wagePct: "%{n} yevmiye", check: "Zar atışlarına {n}", corruptPct: "%{n} alınan karanlık", loyaltyDay: "Günde {n} sadakat",
};
/** What one of yours begins and another ends: see content/ends.ts. */
export const ends = {
  fell: { who: "{a} tutar, {b} devirir", said: "Devrildi", what: "Bir başkasının mıhladığı ya da ağırlaştırdığı düşmana vurunca onu yere serer: canı yanar, sersemletilebiliyorsa sıradaki turunu da kaçırır." },
  fan: { who: "{a} tutuşturur, {b} yayar", said: "Ateş yayıldı", what: "Bir başkasının tutuşturduğu düşmana vurunca ateş, onun yanındaki herkese sıçrar." },
  burst: { who: "{a} zehirler, {b} patlatır", said: "Zehir patladı", what: "Bir başkasının zehirlediği düşmana vurunca zehrin hepsi birden patlar." },
  spare: { who: "{a} açığı bulur, {b} kullanır", said: "Bir nefes", what: "Bir başkasının işaretlediği ya da güçsüz bıraktığı düşmana vurunca, seninkilerden en kötü durumda olanın canı %{n} iyileşir." },
  once: "Her düşmanda bir kez. O durum da üstünden kalkar.", then: "Bunun başlattığını şu yoldan giden bitirir: {path}.", can: "Bunu {name} bitirebilir.", board: "Aralarında:",
};
/** What a move of theirs has grown into: see content/deep.ts. */
export const turn: Record<string, [string, string]> = {
  through: ["Delip geç", "İlkinde durmaz."],
  drive: ["Geri sür", "Arkasında ne olduğunu biliyorsan bir adım yeter."],
  open: ["Açık bırak", "Sonra vuran yerini aramaz."],
  round: ["Çepeçevre", "Başladığı yere kadar döner."],
  one: ["Tek birine", "Hepsi birine iner."],
  far: ["Daha uzağa", "Uzakta olduklarını sanıyorlardı."],
  near: ["Dibinden", "Kim olduğunu görecek kadar yakından."],
  lit: ["Yanık bırak", "İşi biter, ateşi bitmez."],
  back: ["Geri al", "Gidenin bir kısmı döner."],
  show: ["Göster", "Bir an için herkes nereye vuracağını görür."],
  twice: ["İki kere", "İkincisi çoktan yoldadır."],
  tendon: ["Diz arkası", "Yine gelir. Daha yavaş."],
  deep: ["Daha derine", "Zaten gitmek üzere olanlar için."],
  long: ["Daha uzun", "Bitti sanılır, bitmemiştir."],
  soon: ["Daha sık", "Biriyle öteki arası kısalır."],
  hard: ["Daha sert", "Aynı şey. Bu sefer isteyerek."],
  set: ["Ayağını yere bas", "Sonra da yerinden oynamaz."],
  wide: ["Daha geniş", "Kimse yeterince uzakta durmuyor."],
  weak: ["Gücünü kes", "Kolunda derman kalmaz."],
  ward: ["Bir de muska", "Sıradaki darbe boşa gider."],
  them: ["Onlardan biri", "Kapı o taraftan da açılır."],
  row: ["Bütün sıra", "Sırada kim varsa."],
  stay: ["Orada kal", "Bırakıldığı yerde kalır."],
  push: ["Daha geriye", "Kenarı bulan ikinci adımdır."],
  heal: ["Bir de onar", "Eli değmişken, biraz."],
  bold: ["Yüreklendir", "Geldiğinden daha sert gider."],
  heavy: ["Daha kalın", "Geçmek zorlaşır."],
  warm: ["Hâlâ sıcak", "Koynunda taşınmış."],
  cheap: ["Daha ucuza", "Artık neredeyse bedava."],
  theirs: ["Ötekiler için", "Ayakta kim varsa ona da pay düşer."],
  alone: ["Olanca gücüyle", "Geriye bir şey saklamaz, bir şey de kalmaz."],
  reach: ["Bir adım öteden", "Artık dokunması gerekmez."],
};
/** İçeri nasıl girilir: adı, ne yaptığı ve bedeli. */
export const entry = {
  ask: "Nasıl gireceksin?", shut: "Burada kendi {stat} puanı {n'i} bulan yok.",
  walk: ["Yürü, gir", "Olduğunuz gibi. Bedeli yok."],
  quiet: ["{hero} arkadan dolanır", "Arkadaki ikisi ilk turunu kaçırır. {hero} arkalarında başlar, tek başına. İlk tur %35 daha çok hasar alır."],
  break: ["{hero} üstlerine yürür", "Öndekiler bir adım geri gider, seninkiler bir tur %30 daha sert vurur. Dört adım içindeki herkes {hero'in} üstüne gelir, ilk tur %35 daha çok hasar alır."],
  read: ["{hero} yeri okur", "Basacakları yere iki tuzak. İlk tur seninkilerden kimse yürüyemez."],
  pray: ["{hero} önce dua eder", "En zayıf iki kişine birer muska. {hero} ilk tur ne yürüyebilir ne vurabilir."],
  talk: ["{hero} içlerinden biriyle konuşur", "Biri evine döner: {foe}. Kalanlar iki tur %30 daha sert vurur."],
};
