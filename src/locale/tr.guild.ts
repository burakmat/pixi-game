import type { events } from "./en.events";

/** en.guild.ts'nin eşi. Tonu ve sözlüğü docs/turkish.md içinde. */
type Scene = (typeof events)[string];

export const tree = {
  points: "{n} seçim hakkı", take: "Seç", wall: "Ateşin üstü", bare: "Bir çivi, üstünde henüz bir şey yok",
  branch: { house: "Ev", road: "Yol", name: "Ad" },
  table: ["Uzun bir masa", "Yevmiyeler %12 azalır. Birlikte yiyorlar, ekmeği sayan yok."],
  coals: ["İkinci bir ateş", "Ocak bir kor fazla tutar."],
  rest: ["Sessiz oda", "Bir yatak fazla, evde herkes daha çabuk iyileşir."],
  maps: ["İyi haritalar", "Tahtada bir ilan fazla, işler %10 fazla altın verir."],
  horses: ["Kendi atlarınız", "Hiçbir iş bir günden uzak değil."],
  five: ["Beşinci yer", "Bir işe dört değil, beş kişi gidebilir."],
  crest: ["Bir arma", "Her iş %20 fazla nam getirir."],
  word: ["Dilden dile", "Tezgâhta bir yabancı fazla, hem de daha iyileri."],
  glory: ["Eski şan", "Ateşin üstünde asılı olanlar iki kat sayılır."],
};
export const trophy = {
  grukthak: "Gruk'thak'ın çene kemiği", redLedger: "Kızıl Defter'in terazisi", barrowKing: "Höyük Kralı'nın tacı",
  salt: "Tuz Yolu kupası", bell: "Dokuzuncu Çan kupası", wolf: "Boyalı kalkan", widow: "Dul'un kupası",
};
export const way = {
  home: ["Eve getirir", "Düşen orada bırakılmaz. Dörtte bir az altın: ağır ne varsa atarlar."],
  on: ["Durmaz", "Üçte bir fazla altın. Herkes daha kötü hâlde döner."],
  alone: ["Önden yürür", "Arada bir fazladan bir şey çıkar. Kimse kimseye ısınmaz."],
  unknown: "{name'in} başa geçtiğini daha görmedin.",
};
export const led = {
  home: { win: "{name} iş biter bitmez hepsini geri çevirmiş. Herkes burada. Altının bir kısmı değil.", loss: "{name} kimseyi bırakmamış. Bütün gece sürmüş." },
  on: { win: "{name} iş bitince durmamış. Hepsi topallıyor, kese ağır.", loss: "{name} devam demiş, sonra bir daha demiş." },
  alone: { found: "{name} öbür kapıdan girmiş, elinde kimsenin sormadığı bir şeyle.", quiet: "{name} bütün yol yüz adım önden yürümüş. Konuşan olmamış." },
};
export const agent = {
  look: ["Birine baktır", "İyi giderse Harl meydanında karşılarına daha hazırlıklı çıkarsın. Kirel gümüş olduktan sonra, oradan biri ev değiştirmeye razı da olabilir."],
  spoil: ["Bir işleri ters gitsin", "İyi giderse onlar nam kaybeder. Gitmezse sen kaybedersin, Taht'ın da kulağına gider."],
  odds: "İyi gitme ihtimali %{n}. {cost} altın tutar.", wait: "Kirel'in adamları {n} gün daha meşgul.",
  hint: "Kirel birilerini tanıyor. Başka bir evin içine senin için bakarlar, ya da orada bir şeyi bozarlar.", out: "Biri yolda. Sabaha haber gelir.",
  over: "Geçen haftaya kadar {rival} renklerini taşıyordu. Armayı mutfak bıçağıyla sökmüş, yeri hâlâ belli. \"Bana bir şey sorulmasın isterim,\" diyor, \"bir de yarın başlamak isterim.\"",
};
export const ui = {
  doing: { idle: "Evde", out: "Yolda", rest: "İyileşiyor", train: "Avluda" },
  standing: ["Canına yetmiş", "Huzursuz", "Yerinden memnun", "Gönülden bağlı"],
  standingTip: ["Senin için dışarı çıkmaz, %15 de fazla ister.", "Konuşulandan %15 fazla ister.", "Ne konuşulduysa ona çalışır.", "Konuşulandan %10 az ister."],
  enough: "Her seviyenin beş puanından en çok üçü tek bir şeye gidebilir.",
  yard: "Avlu", yardPlaces: "{n} yer boş", yardFull: "Seviye atlayana kadar avluda öğreneceği bir şey kalmadı.", yardTip: "Evde geçen her {nights} gece için +{n}. Talim yapan ayrıca daha çok öğrenir. Yaralıyken ve yoldayken olmaz.",
  short: { str: "Güç", dex: "Çev", con: "Day", int: "Akl", fai: "İnç", cha: "Kar" },
  month: "{n}. ay", monthDay: "6 gecenin {n}. gecesi",
  potionTip: "Braneth'in şişeleri. Dövüşte biri, canının %{n} kadarını geri verir, kimse sırasını kaybetmez. Dört günde bir tane yapar, rafta üç tanelik yer var.",
  drilled: "{who}: +{n} {stat}, avludan.", brewed: "Braneth rafa bir şişe daha koydu.",
  owed: "{name'i} öldüren görülmüş.",
  stained: "{who'in} eline karanlık bulaşmış, oysa evden hiç çıkmadı.",
  kirelPays: "İşe al. Parası ödendi",
  loyalTip: "Sıfırda toplanıp gider. Zafer, seninle geçen akşamlar ve iyi bir tezgâh artırır. Boş geçen geceler eksiltir.",
  restless: "{n} gecedir evde", lantern: "Fener kimde?", tidy: "Kendileri halletsin", tidyTip: "Herkes işine ne lazımsa ona çalışır, sandıktaki en iyisini alır. Yetenekleri ve yolları yine sen seçersin.", sellRest: "Mavren kimsenin takmayacağı {count} parçayı satsın, {n}", orrin: "Bir ay olsun diye büyütmüşler. Her sabah battaniyesini dört köşe katlıyor, kime geri vereceğini soruyor.",
  taintTip: "Her 10 karanlık, en iyi olduğu şeye 2 ekler, Dayanıklılığından 1 alır. Bir şey yapılmazsa günde bir artar. 40'tan sonra bazen dosta vurur, 50'den sonra Aziz Orrin bunu hoş görmez. 100 olunca karanlığa yürür, başka bir şey olup döner.",
};
export const outcome = {
  great: "Tertemiz iş", greatWhy: "Kimse düşmedi, üstlerinde çizik bile yok sayılır. Bu konuşulur: daha çok nam, daha çok altın.",
  ruin: "Felaket", ruinWhy: "Hepsi düştü. Bu da konuşulur.",
};
export const drink = ["Şişe", "Seninkilerden birine canının %{n} kadarını geri verir, zehri de alır. Turda bir tane. Ne kor gider ne sıra."];
export const door = ["Loncanın kendisi", "Konakta, R tuşu. Her seviye sana bir şey seçtirir. Kazandıkların ateşin üstünde asılı durur."];
export const beacons = {
  title: "Tepelerdeki ateşler", lit: "On iki tepeden {n} tanesi yanıyor",
  tip: "Vadi'den Harl'a on iki tepe var, her diyarda iki tane. Ateş tutuşana kadar başında dursunlar diye birilerini gönder. İkisi de yanınca oraya artık bir şey sokulmaz, orada dövüşürken etraf yeniden görünür. Son gece ne gelecekse önce hepsinin yanından geçmek zorunda.",
};

export const guildEvents: Record<string, Scene> = {
  firstFire: { title: "Tutuşuyor", text: "Koru ızgaraya koyup oduna bakınıyorsun. Başını geri çevirdiğinde ateş yanmış bile. Oda karanlığın içinden parça parça çıkıyor: bir tezgâh, uzun bir masa, bir merdiven, epeyce toz. Aeris çoktan bir bez bulmuş. \"Birini bekliyormuş,\" diyor.\n\nKirel duvara tek eliyle bir kâğıt çiviliyor. Üstünde dört lonca yazıyor. \"Başkasının yapmadığını yapan yukarı çıkar,\" diyor. \"Biz en alttakinin altından başlıyoruz.\" Başıyla uzun masayı gösteriyor. \"{first} ile {second} arkamızdan geldi. Tezgâhta üç kişi daha var, birinin parasını verdim.\" Bir sandalye çekiyor, çeviriyor, yüzü odaya gelsin diye.", c: [
    ["\"Sen olsan hangisini alırdın?\"", "\"Konuşurken yüzüne bakanı,\" diyor Kirel. Bunu söylerken sana bakmıyor. Aeris'e bakıyor. Aeris tezgâhı silerken bir türkü söylüyor, sonunu getirmiyor."],
    ["Ellerini ısıt", "İyi bir ateş. Biraz sana eğiliyor, alçak sesle bir şey söylemişsin gibi. Odun hâlâ kapının yanında istifli, dört yıl önce bıraktıkları gibi. Dokunan olmamış."]] },
  theBoard: { title: "Yapılacak iş", text: "Kirel duvardaki tahtaya tebeşirle tek bir satır yazıyor. Harfleri ufacık. \"Bataklık, buradan bir günlük yol,\" diyor. \"Vadi'den goblinler inmiş. Yol açık kalsın diye köy para veriyor.\" Satıra üç kere vuruyor. \"Ne kadar uzak. Ne kadar zor. Kaç para. Önce bunlara bakarsın, sonra kimin ayakta olduğuna. Ben yalnızca işi bulurum.\"\n\nBacağına bakıyor. \"Ateşin başında otur istersen,\" diyor. \"İndiğimiz gece Solira bizim ateşte yolu görmüş, yolda yürüyenleri. Seni yatağa taşıyınca silinmiş.\"", c: [
    ["İçine bak", "İçinde bir yol var, yolda yürüyen insanlar, ufacık. Ne kadar sıcak diye elini uzatıyorsun, içlerinden biri durup yukarı bakıyor. \"Biri düşecek gibi olursa,\" diyor Kirel, \"işte onu yap.\""],
    ["Tebeşiri al", "Eline en son ne zaman tebeşir verdiler, hatırlamıyorsun. Kirel yer açmak için tahtadan çekiliyor. Gözünü elinden ayırmıyor, başka bir şey yazacakmışsın gibi."]] },
  kirelBook: { title: "Onları yaz", text: "Kirel önüne bir defter koyuyor. Çizgilerini kendisi çekmiş. \"Herkes buraya yazılır,\" diyor. \"Neyi iyi yaptığı. Dışarıda bir şey öğrenince bundan sonra neye çalışacağını sen söylersin. Biz bunun için varız.\" Sayfayı çeviriyor. \"Bir de bizi seviyorlar mı. Seven daha azına razı olur. Sevmeyen dışarı çıkmaz olur, bir sabah da bir bardak fazla gelir.\"\n\nDefterin arkası kendiliğinden açılmış. Orada küçük harflerle yazılmış bir soru var.\n\nNeyi öldürdük?", c: [
    ["\"Bu senin yazın.\"", "\"Uyuyamıyorum,\" diyor Kirel. \"Türküde dişleri var. İçeriye tek başına girdin, bana bir kere olsun dişleri vardı demedin.\" Mutfaktan Aeris ekmeğin ucunu isteyen var mı diye soruyor. Kirel defteri kapatıyor."],
    ["Kalemi al", "Epey bir süre sayfanın üstünde tutuyorsun. Sonra yazıyorsun: küçüktü. Üstünü çiziyorsun, altına yazıyorsun: kendi biçimi yoktu, bizimkini aldı. Kirel ikisini de tersinden okuyor, devamını bekliyor gibi."]] },
  secondRank: { title: "Çıkmayan mürekkep", text: "Kirel duvara yeni bir kâğıt getirmiş. Islanmasın diye koynunda taşımış, biraz bükülmüş. \"Bizi listeye almışlar,\" diyor. \"Asıl mürekkeple. Artık loncayız, bir evde oturan birkaç kişi değil.\" Masaya üç şey koyuyor: bir nal, bir kaşık, bir de boyalı tahta parçası. \"Öyleyse bir şeyi iyi yapalım. Her şeyi değil. Her şeyi iyi yapmak isteyen evler gördüm.\"\n\nNalı elinde çeviriyor. \"Lucan Verros çoktan okumuştur. Başkaları kim ölmüş diye okur, o bu listeyi okur. Bence gelip sana bakacak.\"", c: [
    ["Kâğıdı as", "Eskisinin üstüne geliyor. Mumu yandan tutunca altındaki öteki adlar hâlâ okunuyor. Bütün akşam önünde birileri duruyor, elleri arkalarında."],
    ["\"Biz neyi iyi yapardık?\"", "Ciddi ciddi düşünüyor. \"Geri dönmeyi,\" diyor Kirel. Masada herkes yemeyi bırakmış. Bunu görüyor, kaşığı alıyor, çorba isteyen var mı diye soruyor."]] },
  agentCaught: { title: "Bir şapka geri geldi", text: "Kirel'in adamı dönmedi. Gittiği yer: {rival}. Şapkası döndü. İçine bir not iğnelemişler, pek kibar yazılmış, bir örneği de Taht'a gitmiş. \"Merdiveni kullanma demiştim,\" diyor Kirel. Şapkayı sağlam elinde çeviriyor. \"Geri vermek için altmış istiyorlar. Çok yiyor diyorlar.\"", c: [
    ["Parayı ver", "Akşama evde, yürüyerek gelmiş, çizmeleri yok. \"Çok iyi davrandılar,\" diyor. Sarsılmış görünüyor. Ötekiler sırada ona yer açıyor."],
    ["\"Ben o şapkayı hiç görmedim.\"", "\"Yok,\" diyor Kirel bir süre sonra. \"Ben de görmedim.\" Yine de kapının yanındaki çiviye asıyor. Dışarı çıkan herkes önünden geçmek zorunda."]] },
  agentSpoiled: { title: "Bir işleri ters gitmiş", text: "\"Duydum ki şansları yaver gitmemiş,\" diyor Kirel. Kimden söz ettiği belli: {rival}. Tek elle elma soyuyor, seyretmeye değer. \"Taht'a bir iş yapacaklarmış. Doğru gün yola çıkmışlar, yanlış köprüye gitmişler. Yazılı gelmiş. Yazısı da güzelmiş.\"", c: [
    ["\"Bilen var mı?\"", "\"Her zaman bir bilen vardır,\" diyor Kirel. \"Ama önce onların mektubunu nasıl okuduğunu anlatması gerekir.\" Elmanın yarısını sana veriyor."],
    ["\"Cebindeki ne?\"", "Köprü parası diye yanlarında ne varsa o. Kirel sormazsın diye ummuş, bir yandan da sorarsın diye. Kasaya koyuyor."]] },
  agentLooked: { title: "Mutfaktan girmiş", text: "\"Kadın onlara yumurta götürdü,\" diyor Kirel. \"Yumurta getirene kimse bakmaz.\" Masada küçük çarpılarla dolu bir kâğıt var. Üstünde {rival} yazıyor: kim nerede durur, kim önce davranır, kim davranmadan önce kime bakar. Bir köşeye köpek çizilmiş, bir ok, yanında da bir sözcük: uyuyor.", c: [
    ["Ezberle", "Akşama kadar salonlarında karanlıkta yürüyecek hâle geliyorsun. Bir dahaki sefere hangi ayakla başlayacaklarını bileceksin."],
    ["Avluya tebeşirle çiz", "Seninkiler sırayla öteki takım oluyor. Fena da değiller. Birinin köpek olması gerekiyor."]] },
};
/** Büyüklerin beşinci aydan sonra duydukları, bir de kimin hakkında duydukları. */
export const heard = {
  board: { after: "{foe}, {who'in} adını duymuş: önce onun üstüne gider, {who} de ilk tur Bilenmiş olur.", round: "{foe}, {who'in} adını duymuş: onu sona bırakır, {who} de ilk tur Bilenmiş olur.", hollow: "{foe}, {who'i} unutmamış: önce onun üstüne gider, {who} de ilk tur Bilenmiş olur." },
  smart: { after: "{who'in} üstüne gider", round: "{who'i} sona bırakır" },
  line: {
    lampwright: "\"{who}. Sana lambanın yanında bir yer ayırdım.\"",
    daykeeper: "Duvardaki çizgilerden birinin yanında {who'in} adı yazıyor. Bugünün çizgisi.",
    chosen: "\"Hanginiz {who}? Bana bu adı ezberlettiler.\"",
    oldBearer: "{who'e} adıyla sesleniyor. Uykudan yeni uyanmış birinin sesi bu.",
    lucan: "\"{who},\" diyor Lucan. \"Harl'da herkese seni anlattım. Onu bana bırakın, dedim.\"",
    fourFaces: "Senin yüzünü takan, sırayı tek tek süzüyor, {who'de} duruyor.",
    choir: "Mırıldanıyorlar. Sonra içlerinden biri ezgiye {who'in} adını koyuyor.",
    her: "{who'e} gülümsüyor, sofrada yerini ayırdığı birine gülümser gibi.",
    hollow: "{foe} hepsine tek tek bakıyor, {who'i} tanıyor.",
    ring: "\"{who} bu,\" diyor ip başındaki biri. Hepsi dönüp bakıyor.",
  },
};
/** Barda bıraktığın biri. */
export const passed = {
  board: "{who} onların yanında. Burada ona yatak çıkmamıştı.",
  line: "\"Sen hayır demiştin,\" diyor {who}. \"Olsun. Onlar evet dedi.\"",
  asks: "{who}, Kirel'e yatağın hâlâ boş olup olmadığını sormuş.",
};
