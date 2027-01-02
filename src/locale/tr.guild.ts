import type { events } from "./en.events";

/** en.guild.ts'nin eşi. Tonu ve sözlüğü docs/turkish.md içinde. */
type Scene = (typeof events)[string];

export const tree = {
  points: "{n} seçim hakkı", take: "Seç", wall: "Ateşin üstü", bare: "Bir çivi, üstünde henüz bir şey yok",
  branch: { house: "Ev", road: "Yol", name: "Ad" },
  table: ["Uzun bir masa", "Ücretler %12 azalır. Birlikte yiyorlar, ekmeği sayan yok."],
  coals: ["İkinci bir ateş", "Ocak bir kor fazla tutar."],
  rest: ["Sessiz oda", "Bir yatak daha. Evde herkes daha çabuk iyileşir."],
  maps: ["İyi haritalar", "Tahtada bir ilan daha. İşler %10 fazla altın verir."],
  horses: ["Kendi atların", "Her iş en fazla bir günlük yolda."],
  five: ["Beşinci yer", "Bir işe dört değil, beş kişi gidebilir."],
  crest: ["Bir arma", "Her iş %20 fazla ün getirir."],
  word: ["Dilden dile", "Tezgâha bir aday daha gelir, gelenler de daha iyi olur."],
  glory: ["Eski şan", "Ateşin üstünde asılı olanlar iki kat sayılır."],
};
export const trophy = {
  grukthak: "Gruk'thak'ın çene kemiği", redLedger: "Kızıl Defter'in terazisi", barrowKing: "Höyük Kralı'nın tacı",
  salt: "Tuz Yolu kupası", bell: "Dokuzuncu Çan kupası", wolf: "Boyalı kalkan", widow: "Dulun kupası",
};
export const way = {
  home: ["Eve getirir", "Ölecek olan ilk kişi ölmez, eve taşınır. Altın dörtte bir azalır: ağır ne varsa yolda bırakırlar."],
  on: ["Durmaz", "Altın üçte bir artar. Herkes eve daha yaralı döner."],
  alone: ["Önden yürür", "Bazen fazladan bir şey bulur. Kimse kimseyle yakınlaşmaz."],
  unknown: "{name'in} bir ekibin önünde yürüdüğünü henüz görmedin. Önden giden, ekibin eve nasıl döneceğini belirler.",
};
export const led = {
  home: { win: "{name} iş biter bitmez hepsini eve döndürmüş. Herkes burada. Altının bir kısmı orada kalmış.", loss: "{name} kimseyi bırakmamış. Dönüş bütün gece sürmüş.",
    price: "{name} iş biter bitmez hepsini döndürmüş, daha çabuk dönsünler diye altının dörtte birini yolda bırakmış. Yine de herkes için yeterince çabuk olmamış.",
    lost: "{name} bütün gece her biri için geri dönmüş. Hepsi eve getirilememiş." },
  on: { win: "{name} iş bitince durmamış. Hepsi topallıyor, kese ağır.", loss: "{name} devam demiş, sonra bir daha demiş." },
  alone: { found: "{name} arka kapıdan girmiş, elinde kimsenin sormadığı bir şeyle.", quiet: "{name} bütün yol yüz adım önden yürümüş. Konuşan olmamış." },
};
export const agent = {
  short: { look: "Gözetlet", spoil: "Bozdur" },
  look: ["Gözetlet", "İyi giderse Harl turnuvasında karşılarına daha hazırlıklı çıkarsın. Kirel gümüş rütbeye çıktıktan sonra o loncadan biri sana katılmak da isteyebilir. İyi gitmezse ün kaybedersin, Taht da duyar."],
  spoil: ["İşlerini bozdur", "İyi giderse onlar ün kaybeder. İyi gitmezse sen kaybedersin, Taht da duyar."],
  odds: "Başarı şansı %{n}. Bedeli {cost} altın.", wait: "Kirel'in adamları {n} gün daha meşgul.",
  hint: "Kirel'in tanıdıkları var. Senin için başka bir loncayı gözetlerler ya da işlerini bozarlar.", out: "Kirel birini yolladı. Haberi sabah alırsın.",
  over: "Geçen haftaya kadar {rival'in} renklerini taşıyordu. Armayı mutfak bıçağıyla sökmüş, yeri hâlâ belli. \"Bana bir şey sorulmasın isterim,\" diyor, \"bir de yarın başlamak isterim.\"",
};
export const ui = {
  doing: { idle: "Evde", out: "Yolda", rest: "İyileşiyor", train: "Avluda", fire: "Tepede, ateşin başında", down: "Tepeden iniyor" },
  standing: ["Canına yetmiş", "Huzursuz", "Yerinden memnun", "Gönülden bağlı"],
  standingTip: ["Senin için dışarı çıkmaz, %15 de fazla ister.", "Anlaşılandan %15 fazla ister.", "Anlaşılan ücrete çalışır.", "Anlaşılandan %10 az ister."],
  enough: "Her seviyedeki beş puanın en çok üçü aynı özelliğe verilebilir.",
  yard: "Avlu", yardPlaces: "{n} yer boş", yardFull: "Seviye atlayana kadar avluda öğreneceği bir şey kalmadı.", yardTip: "Evde geçen her {nights} gece için +{n}. Talim yapan ayrıca daha çok tecrübe kazanır. Yaralıyken ve yoldayken olmaz.",
  short: { str: "Güç", dex: "Çev", con: "Day", int: "Akl", fai: "İnç", cha: "Krz" },
  month: "{n}. ay", monthDay: "6 gecenin {n}. gecesi",
  goldShort: "{n} altın eksik", nightly: "−{n} gecelik", bookShort: "Defter", twice: "Seçmek için bir kez daha dokun.",
  undo: "Geri al", soldOne: "{n} altına satıldı: {item}.", soldMany: "{count} parça {n} altına satıldı.", spare: "Kimse takmaz",
  lastStep: "Son adım", lastTurn: "Değiştir",
  yardNow: "{stat} talimi, {n}/{of} gece", yardSend: "Avluya yolla", yardChange: "Değiştir ya da bırak", yardBusy: "Avluda boş yer yok.",
  tonightTag: "Bu gece", sendAnyway: "Yine de yola çıkar", sideAll: "Yan yana: {pairs}", pairOf: "{a} ile {b}",
  potionTip: "Braneth'in şişeleri. Dövüşte bir şişe, birine canının %{n} kadarını geri verir, hamle harcanmaz. Dört günde bir tane yapar, rafa üç tane sığar.",
  /** What he tells a party at the gate. The count behind "how" is never shown as a number. */
  gate: {
    title: "Kapıda onlara ne diyorsun?",
    none: ["Hiçbir şey", "Her zamanki gibi: kaçmak zorunda kalırlarsa biri geride kalır ve eve dönmez.", "Hiçbir şey değişmez. Kaçmak zorunda kalırlarsa biri, ötekiler kurtulana kadar yolu tutmak için geride kalır ve eve dönmez. İş yapılırsa düşenlerin çoğu yeniden ayağa kaldırılır."],
    home: ["\"Eve dönün.\"", "İş yapılırsa düşen kimse kaybedilmez. Geri dönerlerse kimse geride kalmaz, tehdit üç kat artar.", "İş yapılırsa düşen herkes eve getirilir. Geri dönerlerse ayakta kalan herkes kurtulur, kimse geride kalmaz, ama yerde olan kaybedilebilir. Tertemiz işin ödülü yoktur. Geri dönmek oradaki tehdidi, kaybedilen bir işe göre üç kat artırır. Sıradan bir ilan kalkar, daha büyük bir iş üç gece kapanır."],
    done: ["\"Bu iş yapılacak.\"", "Ün yarısı kadar fazla gelir. Geri dönüş olmaz, düşen için kimse durmaz.", "Yüreklenmiş girerler, iş de yarısı kadar fazla ün getirir. Geri dönüş olmaz, önden giden kimseyi eve getiremez. Düşen için kimse durmaz: iş yapılsa da yapılmasa da ölme olasılıkları aynıdır."],
    firedUp: "{n} tur boyunca yüreklenmiş.",
    how: ["Sana bakmadan önce birbirlerine bakıyorlar.", "Teker teker başlarını sallayıp çıkıyorlar.", "Sen daha sözünü bitirmeden çizmelerini bağlıyorlar."],
    refuses: "{name} bu sözle bir daha yola çıkmaz.",
    noHome: "Bu sözle {name} kimseyi eve getiremez.",
    shut: "Buradan geri döndüler. {n} gece kimse yeniden deneyemez.",
    shutTag: "{n} gece kapalı",
    sure: "Ne dersen de bundan hepsi eve döner. Söyleyecek bir şey yok.",
  },
  through: ["İşi onlarla gözden geçir", "Bu dövüşte bir kor bedava, dövüşe girmenin her yolu da üç puan daha az ister.", "Bu akşamın zaten harcandı."],
  hand: {
    title: "Elini ateşe sokmak",
    does: "Kendi elinle ocaktan bir kor çıkarırsın, hemen. Bu akşamına da yarın akşamına da mal olur: yarın kalkmazsın. Bacağındaki kara biraz yukarı çıkar.",
    go: "Elini ateşe sok", full: "Ocak dolu. Bir kora daha yer yok.", spent: "Bu akşamın zaten harcandı.", abed: "Dün gece elin ateşteydi. Bu akşam kalkmıyorsun.",
  },
  told: "Bir akşam sana anlattı:", wontAgain: "\"Bu iş yapılacak.\" sözüyle bir daha yola çıkmaz.",
  drilled: "{who}: talimden +{n} {stat}.",
  owed: "{name'in} katili görülmüş.",
  robbed: "Dün gece kapıya geldiler, karşılarına çıkaracak kimse yoktu. {n} altın gitti.",
  stained: "{who'in} eline karanlık bulaşmış, oysa evden hiç çıkmadı.",
  kirelPays: "İşe al. Parası ödendi",
  loyalTip: "Sıfıra inerse toplanıp gider. Zaferler, seninle geçen akşamlar ve iyi bir tezgâh artırır. Boş geçen geceler azaltır.",
  restless: "{n} gecedir evde", lantern: "Önden kim gidecek?", tidy: "Kendileri halletsin", tidyTip: "Herkes yetenek puanlarını en son artırdığın yeteneğe verir. Hiç artırmadıysan mesleğine lazım olana verir. Sandıktaki en iyi donanımı da alır. Beceri ve yol seçimi yine sende.", sellRest: "Mavren kimsenin takmayacağı {count} parçayı satsın, {n}", orrin: "Onu aylardan biri olsun diye büyütmüşler. Her sabah battaniyesini dört köşe katlıyor, kime geri vereceğini soruyor.",
  taintTip: "Her 10 karanlık, en güçlü özelliğine 2 ekler, Dayanıklılığından 1 düşürür. Önlem alınmazsa her gün 1 artar. 40'tan sonra bazen dostuna vurur, 50'den sonra Aziz Orrin Tarikatı bunu hoş görmez. 100 olunca karanlığa yürür, başka bir şey olarak döner.",
};
export const outcome = {
  great: "Tertemiz iş", greatWhy: "Kimse düşmedi, neredeyse çizik bile yok. Bu dilden dile dolaşır: daha çok ün, daha çok altın.", greatCold: "Dönüş yolunda soğuk da onlara işlemiyor.",
  ruin: "Felaket", ruinWhy: "Hepsi düştü. Bu da konuşulacak.",
  /** Under the result of a job he gave a word to. */
  word: {
    home: ["\"Eve dönün\" demiştin. Hepsi döndü.", "\"Eve dönün\" demiştin. Hepsi dönmedi.", "Hemen geri döndüler. Bu ne sözünü doğrular ne yalanlar."],
    done: ["\"Bu iş yapılacak\" demiştin. Yapıldı.", "\"Bu iş yapılacak\" demiştin. Yapılmadı."],
  },
};
export const drink = ["Şişe", "Seninkilerden birine canının %{n} kadarını geri verir, zehri de alır. Turda bir tane. Kor da hamle de harcanmaz."];
export const door = ["Loncanın kendisi", "Handa, R tuşu. Her seviyede bir seçim yaparsın. Kazandıkların ateşin üstünde asılı durur."];
export const beacons = {
  title: "Tepelerdeki ateşler", lit: "On iki tepeden {n} tanesi yanıyor",
  tip: "Vadi'yle Harl arasında on iki tepe var, her diyarda iki tane. Bir tepeye adam gönder, ateş tutuşana kadar orada kalsınlar. İki ateş de yanınca o diyara yeni bir şey sızamaz, orada dövüşürken etraf yine görünür. Son gece ne gelecekse önce bütün ateşlerin ve başlarında oturanların yanından geçmek zorunda.",
  ask: "Ateş tutuşunca gidenlerden biri başında kalabilir.",
  sitTitle: "Ateşe bekçi gerek",
  sitText: "Ateş tutuştu. Kendi hâline bırakılırsa yıl bitmeden küle döner. Başında kalan artık hiçbir yere gitmez, son gece kapıda da olmaz. Bunun için ücret almaz. Yatağı onu bekler.",
  warms: "Burada biri oturduğu sürece {region} tarafına gidenleri soğuk etkilemez.", warm: "Başında biri oturan ateşin diyarına gidenleri soğuk etkilemez.", road: "Seninkilerden biri orada, bir ateşin başında. Yolu artık soğuk değil.",
  more: "+%{n}", left: "Hâlâ yola çıkabilecek {n} kişi var.", nobody: "Kimse kalmasın. Hepsi lazım",
  worth: "Ateşler, son gece gelecek olanı %{n} zayıflatıyor.", worthTip: "Bir ateş, başında oturanın seviyesi kadar güç verir. Başında kimse yoksa 3. seviye sayılır.",
  sits: "Burada bir tepede, ateşin başında: {names}.",
  call: "Aşağı çağır", callSure: "Emin misin? Bir daha kimse çıkmaz", callTip: "Yarın evde olurlar. Ateş kendi hâline kalır, bir daha başına kimse çıkmaz.",
};

export const guildEvents: Record<string, Scene> = {
  firstFire: { title: "Tutuşuyor", text: "Koru ızgaraya koyuyorsun, odun bulmak için etrafına bakınıyorsun. Dönüp baktığında ateş çoktan yanmış. Oda karanlığın içinden parça parça çıkıyor: bir tezgâh, uzun bir masa, bir merdiven, epeyce toz. Aeris çoktan bir bez bulmuş. \"Ev birini bekliyormuş,\" diyor.\n\nKirel duvara tek eliyle bir kâğıt çiviliyor. Üstünde dört loncanın adı yazıyor. \"Başkalarının yapmadığını yapan sıralamada yükselir,\" diyor. \"Biz en alttakinin de altından başlıyoruz.\" Başıyla uzun masayı gösteriyor. \"{first} ile {second} peşimizden geldi. Tezgâhta üç kişi daha var, birinin ücretini ben ödedim.\" Bir sandalye çekiyor, çeviriyor, yüzü odaya gelsin diye.", c: [
    ["\"Sen olsan hangisini alırdın?\"", "\"Konuşurken yüzüne bakanı,\" diyor Kirel. Bunu söylerken sana bakmıyor. Aeris'e bakıyor. Aeris tezgâhı silerken bir türkü söylüyor, sonunu getirmiyor."],
    ["Ellerini ısıt", "İyi bir ateş. Biraz sana eğiliyor, alçak sesle bir şey söylemişsin gibi. Odun hâlâ kapının yanında istifli, dört yıl önce bırakıldığı gibi. Dokunan olmamış."]] },
  theBoard: { title: "Yapılacak iş", text: "Kirel duvardaki tahtaya tebeşirle tek bir satır yazıyor. \"Bataklık, buradan bir günlük yol,\" diyor. \"Vadi'den goblinler inmiş, yol açık kalsın diye köy para veriyor. Ne kadar uzak. Ne kadar zor. Kaç para. Önce bunlara bakarsın, sonra kimin ayakta olduğuna. Ben yalnızca işi bulurum.\"\n\nSonra beze sarılı kılıcını açıyor. Onu Vadi'den beri görmemiştin. Kirel kılıcı sana uzatıyor, elin kapanmıyor, tutamıyorsun. İkiniz de eline bakıyorsunuz. Kirel kılıcı ateşin üstüne asıyor, zaten bunun için getirmiş gibi. \"Onlar gider,\" diyor. \"Sen kalırsın, onları sen yollarsın.\"\n\nAteşin içinde bir yol, yolda da ufacık insanlar var. Ne kadar sıcak diye elini uzatıyorsun, içlerinden biri durup yukarı bakıyor.", c: [
    ["\"Bu ateş hep böyle miydi?\"", "\"Vadi'den indiğimiz gece Solira da görmüş,\" diyor Kirel. \"Yolu, yolda yürüyenleri. Seni yatağa taşıyınca görüntü silinmiş.\" Gözü hâlâ yukarı bakan küçük insanda. \"Biri düşecek gibi olursa,\" diyor, \"işte onu yap.\""],
    ["Tebeşiri al", "Biri eline en son ne zaman tebeşir vermişti, hatırlamıyorsun. Tebeşiri hiç zorlanmadan tutuyorsun. Kirel yer açmak için tahtadan çekiliyor. Gözünü elinden ayırmıyor, başka bir şey yazacakmışsın gibi."]] },
  kirelBook: { title: "Onları yaz", text: "Kirel önüne bir defter koyuyor. Çizgilerini kendisi çekmiş. \"Herkesi buraya yazacağız,\" diyor. \"Neyi iyi yaptığını. Dışarıda bir şey öğrenince bundan sonra neye çalışacağını sen söylersin. Biz bunun için varız.\" Sayfayı çeviriyor. \"Bir de bizi seviyorlar mı. Seven daha azına razı olur. Sevmeyen dışarı çıkmaz olur, bir sabah da bakarsın masada bir bardak sahipsiz kalmış.\"\n\nDefterin arkası kendiliğinden açılmış. Orada küçük harflerle yazılmış bir soru var.\n\nNeyi öldürdük?", c: [
    ["\"Bu senin el yazın.\"", "\"Uyuyamıyorum,\" diyor Kirel. \"Türküye göre öldürdüğümüz şeyin dişleri varmış. İçeri tek başına girdin, bana bir kere olsun dişleri vardı demedin.\" Mutfaktan Aeris ekmeğin ucunu isteyen var mı diye soruyor. Kirel defteri kapatıyor."],
    ["Kalemi al", "Kalemi epey bir süre sayfanın üstünde tutuyorsun. Sonra yazıyorsun: küçüktü. Üstünü çiziyorsun, altına yazıyorsun: kendi biçimi yoktu, bizimkini aldı. Kirel ikisini de tersinden okuyor, devamını bekliyor gibi."]] },
  secondRank: { title: "Çıkmayan mürekkep", text: "Kirel duvara yeni bir kâğıt getirmiş. Islanmasın diye koynunda taşımış, biraz bükülmüş. \"Bizi listeye almışlar,\" diyor. \"Kalıcı mürekkeple. Artık loncayız, bir evde oturan birkaç kişi değil.\" Masaya üç şey koyuyor: bir nal, bir kaşık, bir de boyalı tahta parçası. \"Öyleyse bir şeyi iyi yapalım. Her şeyi değil. Her şeyi iyi yapmak isteyen loncalar gördüm.\"\n\nNalı elinde çeviriyor. \"Lucan Verros çoktan okumuştur. Millet ölüm ilanını nasıl okursa o bunu öyle okur. Bence gelip seni bir süzecek.\"", c: [
    ["Kâğıdı as", "Eskisinin üstüne geliyor. Mumu yandan tutunca altındaki öteki adlar hâlâ okunuyor. Bütün akşam önünde birileri duruyor, elleri arkalarında."],
    ["\"Biz neyi iyi yapardık?\"", "Ciddi ciddi düşünüyor. \"Geri dönmeyi,\" diyor Kirel. Masada herkes yemeyi bırakmış. Bunu görüyor, kaşığı alıyor, çorba isteyen var mı diye soruyor."]] },
  pleaScar: { title: "Geriye kalan", text: "{hero} bir süredir aşağıya geç, salon boşaldıktan sonra iniyor. Bu gece merdivendeydin. Basamakları inmesinin artık ne kadar sürdüğünü gördün, gördüğünü o da gördü. \"Onlara söyle,\" diyor {hero}. \"Sofrada, hepsini. Artık yapamadığım şeye kimse güvenmesin. İki kere kendim söylemeye kalktım. Ya da hiçbir şey görmediğini söyle, ben de böyle devam edeyim.\"", c: [
    ["Sofrada söyle", "Yemekte, çorbadan sonra söylüyorsun. Kimse başını kaldırmıyor. Bir dahaki çıkışta biri {hero'in} zayıf yanında duruyor. {hero} ona teşekkür etmiyor."],
    ["\"Bir şey görmedim.\"", "{hero} başını sallıyor, merdiveni bir daha çıkıp iniyor, bu sefer daha hızlı. Dönemeçte soluğunun kesildiğini duyuyorsun. Salonda başka kimse başını kaldırmıyor."]] },
  pleaSong: { title: "Yanlış dörtlük", text: "Harl'da {hero} için yakılmış bir türkü dolaşıyor. Güzel bir türkü de. Olan her şey içinde var, yalnız türküde ötekiler kaçıyor. \"Kaçmadılar,\" diyor {hero}. \"Karşımda oturup türküyü mırıldananları dinliyorlar. Türkü insana ne yapar, sen bilirsin. Türkücüye para ver, sussun.\"", c: [
    ["Parasını ver, sussun", "Türkücü üzülüyor, türkü tutmuştu. Bir sonraki pazara kadar Harl'da {hero'in} ne yaptığını bilen kalmıyor. {hero} bir kere soruyor, bitti mi diye. Sonra uyuyor."],
    ["Bırak, söylensin", "\"O zaman söylensin,\" diyor {hero}. Türküdeki hangisiymiş diye görmeye gelenler oluyor. Ötekiler sırada bir kişilik yer boş bırakır oldu. {hero} oraya oturuyor."]] },
  pleaCold: { title: "İçimde kalsın", text: "{hero} yatağını kuzey duvarına, kırağının dibine çekmiş. \"Dışarıda artık korkmuyorum,\" diyor. \"İçimdekinin ne olduğunu biliyorum. Nereye gittiğini de.\" İki elini masaya koyuyor, tırnaklarını göresin diye. \"İçimdeki karanlığı yakıp çıkarmak isteyeceksin. Yapma. Bu hafta da yapma, sonra da.\"", c: [
    ["Söz ver", "{hero} teşekkür ediyor, ederken ağzından buhar çıkmıyor. Yanındaki yatağı biri çoktan başka yere çekmiş."],
    ["Bu gece yakıp çıkar", "Tutmak için iki kişi gerekiyor. {hero} baştan sona lütfen diyor, çok alçak sesle, kendi sesiyle de değil. Sabah eli ayağı ısınmış. Senin oturduğun yere oturmuyor."]] },
  pleaBeside: { title: "İkimizden biri", text: "{hero}, {other} uyuyana kadar beklemiş. \"Konuştuk, ikimiz de bunu senden istemeyecektik,\" diyor. \"Bir gece gelecek, ikimizden birini eve getirebileceksin, ikimizi değil. O gece {other'i} getir. Ben ne düşünüyorum diye dönüp bakma.\" Yukarıda bir tahta gıcırdıyor. Ses kesilene kadar ikiniz de bekliyorsunuz.", c: [
    ["\"{other'i} getiririm.\"", "{hero} elini sıkıyor, bir pazarlık bitmiş gibi. O günden sonra hep yarım adım önde duruyor. {other} fark etmiş, nedenini söyleyen olmamış."],
    ["\"İkinizi de getiririm.\"", "\"Bu cevap değil,\" diyor {hero}. \"Herkes öyle der.\" Sabah tek söz etmeden iki tas yiyor, bütün yük ona kalmış gibi."]] },
  pleaStone: { title: "Gözüm görürken", text: "{hero} taşçıya gitmiş, fiyat alıp dönmüş. \"Doksan altın, adımı kazımak da içinde,\" diyor. \"Benim doğduğum yerde insan altına girmeden önce kendi taşını görür. O zaman mezar henüz gitmediğin bir yer olur, o kadar. Taşı olmayan ölü yürür.\" Avluda, duvar dibinde istiyor. Orada başkalarına da yer var.", c: [
    ["Taşın parasını ver", "Taş duvar dibinde duruyor, üstü kar. {hero} çıkıp okuyor, sonra girip yemeğini yiyor. Ötekiler artık kapıdan dolanıyor."],
    ["Bu avluda olmaz", "\"Doğru,\" diyor {hero}. \"Bakacağın yeterince taş var zaten.\" Üstünde fiyat yazan kâğıdı katlayıp saklıyor. Ondan sonra, yatacak yeri olmayan biri gibi dövüşüyor."]] },
  pleaHearth: { title: "Çevrilen sıra", text: "{hero} akşam duasını her gece, öğretildiği gibi, Aziz Orrin'e dönüp okuyor. Dün gece biri sırayı çevirmiş, o da ocağa doğru okumuş. \"Sabaha kadar ellerim sıcaktı,\" diyor {hero}. \"Neyle konuştuğumu bilmiyorum. Yine yapmak istiyorum. Senin de olur demeni istiyorum.\"", c: [
    ["\"Nereye istersen oraya oku.\"", "O akşam {hero} sırayı kendi çeviriyor. Alevler biraz eğiliyor, sen içeri girince eğildikleri gibi."],
    ["\"Bu ateşe olmaz.\"", "{hero} sırayı yerine koyuyor, neden bu kadar çabuk söyledin diye soruyor. Cevabın yok. Duasını duvara okuyor. Elleri yine soğuk, yine temiz."]] },
  pleaDead: { title: "O adda biri yok", text: "Kapıda fenerli iki adam var, {hero'i} daha önce hiç duymadığın bir adla soruyorlar. {hero} kapının arkasında, çizmeleri elinde. \"Onlara öldüğümü söyle,\" diyor, çok alçak sesle. \"Nerede öldüğümü de söyle. Sana inanırlar.\" Adamlar şapkalarını çıkarmış. Karın içinde sabırla bekliyorlar.", c: [
    ["{hero'in} öldüğünü söyle", "Irmağın hangi dönemecinde öldüğünü söylüyorsun. Yaşlısı çabuk mu oldu diye soruyor, çabuk oldu diyorsun. {hero} akşam yemeğine gelmiyor."],
    ["Kapıyı aç", "Onlar sorarken {hero'in} yanında duruyorsun. Mesele avluda konuşuluyor, uzunca sürüyor. Sonra {hero} karın üstüne oturup eski adını bir kere daha söylüyor, kendisi duysun diye."]] },
  pleaRoad: { title: "Kürek", text: "{hero} masaya bir kürek koymuş. Senin küreğin, odunluktan almış, güzelce de silmiş. \"Yolda birinin en sona kalması gerekir,\" diyor. \"Bir gece o ben olacağım, bunu dert etmem. Derdim sonradan kalkıp benim yüzümle buraya gelecek olan.\" Sapını sana doğru çeviriyor. \"Aynı gece benim için geri gel. Ya da gelmeyeceğini söyle, bileyim.\"", c: [
    ["Küreği al", "Artık iki adamla bir katır hep hazır duracak. Parayı sayarken {hero} seni seyrediyor. Kürek kapının yanına asılıyor, kimin diye soran olmuyor."],
    ["\"Buna söz veremem.\"", "\"Veremezsin,\" diyor {hero}. \"Versen de inanmazdım herhâlde.\" Küreği odunluğa geri götürüyor. Ondan sonra, arkasında kimse yokmuş gibi dövüşüyor."]] },
  pleaBlade: { title: "Kime kalacak", text: "{hero'in} silahının artık bir adı var. \"Önce silaha bakıyorlar, sonra bana,\" diyor {hero}. \"Ne kadar kaldığını hesaplıyorlar.\" Silahı aranıza, masaya koymuş. \"Ben ölünce yanıma göm. Bu silah ondan kaldı dedikleri kişi olmak istemiyorum.\"", c: [
    ["\"Sen nereye, o oraya.\"", "{hero} onu yeniden eline alıyor. Elinde başka türlü duruyor artık, emanet olmaktan çıkmış gibi. Ötekilerden biri Mavren'e kaça gider diye çoktan sormuştu."],
    ["\"O bize lazım olacak.\"", "\"Ben de lazımım,\" diyor {hero}. \"Ama beni sağ tutacağınızı söyleyen olmadı.\" Geceleri silahı duvar tarafına alıp uyuyor."]] },
  pleaHome: { title: "Geldiği iş", text: "Sıranın üstünde küçük bir çanta var, {hero'in}. \"Buraya ne için geldiysem bitti,\" diyor. \"Uyanıyorum, ölmeden önce yapmam gereken bir şey yok. İnsanlar böyle yaşıyormuş, unutmuşum.\" Salona bakıyor, masa masa. \"Bırak gideyim. Ya da kal de, kalırım. Ama kal diyen sen olursun.\"", c: [
    ["Bırak, gitsin", "Hepsi kapıya kadar çıkıyor. {hero'e} ekmek veriyorlar, bir kere dönüp bakıyor. Silahı da donanımı da silinmiş, yatağın üstünde. \"İşler dedikleri kadar kötüye giderse,\" diyor {hero}, \"oradan görürüm.\""],
    ["\"Sen burada lazımsın.\"", "\"Peki,\" diyor {hero}. O akşam çantasını boşaltıyor, her şeyi tek tek, çantayı da ateşe atıyor. Bir süre sana günaydın demiyor."]] },
  agentCaught: { title: "Bir şapka geri geldi", text: "Kirel'in {rival} loncasına yolladığı adam dönmedi. Şapkası döndü. İçine bir not iğnelemişler, pek kibar yazılmış, bir örneği de Taht'a gitmiş. \"Merdiveni kullanma demiştim,\" diyor Kirel. Şapkayı sağlam elinde çeviriyor. \"Adamı geri vermek için altmış altın istiyorlar. Çok yiyor diyorlar.\"", c: [
    ["Parayı ver", "Akşama eve dönüyor, yürüyerek, ayağında çizme yok. \"Çok iyi davrandılar,\" diyor. Sarsılmış görünüyor. Ötekiler sırada ona yer açıyor."],
    ["\"Ben o şapkayı hiç görmedim.\"", "\"Görmedin tabii,\" diyor Kirel bir süre sonra. \"Ben de görmedim.\" Yine de kapının yanındaki çiviye asıyor. Dışarı çıkan herkes önünden geçmek zorunda."]] },
  agentSpoiled: { title: "Bir işleri ters gitmiş", text: "\"Duyduğuma göre {rival'in} şansı biraz yaver gitmemiş,\" diyor Kirel. Tek elle elma soyuyor, seyretmeye değer. \"Taht'a bir iş yapacaklarmış. Doğru gün yola çıkmışlar, yanlış köprüye gitmişler. İş onlara yazılı gelmiş. Yazısı da güzelmiş.\"", c: [
    ["\"Bilen var mı?\"", "\"Her zaman bir bilen vardır,\" diyor Kirel. \"Ama anlatırsa, onların mektubunu nasıl okuduğunu da anlatması gerekir.\" Elmanın yarısını sana veriyor."],
    ["\"Cebindeki ne?\"", "Köprüde verecekleri geçiş parası. Kirel sormazsın diye ummuş, bir yandan da sorarsın diye. Kasaya koyuyor."]] },
  agentLooked: { title: "Mutfaktan girmiş", text: "\"Yolladığım kadın onlara yumurta götürdü,\" diyor Kirel. \"Yumurta getirene kimse bakmaz.\" Masada küçük çarpılarla dolu bir kâğıt var. Üstünde {rival} yazıyor: kim nerede durur, kim önce davranır, kim davranmadan önce kime bakar. Bir köşeye köpek çizilmiş, bir ok, yanında da bir sözcük: uyuyor.", c: [
    ["Ezberle", "Akşama kadar salonlarında karanlıkta yürüyecek hâle geliyorsun. Bir dahaki sefere hangi ayakla başlayacaklarını bileceksin."],
    ["Avluya tebeşirle çiz", "Seninkiler sırayla onların yerine geçiyor. Fena da değiller. Birinin köpek olması gerekiyor."]] },
};
/** Büyüklerin beşinci aydan sonra duydukları, bir de kimin hakkında duydukları. */
export const heard = {
  board: { after: "{foe}, {who'in} adını duymuş: önce onun üstüne gider, {who} dövüşe Yüreklenmiş başlar.", round: "{foe}, {who'in} adını duymuş: onu sona bırakır, {who} dövüşe Yüreklenmiş başlar.", hollow: "{foe}, {who'i} unutmamış: önce onun üstüne gider, {who} dövüşe Yüreklenmiş başlar." },
  smart: { after: "{who'in} üstüne gider", round: "{who'i} sona bırakır" },
  line: {
    lampwright: "\"{who}. Sana lambanın yanında bir yer ayırdım.\"",
    daykeeper: "Duvardaki çizgilerden birinin yanında {who'in} adı yazıyor. Bugünün çizgisi.",
    chosen: "\"Hanginiz {who}? Bana bu adı ezberlettiler.\"",
    oldBearer: "{who'e} adıyla sesleniyor. Uykudan yeni uyanmış birinin sesi bu.",
    lucan: "\"{who},\" diyor Lucan. \"Harl'da herkese seni anlattım. Onu bana bırakın, dedim.\"",
    fourFaces: "Senin yüzünü takan, sırayı tek tek süzüyor, {who'de} duruyor.",
    choir: "Mırıldanıyorlar. Sonra içlerinden biri {who'in} adını ezgiye katıyor.",
    her: "{who'e} gülümsüyor, sofrada yer ayırdığı birine gülümser gibi.",
    hollow: "{foe} hepsine tek tek bakıyor, {who'i} tanıyor.",
    ring: "\"{who} bu,\" diyor ipin kenarındaki biri. Hepsi dönüp bakıyor.",
  },
};
/** Barda bıraktığın biri. */
export const passed = {
  board: "{who} onların yanında. Burada ona yatak çıkmamıştı.",
  line: "\"Sen hayır demiştin,\" diyor {who}. \"Olsun. Onlar evet dedi.\"",
  back: "{who'i} bir kere bu tabureden yolcu ettin. Yatağı başkasına vermiştin.",
  asks: "{who}, Kirel'e yatağın hâlâ boş olup olmadığını sormuş.",
};
/** Seninkilerin senden istedikleri: cevabın neye vardığı, bir de hâlâ ne dedikleri. */
export const plea = {
  then: "Bundan sonra: {what}.",
  rule: {
    cold: ["Karanlığı ondan bir daha yakıp çıkaramazsın. Sunak da ancak artmasını durdurur."],
    song: ["Dışarıda adını duyan kalmaz.", "Dışarıda adını duymayan kalmaz."],
    dead: ["Dışarıda adını duyan kalmaz."],
    road: ["Ölürse karanlık onu ele geçiremez."],
    blade: ["Silahını başkası kullanamaz. Ölürse silahı onunla gömülür."],
    hearth: ["Bu, Aziz Orrin Tarikatı'nın kulağına gider. Oradaki itibarın azalır."],
    home: ["Bu gece gider. Son gece olunca uzaktan görür, gelir."],
  } as Record<string, string[]>,
  mark: {
    scar: ["\"Hepsi biliyor. Elimden düşecek şeyi kimse bana uzatmıyor.\"", "\"Hiçbir şey görmedin. Ben öyle sayıyorum.\""],
    song: ["\"Artık mırıldanan yok. Kulak verdim.\"", "\"Bir dörtlük daha eklemişler. Ben o işte yoktum bile.\""],
    cold: ["\"Söz verdin. Çoğu gün hâlâ aklımda.\"", "\"Isındım. İster misin diye sormadın.\""],
    beside: ["\"Hangimiz olduğunu söyledin. Hakkım olmadığı kadar rahat uyuyorum.\"", "\"İkiniz de dedin. Nasıl yapacağını hâlâ duymadım.\""],
    stone: ["\"Bu sabah okudum. Adımı doğru yazmışlar.\"", "\"Fiyat yazan kâğıt hâlâ bende. Şimdiye zam gelmiştir.\""],
    hearth: ["\"Ateş dinliyor. Nereden bildiğimi ötekilere söylemedim.\"", "\"Duvara söylüyorum. Duvar sabırlı.\""],
    dead: ["\"Irmağın o dönemecinden geçtim. Şapkamı çıkardım.\"", "\"Yalnızca nedenini öğrenmek istiyorlarmış. Söyleyen olmamış.\""],
    road: ["\"Kürek hâlâ çivisinde. Çıkarken bakıyorum.\"", "\"Arkama bakmayı bıraktım.\""],
    blade: ["\"Silah artık benim. Önceden yalnız sıradaki sahibiydim.\"", "\"Bugün yine biri silah ağır mı diye sordu.\""],
    home: ["{name} aynı küçük çantayla yoldan geri gelmiş.", "\"Kal dedin. Merdivende kendime bunu söylüyorum.\""],
  },
};
/** Senin elinden geçenler ne oldu. Yaşayanların satırlarında "sen" geçmez: bazı sonlarda seni hatırlayan kalmıyor. */
export const became = {
  word: {
    scar: ["{name} nereye otursa biri zayıf yanına geçiyor. Bunun lafı edilmiyor.", "Sonunda birine anlattı, yıllar sonra, sanki o hafta olmuş gibi."],
    song: ["{name} için söylenen bir türkü yok. Orada olanlar, o işi birkaç kişi birlikte yaptı, diyor.", "Türküsü Harl'da hâlâ söyleniyor. Artık sonunda {name} ölüyor, öylesi kulağa daha iyi geliyormuş."],
    cold: ["Paltosu yok. Onu gören köpekler yolun karşısına geçiyor.", "Kışın herkes gibi üşüyor, üşüdüğünü de söylüyor."],
    beside: ["Yalnız birinin dönebileceği o gece hiç gelmedi. {other} bunu baharda öğrendi, akşama kadar konuşmadı.", "İkisi de döner denmişti, ikisi de döndü."],
    stone: ["Avlu duvarının dibinde, üstünde adı yazan bir taş var, yılı yok. {name} arada gelip okuyor.", "Taşın parasını sonunda kendi verdi. Nerede durduğunu loncadan kimse bilmiyor."],
    hearth: ["Akşam duasını hâlâ bir ocağa okuyor, sırada da yer bırakıyor.", "Akşam duasını nerede duvar bulursa ona okuyor. Duvardan bir kere bile cevap gelmedi."],
    dead: ["Irmağın bir dönemecinde, üstünde başka ad yazan bir taş var. Yılda bir kez aynı iki adam gelip şapkalarını çıkarıyor. {name} bir seferinde arkalarında durdu.", "Artık iki adına da dönüp bakıyor. Ötekini kullanan pek yok."],
    road: ["Kürek lazım olmadı. {name} onu silip odunluğa geri koydu.", "Hangi yol olursa olsun en arkadan yürüyor, dönüp bakmıyor."],
    blade: ["{name'in} silahı şimdi yatağının üstünde asılı. Eline alan başkası olmadı.", "{name'in} silahı, dendiği gibi, lazım oldu. Sonra lafı hiç açılmadı."],
    home: ["Küçük bir çantayla bir kere gitti, bir gece için yoldan geri geldi.", "Baharda yeni bir çantayla gitti, kimseye de sormadı."],
  },
  alone: ["Sağ kalacak olan {other} idi. {name} neden öyle olmadığını kimseye sormadı.", "İkisi de döner denmişti. {name} bunun lafını açmadı."],
  both: ["İlk kar düşünce {name} ile {other} aynı masada oluyor. Geleceğim diye yazan hiç olmadı.", "{name'i} sorana {other'in} kapısını gösteriyorlar.", "{name} ile {other} yan yana iki ev tuttu. Birinin ocağı hiç yanmadı."],
  left: "{name'in} bir yanına kimse oturmuyor. Oturan da anlayıp kalkıyor.",
  fire: ["{Hill}: o gece oradaydı, gelen şeyin geçtiğini gördü, ateşe odun attı.", "{Hill}: orada öyle bir ateş yaktı ki gelen yoldan çıkıp uzağından dolandı.", "{Hill}: sabah oradan indi, dirseklerine kadar is içinde, başka kim ayakta diye sordu."],
  raised: "Bir kere kalktı. Orada yatmak nasıldı, bunu hiç anlatamadı.",
  unsettled: "{name'in} o kış kapatmak istediği bir hesap vardı. Yanında giden olmadı.",
  handed: "Dövüşte başka kimsenin yapmadığı bir şey yapıyor. Kim öğretti diye sorulunca {name} düşünmek zorunda kalıyor.",
  blade: ["{Thing} kapının üstünde asılı. Görmek isteyen çok, eline almak isteyen yok.", "{Thing} ondan önce {who'in} elindeydi. {name} sorana ilk bunu söylüyor."],
  mark: {
    lastUp: "Bir odada başkası oturmadan oturamıyor.",
    giantFeller: "O dev ne kadar büyüktü diye soruyorlar. Sonradan daha küçük göründü, diyor.",
    held: "Araba gelse de yoldan çekilmiyor.",
    tookIt: "Hâlâ dış taraftan, yola yakın yürüyor.",
    broughtBack: "Oturmadan önce odadakileri sayıyor.",
    notAMark: "Gösterecek tek yarası yok. Ona her zaman inanmıyorlar.",
    limp: "Topallaması kardan önce başlıyor. Komşular havayı ondan anlıyor.",
    oneEye: "Kapıyı sağlam gözüyle görecek şekilde oturuyor.",
    badHand: "Bütün düğmelerini tek eliyle ilikliyor, yardım ettirmiyor.",
    cough: "Öksürüğü her kış geri geliyor. Şimdiye kadar her seferinde geçti.",
  },
  grave: {
    scar1: "Sofrada biri, durumunun bu kadar kötüye gittiğini bilen var mıydı diye sordu. Başını kaldırmadın.",
    stone0: "Duvar dibindeki taş hazırdı. Bir tek yılı eksikti.",
    stone1: "Taşçının fiyat yazdığı kâğıt hâlâ cebindeydi, küçücük katlanmış.",
    road0: "İki adamla bir katır aynı gece yola çıktı. {name} eve yürümek zorunda kalmadı.",
    road1: "{name} için geri dönmeye söz veren olmamıştı. Yine de giden oldu.",
    blade0: "{name'in} silahı da toprağa girdi. İki kişi silah nerede diye sordu.",
    blade1: "{name} silahıyla gömülmek istemişti. Silah lazım olacak denmişti.",
    beside0: "Geriye {other} kaldı. Öyle konuşulmuştu.",
    beside1: "İkisi de döner denmişti.",
    home1: "{name'in} eşyasını koyacak çanta yoktu. Çantası yakılmıştı.",
    unsettled: "{name'in} o kış kapatmak istediği bir hesap vardı. Hesap hâlâ açık.",
  },
  walks: {
    cold0: "{name} içindeki karanlık kalsın istemişti. Sen de söz vermiştin.",
    road1: "{name} tek bir şey istemişti, olmaz denmişti.",
  },
  house: {
    sellsword: "Tezgâhta, birinin ücret pazarlığı yaptığı yerde bir çentik var. Rendeleyen olmadı.",
    deserter: "Kapının yanındaki paltolar hâlâ bir kolları boşta asılı duruyor, koşarken giyilebilsin diye.",
    sexton: "Duvar dibindeki mezarlar dümdüz, köşeleri dik. Ondan sonra kimse bu kadar iyisini kazmadı.",
    poacher: "Kirişlerde hâlâ bir tuzak asılı. İndiren yok.",
    witch: "Arka basamağın yanında kimsenin ekmediği bir şey büyüyor. Keçi ona dokunmuyor.",
    lamplighter: "Yola bakan penceredeki lambanın fitili, artık kimsenin bilmediği bir usulle kesilmiş. İs yapmıyor.",
    fiddler: "Çivide üç telli bir keman asılı. Arada biri akort ediyor.",
  },
};
