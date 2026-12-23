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
  month: "{n}. ay", monthDay: "9 günün {n}. günü", monthEnd: "{n}. ayın sonu. Taht parayı verir, bir de sayar.",
  potionTip: "Braneth'in şişeleri. Dövüşte biri, canının %{n} kadarını geri verir, kimse sırasını kaybetmez. Dört günde bir tane yapar, rafta üç tanelik yer var.",
  drilled: "{who}: +{n} {stat}, avludan.", brewed: "Braneth rafa bir şişe daha koydu.",
  kirelPays: "İşe al. Parası ödendi",
  loyalTip: "Sıfırda toplanıp gider. Yevmiye, zafer ve iyi bir tezgâh artırır.",
  taintTip: "Her 10 karanlık, en iyi olduğu şeye 2 ekler, Dayanıklılığından 1 alır. Bir şey yapılmazsa günde bir artar. 40'tan sonra bazen dosta vurur, 50'den sonra Aziz Orrin bunu hoş görmez. 100 olunca karanlığa yürür, başka bir şey olup döner.",
};
export const outcome = {
  great: "Tertemiz iş", greatWhy: "Kimse düşmedi, üstlerinde çizik bile yok sayılır. Bu konuşulur: daha çok nam, daha çok altın.",
  ruin: "Felaket", ruinWhy: "Hepsi düştü. Bu da konuşulur.",
};
export const drink = ["Şişe", "Seninkilerden birine canının %{n} kadarını geri verir, zehri de alır. Turda bir tane. Ne kor gider ne sıra."];
export const door = ["Loncanın kendisi", "Konakta, R tuşu. Her seviye sana bir şey seçtirir. Kazandıkların ateşin üstünde asılı durur."];
export const goal = {
  month: "Bu ayın işi tahtada. Ötekiler bekler. O beklemez.",
  after: "Yıl sürüyor. Her ay meydan kurulur, ay sonunda Taht sayar. Öteki evler yeniden yakılabilir: G tuşu. On üçüncü ayın sonunu gör.",
};
export const year = ["On üç ay", "Taht her yılki gibi listesini gönderiyor. {guild} {place}. sırada, adının karşısında {quests} iş var. Kirel damdan ışığı yanan pencereleri sayıyor. {lit} tane. Aşağıda, avluda, senin öğrettiğin biri başka birine ayağını nereye koyacağını öğretiyor. Basamağa oturuyorsun, bacağını önüne uzatıyorsun, yanlış yapmalarını seyrediyorsun."];
export const hearth = {
  lit: "Kırk ocaktan {n} tanesi yanıyor", light: "Sıradaki evi aç, {n}",
  tip: "Ötekiler hâlâ ayakta, sofraları kurulu. Odun ister, kapı ister, bir de başında oturacak birini. Her biri {n} nam getirir, aralarındaki yol da daha sakin olur.",
};
export const carryOnButton = "Loncayı açık tut";

export const guildEvents: Record<string, Scene> = {
  marraFire: { title: "Burada biri varmış", text: "Odun tutuşuyor. Oda karanlığın içinden parça parça çıkıyor: bir tezgâh, uzun bir masa, bir kapı. \"Kimse yoktu,\" diyor Kirel. Kapının yanında bir kadın duruyor, elinde bir halka anahtar. \"İyi,\" diyor, sanki geç kalmışsın gibi. \"Ben Marra. Evle birlikte gelirim. Şu pervazda otuz altı çentik var. Son gece kapıyı bir şey çalacak, o zaman ateşin yanıyor olması lazım.\" \"O iş bitti,\" diyor Kirel. \"Biz bitirdik.\" Marra ona değil, senin bacağına bakıyor.\n\nKirel duvara tek eliyle bir kâğıt çiviliyor. Üstünde dört lonca yazıyor. \"Başkasının yapmadığını yapan yukarı çıkar,\" diyor. \"Biz en alttakinin altından başlıyoruz.\" Başıyla uzun masayı gösteriyor. \"{first} ile {second} arkamızdan geldi. Tezgâhta üç kişi daha var, birinin parasını verdim.\"", c: [
    ["Kadına ne zamandır burada olduğunu sor", "\"Geçen haftadan beri,\" diyor Marra. Anahtarların üstündeki toz daha eski. Kirel de o toza bakıyor."],
    ["Git, onlara bak", "\"Konuşurken yüzüne bakanı al,\" diyor Kirel. Marra sen arkanı dönene kadar oturmuyor."]] },
  marraBoard: { title: "Evin yaktığı", text: "Kirel duvardaki tahtaya tebeşirle tek bir satır yazıyor. Harfleri ufacık. \"Bataklık, buradan bir günlük yol,\" diyor. \"Goblinler odunumuza dadanmış. Yol açık kalsın diye köy para veriyor.\" Satıra üç kere vuruyor. \"Ne kadar uzak. Ne kadar zor. Kaç para. Önce bunlara bakarsın, sonra kimin ayakta olduğuna. Ben yalnızca işi bulurum. Yevmiyelerini her gece isterler, iş olsun olmasın. Üç gece beklerler. Dördüncüyü beklemezler.\"\n\nMarra odundan ne kaldıysa içeri taşıyor. Uzun sürmüyor. \"Kılıcı onlar taşır,\" diyor, \"sen de bunu.\"", c: [
    ["\"Ben buradan ne yapabilirim?\"", "\"Onlar dövüşürken içine bak,\" diyor Marra, başıyla ocağı gösteriyor. \"Biri gidiyorsa elini uzat. Bir kora mal olur. Hep bir şeye mal olur.\" Kirel yazmayı bırakmış."],
    ["Tebeşiri al", "Eline en son ne zaman tebeşir verdiler, hatırlamıyorsun. Kirel sana yer açmak için tahtadan çekiliyor. Marra odunu bırakıyor. Sol avucunda boydan boya bir yanık var. Eski bir yanık. Bir zamanlar tuttuğu bir şeyin biçiminde."]] },
  marraBook: { title: "Onları yaz", text: "Kirel önüne bir defter koyuyor. Mutfak çekmecesinden çıkmış. Baştaki sayfaları kesilmiş, küçük bir bıçakla, özenle. \"Herkes buraya yazılır,\" diyor. \"Neyi iyi yaptığı. Dışarıda bir şey öğrenince bundan sonra neye çalışacağını sen söylersin. Biz bunun için varız.\" Sayfayı çeviriyor. \"Bir de bizi seviyorlar mı. Seven daha azına razı olur. Sevmeyen dışarı çıkmaz olur, bir sabah da bir bardak fazla gelir.\"\n\nDefterin arkası kendiliğinden açılmış. Oraya birisi çoktan bir soru yazmış.\n\nOtuz dokuz ocağı kim söndürdü?", c: [
    ["\"Siz ne düşünüyorsunuz?\"", "\"Biz o işi bitirdik diye düşünüyorum,\" diyor Kirel. \"Bulan herkes geç buldu diye düşünüyorum,\" diyor Marra, odanın öbür ucundan. İkisi de ötekine bakmıyor."],
    ["Kalemi al", "Mürekkep taze. Kirel, ben hazırlamadım, diyor. Marra ateşe bakıyor."]] },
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
  carryOn: { title: "Ondan sonraki sabah", text: "Kapının pervazında çentik kalmadı. Biri emin olmak için başparmağını baştan aşağı gezdirmiş. Kar durmuş. Ekmek var, kimseye kalk diyen de olmadı.\n\nKirel tahtayı silmiş, elinde tebeşir, önünde duruyor. \"Bundan sonrasını düşünmemiştim,\" diyor. Kendini bir şeyde yakalamış gibi. \"Yılın dokuz ayı daha var. Bu yolda otuz dokuz ev var, sofraları kurulu. Eli kılıç tutan herkes artık bizden daha fazlasını ister. Bu sabah kapıda iki kişi vardı, bir kılıçları var, burada mı öğreniliyor diye soruyorlar.\"", c: [
    ["\"Burada öğreniliyor.\"", "Kapıyı açmaya gidiyor. Basamağı anlattığını duyuyorsun. Aşağı indiğinde dimdik oturuyorlar, elleri masada. Bacağına bakıyorlar, sonra başka bir şeye bakmaya çalışıyorlar."],
    ["Tebeşiri al", "İlk satırı kendin yazıyorsun. Eğri olmuş, kapıdan da okunuyor. Arkandan biri, onu ben alırım, diyor. Sonra bir başkası daha diyor."]] },
  monthsWork: { title: "Bu ayın işi", text: "Kirel tahtaya tek bir kâğıt asıyor, ötekileri ondan uzağa çekiyor. \"Her zaman biri çıkar,\" diyor. \"Sen birini indirirsin, adı yolda yatar, sonra biri eğilip alır.\" Eski ada parmağıyla vuruyor. Şimdi o adı taşıyan, eski yeri de almış, yeni dostlar da bulmuş. \"Öncekine ne yaptığımızı duymuşlardır. Demek ki düşünmüşlerdir.\"", c: [
    ["\"Öyleyse biz de düşünelim.\"", "\"Ay sonuna kadar,\" diyor Kirel. \"Birinin bir şey yapması lazım demeyi o zaman bırakırlar. Kimin yapmadığını konuşmaya başlarlar.\""],
    ["Geçen sefer nasıl yaptığını anlat", "Tuzlukla kaşıkları kullanıyorsun. Bütün akşam sürüyor. Biri, kaşık sola gitseydi ne yapardın, diye soruyor. Bunu hiç düşünmemiştin."]] },
};
