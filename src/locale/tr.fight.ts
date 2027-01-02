/** Everything a fight says about itself, in Turkish. What a move does is written from its numbers, in screens/say.ts. */
export const move: Record<string, string> = {
  strike: "Vur", shove: "İt", brace: "Savunmaya geç", bolt: "Sihirli ok", burst: "Ateş patlaması", frost: "Dondur", smite: "Kutsal darbe", mend: "İyileştir", ward: "Muska tak", stab: "Bıçakla", knife: "Bıçak fırlat", slip: "Gözden kaybol", shot: "Ok at",
  // Paths
  getBehind: "Arkama geçin", redHour: "Gözü kara darbe", whiteHeat: "Akkor ateş", forked: "Çatal şimşek", overThem: "Dostuna kalkan ol", onYourFeet: "Yüreklendir", oneBreath: "İşini bitir", sandInTheEyes: "Gözüne kum at",
  // Warriors
  barway: "Barikat kur", dig: "Çukur kaz", millburner: "Üstlerine atla", inHisPlace: "Yerine geç", longBlade: "Uzun kılıç", noMaam: "Gözünü korkut",
  gateShut: "Kapıyı Kapat", belowFrost: "Donmuş Toprağın Altı", allOfThem: "Değirmen Kapısı", whereHeStood: "Kardeşinin Durduğu Yer", theOath: "Yol Kapalı", answerHer: "Artık Cevap Vermiyor",
  // Mages
  shutDoors: "Ateş duvarı", seenTheDay: "Sonunu gör", footnote: "Savuran söz", otherDoor: "Yer değiştir", oneBean: "Zehir bulutu", otherVoice: "Yanına çağır",
  schoolFire: "Kapalı Kapılar", threeNames: "Ölüm Saati", lastPage: "Yedi Dipnot", twentieth: "Saklanan Köz", aYear: "Ömründen Bir Yıl", lullaby: "Ninninin İkinci Kıtası",
  // Clerics
  toll: "Çan çal", patentCure: "Şişede şifa", untie: "Kurtar", wash: "Can emen el", lampLit: "Yolunu aydınlat", shortStraw: "Sıramı al",
  comeHome: "Eve Çağıran Çan", oneOfThem: "Mavi Şişe", notYet: "Nefes Al", layOut: "Son Bir Söz", behindMe: "Sönmeyen Işık", markedStraw: "Kısa Çöp",
  // Rogues
  snare: "Tuzak kur", runOn: "Keserek geç", politeWord: "İşaretle ve gizlen", tunnel: "Yer altından geç", collect: "Kendine çek", fiveNotes: "Vur kaç",
  lastFarm: "Son Çiftlik", ownGrave: "Gününden Önce", contract: "Son Sözleşme", roofFall: "Tavanı Çökert", inFull: "Kuruşu Kuruşuna", endPart: "İkimiz Birden",
  // You
  halberd: "Teber", hook: "Kancayla çek", breakRanks: "Safları Yar", headstone: "Mezar taşı dik", fillItIn: "Toprağa Göm", pin: "Ayağından vur", openSeason: "Av Mevsimi", bramble: "Dikenle kapla", letItBurn: "Bırak Yansın",
  pole: "Fener sırığı", setLamp: "Fener koy", allLamps: "Sokağın Bütün Fenerleri", oneMoreVerse: "Sıra sende", sourNote: "Falso", unfinishedSong: "Yarım Kalan Türkü", lastVerse: "Türkünün Son Kıtası",
  wideSwing: "Geniş savuruş", onMe: "Cesaret ver", carryFlame: "Ateşi Taşı", bothHands: "İki Elle", highNoon: "Tam Öğle", blueFlame: "Mavi Alev",
  // Them
  bite: "Saldırı", venomBite: "Zehirli ısırık", chill: "Donduran ısırık", sling: "Atış", darkBolt: "Kara ok", touch: "Soğuk el", gnaw: "Kemirme", mendAlly: "Bataklık ilacı", web: "Ağ", hex: "Beddua", beckon: "Kendine çekme", hurl: "Fırlatma", cudgel: "Sopa darbesi",
  charge: "Hücum", slam: "Ezici darbe", sweep: "Çepeçevre savuruş", volley: "Ok yağmuru", aimed: "Keskin atış", blizzard: "Tipi", gaze: "Bakış", warcry: "Savaş narası", shadowstep: "Gölgeden çıkış", raiseDead: "\"Dikilin.\"", greatSweep: "Kral savuruşu",
  keepHouse: "Can emen gölge", longNight: "Uzun Gece", byTheHand: "Elinden çekme",
  bury: "Diri diri gömme", pourOut: "Kızgın yağ", emberRain: "Kor yağmuru", shortenDay: "Kısalan gün", longCut: "Uzun kesik", verse: "Türkünün bir kıtası", joinIn: "Eşlik edin", riseForMe: "\"Kalkın.\"", hisWord: "Yakan ses",
  // What the great ones wind up for
  lieDown: "\"Yatın.\"", oneEach: "Herkese Bir Tane", littleMore: "Biraz Daha", endOfDay: "Günün Sonu", lastQuestion: "Son Soru", putDown: "Yere Bırakıyor", first: "Birinci", wholeVerse: "Türkünün Tamamı", lookAtMe: "Yüzüme Bak",
  // You, on the last night
  oneBlow: "Vur", flameStrike: "Alev", letThereBe: "Işık Olsun", getUp: "Kalkın", giveMeYourFear: "Korkunu Bana Ver", giveYourself: "Feda",
};
/** Name, and what it means. */
export const status: Record<string, [string, string]> = {
  stun: ["Sersemlemiş", "Sıradaki turunu kaçırır. Hazırladığı ağır darbe boşa gider. Halkalı büyük bir darbe hazırlıyorsa o yalnızca bir tur gecikir."],
  root: ["Sabitlenmiş", "Yürüyemez."],
  slow: ["Yavaşlamış", "Yarısı kadar yürür."],
  weak: ["Güçsüz", "%40 daha az hasar verir."],
  mark: ["İşaretli", "%35 daha çok hasar alır."],
  poison: ["Zehirli", "Her turun sonunda can kaybeder."],
  burn: ["Yanıyor", "Her turun sonunda can kaybeder."],
  hidden: ["Gizlenmiş", "Kimse onu hedef alamaz."],
  taunt: ["Kışkırtıyor", "Dört adım içindeki bütün düşmanlar önce ona saldırır."],
  brace: ["Savunmada", "Yarı hasar alır."],
  roused: ["Yüreklenmiş", "%30 daha çok hasar verir ve daha uzağa yürür."],
};
export const ground: Record<string, [string, string]> = {
  open: ["Açık zemin", ""],
  rock: ["Kaya", "Kimse içinden geçemez, ok da büyü de geçmez. Kayaya itilen can kaybeder."],
  wall: ["Barikat", "Kimse içinden geçemez, ok da büyü de geçmez. Birkaç tur sonra yıkılır."],
  stone: ["Mezar taşı", "Kimse içinden geçemez, ok da büyü de geçmez. Birkaç tur sonra yıkılır."],
  lamp: ["Fener", "Yanında duran her tur canının %10 kadarını geri kazanır. Karanlığı uzak tutar."],
  brazier: ["Mangal", "Kimse içinden geçemez. Çevresini aydınlatır."],
  bog: ["Bataklık", "Her karesi iki adım sayılır. Burada ateş yanmaz."],
  thorn: ["Diken", "Her karesi iki adım sayılır. Giren can kaybeder."],
  pit: ["Çukur", "İçine itilen çok can kaybeder ve bir turunu kaçırır. Sonra çukur dolar."],
  ice: ["Buz", "Buza itilen kişi, buz bitene ya da bir şeye çarpana kadar kayar."],
  trap: ["Tuzak", "Buraya ilk basan düşman yakalanır ve can kaybeder."],
  fire: ["Ateş", "İçine gireni yakar. {n} tur daha yanacak."],
};
export const does = {
  hit: "{n} hasar", pierce: "zırh korumaz", drain: "bunun %{n} kadarı vurana can olur", execute: "canı %40'ın altına inmiş olana %{n} daha çok hasar",
  push: "{n} kare geri itilir", pull: "{n} kare yakına çekilir",
  set: "{n} tur {what}", setSelf: "kendisi {n} tur {what}",
  be: { stun: "sersemler", root: "sabitlenir", slow: "yavaşlar", weak: "güçsüz kalır", mark: "işaretli kalır", poison: "zehirli kalır", burn: "yanar", hidden: "gizlenir", taunt: "düşmanları kışkırtır", brace: "savunmada kalır", roused: "yüreklenir" },
  heal: "canının %{n} kadarını geri kazanır", healSelf: "kendisi canının %{n} kadarını geri kazanır", shield: "canının %{n} kadarını karşılayan bir kalkan alır", shieldAll: "ekipteki herkes canının %{n} kadarını karşılayan bir kalkan alır", shieldSelf: "kendisi canının %{n} kadarını karşılayan bir kalkan alır", raise: "ekipten düşenler canlarının %{n} kadarıyla ayağa kalkar",
  ward: "sıradaki darbeyi boşa çıkaran bir muska alır", wardSelf: "kendisi sıradaki darbeyi boşa çıkaran bir muska alır", again: "kendisi bir hamle daha yapabilir", againOther: "seçilen dost bir hamle daha yapabilir", againAll: "kendisi dışında ekipteki herkes bir hamle daha yapabilir", clear: "üstündeki bütün zararlı durumlar kalkar", clearAll: "ekipteki herkesin üstündeki bütün zararlı durumlar kalkar", fleet: "bir kez daha yürüyebilir", fleetSelf: "kendisi bir kez daha yürüyebilir", fleetAll: "ekipteki herkes bir kez daha yürüyebilir",
  fire: "yerde {n} tur ateş kalır", lay: { pit: "bir çukur açar", wall: "{n} tur duracak bir barikat kurar", stone: "{n} tur duracak bir mezar taşı diker", trap: "bir tuzak kurar", thorn: "{n} tur sürecek dikenler çıkar", lamp: "{n} tur yanacak bir fener koyar" },
  leap: "seçilen kareye sıçrar", swap: "seçtiğin kişiyle yer değiştirir", ember: "harcanan korlardan biri geri gelir", pay: "kendi canının %{n} kadarını harcar", cool: "ekipteki herkesin öteki hamleleri {n} tur erken hazır olur", call: "dövüşe {n} düşman daha çağırır", given: "canını verirsin, düşman da seninle birlikte ölür. Gece biter",
};
export const area: Record<string, string> = {
  cross: "Hedef karede ve yanındaki dört karede", square: "Üçe üç karelik alanda", ring: "Çevresindeki bütün düşmanlar", disc: "İki adım içindeki bütün düşmanlar", line: "Düz bir çizgide {n} karede", path: "Geçtiği yoldaki bütün düşmanlar", bolt: "Atış çizgisindeki ilk kişi", row: "Hedefle aynı sıradaki herkes",
  arc: "Önündeki üç karede", foes: "Bütün düşmanlar", few: "Canı en düşük {n} düşman", party: "Bütün ekip", dark: "Işık düşmeyen her karede", rest: "Halkaların dışındaki her yerde",
};
export const fightUi = {
  reach: "Menzili {lo} ile {hi} kare arası", reachSelf: "Kendisine ya da en çok {hi} kare uzaktaki birine", close: "Hedef bitişik karede olmalı", cd: "{n} turda bir", once: "Dövüşte bir kez", free: "Hamle hakkını harcamaz", key: "{key} tuşu", used: "Kullanıldı", low: "Ancak düşmanın canı yarısının altına inince",
  end: "Turu bitir", undo: "Adımı geri al", auto: "Onlara bırak", autoTip: "Buna yeniden basana kadar ekip kendi başına dövüşür. Kor ve şişe harcamazlar, yerdeki eşyayı da almazlar. Onları sen yönetseydin genellikle daha az yaralı dönerlerdi.", skip: "Sona geç", won: "Kazanıldı: bitir", wonTip: "Bu dövüş artık kazanıldı. Gerisini kendileri bitirirse kimse düşmez, hiçbir şeyin harcanmaz ve ekibin toplam canının %{n} kadarı kalır. Eve dönüş yolu bu hesaba dahil değil.", retreat: "Geri çekil", stay: "Geri çekilme",
  retreatTip: "Düşman bir tur daha saldırır. Sonra ayakta kalan herkes eve döner ve iş kaybedilir.",
  homeTip: "Düşman bir tur daha saldırır. Sonra ayakta kalan herkes kurtulur ve iş kaybedilir. O diyarda tehdit her zamankinin üç katı artar.",
  doneTip: "Onlara bu iş yapılacak dedin. Kimse geri dönmez.",
  tollTip: "Bir kişi dışında herkes hemen kaçar. Geride kimin kalacağını sen seçersin. O kişi eve dönmez.", tollTitle: "Birinin geride kalması gerek", tollText: "Ötekiler kaçarken birinin yolu tutması gerek. Kimi seçersen eve dönmeyecek.", tollNo: "Kimse kalmasın. Dövüşe devam", mark: "{name} düşerse ötekiler kaçar", dark: "Karanlık: ışığın dışında kalan can kaybeder",
  mend: ["İyileştir", "Bir kor harcar. Ekipten biri canının %40 kadarını geri kazanır ve üstündeki bütün zararlı durumlar kalkar."], again: ["Bir hamle daha", "Bir kor harcar. Bu tur hamlesini yapmış biri bir hamle daha yapabilir."],
  shade: "Sahte {name}", round: "{n}. tur", theirs: "Sıra düşmanda", hold: "{n} tur daha dayan", holdLast: "Son tur. Dayan", door: "Kapıyı yıktırma", onlyYou: "Artık yalnız sen önemlisin. Düşersen her şey biter", carried: "Bu canın {n} puanı başkaları için taşıdığın yük. İyileşmez.", grown: "Sen çıktığından beri %{n} daha sert, gittikçe artıyor", light: ["Sersemletme, sabitleme ve yavaşlatma ona işlemez. Işık Olsun onu bir kere durdurabilir.", "Sersemletme, sabitleme ve yavaşlatma ona işlemez. Artık hiçbir şey onu durduramaz."], impatient: "Dövüş çok uzadı: düşmanlar her tur %15 daha sert vuruyor", waves: "{n} düşman dalgası daha gelecek",
  goal: "Amaç", goalAll: "Bütün düşmanları yen",
  hp: "{n}/{of} can", onWhom: "Yapacağı: {move}. Hedefi: {who}", onGround: "Yapacağı: {move}, kırmızı zemine", nothing: "Bu tur bir şey yapamaz", tooFar: "Bu tur kimseye zarar veremez", lantern: "Fener: 3 fitilden {n} tanesi yanıyor", lanternOut: "Fener söndü. Burada kor kullanamazsın",
  bandage: "Bu canın {n} puanı yalnızca sargı: eve dönünce yeniden yara olur",
  great: ["{move}: sıradaki turun sonunda halkaların dışındaki her yere vuracak. O zamana kadar ona {n} hasar daha verirsen iptal olur.", "{move}: bu turun sonunda halkaların dışındaki her yere vuracak. O zamana kadar ona {n} hasar daha verirsen iptal olur."],
  greatAll: ["{move}: sıradaki turun sonunda her yere vuracak. O zamana kadar ona {n} hasar daha verirsen iptal olur.", "{move}: bu turun sonunda her yere vuracak. O zamana kadar ona {n} hasar daha verirsen iptal olur."],
  ring: ["Güvenli halka", "{move}: burada duran bu darbeden zarar görmez."],
  steps1: "Ayak sesleri", stepsWhy: "{n} tur sonra bu kareden bir düşman girecek: {foe}. O sırada burada ekipten biri duruyorsa bir darbe yer ve düşmanı bir tur geciktirir. Bu yalnız bir kez olur. Karede ateş, diken, çukur ya da tuzak varsa düşman can kaybeder.",
  stepsHeld: "{n} tur sonra bu kareden bir düşman girecek: {foe}. Bir kez geciktirildi, bir daha geciktirilemez.",
  left: "Yerde bir şey var. Almak için {n} turun var", leftLast: "Yerdeki şeyi almak için son tur",
  lying: { chest: "Bir para sandığı", bottle: "İçinde dolu bir şişe olan çanta", ember: "İçinde fenerin hâlâ yandığı bir çanta" },
  lyingWhy: "Almak için, tur biterken ekipten biri bu karede durmalı ve o tur hamle yapmamış olmalı. Dövüşü kazanırsan senin olur. {n}. turdan sonra kaybolur.",
  wicks: "3 fitilden {n} tanesi yanıyor", wicksWhy: "Ekipten kimseye yetişemeyen düşmanlar fenere saldırır. Her darbe bir fitil söndürür. Sonuncusu da sönerse burada kor kullanamazsın, evdeki korlardan da biri eksilir.", snuffed: "Fener sönüyor. Bir an iki taraftan da kimse kıpırdamıyor.",
  steps: "{n} adım", armor: "Yakın darbelerden %{n} az hasar alır", dodge: "Ok ve büyüden %{n} az hasar alır", shield: "{n} kalkan",
  smart: { near: "En yakındakine saldırır", alone: "Yalnız durana saldırır", frail: "Zırhı ve canı en az olana saldırır", hurt: "En ağır yaralıya saldırır", door: "Kapıya saldırır" },
  lastOfThese: "Bu grubun sonuncusu, ama arkadan yenileri geliyor.",
  flanked: "iki yandan, daha sert", with: "{name'le}", who: "Hamle yapacak kişiyi seç", where: "{move}: hedefini seç, vazgeçmek için hamleye yeniden tıkla", onSelf: "{move}: kullanmak için ışıklı kareye tıkla", whoMend: "Kim iyileşsin?", whoAgain: "Kim bir hamle daha yapsın?", whoDrink: "Şişeyi kim içsin?", doneAll: "Yapılabilecek hamle kalmadı. Turu bitir", noTarget: "{move}: menzilde kimse yok. Soluk kareler hamlenin nereye kadar yetiştiğini gösterir. Vazgeçmek için hamleye yeniden tıkla",
  class: { warrior: "Düşmanlar bir savaşçının yanından yürüyüp geçemez.", mage: "Bu tur yürümemiş bir büyücü %25 daha sert vurur.", cleric: "Rahibin yanındaki karede duran her tur biraz iyileşir.", rogue: "Düzenbaz hamlesini yaptıktan sonra da yürüyebilir. Birini öldürürse bütün adımları geri gelir." },
  clean: "Şimdilik ağır yaralı yok", stillTurn: "{n} kişi daha hamle yapabilir. Tur bitsin mi?", willFall: "{name} yere serilecek. Tur bitsin mi?", begin: "Başla",
  you: "Sen", fresh: "Yeni", walked: "Hâlâ yürüyebilir", acts: "Hâlâ hamle yapabilir", noWalk: "Bu tur artık yürüyemez", noAct: "Bu tur artık hamle yapamaz", wait: "{n} tur sonra hazır", guide: "Nasıl oynanır", close2: "Kapat",
  /** On whoever is about to be hurt: what by, in one or two words. */
  by: { back: "karşılık", own: "kendi tarafı", fire: "ateş", poison: "zehir", thorn: "diken", trap: "tuzak", fall: "düşme", crash: "çarpma", dark: "karanlık", blow: "darbe", carried: "taşınan" },
  loses: "Bu turun sonunda {n} hasar alacak:",
  because: { back: "{n}: {name} karşılık verecek", foe: "{n}: {name} saldıracak", own: "{n}: kendi tarafından {name} ona da vuracak", fire: "{n}: ateş", poison: "{n}: zehir", thorn: "{n}: diken", trap: "{n}: tuzak", fall: "{n}: düşme", crash: "{n}: bir şeye çarpma", dark: "{n}: karanlık", blow: "{n}: bir darbe", carried: "{n}: seninkilerden biri için taşıyorsun" },
};
/** Why something cannot be done. It stands on the tile that was pointed at. */
export const why: Record<string, string> = {
  solid: "Burası dolu, kimse üstünde duramaz", pit: "Çukur var, içine yürünmez", taken: "Bu karede biri duruyor", shut: "Oraya giden yol kapalı", guarded: "{who} kimseyi yanından geçirmiyor", burning: "Vurulabilecek tek boş kare ateş içinde",
  stun: "{name} sersemlemiş, bu turu kaçırıyor", root: "{name} sabitlenmiş, yürüyemez", acted: "{name} hamlesini yaptı, bu tur artık yürüyemez", spent: "{name} bu tur hamlesini yaptı", tired: "{name} bu tur bütün adımlarını kullandı",
  tooFar: "Çok uzak: {n} adım gerekiyor, {name} {of} adım atabilir", foeFar: "Vurmak için çok uzak: {n} adım gerekiyor, {name} {of} adım atabilir", still: "Menzil dışında ve {name} bu tur artık yürüyemez", diagonal: "Köşeden vurulmaz: {name} hedefin tam yanında durmalı",
  range: "Menzil dışında: {n} kare uzakta, bu hamle {of} kareye yetişir", close: "Çok yakın: bu hamle için hedef en az {of} kare uzakta olmalı", line: "Bu hamle yalnız düz bir çizgide gider", sight: "Arada bir engel var",
  hidden: "Gizlenmiş, hedef alınamaz", needFoe: "Bu hamle bir düşmana yapılır", needFriend: "Bu hamle ekipten birine yapılır", needOther: "Bu hamle ekipten bir başkasına yapılır", needSomebody: "O karede birinin durması gerek", needEmpty: "Bu hamle boş bir kareye yapılır",
  whole: "{who'in} canı tam", fresh: "{who} bu tur henüz hamle yapmadı", rising: "{name} hâlâ ayağa kalkıyor",
};
/** What the colours on the board mean, for whoever asks. */
export const guide = {
  turn: "Bir turda ekipteki herkes önce yürüyebilir, sonra bir hamle yapabilir. Hamlesini yapan artık yürüyemez. Turu bitirince sıra düşmana geçer.",
  walk: "Mavi: seçtiğin kişinin yürüyebileceği kareler.", prey: "Turuncu köşeler: seçtiğin kişinin bu tur vurabileceği düşman. Üstüne tıkla.", scope: "Soluk kareler: seçtiğin hamlenin yetiştiği yerler.",
  means: "Düşmanın üstündeki kırmızı çerçeve: yapacağı saldırı ve vereceği hasar.",
  marked: "Kırmızı zemin: turun sonunda buraya ağır bir darbe inecek. Oradan çekil.", line: "Kırmızı noktalar: her düşmanın kime saldıracağı.", hurt: "Kırmızı sayı: ekipten birinin turun sonunda alacağı hasar. Önce kalkan karşılar.",
  own: "Düşmanın üstündeki sarı sayı: turun sonunda onun alacağı hasar. Nedeni yanında yazar.", skull: "Kuru kafa: o kişi turun sonunda yere serilecek.", set: "Ayaklarındaki köşeli işaret: bu tur yürümemiş demektir. Ona yakından ilk vuran düşmana karşılık verir.",
};
/** One at a time, the first time each of them matters, and never two in one round. */
export const coach: Record<string, string> = {
  walk: "Altında Sen yazan kişi sensin: {name}. Mavi kareler, seçili kişinin yürüyebileceği yerler. Birine tıkla.",
  walkOther: "Mavi kareler {name'in} yürüyebileceği yerler. Birine tıkla.",
  strike: "Köşeleri turuncu olan bir düşmana tıkla. {name} gerekiyorsa yaklaşır ve vurur.",
  others: "Şimdi sıra öteki dostlarında. Birini seçmek için üstüne tıkla. Herkes bir turda önce yürüyebilir, sonra bir hamle yapabilir.",
  end: "Bu tur yapılabilecek hamle kalmadı. Turu bitir düğmesine bas, sıra düşmana geçsin.",
  intent: "Kırmızı noktalar düşmanın kime saldıracağını, kırmızı sayı ne kadar hasar vereceğini gösterir. Yerini değiştirirsen bunlar da değişir.",
  moves: "Artık herkesin yeni bir hamlesi var, ekranın altında. Önce hamleyi, sonra hedefi seç. Ne yaptığını okumak için imleci üstüne getir.",
  marked: "Bu turun sonunda kırmızı zemine ağır bir darbe inecek. Orada duranları başka kareye yürüt.",
  ember: "Korlar dövüşün ortasında iyileştirir. Sağdaki İyileştir düğmesine bas, sonra kimin iyileşeceğini seç.",
  dying: "Kuru kafa, o kişinin bu turun sonunda yere serileceğini gösterir. Onu uzaklaştır, saldıran düşmanı öldür ya da sağdaki İyileştir düğmesiyle ona bir kor harca.",
  dark: "Burası karanlık. Turun sonunda bir ateşin ya da fenerin yanında durmayan herkes biraz can kaybeder.",
  great: "Bu düşman sıradaki turun sonunda halkaların dışındaki herkese vuracak. O zamana kadar ona can çubuğundaki soluk kısım kadar hasar verirsen darbe iptal olur.",
  bandage: "Bir dostun hamlesiyle iyileşen yara yalnızca sarılmıştır. Can çubuğunun soluk ucu bu iyileşmenin yarısıdır: eve dönerken o yarı yeniden açılır. Kor ve şişe kalıcı iyileştirir.",
  steps: "Ayak sesleri: o kareden bir düşman girecek. Sayı, kaç tur sonra geleceğini gösterir. O sırada orada ekipten biri duruyorsa bir darbe yer ve düşmanı bir tur geciktirir.",
  left: "Yerde bir şey var. Almak için, tur biterken ekipten biri onun üstünde durmalı ve o tur hamle yapmamış olmalı.",
  lantern: "Ekipten kimseye yetişemeyen düşmanlar fenere saldırır. Üç darbe alırsa söner ve artık kor kullanamazsın.",
  shove: "Düşmanı kayaya, başka bir düşmana, ateşe ya da çukura it. Çarpma, darbenin kendisinden daha çok can götürür.",
  flank: "Ekipten iki kişi aynı düşmanın yanında durursa ona en az %25 daha sert vururlar.",
  set: "Bir turda hiç yürümeyen, ona yakından ilk vuran düşmana karşılık verir. Böylesinin ayaklarında köşeli bir işaret olur. Sarı sayı, düşmanın alacağı hasardır.",
  own: "Sarı sayı, düşmanın kendi dostundan alacağı hasardır. Ağır darbe kırmızı zeminde kim varsa ona vurur.",
  ends: "Düşmanın üstündeki işaret şunu gösterir: bir dostun başlattığını {name} bitirebilir, bitirirse fazladan bir etkisi olur. Ne olacağını okumak için imleci düşmanın üstüne getir.",
};
export const mod: Record<string, string> = {
  str: "{n} Güç", dex: "{n} Çeviklik", con: "{n} Dayanıklılık", int: "{n} Akıl", fai: "{n} İnanç", cha: "{n} Karizma",
  hpPct: "%{n} can", dmgPct: "%{n} hasar", armor: "yakın darbelere karşı %{n} koruma", dodge: "ok ve büyüye karşı %{n} koruma", crit: "iki yandan vururken %{n} hasar", critDmg: "iki yandan vururken %{n} hasar",
  hungry: "Birini öldürünce en uzun bekleyen hamlesi hemen hazır olur", oath: "O Savunmadayken yanında duranlar da yarı hasar alır", candle: "Karanlık ona ve yanında durana zarar veremez", deadkin: "Başka hedef varsa ölüler ve Sönmüşler ona saldırmaz", alone: "İki adım içinde dostu yoksa %{u} daha çok hasar verir, %{u} az hasar alır", paid: "Dövüşte bir kez, yere serileceği anda 60 altın öder ve ayakta kalır",
  warded: "Dövüşte yediği ilk darbe boşa gider", holds: "Düşmanlar yanından geçip gidemez", light: "Hamlesinden sonra da yürüyebilir", move: "Turda {n} adım", lifesteal: "Verdiği hasarın %{u} kadarı can olur", regen: "Her tur canının %{u} kadarını geri kazanır", thorns: "Yakından vuran, verdiği hasarın %{u} kadarını kendisi de alır",
  healPct: "iyileştirme gücü %{n}", startShield: "Dövüşe canının %{u} kadarı değerinde kalkanla başlar", mana: "Hamleler bir tur erken hazır olur", stunResist: "Sersemletilemez, itilmesi de daha zordur",
  shieldBreak: "Her vuruşu hedefin zırhını azaltır", rage: "Canı azaldıkça hasarı artar, en çok %{n}", payback: "Yakından vuran herkese, adım atmış olsa da hafif bir karşılık verir", execute: "Canı %40'ın altındakine %{n} hasar", opening: "Hiç yara almamış olana %{n} hasar",
  burn: "Uzaktan vurduğu düşmanı tutuşturur", poison: "Vurduğunu zehirler", slow: "O tur yürümediyse vurduğunu yavaşlatır", cleave: "Yakın darbeleri ikinci bir düşmana da %{u} güçle iner", taunt: "Üç adım içindeki düşmanlar önce ona gider", lastStand: "Her dövüşte öldürücü bir darbeden sağ çıkar",
  dive: "Düşmanların içinden geçer, hep iki yandan vurmuş sayılır", healShield: "İyileştirdiği canın %{u} kadarı değerinde bir kalkan da verir", revive: "Dövüşte bir kez, bir dostunun yere serilmesini önler", soloPct: "Tek başına gönderilirse %{n} hasar ve can",
  vsUndead: "Ölülere ve Sönmüşlere %{n} hasar", vsBeast: "Hayvanlara ve ayazın yaratıklarına %{n} hasar", vsBoss: "Büyük düşmanlara %{n} hasar", still: "Yürümediyse %{n} hasar", jolt: "İttiği düşman bir şeye çarparsa %{n} hasar",
  partyRegen: "Bütün ekip her tur canının %{u} kadarını geri kazanır", partyDmg: "Bütün ekip %{u} daha çok hasar verir", partyDodge: "Bütün ekip ok ve büyüden %{u} az hasar alır", freeOrder: "Her dövüşte bir kor bedava", frenzy: "Yakından vururken yanındaki dostlara da zarar verir",
  pack: "Hedefin yanındaki her dost için %{n} hasar", guards: "Yanında duran %{u} az hasar alır", ghost: "Her şeyin içinden geçer", rises: "Yere düşerse bir tur sonra kalkar. Üstünde biri durursa ya da onu ateş düşürdüyse kalkmaz",
  nimble: "Turu başladığı yerden başka bir yerde bitirirse her darbeden %{u} az hasar alır", quick: "Yerdeki eşyayı üstüne basar basmaz alır, sonra hamlesini de yapabilir", firm: "Dövüşte iyileştirdiği yaralar eve dönünce yeniden açılmaz", partyShield: "Bütün ekip dövüşe canının %{u} kadarı değerinde kalkanla başlar",
  goldPct: "işlerden %{n} altın", xpPct: "%{n} tecrübe", wagePct: "%{n} ücret", check: "Zar atışlarına {n}", corruptPct: "%{n} bulaşan karanlık", loyaltyDay: "Günde {n} sadakat",
};
/** What one of yours begins and another ends: see content/ends.ts. */
export const ends = {
  fell: { who: "{a} tutar, {b} devirir", said: "Devrildi", what: "Bir başkasının Sabitlediği ya da Yavaşlattığı düşmana vurunca onu devirir: düşman fazladan hasar alır, sersemletilebiliyorsa sıradaki turunu da kaçırır." },
  fan: { who: "{a} tutuşturur, {b} yayar", said: "Ateş yayıldı", what: "Bir başkasının tutuşturduğu düşmana vurunca alev fışkırır: o düşman ve yanındaki bütün düşmanlar hasar alır." },
  burst: { who: "{a} zehirler, {b} patlatır", said: "Zehir patladı", what: "Bir başkasının zehirlediği düşmana vurunca zehir bütün zararını bir anda verir." },
  spare: { who: "{a} zayıflatır, {b} yararlanır", said: "Nefes payı", what: "Bir başkasının İşaretlediği ya da Güçsüz bıraktığı düşmana vurunca, ekipte canı en az kalan kişi canının %{n} kadarını geri kazanır." },
  once: "Her düşmanda bir kez işler ve o durumu düşmanın üstünden kaldırır.", then: "Bunu şu yoldan giden biri tamamlayabilir: {path}.", can: "Bunu {name} tamamlayabilir.", board: "Birlikte:",
};
/** What a move of theirs has grown into: see content/deep.ts. */
export const turn: Record<string, [string, string]> = {
  faint: ["Zayıf", "Olabileceğinden zayıf: yılın bu yanı cılız geçti."],
  steady: ["Orta", "Epey güçlü, ama olabileceği kadar değil."],
  through: ["Delip geç", "Arkadaki düşmana da vurur."],
  drive: ["Geri it", "Bir adım geride ateş de olabilir, çukur da."],
  open: ["Savunmasını aç", "Bu darbe hafiftir, sonrakiler daha çok acıtır."],
  round: ["Çepeçevre", "Çevresindeki bütün düşmanlara vurur."],
  one: ["Tek düşmana", "Bütün ağırlığı tek bir düşmana biner."],
  far: ["Daha uzağa", "Eskisinden daha uzağa yetişir."],
  near: ["Dibinden", "Menzili kısalır, darbesi ağırlaşır."],
  lit: ["Tutuştur", "Hedef de, durduğu yer de yanmaya başlar."],
  back: ["Can çek", "Verdiği zararın bir kısmı ona can olur."],
  show: ["Açığını göster", "Herkes açığı görür, hedef daha çok hasar alır."],
  twice: ["İki kere", "Bir yerine iki hızlı darbe indirir."],
  tendon: ["Diz arkasından", "Yine gelir, ama daha yavaş."],
  deep: ["Daha derine", "Ağır yaralıya çok daha fazla işler."],
  long: ["Daha uzun", "Eskisinden daha uzundur."],
  soon: ["Daha sık", "Yeniden kullanmak için daha az beklenir."],
  hard: ["Daha sert", "Aynı hamle, bu kez daha güçlü."],
  set: ["Sağlam dur", "Sonra da savunmaya geçer."],
  wide: ["Daha geniş", "Çok daha geniş bir alana yetişir."],
  weak: ["Gücünü kes", "Kollarında derman kalmaz, daha hafif vurur."],
  ward: ["Bir de muska", "Sıradaki darbe boşa gider."],
  them: ["Düşmanla da", "Bir düşmanla da yer değiştirebilir."],
  row: ["Bütün sıra", "Aynı çizgide duran bütün düşmanlara vurur."],
  stay: ["Orada kal", "Çekildiği yerden kıpırdayamaz."],
  push: ["Daha geriye", "Daha geriye savrulur, belki de bir çukura."],
  heal: ["Bir de sar", "Yaranın daha fazlası kapanır."],
  bold: ["Yüreklendir", "Dostu yüreklenir: daha sert vurur, daha uzağa yürür."],
  heavy: ["Daha kalın", "Bu kalkanı kırmak zorlaşır."],
  warm: ["Hâlâ sıcak", "Işık yaraları da biraz kapatır."],
  cheap: ["Daha ucuza", "Artık canından çok az götürür."],
  theirs: ["Dostlar için", "Ekipteki herkes bir de kalkan kazanır."],
  alone: ["Olanca gücüyle", "Hamle güçlenir, ama bedelini kendi canıyla öder."],
  reach: ["Bir adım öteden", "Artık bitişik durması gerekmez."],
};
/** İçeri nasıl girilir: adı, ne yaptığı ve bedeli. */
export const entry = {
  ask: "Nasıl gireceksin?", shut: "Kimsenin {stat} puanı tek başına {n'e} ulaşmıyor.",
  walk: ["Doğrudan gir", "Hazırlık yapmadan, olduğunuz gibi girersiniz. Bedeli yok."],
  quiet: ["{hero} arkadan dolanır", "Arkadaki iki düşman ilk turunu kaçırır. {hero} onların arkasında, tek başına başlar ve ilk tur %35 daha çok hasar alır."],
  break: ["{hero} üstlerine yürür", "Öndeki düşmanlar bir adım geri gider, ekip bir tur %30 daha çok hasar verir. Dört adım içindeki düşmanlar {hero'e} saldırır. {hero} %35 daha çok hasar alır."],
  read: ["{hero} iz okur", "Düşmanın basacağı yerlere iki tuzak kurulur. İlk tur ekipten kimse yürüyemez."],
  pray: ["{hero} önce dua eder", "Canı en düşük iki kişiye birer muska verilir. {hero} ilk tur ne yürüyebilir ne hamle yapabilir."],
  talk: ["{hero} içlerinden biriyle konuşur", "Bir düşman evine döner: {foe}. Kalanlar iki tur %30 daha çok hasar verir."],
};
