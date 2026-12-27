/** You, in Turkish: the first night, who you were, and what you say to people in the evenings. */
export const opening = {
  night: "Vadi'deki son çiftlik, yılın en uzun gecesi. Size para verebilmek için bir inek satmışlar. Sabah yukarı çıkıp karanlıktaki şeyi öldüreceksiniz. Siz Alev Taşıyanlar'sınız. Hakkınızda bir türkü var.\n\nKarına kurt avına gidiyorum demiştin. Hava karardığından beri pencerenin önünden kurtlar geçiyor. Kümese bakmıyorlar bile. Bir şeyden kaçıyorlar.",
  ask: "Lambalara Tobias bakıyor. On yaşında, türküyü baştan sona biliyor. \"Eskiden kimdin, onu söylemiyor,\" diyor. \"Türküden önce.\" Kirel tavana bakıyor. Bu soruya verdiğin cevabı epeyce evde dinledi.",
  mirror: "Çocuk, ateşin öbür yanından ne görüyor?",
  held: "En son düşen, senin yüzünü taşıyan. Hiçbirinden kan akmıyor. Kancadan kayan paltolar gibi katlanıyorlar. \"Bizi kullanıyor,\" diyor Solira. \"En çok neyi görmek istemiyorsak onu.\"\n\nKirel sol koluna bakıyor. Omzuna kadar kararmış. Yanına gitmek için kalkıyorsun, bacağın seninle gelmiyor.",
  broke: "Sonuncusu düştüğünde dizlerinin üstündesin. Kan akmıyor. Kancadan kayan bir palto gibi katlanıyor. \"Bizi kullanıyor,\" diyor Solira. \"En çok neyi görmek istemiyorsak onu.\"\n\nKirel sol koluna bakıyor. Omzuna kadar kararmış. Yanına gitmek için kalkıyorsun, bacağın seninle gelmiyor.",
  follow: "Dışarıda uzaklaşan izler var. Onu yaşadığı yere kadar takip ediyorsunuz. İçeride hiçbir lamba yanık kalmıyor. Tek başına giriyorsun.\n\nTürküde anlatılacağından çok daha küçük. Öldürüyorsun. Zor bile olmuyor. Baştan sona sana bakıyor, geç kalmışsın gibi.",
  face: "Sonra bir tane daha geliyor. Arkandan, kardan giriyor, soluk soluğa, üstünde o mavi elbise. Yüzü karının yüzü. \"{you}?\" diyor.\n\nBu oyunu artık biliyorsun.",
  strike: "Vur",
  blank: "Ondan sonrasını pek hatırlamıyorsun.\n\nDiz çöktüğünü hatırlıyorsun. Bir de kendi sesini, ne kadar yüksek çıktığını.",
  road: "Seni odun kızağıyla indiriyorlar. Aeris seni bulmak için karda iki gün yürümüş, kolunu bırakmıyor. Eli sıcak. Kirel en arkadan geliyor. Dirseklerine kadar toprak içinde.\n\nGökte on üç ışık var, yılın her ayı için bir tane. Ortalık ağarmadan biri onları saymış, şimdi baştan sayıyor.",
  aeris: "Dört kış sonra, Harl'da bir meyhane. Sakat bacağın öbür taburenin üstünde. \"Türküdeki bu işte,\" diyor biri. \"Değil,\" diyor bir başkası. \"Türküdekinin iki bacağı da sağlamdı.\"\n\nOmzunda bir el, mavi bir elbise kolu. \"{you},\" diyor Aeris. \"Hadi eve. Akşama Kirel geliyor.\"",
  dinner: "Kirel zayıflamış, sol elini masanın altında tutuyor. Sandalyesini çekmiş, bütün odayı görüyor, Aeris'i de. \"Hâlâ o yola çıkıyorlar,\" diyor. \"Çocuklar, dillerinde bizim türkü. Bir lonca açıp onlara öğretmek istiyorum. Bunu sensiz yapamam.\"\n\nAeris elini tutup çeviriyor, avcundaki yanığa bakıyor. Hiç kapanmadı. \"Dört yıldır uyumadın,\" diyor. \"Madem uyanıksın, bari bir işe yarasın.\"",
  title: "Vadi'deki çiftlik", fight: "\"Bu, türküde yok,\" diyor Tobias. Sonra kepenkler içeri göçüyor.",
  answer: "Böyle söyle", more: "Bu benim", back: "Başka bir şey", name: "Sana ne derler", someone: "Başka biri", closer: "Yakından bak",
  gift: "Getirdiğin şey.", unnamed: "Kael", before: "{part}, önceki", after: "{part}, sonraki",
};
export const face = { race: "Soy", fem: "Yapı", skin: "Ten", hair: "Saç", style: "Kesim", beard: "Sakal", brow: "Kaş", eyes: "Göz", mark: "İz", garb: "Palto" };
/** What you say, who you were, how you fight, and what it is worth to a house (when that is not only a number). */
export const origin: Record<string, { name: string; said: string; was: string; style: string; gift?: string }> = {
  deserter: { name: "Kaçak asker", said: "\"Askerdim. Bırakıp gidene dek.\"", was: "Düşmesinden bir gece önce bir surdan inip yürüdün. Teberi bırakmadın.", style: "Onları kol mesafesinde tutar. İki kareden vurur, kancayla çeker, yine dışarı atar." },
  sexton: { name: "Mezarcı", said: "\"Mezarları ben kazardım.\"", was: "Öksürük yılında memleketin yarısını gömdün, parayı kelle başı aldın.", style: "Toprağı işler. Çukur açar, taş diker, insanı ikisine de iter.", gift: "Yanında ölen kimse başka bir şey olarak kalkmaz" },
  poacher: { name: "Kaçak avcı", said: "\"Benim olmayanı alırdım.\"", was: "Geyik, çoğu zaman. Karda bir gün yatabilirsin, ikinci oka da hiç ihtiyacın olmadı.", style: "Uzakta durur. Birini mıhlar, sıradakine tuzak kurar, üçüncü gelmeden gitmiştir." },
  witch: { name: "Köy cadısı", said: "\"Bunun için bir laf kullanırlardı.\"", was: "Son çiftliğin ötesinde otururdun. Gece kapına gelir, gündüz yolun öbür yanına geçerlerdi.", style: "Yeri ateşe verir, geriye kalanda diken bitirir. Kimse istediği yere yürüyemez.", gift: "Senin elinde bir kor, yarısı kadar daha çok karanlık yakar" },
  lamplighter: { name: "Fenerci", said: "\"Fenerleri yakardım.\"", was: "Her akşam dokuz yüz adım. O kasaba artık yerinde değil.", style: "İnsanları ayakta tutar. Onarır, yere de onarmayı sürdüren fenerler bırakır.", gift: "Ocağın bir kor fazla tutar" },
  fiddler: { name: "Kemancı", said: "\"Düğünlerde çalardım.\"", was: "Sonra öteki şeyde de. Bir odanın havası ne zaman bozulacak, anlarsın.", style: "Hamle dağıtır. Bir kıta daha çalar, en sert vuran iki kez vurur.", gift: "İçinde müzik olan evden insan zor ayrılır. Sadakat kendiliğinden artar" },
  sellsword: { name: "Kiralık kılıç", said: "\"Kılıcımı kiraya verirdim. Büyük bir kılıçtı.\"", was: "Babanın demirhanesinden boyuna uzun gelen bir kılıçla çıktın. Birkaç yıla kalmadı, uzun gelmez oldu.", style: "Önde durur, geniş savurur. Üçüne birden yetişir, ötekileri de harekete geçirir." },
};
/** Hâlâ sende olan: 4, 8 ve 12. seviyede ikisinden biri. */
export const still = {
  way: ["Kestirmeyi biliyorum", "İki günlük yola da gidebilirsin. Sen varsan bir gün sürer."],
  tell: ["Otur da anlatayım", "Sensiz gidenler, yanlarındaymışsın gibi öğrenir."],
  seen: ["Bunu daha önce gördüm", "Sen oradaysan en güçlüleri ilk turunu kaçırır. Büyük düşmanlar kaçırmaz, ama tek başınalarsa ilk tur Güçsüz kalırlar."],
  listen: ["Önce beni dinle", "Öteki giriş yolları, öne geçenden üç puan az ister. Sen olsan da olmasan da."],
  now: ["Beklemeyeceğim", "Herkesin bildiği hamlen üçüncü turu beklemez, ilk turda hazır."],
  hand: ["Sende kalsın", "Bir akşam birine {move} öğretirsin, onda kalır. Bunu bir kez yapabilirsin."],
};
export const chat = {
  you: "Sen", ask: { mood: "Nasılsın, idare ediyor musun?", aeris: "Aeris hakkında ne düşünüyorsun?", teach: "Şunu nasıl yaptığını göster", hand: "Dur, sana bir şey göstereyim", sit: "Yanında biraz otur", book: "Deftere bak" },
  sitTip: "Akşamları. Sana daha çok güvenirler, bir sonraki dövüşte yiyecekleri ilk darbe de boşa gider.",
  sitTell: "Birkaç akşam sonra buraya neden geldiklerini de anlatabilirler.",
  sitDone: "Bu gece zaten biriyle oturdun.", handTip: "{move} öğrenir, onda kalır. Bunu bir kez yapabilirsin.", handed: "Üçüncü denemede oluyor. Senin dokuz denemen gerekmişti. Bunu söylemiyorsun.", teachTip: "{move}. Bunlardan yalnız birini aklında tutabilirsin.", teachHave: "Bunu artık yapabiliyorsun: {move}.", teachWait: "Sana daha çok güvenmesi gerek. Sadakat {n}, gereken {of}.",
  bye: "Kendi hâline bırak",
  friend: { goal: "Yapılacak ne var?", work: "İşler nasıl?", night: "O geceden ne hatırlıyorsun?", kirel: "Kirel hakkında ne düşünüyorsun?", better: "Daha iyisi için neye ihtiyacın var?" },
  ofAeris: "Aeris'i nasıl bulduğunu soruyorsun.",
  stranger: { aeris: "\"Bardağımı ben istemeden getirdi,\" diyor. \"Kendisinin içtiğini görmedim. Sen gördün mü?\"", fear: "Gülüyor, sonra pencereye bakıyor. \"Herkes neyden korkarsa,\" diyor. \"Yalnız, sesi biraz yükseldi.\"" },
  sat: [
    "Ateş alçalana dek kalıyorsun. Pek konuşulmuyor. Sonra kalkmak, oturmaktan kolay geliyor.",
    "Sana bir zamanlarki köpeğini anlatıyor. Akşamın çoğu böyle geçiyor. Kaçırmak istemezdin.",
    "İkiniz de elinize onaracak bir şey alıyor, başınızı kaldırmıyorsunuz. Bir ara ikiniz birden fark ediyorsunuz, geç olmuş.",
    "Senden önce uyuyakalıyor. Üstüne bir battaniye örtüyorsun, yerinden kalkmıyorsun, kapıyı dinliyorsun.",
  ],
  mood: {
    fine: ["\"İyi sayılırım,\" diyor, buna kendi de şaşmış gibi.", "\"Karnım tok. Bir yanım sıcak.\" Dönüyor, öbür yanı da ısınsın diye."],
    new: ["\"Hangi basamak gıcırdıyor, onu öğreniyorum daha,\" diyor. \"Bana bir iki gün ver.\""],
    hurt: ["\"İdare eder,\" diyor, sargıyı görmeyesin diye yan dönüyor."],
    restless: ["\"Bu evin bütün basamaklarını ezberledim,\" diyor. \"Sor birini.\"", "Silahını bileye bileye inceltmiş. \"Yarın mı artık?\" diyor."],
    unhappy: ["Sana değil ateşe bakıyor. \"Nereye giderdim, onu düşünüyordum,\" diyor. \"Hepsi bu. Düşünüyordum.\""],
    corrupt: ["Cevap vermeden önce biraz fazla bekliyor. \"Affedersin,\" diyor. \"Bunu bana zaten sordun sanıyordum.\""],
    happy: ["\"Uyudum,\" diyor, haber verir gibi. \"Hiç uyanmadan. Bu evde bu en son kimin başına geldi?\""],
    grief: ["\"Sofrayı sayıp duruyorum,\" diyor. \"Sayının kaç olduğunu biliyorum. Yine de sayıp duruyorum.\""],
  },
};
type C = [string, string];
/** What only you would think of, because of what you were. Lines up with ORIGIN_CHOICES in content/events.ts. */
export const originLines: Record<string, C[]> = {
  dice: [["Törpülenmiş zarı sesinden tanırsın", "Bardağın içinden çekip alıyor, masanın ortasına koyuyorsun. Kimsenin haberi yokmuş. Evle birlikte gelmiş. Geç saate dek öteki zarla oynuyorlar, düğmesine, çok daha keyifli."]],
  brawl: [["Kemanı eline al", "Herkesin annesinin söylediği türküyü çalıyorsun. Bile bile kötü çalıyorsun. İkinci kıtaya gelmeden {hero} yakayı bırakmış, sözlerin doğrusunu sana anlatıyor."]],
  minstrel: [["Kendi kemanını duvardan indir", "O perdeyi buluyor, sen kıtayı. Bıraktığınızda bitmiş değil, ama eskisinden uzun. Para almıyor. Haftalarca bütün yol boyunca insanlar senin yaptığın yeri mırıldanıyor."]],
  peddler: [["Ona kürklerini sat", "Kürkü önce tersine, sonra düzüne sıvazlıyor, tek laf etmeden parayı sayıyor. Kimin ormanından çıktığını biliyor. Sen de biliyorsun. Artık önemi yok."]],
  orphan: [["Çocuğa tuzak kurmayı öğret", "Bir sabah yetiyor. Akşama eşikte bir tavşan var, çocuk da yanında duruyor, kimseye bakmamaya çalışıyor. Ondan sonra hemen her gün bir tane geliyor. Ekmek de kaybolmaz oluyor."]],
  fever: [["Kabuğu kendin kaynat", "Bir daha duymam sandığın bir koku bu. {hero} içiyor, sövüyor, uyuyor. Sabah yaranın kenarları pembe. Biri sana teşekkür etmek için mutfağın öbür ucundan geldi. Hem de gündüz gözüyle."]],
  nightmare: [["Onun yerine cevap ver", "Ağzını kırağıya yaklaştırıp ona {hero'in} bu gece dışarı çıkmayacağını söylüyorsun. Eskiden kullandığın sözlerle. Rüzgâr yeniden çıkıyor. {hero} sana, tam kendi sesiyle, yatağından kalkıp burada ne aradığını soruyor."], ["Duvarın dibine bir lamba koy", "Fitilini sana öğretildiği gibi kesiyorsun, is yapmasın diye. Kırağı taşların üstünden halka halka çekiliyor. {hero} önce lambayı seyrediyor, sonra seni, sonra gidip yatıyor. Lambayı yanık bırakıyorsun."]],
  taxman: [["Ona öğretildiği gibi dur", "Topuklarını birleştiriyorsun. İki muhafızdan biri kendini tutamadan aynısını yapıyor. Çizmelerine bakıyor. Sonra vergi memuruna alçak sesle bir şey söylüyor, memur da yanlış sayfayı açtığını fark ediyor. \"Sur alayı,\" diyor muhafız giderken. \"Hepiniz öldü sanıyorduk.\""]],
  prophet: [["Çakılların kimin için olduğunu sor", "Mezarlardan. Onları nasıl tuttuğunu görür görmez anlamıştın. Dondan konuşuyorsunuz, derinlikten, yumuşak taşta bir adın ne kadar dayandığından. Gitmeden önce sana bir çakıl veriyor. Ocağın üstüne koyunca ateş harlanıyor."]],
  firstGrave: [["Kendin kaz", "Yardım etmek istiyorlar, lambayı tutmalarına izin veriyorsun. Köşeleri dik kesiyorsun. Birisi için yapmayı bildiğin tek şey bu. İçeri girdiğinde biri senin bardağını düz çevirmiş, doldurmuş."]],
  towerLog: [["Kulenin lambasını yak", "O gittiğinden beri yakılmamış. Yağı alıp çıkıyorsun, bir zamanlar her gece dokuz yüz kez yaptığın şeyi yapıyorsun. Avludan bakanlar onun ışığında bütün yolun göründüğünü söylüyor. Bembeyaz, bomboş, dönemece kadar."]],
  laidToRest: [["Sözlerin hepsini söyle", "Çoğu insan başını bilir. Sen gerisini de biliyorsun. Biraz sürüyor, kimse ayak değiştirmiyor. Bitirdiğinde {hero} gitmiş, olduğu yer de yalnızca bir yer."]],
  raid: [["Daha önce bir surda durdun. Yerlerini göster", "Ağırları gediğe, çevikleri arkaya koyuyorsun, her birine yapacağı tek şeyi söylüyorsun. Sesinde eski çavuşunu duyuyorsun. Bu sefer bırakıp gitmiyorsun."], ["Odunluğun yanından dolan", "Karda yatıyorsun, hepsi önünden geçene dek, gözleri kapıda. Sonra arkalarında ayağa kalkıyorsun. Öteki işe çok benziyor. Başlarını bile aynı biçimde çeviriyorlar."]],
  darkHand: [["Senin de bunun için sözlerin var", "Eli ateşten çekip üstüne eski sözleri söylüyorsun, bir zamanlar çiftçilerin karılarına söylediklerini. Hiçbir zaman pek işe yaramamışlardı. Şimdi karanlık {hero'in} parmaklarının arasından akıyor, ocak taşını geçip çizmene giriyor. Braneth arkasından bakıyor. \"Bu işe yaramaz,\" diyor. \"Bugüne kadar hiç yaramadı.\""]],
  raise: [["Geri döndüğün yıl sana ne ödendiğini {hero'e} anlat", "Çok iyi paraydı. {hero'e} ne kadar olduğunu söylüyorsun, sonra o parayı bölüşecek olanların adlarını. Bir süre ses çıkmıyor. \"Ben yalnızca biri sorsun istemiştim,\" diyor {hero}."]],
  wolfsLetter: [["Böyle mektuplar sana da geldi. Arkasını yüksek sesle oku", "Arkasında her zaman ince yazıyla bir şey vardır. Bunda atın parasını kimin, gömme parasını kimin ödeyeceği yazıyor. {hero} iki kere okuyor. \"Ben onu süs sanmıştım,\" diyor {hero}, mektubu ateşe bırakıyor."]],
  bridge: [["Sen bundan kötüsünü arabayla geçtin. Öne geç", "Çizmelerini çıkarıp boynuna asıyorsun, kılıcı enine alıyorsun, düşersen kirişlere takılsın diye. Ne yaparsan aynısını yapıyorlar. Karşıya geçince hepsi birden konuşmaya başlıyor. Biri arabaya ne olduğunu soruyor."]],
  toll: [["Onlara bir emir ver", "\"Burada zabit kim?\" diyorsun. Önce birbirlerine, sonra birer birer çizmelerine bakıyorlar. Bir zamanlar nöbetçiymişler. Yerlerine geleceklerin sabaha varması gerekiyormuş, on bir haftadır. Zinciri topluyor, keseleri geri veriyorlar. En yaşlıları nöbeti bırakabilir miyim diye soruyor."], ["Kılıcı masaya koy", "Masanın çoğunu kaplıyor. Kimse bir şey çekmiyor. Kaça çalıştıklarını soruyorsun, sen olsan ne isterdin, onu söylüyorsun. Sonunda epey öfkeleniyorlar, sana değil ama. Keselerini alıp çıkıyorsun. Bu akla o paranın az bile olduğunu düşünüyor gibiler."]],
  campfire: [["Onlara sessiz bir şey çal", "Uzağa gitmesin diye alçaktan çalıyorsun. {other} ateşi beslemeyi bırakıyor, yalnız dinliyor. Sonra kimse güzeldi demiyor. Hepsi birbirine biraz sokulmuş, o kadar."]],
  shrine: [["Fitili kes, kandili doldur", "Yağın yanında. Yağın hep yanındadır. Alev dimdik duruyor. Arkanızda göründüğü sürece yolda kimse omzunun üstünden bakmıyor."]],
  mushrooms: [["Bunların ne olduğunu biliyorsun", "Birini kırıp kenarından tadıyorsun. Sonra şapkanı dolduruyorsun. Kuşlar dokunmaz, insanlar da ondan korkar olmuş. Akşama ekipteki her kesik kapanmış. Kimse sana ne biçimde bittiklerini sormuyor."]],
  dTrap: [["Sen bundan kötülerini kurdun", "İyi bir tuzak, acele etmiyorsun. İpi masa ayağının arkasında buluyorsun, sen olsan nereye koyarsan orada. Gümüşler torbaya giriyor. Ekmeğe dokunmuyorsun."]],
  dRunes: [["Lambayı alçakta tut, yandan", "Duvara yandan vuran ışık, önden vuranın göstermediğini gösterir. Cevapların altında daha eski cevaplar var. Hepsi hayır diyor. Soru her seferinde silinip yeniden yazılmış, hep aynı elle."]],
  dGhost: [["Otur, ilk kimdi diye sor", "Hepsi birden anlatmaya başlıyor. En eskisinden başlayıp sırayla dinliyorsun, bu iş böyle yapılır. Sözünü bitiren duvarın dibinden eksiliyor. Heybelerini bırakmışlar. Sende kalsın istiyorlar."]],
};
