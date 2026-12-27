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
  unknown: "{name'in} başa geçtiğini daha görmedin. Hepsinin eve nasıl döneceği ona bağlı.",
};
export const led = {
  home: { win: "{name} iş biter bitmez hepsini geri çevirmiş. Herkes burada. Altının bir kısmı orada kalmış.", loss: "{name} kimseyi bırakmamış. Bütün gece sürmüş." },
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
  doing: { idle: "Evde", out: "Yolda", rest: "İyileşiyor", train: "Avluda", fire: "Tepede, ateşin başında", down: "Tepeden iniyor" },
  standing: ["Canına yetmiş", "Huzursuz", "Yerinden memnun", "Gönülden bağlı"],
  standingTip: ["Senin için dışarı çıkmaz, %15 de fazla ister.", "Konuşulandan %15 fazla ister.", "Ne konuşulduysa ona çalışır.", "Konuşulandan %10 az ister."],
  enough: "Her seviyenin beş puanından en çok üçü tek bir şeye gidebilir.",
  yard: "Avlu", yardPlaces: "{n} yer boş", yardFull: "Seviye atlayana kadar avluda öğreneceği bir şey kalmadı.", yardTip: "Evde geçen her {nights} gece için +{n}. Talim yapan ayrıca daha çok öğrenir. Yaralıyken ve yoldayken olmaz.",
  short: { str: "Güç", dex: "Çev", con: "Day", int: "Akl", fai: "İnç", cha: "Krz" },
  month: "{n}. ay", monthDay: "6 gecenin {n}. gecesi",
  potionTip: "Braneth'in şişeleri. Dövüşte biri, canının %{n} kadarını geri verir, kimse sırasını kaybetmez. Dört günde bir tane yapar, rafta üç tanelik yer var.",
  drilled: "{who}: +{n} {stat}, avludan.",
  owed: "{name'i} öldüren görülmüş.",
  stained: "{who'in} eline karanlık bulaşmış, oysa evden hiç çıkmadı.",
  kirelPays: "İşe al. Parası ödendi",
  loyalTip: "Sıfırda toplanıp gider. Zafer, seninle geçen akşamlar ve iyi bir tezgâh artırır. Boş geçen geceler eksiltir.",
  restless: "{n} gecedir evde", lantern: "Önden kim gidecek?", tidy: "Kendileri halletsin", tidyTip: "Herkes en son neye çalıştırdıysan ona, yoksa işine ne lazımsa ona çalışır, sandıktaki en iyisini alır. Yetenekleri ve yolları yine sen seçersin.", sellRest: "Mavren kimsenin takmayacağı {count} parçayı satsın, {n}", orrin: "Bir ay olsun diye büyütmüşler. Her sabah battaniyesini dört köşe katlıyor, kime geri vereceğini soruyor.",
  taintTip: "Her 10 karanlık, en iyi olduğu şeye 2 ekler, Dayanıklılığından 1 alır. Bir şey yapılmazsa günde bir artar. 40'tan sonra bazen dosta vurur, 50'den sonra Aziz Orrin bunu hoş görmez. 100 olunca karanlığa yürür, başka bir şey olup döner.",
};
export const outcome = {
  great: "Tertemiz iş", greatWhy: "Kimse düşmedi, üstlerinde çizik bile yok sayılır. Bu konuşulur: daha çok nam, daha çok altın.", greatCold: "Dönüş yolunda soğuk da onlardan bir şey alamaz.",
  ruin: "Felaket", ruinWhy: "Hepsi düştü. Bu da konuşulur.",
};
export const drink = ["Şişe", "Seninkilerden birine canının %{n} kadarını geri verir, zehri de alır. Turda bir tane. Ne kor gider ne sıra."];
export const door = ["Loncanın kendisi", "Konakta, R tuşu. Her seviye sana bir şey seçtirir. Kazandıkların ateşin üstünde asılı durur."];
export const beacons = {
  title: "Tepelerdeki ateşler", lit: "On iki tepeden {n} tanesi yanıyor",
  tip: "Vadi'den Harl'a on iki tepe var, her diyarda iki tane. Ateş tutuşana kadar başında dursunlar diye birilerini gönder. İkisi de yanınca oraya artık bir şey sokulmaz, orada dövüşürken etraf yeniden görünür. Son gece ne gelecekse önce hepsinin yanından geçmek zorunda, başında kim oturuyorsa onun da.",
  ask: "Ateş tutunca gidenlerden biri başında kalabilir.",
  sitTitle: "Başında biri kalmalı",
  sitText: "Ateş tuttu. Kendi hâline bırakılırsa yıl bitmeden köz olur. Başında kalan artık başka yere gitmez, son gece kapıda da olmaz. Bunun için yevmiye almaz. Yatağı onundur.",
  warms: "Burada biri oturduğu sürece {region} tarafına gidenlere soğuk dokunmaz.", warm: "Başında biri oturan ateş hangi diyardaysa, oraya gidenlere soğuk dokunmaz.", road: "Seninkilerden biri orada, bir ateşin başında. Yolu artık soğuk değil.",
  more: "+%{n}", left: "Hâlâ bir yere gidebilecek {n} kişisiniz.", nobody: "Kimse kalmasın. Hepsi lazım",
  worth: "Ateşler son gece ne gelecekse onu %{n} zayıflatıyor.", worthTip: "Bir ateş, başında oturanın seviyesi kadar eder. Başında kimse yoksa 3. seviye sayılır.",
  call: "Aşağı çağır", callSure: "Emin misin? Bir daha kimse çıkmaz", callTip: "Yarına evde olur. Ateş kendi hâline kalır, bir daha başına kimse çıkmaz.",
};

export const guildEvents: Record<string, Scene> = {
  firstFire: { title: "Tutuşuyor", text: "Koru ızgaraya koyup oduna bakınıyorsun. Başını geri çevirdiğinde ateş yanmış bile. Oda karanlığın içinden parça parça çıkıyor: bir tezgâh, uzun bir masa, bir merdiven, epeyce toz. Aeris çoktan bir bez bulmuş. \"Birini bekliyormuş,\" diyor.\n\nKirel duvara tek eliyle bir kâğıt çiviliyor. Üstünde dört lonca yazıyor. \"Başkasının yapmadığını yapan yukarı çıkar,\" diyor. \"Biz en alttakinin altından başlıyoruz.\" Başıyla uzun masayı gösteriyor. \"{first} ile {second} arkamızdan geldi. Tezgâhta üç kişi daha var, birinin parasını verdim.\" Bir sandalye çekiyor, çeviriyor, yüzü odaya gelsin diye.", c: [
    ["\"Sen olsan hangisini alırdın?\"", "\"Konuşurken yüzüne bakanı,\" diyor Kirel. Bunu söylerken sana bakmıyor. Aeris'e bakıyor. Aeris tezgâhı silerken bir türkü söylüyor, sonunu getirmiyor."],
    ["Ellerini ısıt", "İyi bir ateş. Biraz sana eğiliyor, alçak sesle bir şey söylemişsin gibi. Odun hâlâ kapının yanında istifli, dört yıl önce bıraktıkları gibi. Dokunan olmamış."]] },
  theBoard: { title: "Yapılacak iş", text: "Kirel duvardaki tahtaya tebeşirle tek bir satır yazıyor. Harfleri ufacık. \"Bataklık, buradan bir günlük yol,\" diyor. \"Vadi'den goblinler inmiş. Yol açık kalsın diye köy para veriyor.\" Satıra üç kere vuruyor. \"Ne kadar uzak. Ne kadar zor. Kaç para. Önce bunlara bakarsın, sonra kimin ayakta olduğuna. Ben yalnızca işi bulurum.\"\n\nBacağına bakıyor. \"Ateşin başında otur istersen,\" diyor. \"İndiğimiz gece Solira bizim ateşte yolu görmüş, yolda yürüyenleri. Seni yatağa taşıyınca silinmiş.\"", c: [
    ["İçine bak", "İçinde bir yol var, yolda yürüyen insanlar, ufacık. Ne kadar sıcak diye elini uzatıyorsun, içlerinden biri durup yukarı bakıyor. \"Biri düşecek gibi olursa,\" diyor Kirel, \"işte onu yap.\""],
    ["Tebeşiri al", "Eline en son ne zaman tebeşir verdiler, hatırlamıyorsun. Kirel yer açmak için tahtadan çekiliyor. Gözünü elinden ayırmıyor, başka bir şey yazacakmışsın gibi."]] },
  kirelBook: { title: "Onları yaz", text: "Kirel önüne bir defter koyuyor. Çizgilerini kendisi çekmiş. \"Herkes buraya yazılır,\" diyor. \"Neyi iyi yaptığı. Dışarıda bir şey öğrenince bundan sonra neye çalışacağını sen söylersin. Biz bunun için varız.\" Sayfayı çeviriyor. \"Bir de bizi seviyorlar mı. Seven daha azına razı olur. Sevmeyen dışarı çıkmaz olur, bir sabah da bakarsın masada bir bardak sahipsiz kalmış.\"\n\nDefterin arkası kendiliğinden açılmış. Orada küçük harflerle yazılmış bir soru var.\n\nNeyi öldürdük?", c: [
    ["\"Bu senin yazın.\"", "\"Uyuyamıyorum,\" diyor Kirel. \"Türküde dişleri var. İçeriye tek başına girdin, bana bir kere olsun dişleri vardı demedin.\" Mutfaktan Aeris ekmeğin ucunu isteyen var mı diye soruyor. Kirel defteri kapatıyor."],
    ["Kalemi al", "Epey bir süre sayfanın üstünde tutuyorsun. Sonra yazıyorsun: küçüktü. Üstünü çiziyorsun, altına yazıyorsun: kendi biçimi yoktu, bizimkini aldı. Kirel ikisini de tersinden okuyor, devamını bekliyor gibi."]] },
  secondRank: { title: "Çıkmayan mürekkep", text: "Kirel duvara yeni bir kâğıt getirmiş. Islanmasın diye koynunda taşımış, biraz bükülmüş. \"Bizi listeye almışlar,\" diyor. \"Asıl mürekkeple. Artık loncayız, bir evde oturan birkaç kişi değil.\" Masaya üç şey koyuyor: bir nal, bir kaşık, bir de boyalı tahta parçası. \"Öyleyse bir şeyi iyi yapalım. Her şeyi değil. Her şeyi iyi yapmak isteyen evler gördüm.\"\n\nNalı elinde çeviriyor. \"Lucan Verros çoktan okumuştur. Başkaları kim ölmüş diye okur, o bu listeyi okur. Bence gelip sana bakacak.\"", c: [
    ["Kâğıdı as", "Eskisinin üstüne geliyor. Mumu yandan tutunca altındaki öteki adlar hâlâ okunuyor. Bütün akşam önünde birileri duruyor, elleri arkalarında."],
    ["\"Biz neyi iyi yapardık?\"", "Ciddi ciddi düşünüyor. \"Geri dönmeyi,\" diyor Kirel. Masada herkes yemeyi bırakmış. Bunu görüyor, kaşığı alıyor, çorba isteyen var mı diye soruyor."]] },
  pleaScar: { title: "Geriye kalan", text: "{hero} bir süredir geç iniyor, salon boşaldıktan sonra. Bu gece merdivendeydin. Artık ne kadar uzun sürdüğünü gördün, gördüğünü o da gördü. \"Onlara söyle,\" diyor {hero}. \"Sofrada, hepsini. Bende kalmamış bir şeye kimse güvenmesin. İki kere kendim söylemeye kalktım. Ya da bir şey görmedim de, ben de böyle devam edeyim.\"", c: [
    ["Sofrada söyle", "Çorbayla ekmek arasında söylüyorsun. Kimse başını kaldırmıyor. Bir dahaki çıkışta biri {hero'in} zayıf yanında duruyor. {hero} ona teşekkür etmiyor."],
    ["\"Bir şey görmedim.\"", "{hero} başını sallıyor, merdiveni bir daha çıkıp iniyor, bu sefer daha hızlı. Dönemeçte soluğunun kesildiğini duyuyorsun. Salonda başka kimse başını kaldırmıyor."]] },
  pleaSong: { title: "Yanlış dörtlük", text: "Harl'da {hero} için yakılmış bir türkü dolaşıyor. Güzel de türkü. Ne olduysa içinde var, bir de ötekiler kaçıyor. \"Kaçmadılar,\" diyor {hero}. \"Karşımda oturuyorlar, mırıldananı da duyuyorlar. Türkü insana ne yapar, sen bilirsin. Adama para ver, sussun.\"", c: [
    ["Parasını ver, sussun", "Adam üzülüyor, işler iyi gidiyormuş. Bir sonraki pazara kadar Harl'da {hero'in} ne yaptığını bilen kalmıyor. {hero} bir kere soruyor, bitti mi diye. Sonra uyuyor."],
    ["Bırak, söylensin", "\"O zaman söylensin,\" diyor {hero}. Hangisiymiş diye görmeye gelenler oluyor. Ötekiler sırada onun yanını boş bırakmaya başladı. {hero} o boşluğa oturuyor."]] },
  pleaCold: { title: "İçimde kalsın", text: "{hero} yatağını kuzey duvarına, kırağının dibine çekmiş. \"Dışarıda artık korkmuyorum,\" diyor. \"Ne olduğunu biliyorum. Nereye gittiğini de biliyorum.\" İki elini masaya koyuyor, tırnaklarını göresin diye. \"Bunu içimden yakıp çıkarmak isteyeceksin. Yapma. Bu hafta da yapma, sonra da.\"", c: [
    ["Söz ver", "{hero} teşekkür ediyor, ederken ağzından buhar çıkmıyor. Yanındaki yatağı biri çoktan başka yere çekmiş."],
    ["Bu gece yak, çıkar", "Tutmak için iki kişi gerekiyor. {hero} baştan sona lütfen diyor, çok alçak sesle, kendi sesiyle de değil. Sabaha ısınmış oluyor. Senin oturduğun yere oturmuyor."]] },
  pleaBeside: { title: "Yalnız biri", text: "{hero}, {other} uyuyana kadar beklemiş. \"Bunu senden istemeyecektik, öyle konuşmuştuk,\" diyor. \"Bir gece gelecek, ikimizden birini eve getirebileceksin, ikimizi değil. O gece {other'i} getir. Ben ne diyorum diye dönüp bakma.\" Yukarıda bir tahta gıcırdıyor. Ses kesilene kadar ikiniz de bekliyorsunuz.", c: [
    ["\"{other'i} getiririm.\"", "{hero} elini sıkıyor, bir şey satılmış gibi. O günden sonra hep yarım adım önde duruyor. {other} fark etmiş, nedenini söyleyen olmamış."],
    ["\"İkinizi de getiririm.\"", "\"Bu cevap değil,\" diyor {hero}. \"Herkes öyle der.\" Sabah tek söz etmeden iki tas yiyor, iş kendisine kalmış biri gibi."]] },
  pleaStone: { title: "Okuyabiliyorken", text: "{hero} taşçıya gitmiş, bir fiyatla dönmüş. \"Doksan, adım da dahil,\" diyor. \"Benim doğduğum yerde insan altına girmeden önce kendi taşını görür. O zaman orası daha gitmediğin bir yer olur, o kadar. Taşı olmayan yürür.\" Avluda, duvar dibinde istiyor. Orada başkalarına da yer var.", c: [
    ["Taşın parasını ver", "Taş duvar dibinde duruyor, üstü kar. {hero} çıkıp okuyor, sonra girip yemeğini yiyor. Ötekiler artık kapıdan dolanıyor."],
    ["Bu avluda olmaz", "\"Olmaz,\" diyor {hero}. \"Baktığın taşlar sana yeter.\" Üstünde fiyat yazan kâğıdı katlayıp saklıyor. Ondan sonra, yatacak yeri olmayan biri gibi dövüşüyor."]] },
  pleaHearth: { title: "Çevrilen sıra", text: "{hero} akşam sözlerini her gece, öğretildiği gibi, Aziz Orrin'e dönüp söylüyor. Dün gece biri sırayı çevirmiş, o da ocağa doğru söylemiş. \"Sabaha kadar ellerim sıcaktı,\" diyor {hero}. \"Neyle konuştuğumu bilmiyorum. Yine yapmak istiyorum. Senin de olur demeni istiyorum.\"", c: [
    ["\"Nereye istersen oraya söyle.\"", "O akşam {hero} sırayı kendi çeviriyor. Alevler biraz eğiliyor, sen içeri girince eğildikleri gibi."],
    ["\"Bu ateşe olmaz.\"", "{hero} sırayı yerine koyuyor, neden bu kadar çabuk söyledin diye soruyor. Cevabın yok. Sözlerini duvara söylüyor. Elleri yine soğuk, yine temiz."]] },
  pleaDead: { title: "O adda biri yok", text: "Kapıda fenerli iki adam var, {hero'i} daha önce hiç duymadığın bir adla soruyorlar. {hero} kapının arkasında, çizmeleri elinde. \"Öldü de,\" diyor, çok alçak sesle. \"Nerede öldüğümü de söyle. Sana inanırlar.\" Adamlar şapkalarını çıkarmış. Karın içinde sabırla bekliyorlar.", c: [
    ["{hero'in} öldüğünü söyle", "Irmağın hangi dönemecinde olduğunu söylüyorsun. Yaşlısı çabuk mu oldu diye soruyor, çabuk oldu diyorsun. {hero} akşam yemeğine gelmiyor."],
    ["Kapıyı aç", "Onlar sorarken {hero'in} yanında duruyorsun. İş avluda görülüyor, biraz da sürüyor. Sonra {hero} karın içine oturuyor, öteki adı bir kere daha söylüyor, duymak için."]] },
  pleaRoad: { title: "Kürek", text: "{hero} masaya bir kürek koymuş. Senin küreğin, odunluktan almış, güzelce de silmiş. \"Yolda birinin en sona kalması gerekir,\" diyor. \"Bir gece o ben olacağım, ona bir şey demem. Benim derdim sonradan kalkanla, benim yüzümle buraya gelenle.\" Sapını sana doğru çeviriyor. \"Aynı gece benim için geri gel. Ya da gelmem de, bileyim.\"", c: [
    ["Küreği al", "Artık iki adamla bir katır hep hazır duracak. Parayı sayarken {hero} seni seyrediyor. Kürek kapının yanına asılıyor, kimin diye soran olmuyor."],
    ["\"Buna söz veremem.\"", "\"Veremezsin,\" diyor {hero}. \"Versen de inanmazdım herhâlde.\" Küreği odunluğa geri götürüyor. Ondan sonra, arkasında kimse yokmuş gibi dövüşüyor."]] },
  pleaBlade: { title: "Kime kalacak", text: "{hero'in} taşıdığı şeyin artık bir adı var. \"Önce ona bakıyorlar, sonra bana,\" diyor {hero}. \"Ne kadar kaldığını hesaplıyorlar.\" Onu aranıza, masaya koymuş. \"Ben gidince yanıma koy. Bu ondan kaldı dedikleri kişi olmak istemiyorum.\"", c: [
    ["\"Sen nereye, o oraya.\"", "{hero} onu yeniden eline alıyor. Elinde başka türlü duruyor artık, emanet olmaktan çıkmış gibi. Ötekilerden biri Mavren'e kaça gider diye çoktan sormuştu."],
    ["\"O bize lazım olacak.\"", "\"Ben de lazımım,\" diyor {hero}. \"Beni elinizde tutacağınızı söyleyen olmadı.\" Geceleri onu duvar tarafına alıp uyuyor."]] },
  pleaHome: { title: "Buraya ne için geldiyse", text: "Sıranın üstünde küçük bir çanta var, {hero'in}. \"Buraya ne için geldiysem bitti,\" diyor. \"Uyanıyorum, ölmeden önce yapmam gereken bir şey yok. İnsanlar böyle yaşıyormuş, unutmuşum.\" Salona bakıyor, masa masa. \"Bırak gideyim. Ya da kal de, kalırım. Ama kal diyen sen olursun.\"", c: [
    ["Bırak, gitsin", "Hepsi kapıya kadar çıkıyor. {hero'e} ekmek veriyorlar, bir kere dönüp bakıyor. Taşıdığı ne varsa silinmiş, yatağın üstünde. \"Dedikleri kadar kötü olursa,\" diyor {hero}, \"oradan görürüm.\""],
    ["\"Sen burada lazımsın.\"", "\"Peki,\" diyor {hero}. O akşam çantasını boşaltıyor, her şeyi tek tek, çantayı da ateşe atıyor. Bir süre sana günaydın demiyor."]] },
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
    choir: "Mırıldanıyorlar. Sonra içlerinden biri {who'in} adını ezgiye katıyor.",
    her: "{who'e} gülümsüyor, sofrada yerini ayırdığı birine gülümser gibi.",
    hollow: "{foe} hepsine tek tek bakıyor, {who'i} tanıyor.",
    ring: "\"{who} bu,\" diyor ip başındaki biri. Hepsi dönüp bakıyor.",
  },
};
/** Barda bıraktığın biri. */
export const passed = {
  board: "{who} onların yanında. Burada ona yatak çıkmamıştı.",
  line: "\"Sen hayır demiştin,\" diyor {who}. \"Olsun. Onlar evet dedi.\"",
  back: "{who'i} bir kere bu tabureden yolcu ettin. Yatak başkasınındı.",
  asks: "{who}, Kirel'e yatağın hâlâ boş olup olmadığını sormuş.",
};
/** Seninkilerin senden istedikleri: cevabın neye vardığı, bir de hâlâ ne dedikleri. */
export const plea = {
  then: "Bundan sonra: {what}.",
  rule: {
    cold: ["Karanlığı ondan bir daha yakıp çıkaramazsın. Sunak da ancak artmasını durdurur."],
    song: ["Dışarıda adını duyan kalmaz.", "Dışarıda adını duymayan kalmaz."],
    dead: ["Dışarıda adını duyan kalmaz."],
    road: ["Ölürse karanlık onu alıp götüremez."],
    blade: ["Başka kimse taşımaz. Gömülürse yanında o da gömülür."],
    hearth: ["Bunu Aziz Orrin de duyar."],
    home: ["Bu gece gider. Son geceyi oradan görür, gelir."],
  } as Record<string, string[]>,
  mark: {
    scar: ["\"Hepsi biliyor. Elimden düşecek şeyi kimse bana uzatmıyor.\"", "\"Bir şey görmedin. Ben de öyle biliyorum.\""],
    song: ["\"Artık mırıldanan yok. Kulak verdim.\"", "\"Bir dörtlük daha eklemişler. Ben o işte yoktum bile.\""],
    cold: ["\"Söz verdin. Çoğu gün hâlâ aklımda.\"", "\"Isındım. İster misin diye sormadın.\""],
    beside: ["\"Hangimiz olduğunu söyledin. Hakkım olmadığı kadar rahat uyuyorum.\"", "\"İkiniz de dedin. Nasıl olacağını hâlâ bekliyorum.\""],
    stone: ["\"Bu sabah okudum. Adımı doğru yazmışlar.\"", "\"Fiyatı hâlâ bende. Şimdiye artmıştır.\""],
    hearth: ["\"Dinliyor. Nereden bildiğimi ötekilere söylemedim.\"", "\"Duvara söylüyorum. Duvar sabırlı.\""],
    dead: ["\"Irmağın o dönemecinden geçtim. Şapkamı çıkardım.\"", "\"Yalnızca nedenini öğrenmek istiyorlarmış. Söyleyen olmamış.\""],
    road: ["\"Hâlâ çivisinde. Çıkarken bakıyorum.\"", "\"Arkama bakmayı bıraktım.\""],
    blade: ["\"Artık benim. Ondan önce yalnızca sıradakiydim.\"", "\"Bugün yine biri ağır mı diye sordu.\""],
    home: ["{name} aynı küçük çantayla yoldan geri gelmiş.", "\"Kal dedin. Merdivende kendime bunu söylüyorum.\""],
  },
};
/** Senin elinden geçenler ne oldu. Yaşayanların satırlarında "sen" geçmez: bazı sonlarda seni hatırlayan kalmıyor. */
export const became = {
  word: {
    scar: ["{name} nereye otursa biri zayıf yanına geçiyor. Bunun lafı edilmiyor.", "Sonunda birine anlattı, yıllar sonra, sanki o hafta olmuş gibi."],
    song: ["{name} için söylenen bir türkü yok. Orada olanlar, birkaç tane vardı, diyor.", "Türküsü Harl'da hâlâ söyleniyor. Artık sonunda {name} ölüyor, öylesi kulağa daha iyi geliyormuş."],
    cold: ["Paltosu yok. Köpekler yolun karşısına geçiyor.", "Kışın herkes gibi üşüyor, üşüdüğünü de söylüyor."],
    beside: ["Yalnız birinin dönebileceği o gece hiç gelmedi. {other} bunu baharda öğrendi, akşama kadar konuşmadı.", "İkisi de döner denmişti, ikisi de döndü."],
    stone: ["Avlu duvarının dibinde, üstünde adı yazan bir taş var, yılı yok. {name} arada gelip okuyor.", "Taşın parasını sonunda kendi verdi. Nerede durduğunu loncadan kimse bilmiyor."],
    hearth: ["Akşam sözlerini hâlâ bir ocağa söylüyor, sırada da yer bırakıyor.", "Akşam sözlerini duvara söylüyor, nerede duvar varsa. Duvar bir kere bile cevap vermedi."],
    dead: ["Irmağın bir dönemecinde, üstünde başka ad yazan bir taş var. Yılda bir kez aynı iki adam gelip şapkalarını çıkarıyor. {name} bir seferinde arkalarında durdu.", "Artık iki adına da dönüp bakıyor. Ötekini kullanan pek yok."],
    road: ["Kürek lazım olmadı. {name} onu silip odunluğa geri koydu.", "Hangi yol olursa olsun en arkadan yürüyor, dönüp bakmıyor."],
    blade: ["{name'in} taşıdığı şey şimdi yatağının üstünde asılı. Eline alan başkası olmadı.", "{name'in} taşıdığı şey, dendiği gibi, lazım oldu. Sonra lafı hiç açılmadı."],
    home: ["Küçük bir çantayla bir kere gitti, bir gece için yoldan geri geldi.", "Baharda yeni bir çantayla gitti, kimseye de sormadı."],
  },
  alone: ["Yaşayan {other} olacaktı. {name} neden öyle olmadığını kimseye sormadı.", "İkisi de döner denmişti. {name} bunun lafını açmadı."],
  both: ["İlk kar düşünce {name} ile {other} aynı masada oluyor. Geliyorum diye yazan hiç olmadı.", "{name'i} sorana {other'in} kapısını gösteriyorlar.", "{name} ile {other} yan yana iki ev tuttu. Birinin ocağı hiç yanmadı."],
  left: "{name'in} bir yanına kimse oturmuyor. Oturan da anlayıp kalkıyor.",
  fire: ["{Hill}: o gece orada oturdu, önünden geçtiğini gördü, ateşe odun attı.", "{Hill}: orada öyle bir ateş yaktı ki gelen yoldan çıkıp uzağından dolandı.", "{Hill}: sabah oradan indi, dirseklerine kadar is içinde, başka kim ayakta diye sordu."],
  raised: "Bir kere kalktı. Orada yatmak nasıldı, bunu hiç anlatamadı.",
  unsettled: "{name'in} o kış kapatmak istediği bir hesap vardı. Yanında giden olmadı.",
  handed: "Dövüşte başka kimsenin yapmadığı bir şey yapıyor. Kim öğretti diye sorulunca {name} düşünmek zorunda kalıyor.",
  blade: ["{Thing} kapının üstünde asılı. Görmek isteyen çok, eline almak isteyen yok.", "{Thing} ondan önce {who'in} elindeydi. {name} sorana ilk bunu söylüyor."],
  mark: {
    lastUp: "Bir odada başkası oturmadan oturamıyor.",
    giantFeller: "Ne kadar büyüktü diye soruyorlar. Sonradan daha küçük göründü, diyor.",
    held: "Araba gelse de yoldan çekilmiyor.",
    tookIt: "Hâlâ dış taraftan, yola yakın yürüyor.",
    broughtBack: "Oturmadan önce odadakileri sayıyor.",
    notAMark: "Gösterecek tek yarası yok. Her zaman inanmıyorlar.",
    limp: "Topallaması kardan önce başlıyor. Komşular havayı ondan anlıyor.",
    oneEye: "Sağlam gözü kapıyı görecek gibi oturuyor.",
    badHand: "Bütün düğmelerini tek eliyle ilikliyor, yardım ettirmiyor.",
    cough: "Öksürüğü her kış geri geliyor. Şimdiye kadar her seferinde geçti.",
  },
  grave: {
    scar1: "Sofrada biri, bu kadar kötülediğini bilen var mıydı diye sordu. Başını kaldırmadın.",
    stone0: "Duvar dibindeki taş hazırdı. Bir tek yılı eksikti.",
    stone1: "Taşçının verdiği fiyat hâlâ cebindeydi, küçücük katlanmış.",
    road0: "İki adamla bir katır aynı gece yola çıktı. {name} eve yürümek zorunda kalmadı.",
    road1: "{name} için geri dönmeye söz veren olmamıştı. Yine de giden oldu.",
    blade0: "{name'in} taşıdığı şey de toprağa girdi. İki kişi nerede diye sordu.",
    blade1: "{name} taşıdığıyla gömülmek istemişti. O lazım olacak denmişti.",
    beside0: "Geriye {other} kaldı. Öyle konuşulmuştu.",
    beside1: "İkisi de döner denmişti.",
    home1: "{name'in} eşyasını koyacak çanta yoktu. Yakılmıştı.",
    unsettled: "{name'in} o kış kapatmak istediği bir hesap vardı. Hâlâ dışarıda, açık duruyor.",
  },
  walks: {
    cold0: "{name} içinde kalsın istemişti. Sen de söz vermiştin.",
    road1: "{name} tek bir şey istemişti, olmaz denmişti.",
  },
  house: {
    sellsword: "Tezgâhta bir çentik var, birinin yevmiye için çekiştiği yerde. Rendeleyen olmadı.",
    deserter: "Kapının yanındaki paltolar hâlâ bir kolu dışarıda asılıyor, koşarken giyilsin diye.",
    sexton: "Duvar dibindeki mezarlar dümdüz, köşeleri dik. Ondan sonra kimse bu kadar iyisini kazmadı.",
    poacher: "Kirişlerde hâlâ bir tuzak asılı. İndiren yok.",
    witch: "Arka basamağın yanında kimsenin ekmediği bir şey büyüyor. Keçi ona dokunmuyor.",
    lamplighter: "Yola bakan penceredeki lambanın fitili, artık kimsenin bilmediği bir usulle kesilmiş. İs yapmıyor.",
    fiddler: "Çivide üç telli bir keman asılı. Arada biri akort ediyor.",
  },
};
