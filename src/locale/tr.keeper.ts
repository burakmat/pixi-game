/** You, in Turkish: the first night, who you were, and what you say to people in the evenings. */
export const opening = {
  night: "Yoldaki otuz dokuzuncu ev. Damının altında on dört kişi uyuyor, ya da uyuduklarını söylüyorlar. Ateşe sen bakıyorsun.\n\nOdunlar istifli. Sürgü kancalarında. Bu sabah ön eşiği onardın, kimse senden istememişti.",
  wolves: "Akşam çöktüğünden beri pencerenin önünden kurtlar geçiyor. Eve bakmıyorlar. Avlanmıyorlar. Bir şeyden kaçıyorlar, o da arkalarında, yolda.",
  ask: "Odun işi ihtiyar Bertram'ın. Bu gece baltayı yanından ayırmamış, ateşin öbür yanında, karşında duruyor. \"Yarım kış oldu,\" diyor, \"ne olduğunu bize hiç söylemedin. Ateşe bakmadan önce.\"",
  mirror: "Ateşin öbür yanından ne görüyor?",
  shutters: "\"Eh,\" diyor Bertram. \"Bir işe yarar.\" Bunu söylerken ayağa kalkıyor. Sonra kepenkler içeri göçüyor.",
  held: "Sonra gidiyorlar. Hepsi birden, kuşlar tarladan nasıl kalkarsa öyle. Sen sürgüyü yerine takana dek kar izlerini örtüyor.\n\nAşçınız Birgit güldüğünü fark ediyor. Tobias dolaşıp lambaları yeniden yakıyor. Ölen yok. Birinin aklına çorba geliyor.",
  broke: "Onlar giderken karın içinde dizlerinin üstündesin. Hepsi birden, kuşlar tarladan nasıl kalkarsa öyle. Biri koltuk altlarından tutup seni içeri çekiyor, sürgüyü takıyor.\n\nBirgit başına bir bez bastırmış, gülüyor. Ölen yok. Birinin aklına çorba geliyor.",
  knock: "Kapı üç kez vuruluyor. Yavaş yavaş, eşit aralıklarla.\n\nKimse kıpırdamıyor. Sonra tahtanın öbür yanından bir ses, gerektiğinden bir parça bile yüksek değil. Bir kadın sesi. Yorgun, görgülü.",
  her: "\"Kusura bakmayın, vakit çok geç. Işığınızı gördüm. Onu gördünüz mü?\"",
  think: "Kimi sorduğunu söylemiyor. Fark etmez. Senin aklına çoktan biri geldi.",
  blank: "Sonra ne yaptığını hatırlamıyorsun.",
  road: [
    "Bir zamanlar bu yolda kırk ocak vardı. Her kış, o tek gecede, bir şey bir kapıyı çalar. Sabaha bir ocak eksik olur.",
    "Geçen kış sıra seninkindeydi. Odunlar istifliydi. Sofrada çorba vardı. Sürgü içeriden kaldırılmıştı.",
    "Kapının çalındığını hatırlıyorsun. Yürüyüp gittiğini hatırlıyorsun, tek başına, elinde tek bir kor. Bir de elini yaktığını.",
    "Şimdi sonbahar. Burası kırkıncı ev. Bundan sonra başka ev yok.",
  ],
  title: "Otuz dokuzuncu ev", fight: "Geçen kış, en uzun gece. Onlar gidene dek kapıyı tut.",
  answer: "Böyle söyle", more: "Bu benim", back: "Başka bir şey", name: "Sana derler ki", someone: "Başka biri", skipNight: "İlk geceyi geç", go: "Pencereye",
  gift: "Getirdiğin şey.", unnamed: "Rowan", before: "{part}, önceki", after: "{part}, sonraki",
};
export const lost: Record<string, [string, string]> = {
  child: ["Kızın", "Altı yaşındaydı. Ateşlendi. Çabuk oldu."],
  brother: ["Kardeşin", "Karda hekim çağırmaya çıktı, sen de bıraktın."],
  spouse: ["Evlendiğin kişi", "Tartışıyordunuz. Yok yere."],
  mother: ["Annen", "Bahardan önce dönerim demiştin."],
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
};
export const chat = {
  you: "Sen", ask: { mood: "Nasılsın, idare ediyor musun?", marra: "Marra hakkında ne düşünüyorsun?", knock: "Sence kapıdaki ne?", teach: "Şunu nasıl yaptığını göster", sit: "Yanında biraz otur", book: "Deftere bak" },
  sitTip: "Gecede bir kez. Sana daha çok güvenirler, bazı geceler bir şeyler de anlatırlar.",
  sitDone: "Bu gece zaten biriyle oturdun.", teachTip: "{move}. Bunlardan yalnız birini aklında tutabilirsin.", teachHave: "Bunu artık yapabiliyorsun: {move}.", teachWait: "Sana daha çok güvenmesi gerek. Sadakat {n}, gereken {of}.",
  bye: "Kendi haline bırak", byeMarra: "İşine baksın",
  marra: {
    goal: "Yapılacak ne var?", learn: "Ev çekip çevirmeyi nerede öğrendin?", hand: "Eline ne oldu?", bird: "Ne yontuyorsun?", lost: "Kimi kaybettiğini anlat",
  },
  /** She says a little more once you have seen the ledger, and again once she has told you about the footprints. */
  marraSays: {
    learn: ["\"Bir evde,\" diyor Marra. Yetecek mi diye bekliyor.", "\"Defterleri gördün,\" diyor Marra. \"Önce hangi basamak gıcırdar, onu öğrenirsin. En son da bavul toplamayı.\"", "\"Annem evini iyi çekip çevirirdi,\" diyor Marra. \"Her şeyin kendi kancası vardı. O evde sana ne istersen bulurum, hâlâ, karanlıkta.\""],
    hand: ["\"Sıcak bir şey tuttum.\" Sen daha bakarken elini çevirmiş bile.", "\"Sıcak bir şey tuttum,\" diyor, geçen sefer nasıl dediyse öyle. Sonra ekliyor: \"Bir kereden fazla.\"", "\"O seninki,\" diyor Marra. \"Geçen kıştan. Izgaradan ben aldım, avcuna ben koydum, parmaklarını ben kapattım. Sen hiç hissetmedin. Ben hissettim.\""],
    bird: ["\"Çıra,\" diyor Marra. Çıranın gagası var.", "\"Elim boş durmasın diye.\" Arkasında, pencerenin önünde üç tane daha var. Onları unutmuş, yoksa kaldırırdı.", "\"Şu küçük, kahverengi olan,\" diyor Marra. \"Kışın gitmez. Yalnız sesini keser. İnsanlar çiti boş görür, gitti sanır.\""],
    child: "\"Kaç yaşındaydı?\" diyor Marra. Söylüyorsun. O kadar uzun susuyor ki duymadı sanıyorsun. \"Güzel yaştır,\" diyor. \"Geleceğine hâlâ inanırlar.\"",
    brother: "\"Bıraktın,\" diyor Marra. \"Evet. Sen bırakmasan da giderdi. İkisi de doğru, ikisini de taşıyacaksın. İki elle daha kolay oluyor.\"",
    spouse: "\"Yok yere,\" diyor Marra. \"Hep öyledir. Bir şey için tartışanlar, tartışmayı bitirebilir.\" Sandalyeni ateşe biraz yaklaştırıyor, ayağına dolanıyormuş gibi.",
    mother: "Bıçak duruyor. \"Peki, uyumayıp seni bekledi mi?\" diyor Marra. Sonra yontmayı sürdürüyor, epeyce hızlı. Cevabı bilmek istiyor gibi görünmüyor.",
  },
  stranger: { marra: "\"Süpürgeyle arası iyi,\" diyor. \"Oturduğunu hiç görmedim. Sen gördün mü?\"", knock: "\"Ninem kapıya kaç kez vurulduğu sayılmaz derdi. Herkes sayar.\"" },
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
  nightmare: [["Onun yerine cevap ver", "Ağzını kırağıya yaklaştırıp kadına {hero'in} bu gece dışarı çıkmayacağını söylüyorsun. Eskiden kullandığın sözlerle. Rüzgâr yeniden çıkıyor. {hero} sana, tam kendi sesiyle, yatağından kalkıp burada ne aradığını soruyor."], ["Duvarın dibine bir lamba koy", "Fitilini sana öğretildiği gibi kesiyorsun, is yapmasın diye. Kırağı taşların üstünden halka halka çekiliyor. {hero} önce lambayı seyrediyor, sonra seni, sonra gidip yatıyor. Lambayı yanık bırakıyorsun."]],
  taxman: [["Ona öğretildiği gibi dur", "Topuklarını birleştiriyorsun. İki muhafızdan biri kendini tutamadan aynısını yapıyor. Çizmelerine bakıyor. Sonra vergi memuruna alçak sesle bir şey söylüyor, memur da yanlış sayfayı açtığını fark ediyor. \"Sur alayı,\" diyor muhafız giderken. \"Hepiniz öldü sanıyorduk.\""]],
  prophet: [["Çakılların kimin için olduğunu sor", "Mezarlardan. Onları nasıl tuttuğunu görür görmez anlamıştın. Dondan konuşuyorsunuz, derinlikten, yumuşak taşta bir adın ne kadar dayandığından. Gitmeden önce sana bir çakıl veriyor. Ocağın üstüne koyunca ateş harlanıyor."]],
  firstGrave: [["Kendin kaz", "Yardım etmek istiyorlar, lambayı tutmalarına izin veriyorsun. Köşeleri dik kesiyorsun. Birisi için yapmayı bildiğin tek şey bu. İçeri girdiğinde biri senin bardağını düz çevirmiş, doldurmuş."]],
  marraTower: [["Kulenin lambasını yak", "O gittiğinden beri yakılmamış. Yağı alıp çıkıyorsun, bir zamanlar her gece dokuz yüz kez yaptığın şeyi yapıyorsun. Avludan bakanlar onun ışığında bütün yolun göründüğünü söylüyor. Bembeyaz, bomboş, dönemece kadar."]],
  laidToRest: [["Sözlerin hepsini söyle", "Çoğu insan başını bilir. Sen gerisini de biliyorsun. Biraz sürüyor, kimse ayak değiştirmiyor. Bitirdiğinde {hero} gitmiş, olduğu yer de yalnızca bir yer."]],
  raid: [["Daha önce bir surda durdun. Yerlerini göster", "Ağırları gediğe, çevikleri arkaya koyuyorsun, her birine yapacağı tek şeyi söylüyorsun. Sesinde eski çavuşunu duyuyorsun. Bu sefer bırakıp gitmiyorsun."], ["Odunluğun yanından dolan", "Karda yatıyorsun, hepsi önünden geçene dek, gözleri kapıda. Sonra arkalarında ayağa kalkıyorsun. Öteki işe çok benziyor. Başlarını bile aynı biçimde çeviriyorlar."]],
  marraShrine: [["Bunun nasıl bir kanca olduğunu biliyorsun", "Koru elinden alıyorsun, oracıkta, {hero} mutfak taburesinde otururken hallediyorsun. Tek parça çıkıyor. Marra ellerine bakıyor. \"Bunu sana kim öğretti?\" diyor. Ona kim öğretmiş, onu soruyorsun. İkiniz de söylemiyorsunuz."]],
  toll: [["Onlara bir emir ver", "\"Burada zabit kim?\" diyorsun. Önce birbirlerine, sonra birer birer çizmelerine bakıyorlar. Bir zamanlar nöbetçiymişler. Yerlerine geleceklerin sabaha varması gerekiyormuş, on bir haftadır. Zinciri topluyor, keseleri geri veriyorlar. En yaşlıları nöbeti bırakabilir miyim diye soruyor."]],
  campfire: [["Onlara sessiz bir şey çal", "Uzağa gitmesin diye alçaktan çalıyorsun. {other} ateşi beslemeyi bırakıyor, yalnız dinliyor. Sonra kimse güzeldi demiyor. Hepsi birbirine biraz sokulmuş, o kadar."]],
  shrine: [["Fitili kes, lambayı doldur", "Yağın yanında. Yağın hep yanındadır. Alev dimdik duruyor. Arkanızda göründüğü sürece yolda kimse omzunun üstünden bakmıyor."]],
  mushrooms: [["Bunların ne olduğunu biliyorsun", "Birini kırıp kenarından tadıyorsun. Sonra şapkanı dolduruyorsun. Kuşlar dokunmaz, insanlar da ondan korkar olmuş. Akşama ekipteki her kesik kapanmış. Kimse sana ne biçimde bittiklerini sormuyor."]],
  dTrap: [["Sen bundan kötülerini kurdun", "İyi bir tuzak, acele etmiyorsun. İpi masa ayağının arkasında buluyorsun, sen olsan nereye koyarsan orada. Gümüşler torbaya giriyor. Ekmeğe dokunmuyorsun."]],
  dRunes: [["Lambayı alçakta tut, yandan", "Duvara yandan vuran ışık, önden vuranın göstermediğini gösterir. Cevapların altında daha eski cevaplar var. Hepsi hayır diyor. Soru her seferinde silinip yeniden yazılmış, hep aynı elle."]],
  dGhost: [["Otur, ilk kimdi diye sor", "Hepsi birden anlatmaya başlıyor. En eskisinden başlayıp sırayla dinliyorsun, bu iş böyle yapılır. Sözünü bitiren duvarın dibinden eksiliyor. Heybelerini bırakmışlar. Sende kalsın istiyorlar."]],
};
