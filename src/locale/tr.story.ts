import type { events } from "./en.events";

/** The main story in Turkish. Read docs/story.md and docs/turkish.md before changing a word: some of these lines are clues. */
type Scene = (typeof events)[string];

export const storyEvents: Record<string, Scene> = {
  // ---- Marra opens the house ----
  marraFire: { title: "Burada biri varmış", text: "Odun tutuşuyor. Oda karanlığın içinden parça parça çıkıyor: bir tezgâh, uzun bir masa, bir kapı. \"Bütün odalara baktım,\" diyor Kirel. \"Kimse yoktu.\" Kapının yanında bir kadın duruyor, elinde bir halka anahtar. \"İyi,\" diyor, sanki geç kalmışsın gibi. \"Ben Marra. Evle birlikte gelirim. Şu pervazda otuz altı çentik var. Son gece kapıyı bir şey çalacak, o zaman ateşin yanıyor olması lazım.\" \"O iş bitti,\" diyor Kirel. \"Biz bitirdik.\" Marra ona değil, senin bacağına bakıyor. \"Senden önce yoldan iki kişi geldi,\" diyor, başıyla uzun masayı gösteriyor. {first} ile {second} orada, daha paltolarını çıkarmamışlar. \"Tezgâhta üç kişi daha var. Birincisi benden.\"", c: [
    ["\"Ne zamandır buradasın?\"", "\"Geçen haftadan beri,\" diyor Marra. Anahtarların üstündeki toz daha eski."],
    ["Git, onlara bak", "\"Konuşurken yüzüne bakanı al,\" diyor Marra. Sen arkanı dönene kadar oturmuyor."]] },
  marraBoard: { title: "Evin yaktığı", text: "Marra odundan ne kaldıysa içeri taşıyor. Uzun sürmüyor. \"Üç gecelik,\" diyor. \"Gerisi bataklıkta, alıp götüren goblinler de orada. Yol açık kalsın diye köy para veriyor. Yevmiye her gece ödenir. Alamayan bir yere kadar bekler.\" Duvardaki tahtaya tebeşirle tek bir satır yazıyor. \"Onları yolla. Ateşi ben beklerim. Bu iş böyle yürür: kılıcı onlar taşır, sen de bunu.\"", c: [
    ["\"Ben buradan ne yapabilirim?\"", "\"Onlar dövüşürken içine bak,\" diyor, başıyla ocağı gösteriyor. \"Biri gidiyorsa elini uzat. Bir kora mal olur. Hep bir şeye mal olur.\""],
    ["Tebeşiri al", "Marra'nın sol avucunda boydan boya bir yanık var. Eski bir yanık. Bir zamanlar tuttuğu bir şeyin biçiminde."]] },
  firstKnock: { title: "Üç vuruş", text: "Ağır ağır, eşit aralıklarla. Konakta kimse kıpırdamıyor. Sonra tahtanın öbür yanından bir ses, gerektiğinden yüksek değil. Bir kadın sesi. Yorgun, görgülü bir kadın.\n\n\"Kusura bakmayın, vakit çok geç. Işığınızı gördüm. Onu gördünüz mü?\"", c: [
    ["Bir şey söyleme", "İçinden yüze kadar sayıyorsun. Kepengi açtığında basamakta taze kar var, üstünde tek bir iz yok. \"Onu öldürdük,\" diyor Kirel. İki kez söylüyor, cevap veren yok. Marra hâlâ aynı bardağı tutuyor."],
    ["\"Hayır. Burada kimse yok.\"", "\"Teşekkür ederim,\" diyor ses, içten söylüyor. \"Yine sorarım.\" Kirel sağlam eliyle ötekini tutmuş, öyle duruyor. \"Onu öldürdük,\" diyor. Marra hâlâ aynı bardağı tutuyor."]] },
  marraBook: { title: "Onları yaz", text: "Marra önüne bir defter koyuyor. Baştaki sayfaları kesilmiş, küçük bir bıçakla, özenle. \"Adlar, yevmiyeler, kim yaralı, kim ne öğrendi,\" diyor. \"Defter tutan evler daha uzun dayandı.\" Arka sayfayı açıyor. Oraya birisi çoktan bir soru yazmış. \"Bir de bu. Nasıl olsa sen de buraya gelecektin.\"\n\nOtuz dokuz ocağı kim söndürdü?", c: [
    ["\"Sen ne düşünüyorsun?\"", "\"Bulan herkes geç buldu,\" diyor Marra. \"İnsan yevmiyesini vaktinde alsın, daha iyi.\""],
    ["Kalemi al", "Mürekkep taze. Sen gelmeden hazırlamış olmalı."]] },
  marraBeds: { title: "Kapalı odalar", text: "Marra, ekip döndüğünden beri uzun masayı iki kere ovdu. Çıkmayan lekeye bakıyor, sonra tavana, sonra yukarı çıkıyor. Peş peşe beş kilit sesi duyuyorsun. Bir kere bile yanlış anahtarı denemiyor. Yukarıda yataklar var, artık kimsenin katlamadığı biçimde katlanmış battaniyeler.\n\nÖğleyin bahçe kapısında bir keçi beliriyor, arkasında da bağıran Braneth. \"Kirel yazdı! Sanki soyuluyormuş gibi yazıyor!\" Şişmanlamış. Seni bacağınla birlikte yerden kaldırıyor, sonra epey dikkatle geri bırakıyor. \"Söyleyin bakalım,\" diyor. \"Kim kanıyor? Her zaman kanayan biri vardır.\"", c: [
    ["\"Bu evi iyi tanıyorsun.\"", "\"Hepsi aynı,\" diyor Marra. \"Kırkını da aynı adam yaptı. Birini öğrendin mi bütün yolu öğrenmişsindir.\""],
    ["Şilteleri aşağı taşı", "Birinin altından küçük bir tahta kuş çıkıyor. Marra tek söz etmeden elinden alıp önlüğüne atıyor. Kuşu bir daha görmüyorsun."]] },
  marraSmith: { title: "Bir çatıya karşılık", text: "Avluda bir araba var, Mavren çoktan eve kaç para verdiğini soruyor. Bir zamanlar yüklerinizi o taşırdı, ücretiyle, hem de peşin. \"İşe geri dönmüşsün diye duydum,\" diyor. \"Mal getirdim. Bir de onu getirdim.\"\n\nArabanın arkasında bir adam var. Kızağında örs, ama at yok. Kendi çekmiş. \"Otuz dördüncüde demirhanem vardı,\" diyor. \"En uzun gece için kız kardeşime gitmiştim. Döndüm ki korlar ocaktan alınmış. Kül yoktu. Anlıyor musun beni? Sönen ateş kül bırakır.\" Gözü senin arkanda, konağın içinde. \"Şu ateşin yanında bana bir yer ver, çalışırım.\"", c: [
    ["Arabalığı ona ver", "Akşama doğru çekiç sesi başlıyor. Bu evden yola kadar giden ilk ses."],
    ["\"Ateşi kim alıp götürür?\"", "\"Taşıması gereken biri,\" diyor demirci. Marra onun yemeğine bakmaya gidiyor."]] },
  marraShrine: { title: "Sürgüdeki el", text: "İçerisi soğuduğu için uyanıyorsun. {hero} karanlıkta, yalınayak, kapının önünde duruyor. İki elini sürgünün altına vermiş, ses çıkmasın diye yavaş yavaş kaldırıyor. Gözleri açık. Marra adını söylüyor, iki kere, sonra bir kere daha. {hero} sürgüyü bırakıp ellerine bakıyor, sanki biri onları orada unutmuş gibi. \"Kadın bana bir şey soracaktı, o kadar,\" diyor {hero}.", c: [
    ["\"Bunu içlerinden nasıl çıkarırız?\"", "\"Onunla.\" Marra ateşe bakıyor. \"Bir kor alıp yakın tutacaksın. Kanca gibi girer.\" İnceden inceye anlatıyor. Kendisi yapmıyor, nereden öğrendiğini de söylemiyor."],
    ["Sunağın kapısını aç", "İçinde lambası olan bir dolap, yerde dizlerin oyduğu bir çukur. Marra anahtarı hemen buluyor. \"Bazılarına, gidip de dinlemeyecekleri bir yer lazım olacak,\" diyor."]] },
  marraLine: { title: "Otuz birincide nasıl durdular", text: "Marra masaya bardakları dizmiş: dördü önde, ikisi arkada. \"Otuz birinci neredeyse sabaha kadar dayandı,\" diyor. \"Duruşları iyiydi. Ağırlar buraya, boşluklara. Şarkı söyleyenlerle ateş atanlar şuraya.\" Maşayla ocaktan bir köz alıp bardaklardan birine bırakıyor. Bardak çınlıyor. \"Birinin gücü bitince de ateşi ona götürdüler. Sen de yapabilirsin. İşe yarar. Yalnız, ateşinden gider.\"", c: [
    ["\"Otuz birincide sen de mi vardın?\"", "\"Anlattılar,\" diyor Marra. Bardakları yıkıyor, oysa hiçbirinden kimse içmedi."],
    ["Ezberle", "Mum bitene kadar bardakların yerini değiştirip duruyorsun. İki kere düzeltiyor. İkisinde de sen daha yanlışı yapmadan bardağa uzanıyor."]] },
  marraStair: { title: "Rafların arkası", text: "Mahzendeki rafların yeri değişmiş, ben yaptım diyen yok. Arkalarında bir merdiven var, bir mahzenin ineceğinden daha derine iniyor. Aşağıdan gelen hava pis değil. Kar kokuyor. \"Her evin altında bir tane vardır,\" diyor Marra. \"Eskiden saklayamadıklarını, yakamadıklarını oraya indirirlerdi. İşe yarayanı da çıkar.\" Üçüncü raftan öteye gelmiyor.\n\n\"Yolun dönemecinden duydum onu,\" diyor arkanda biri, bildiğin bir ses. Solira'nın iki omzu da kar içinde. Bir süredir orada duruyor olmalı. \"Gelsem iyi olur dedim. Hâlâ kış mı?\"", c: [
    ["\"En dibinde ne var?\"", "\"Yanınızda ne götürdüyseniz o,\" diyor Marra. Sonra ekliyor: \"Hâlinizden memnunken çıkın. Başka da bilinecek bir şey yok.\""],
    ["Önüne kapı yaptır", "Demirci bir kapı yapıyor, kilidi de sağlam. Sabah kapı açık duruyor. Üstünde iki vuruşluk göçük var, aşağıdan vurulmuş."]] },
  marraAgain: { title: "Bir ad fazla", text: "Marra her geceki gibi yevmiyeleri yüksek sesle okuyor, ad ad. Listenin ortasında \"{before},\" diyor ve birinin masaya gelmesini bekliyor. Kimse gelmiyor. Burada {before} diye biri yok. Vardı, başka bir evde. O evi Marra'ya hiç anlatmadın.\n\nBir süre sayfaya bakıyor. \"Eski liste,\" diyor.", c: [
    ["\"Mürekkebi daha kurumamış.\"", "\"Oda rutubetli,\" diyor Marra. Yine de {before'in} parasını sayıyor, masanın ateşe yakın köşesine bırakıyor. Sabah para yok, ateş de olması gerekenden iyi yanmış."],
    ["{before'in} parasını al, teşekkür et", "Başını kaldırmadan paraları önüne itiyor. \"Eve varsınlar isterdim,\" diyor. Ona bunu soran olmadı. Odadakiler yemeğe devam ediyor, biraz daha sessiz."]] },
  marraTower: { title: "Gözcünün yazdığı", text: "Evin tepesinde dört yanı pencere bir oda var, bir kayıt defteri, bir de son gözcünün paltosu. Yazısı güzelmiş. Son sayfaya kadar hep hava, hep kurt. Son sayfa dört kış öncesinden. \"En uzun gece. Aşağıdaki otuz dokuzuncuyu gözlüyorum. Üç vuruş, ta buradan duyuldu. Sonra pencereleri karardı, birer birer. Çeyrek saat sonra ön kapıdan küçük bir ışık çıktı, alçakta, bel hizasında. İki kişi. El ele. Bu yana geliyorlar.\" Ondan sonrası boş.", c: [
    ["Kuleye yine gözcü çıkar", "Yukarıda biri olunca yollar kısalmış gibi geliyor. Kayıt defterini herkesin okuyabileceği bir yere koyuyorsun, bir gün sonra da bir çekmeceye."],
    ["Marra'ya paltonun kimin olduğunu sor", "Avucunu bir an yakanın üstüne koyuyor. \"Islık çalardı,\" diyor. \"Öyle dediler.\""]] },
  lastEveningAlone: { title: "Son akşam", text: "Son çentiği atacak kişi yok, yerine başkası atıyor, eğri büğrü. Marra'nın sandalyesi yerinde duruyor. Kimse yatmadı. Sıraları ateşin başına çekmişler, sözünü etmeden bir kişilik yer bırakmışlar. Dışarıda rüzgâr yok. Sırayla dönüp sana bakıyorlar, galiba bir şey söylemen gerekiyor.", c: [
    ["Her birinden hatırlanacak bir ad iste", "Bazıları bir ad veriyor. Marra diyen birden fazla. Sonunda ateş, içindeki odunun veremeyeceği kadar yüksek yanıyor."],
    ["Hâlâ gidebileceklerini söyle", "Uzun bir sessizlik. Biri kalkıyor, kapıya gidiyor, sürgüyü yokluyor, gelip yine yerine oturuyor."],
    ["Bir şey söyleme. İyi şişeyi çıkar", "Şişe iki kere dolaşıyor. Son bardağı doldurup boş sandalyenin önüne koyuyorlar. Oldukları yerde uyuyorlar."]] },
  lastEvening: { title: "Son akşam", text: "Marra son çentiği atıp bıçağı kaldırıyor. Kimse yatmadı. Sıraları ateşin başına çekmişler, bu sefer herkese yer var. Bugüne kadar hiç olmamıştı. Dışarıda rüzgâr yok. Olsaydı daha kolay olurdu. Sırayla dönüp sana bakıyorlar, galiba bir şey söylemen gerekiyor.", c: [
    ["Her birinden hatırlanacak bir ad iste", "Bazıları bir ad veriyor. Bazıları dört beş. Gecenin yarısı böyle geçiyor. Sonunda ateş, içindeki odunun veremeyeceği kadar yüksek yanıyor."],
    ["Hâlâ gidebileceklerini söyle", "Uzun bir sessizlik. Biri kalkıyor, kapıya gidiyor, sürgüyü yokluyor, gelip yine yerine oturuyor."],
    ["Bir şey söyleme. İyi şişeyi çıkar", "Şişe iki kere dolaşıyor. İkincisinde herkes birbirine yaslanmış. Oldukları yerde uyuyorlar, hem de iyi uyuyorlar."]] },

  // ---- What the Whisper offers. She never lies, and she always names the price. ----
  bargainRoad: { title: "İlk iyilik", text: "\"Bakacak ne çok yolunuz var, siz de ne kadar azsınız. Birazına ben bakabilirim. Dışarıda beni dinlerler. Bir hafta o yolda hiçbir şey kıpırdamaz. Sizinkiler de uyur.\"\n\nSusuyor. Karın yere değdiğini duyuyorsun.\n\n\"Ben de ateşe biraz daha yakın durmak isterim. Yalnızca bir adım. Ayaklarımı silerim.\"", c: [
    ["\"Peki. Bir adım.\"", "Sabah, yollarının en kötüsünde çıt yok. Ön kapının iç tarafında, kuru tahtaların üstünde bir ayak izi var. Çıplak, ıslak, tek."],
    ["\"Hayır.\"", "\"Hayır,\" diye hak veriyor. \"Beni tanımıyorsunuz. Öyle yorgun görünüyordunuz ki, ondan söyledim.\""]] },
  bargainBorrowed: { title: "Dönmek isteyen biri", text: "\"Burada işini özleyen biri var. Mutsuz değil. Ama lafını ediyor, insan eder ya. Onu size ödünç verebilirim. Yevmiye istemez, canı da kolay kolay yanmaz. Sofranızda oturur, farkına bile varmazsınız.\"\n\n\"En uzun gece bana, evine döner elbette. Ben de bir adım daha yakın durmak isterim.\"", c: [
    ["\"Ödünç verin.\"", "Aşağı indiğinde tezgâhın başında oturuyor, ellerini soğuk bir bardağa sarmış. Helanın yolunu hatırlıyor, atın adını da. Ateşin bu kadar parlak olması şart mı diye soruyor, kibarca."],
    ["\"Bırakın dinlensin.\"", "\"Ne kadar iyisiniz,\" diyor. \"Hatırını sorduğunuzu söylerim. Hatırını sordunuz mu?\""]] },
  bargainLight: { title: "Hepsi birden", text: "\"Onları duyuyorum, biliyor musunuz. Bütün gece. Kabahat bende, çok yakınlarında konuşuyorum, içlerine işliyor. Geri alabilirim. Hepsini, hepsinden, bu gece. Sabah kalktıklarında yalnızca kendileri olurlar.\"\n\n\"Bir yere gitmesi lazım. Sizin ateşinize gider. İçinde bir daha hiç tutuşmayan bir kömür kalır. Ben de bir adım atarım. Bir adımı benden esirgemezsiniz.\"", c: [
    ["\"Alın içlerinden.\"", "Kahvaltıya hastalıktan yeni kalkmış gibi iniyorlar, aç, sersem, iyi yürekli. Ocakta kara bir kömür var, onu hiçbir şey yakamıyor. Ayak izleri tezgâhın ucuna varmış."],
    ["\"Onlar taşır.\"", "\"Evet,\" diyor. \"Taşırlar. Başkasının ne taşıyabileceğinden herkes hep ne kadar emin.\""]] },
  bargainWoman: { title: "Bugüne kadar istediği tek şey", text: "\"Evinizde bir kadın var. Her evde vardı. Neden, bilmiyorum. Sabah olunca hep gitmiş oluyor. Kalsaydı, biri bana bir şey söylerdi gibi geliyor. Onu bana verin. Yalnızca soracağım. O zaman en uzun gece yanımdakilerin hepsiyle değil, yarısıyla gelirim. Yalan söylemediğimi bilirsiniz.\"\n\nMarra oda kapısında. Heybesi hazır. Her sözü duymuş. \"İşe yarar,\" diyor sana. \"Sözünü tutar. En kötü yanı da o.\"", c: [
    ["Marra'yı ver", "Marra başını sallıyor, ona unun fiyatını söylemişsin gibi. Anahtarlarını masaya birer birer koyuyor, hangisi nerenin, söylüyor. Sürgüyü kendi kaldırıyor. Yolda kibar bir ses bir soruya başlıyor, sonra kapı kapanıyor."],
    ["Kaçmasını söyle", "\"O işi iyi bilirim,\" diyor Marra. Su kaynamadan gitmiş oluyor. Anahtarlarını astığı kancada küçük bir tahta kuş var, yarım kalmış."],
    ["\"Kal. Anlat bana, o senin neyin?\"", "Marra ilk defa sırtını ateşe verip oturuyor. Yanık elini uzatıp bakıyor. \"Dokuz yaşındaydım,\" diyor. \"Kara bakmaya çıkmıştım. Eve döndüğümde ateş yoktu, kimse de yoktu. Üç gün bekledim. O da beni aramaya çıkmış.\" Sonra: \"Beni tanımıyor. Bir kere söyledim ona. Benim kızım daha küçük, dedi.\""]] },

  // ---- The question ----
  answerRight: { title: "Yazdın", text: "\"Evet,\" diyor kapının ardından, defterin durduğu yere epey yakından. \"Kendileri yaptı. Ben hiçbir ateşe dokunmadım. Yalnızca sordum, her biri birini düşündü, gidip paltosunu aldı. Öyle iyiydiler ki. Görebilelim diye ışığı da hep yanlarında getirdiler.\"\n\n\"Ben gelmeden yazan bir siz oldunuz. Ne yapacaksınız, merak ediyorum.\"", c: [
    ["\"Kimi arıyorsunuz?\"", "O kadar uzun susuyor ki gitti sanıyorsun. \"Kahverengi bir paltosu var,\" diyor ses. \"Şimdiye üşümüştür.\""],
    ["Kapıyı sürgüle, ötekilere anlat", "Onlara ayakta okuyorsun. Kimse tek söz etmiyor. Ama o gece, sen istemeden, aralarında karar veriyorlar: hiçbiri bir daha kapıda yalnız durmayacak."]] },
  answerWrong: { title: "Üstü çizilmiş", text: "\"Hayır,\" diyor ses, biraz üzgün, defterin durduğu duvarın öbür yanından. \"Keşke öyle olsaydı. Birinin suçu olurdu.\"\n\nSabah, yazdığının üstünde ıslak bir çizgi var, parmakla çekilmiş gibi.", c: [
    ["Sayfayı açık bırak", "Yerine her zaman başka bir şey yazabilirsin. Zaten uyuyan yok."],
    ["Defteri kapat", "Kuruması zaman alıyor. Ateşin yanına koyuyorsun, sayfaları kıvrılıyor."]] },

  // ---- Bosses, afterwards ----
  shamanFire: { title: "Otuz yedincideki sofra", text: "Mutfakta yatıyormuş. Kemiklerin, çalınmış odunların arkasında orası hâlâ bir ev. Masada dokuz kişilik sofra kurulu. Kâselerdeki yemek, daha ortada goblin yokken taş kesmiş. Ama seninkiler dönünce ön kapıyı anlatmak istiyorlar. Sürgü kapının yanına dayalıymış, sapasağlam, iç tarafta. \"Açık buldum,\" demiş goblin onlara, bitmeden önce. \"Soğuk buldum. Evde kimse yok. Dövüşecek kimse yok.\"", c: [
    ["Onun yaptığını yak, sofrayı bırak", "Çıkarken ön kapıyı kapatmışlar. Isıtacak kimse yoktu ama önemli geldi, diyorlar."],
    ["Yığdıklarını al", "İçinde yoldaki her evden para var. O hafta senin sofranda herkes başını kaldırmadan yiyor."]] },
  memoryMarsh: { title: "Mutfak penceresinde", text: "Pencerenin önünde, bulaşık yıkayan birinin göreceği yerde, yedi küçük tahta kuş yan yana duruyor. Kısa bir bıçakla yontulmuşlar, sabırlı bir elden. Her biri bir öncekinden biraz daha iyi. {hero} sonuncusunu alıyor, geri koyuyor, yine alıyor. \"Sıcak bu,\" diyor {hero}.", c: [
    ["Eve, ateşin yanına getir", "Ocağın rafına koyuyorsun. Marra kucağında odunla giriyor, kuşu görüyor, duruyor. \"Birinin canı sıkılmış,\" diyor. O gece ateş iyi yanıyor."],
    ["Bırak, {hero'de} kalsın", "Kuş o günden sonra bir ipin ucunda. Kötü gecelerde {hero} onu avucunda sıkıyor, o geceler kapıya yürüyen olmuyor."]] },
  ledgerBook: { title: "Kapanmış otuz dokuz hesap", text: "Kadın defteri bileğine zincirlemişti, onunla övünüyordu. \"Onları ben mi aç bıraktım sanıyorsunuz?\" demişti Kızıl Defter. \"Okuyun.\" Sen de okuyorsun. Yoldaki bütün ocaklar orada, borçların hemen hepsi de vaktinde, son meteliğine kadar ödenmiş. Her evin son sayfasının dibinde, en uzun geceden önceki hafta, birisi hesabı denk getirip altına bir çizgi çekmiş. Hesabına bir daha bakmayacak biri için nasıl çekilirse öyle.", c: [
    ["Borçları yak", "Akşama yolda fenerli insanlar var, boş sandığın çiftliklerden gelmişler. Pencerenin önünde bir süre duruyorlar. İçeri alın demiyorlar."],
    ["Kalan alacağı topla", "Hâlâ borcu olanlar, hiçbir şeyi olmayanlar. Seninkiler parayı getirip masaya koyuyor, erkenden yukarı çıkıyor."]] },
  memoryRoad: { title: "Aynı el", text: "Bunu {hero} görüyor, iki defter yan yana açıkken. O son sayfaların dokuzu aynı elden çıkmış. Dokuz ayrı evden, aralarında yıllar var. Küçük, dik bir yazı, yedilerin ortasına çizgi atıyor. {hero} senin yevmiye defterini çevirip parmağını geçen haftanın üstüne koyuyor.\n\nYedilerin ortası çizgili. Senin hesabını Marra tutuyor.\n\nMutfakta biri tabakları yerleştiriyor.", c: [
    ["Ona sor, baş başa", "Ellerini uzun uzun kuruluyor. \"Hepsinde vardım,\" diyor. \"Geceden önce giderim. O evlerde kimseye kötülük etmedim, kimseyi de kurtarmadım. Gitmemi istiyorsan gündüz gözüyle söyle.\" Söylemiyorsun."],
    ["Sayfayı kes, kimseye söyleme", "Çekmecede tam bu işe göre küçük bir bıçak var. Defterin başındaki eksik sayfalar geliyor aklına, bir de onları kimin kestiği."],
    ["Yemekte yüksek sesle oku", "Kimse bağırmıyor. Yalnızca yer değiştiriyorlar, birer birer, masada Marra'nın tarafı boşalana kadar. Söylediğin için sana teşekkür ediyorlar. Marra her zamanki gibi tabakları topluyor. O geceden sonra bir daha gözünün içine bakmıyor."]] },
  kingsCrown: { title: "Höyüğün altındakiler", text: "Kralın koltuğunun arkasında bir salon var, salonda hepsi oturuyor: çiftçiler, aşçılar, çocuklar, köpeğiyle bir adam. Otuz sekiz hane, sıra sıra, elleri kucaklarında. Yüzleri girişe dönük. Kimse onlara el sürmemiş. \"Kendi ayaklarıyla geldiler,\" demişti kral, neredeyse şefkatle. \"Her kış bir ev. Oturur hâlde bırakılmışlardı, yorulmuşlardı. Ben oturacak yer verdim.\"", c: [
    ["Kapıları üstlerine usulca kapat", "Taç taşın üstünde kırılırken gözleri birer birer kapanıyor. Höyükten bir şey çıkıp gidiyor, beklediğinden çok daha sessiz."],
    ["Krala lazım olmayanı al", "İyi işçilik, hem de çok eski. Seninkiler onları sıra sıra yüzlerin önünden taşıyor. Kapıya varana kadar, birileri kendilerini bekliyormuş gibi geliyor onlara."]] },
  memoryBarrows: { title: "Orada olmayanlar", text: "{hero} sıraları iki kere dolaşıyor, içinden sayıyor, kaşları çatık dönüyor. Aşçılar var. Demirciler var. Her evden bir anahtar taşıyan var, bir odun taşıyan var. \"Bekçi yok,\" diyor {hero}. \"Bir tane bile. Otuz sekiz ev.\" Sıranın ucundaki yaşlı kadının ağzı hafif aralık, tam birini geri çağıracakmış gibi. Kucağında bir parça taş tahta, üstünde tebeşirle: el ele çıktılar.", c: [
    ["Deftere yaz", "Sorunun altına yazıyorsun. Geriye pek cevap kalmadı. Marra kaleminin ucunu açıyor, sonra dışarıda bir işi çıkıyor."]] },
  firstHearth: { title: "İlk ev", text: "Bir ev, o kadar. Ocaktaki kül süpürülüp götürülmüş. Bir yatak var, yanında da çok küçük bir yatak. Küçüğünde biri yatmış, soğukta, paltoyla, bir geceden fazla. Kapı pervazında çocuk boyunda çentikler var. Yanlarına bir ad kazınmış, o ele büyük gelen bir bıçakla.\n\nWREN.\n\nTaşın üstünde bir çakmaktaşı duruyor. Son bekçi onu koruyormuş. \"Kız eve döndü,\" diyor bekçi, sönmeden önce. \"Eve döndü, evde kimse yoktu.\"", c: [
    ["Çakmaktaşını al", "Bir kuş kadar. Avucuna öyle tam oturuyor ki bir an, orada olması gereken yanığı arıyorsun."],
    ["Önce küçük yatağı düzelt", "Biri battaniyeyi çekiyor. Biri yastığı buluyor. Sonra çakmaktaşını alıyorsun. Odanın havası, kırk üç yıldır tuttuğu bir şeyi bırakıyor."]] },

  // ---- The keeper before you ----
  oldCaptain: { title: "Senden önceki bekçi", text: "Tezgâhın altına bir ad kazınmış: {hero}. Sorunca eski müşteriler bardaklarına bakıyor. {hero} yirmi yıl bu evin bekçisiymiş. Dört kış önce, bir gece, birini aramaya çıkmış, ayağında iyi çizmeler, elinde bir ışık. Dün gece bir çoban {hero'i} Diken Ormanı'nın üstündeki sırtta görmüş, yürüyormuş. \"Seslendim,\" diyor çoban. \"Döndü de. Pek kibardı. Ama yüz dediğin ne işe yarar, onu düşünüyor gibiydi.\"", c: [
    ["Tahtaya as", "Çivi eğri giriyor. Demek sonları bu. Adları kalıyor, kılıçları kalıyor, yürüyüşleri kalıyor. Artık üşümüyorlar da."],
    ["Bunun ne demek olduğunu konağa anlat", "\"O zaman kimse yalnız çıkmasın,\" diyor sonunda biri. Masa boyunca, bir uçtan öbürüne, el sıkışıyorlar.", "Kimse konuşmuyor. Birkaçı sandalyesini çekiyor, sırtı kapıya gelmesin diye."]] },
  captainYours: { title: "Bildiğin bir ad", text: "Tezgâhın altına bir ad kazınmış: {hero}, {guild}. Eski müşterilere sormana gerek yok. Yüzünü biliyorsun, hangi sandalyede oturduğunu biliyorsun, o evin nasıl bittiğini de. Dün gece bir çoban {hero'i} Diken Ormanı'nın üstündeki sırtta görmüş. Tek başına yürüyormuş, düzgün adımlarla, sanki nöbetin bittiğini kimse söylememiş. \"Bağırdım,\" diyor çoban. \"Bana seni sordu, eve sağ salim vardı mı diye.\"", c: [
    ["Tahtaya as", "Çivi eğri giriyor. {hero'e} o sırttan daha iyisini borçlusun. O zaman da borçluydun."],
    ["{hero'in} kim olduğunu konağa anlat", "Bir saat konuşuyorsun. Sonunda biri bir bardak doldurup boş yere koyuyor, kimse o bardaktan içmiyor.", "Doğru düzgün anlatamıyorsun. Yine oturuyorsun. İçinden tek bir şeyi anladılar: sen bunu daha önce de yapmışsın."]] },

  // ---- At your own door ----
  raid: { title: "Önce kapıyı çalıyorlar", text: "Günün ortası, ama ışık çekiliyor. Üç vuruş, eşit aralıklarla. Kimse cevap vermeyince sıra kepenklere geliyor. Yollarında başıboş kalan ne varsa yolun sonunu bulmuş. {hero} çoktan merdivende, bir elinde çizmesi, öbüründe silahı. \"Kaç kişiyiz?\" diyor {hero}. \"Evde kim var?\"", c: [
    ["Ayakta durabilen herkes kapıya", "Biri uzun masayı çeviriyor. Biri evdeki bütün lambaları yakıyor. Sonra sürgüyü kancalarından kendileri indiriyorlar. Beklemekten iyidir."],
    ["Para sandığını dışarı at, nefesini tut", "Saydıklarını duyuyorsun. Gittiklerini duyuyorsun. Yoldan geçenler günlerce bacana eskisinden biraz daha uzun bakıyor."],
    ["Ateşi gürleyene kadar besle", "İki kor atıyorsun, konak bembeyaz oluyor. Gölgesi olan hiçbir şey bunun karşısında duramaz. Bittiğinde avluda yere kavrulmuş izler var, hepsinin sırtı eve dönük."]] },
  raidAgain: { title: "Sürgü kancalarında değil", text: "Bu sefer kapıyı çalan yok. Sürgü duvara dayanmış, özenle. Kapı açık, içeri kar giriyor. Kimin yaptığını gören olmamış. En yakında {hero} duruyor, iki elini uzatıp boş olduklarını gösteriyor. \"Uyuyordum,\" diyor {hero}. Sonra avludaki fenerler sönüyor, birer birer, avlu kapısından eve doğru.", c: [
    ["Ayakta durabilen herkes kapıya", "Kim yaptı diye soran yok. Onun sırası sonra gelecek. Açık kapıdan tek sıra çıkıyorlar, çünkü artık tutulacak bir kapı yok."],
    ["Para sandığını at, ardından sürgüyü tak", "Sandık yere düşünce yarılıyor. Son paraya kadar topladıklarını duyuyorsun. Sonra sürgü kancalarına dönüyor. O gece iki kişi oturup sürgüyü bekliyor, bir üçüncü de o ikisini."],
    ["Ateşi gürleyene kadar besle", "Işık bir anda avluyu boydan boya geçiyor. Sabah, durduğu yerde ayak izleri var. Basamağa çok yaklaşmışlar."]] },
  firstGrave: { title: "Ters çevrilmiş bir bardak", text: "Marra {hero'in} bardağını raftan indiriyor. Yıkıyor, kuruluyor, ters çevirip yerine koyuyor. O rafta ters duran başka bardaklar da var. Toz girmesin diye sanıyordun.\n\n\"Bir şey söylemen lazım,\" diyor. \"Ne söylediğin pek fark etmez. Sonradan, bir şey söylendi diyebilmek istiyorlar.\"", c: [
    ["Adını söyle, {hero'in} burada ne yaptığını da", "Süslemeden söylüyorsun. Biri senin bilmediğin bir şey ekliyor. Bir başkası bir kere gülüyor, utanıyor. Sonra yapılacak iş var."],
    ["\"Kaç bardak oldu?\"", "\"Bu evde mi?\" diyor Marra. Rafa, olduğundan daha uzunmuş gibi bakıyor. \"Çok raf yıkadım ben,\" diyor. {hero} için ateşe bir odun daha atıyor, odun sabaha kadar yanıyor."]] },
  carriedHome: { title: "Biri seni taşımış", text: "Kendi basamağında uyanıyorsun, karanlıkta, palton çenene kadar iliklenmiş. Karda tek bir kişinin izi var, gelmiş ve gitmiş. Çıplak ayakla. İçeridekiler seni görmüş, biri sürgüyü kaldırıyor bile.\n\n\"Düştünüz,\" diyor bir ses, kulağının dibinde. \"Sizi orada yatarken bırakamadım. Üşürdünüz.\"", c: [
    ["\"Teşekkür ederim,\" diyorsun, kendini tutamadan", "\"Rica ederim,\" diyor. Sesi öyle memnun ki. Kapıya hiç bu kadar yakın durmamıştı."],
    ["İçeri gir, ellerini ateşe tut", "Gerekenden uzun tutuyorsun. Kadının kollarının değdiği yerler günlerce geçmiyor. Ayak izleri bir adım daha yaklaşmış, orada da kalıyorlar."]] },
  thirtyNinth: { title: "Otuz dokuzuncu evin halkı", text: "Günün son ışığında yoldan geliyorlar, üstlerinde gömlek, elleri boş. On dört kişiler. Birgit'i tanıyorsun, çorbayı o yapmıştı. Baltasıyla yaşlı Bertram'ı tanıyorsun. Lambalara bakan Tobias'ı da. Bir zamanlar bir ineklerini sattılar, bir gece yanlarında oturasın diye. Işığının bittiği yerde duruyorlar, yüzleri kapına dönük. Bekliyorlar, o gece seni bekledikleri gibi. \"{you},\" diyor Tobias, çok tatlı bir sesle. \"Biz yatmadık.\"", c: [
    ["Herkesle birlikte karşılarına çık", "Sürgüyü kendi ellerinle indiriyorsun. Ellerin bu işi biliyor gibi."],
    ["Seninkilere kim olduklarını söyle, sonra çık", "Düz bir dille söylüyorsun. Duyması zor bir şey, ama kimse gözünü kaçırmıyor. Dışarı arkandan değil, önünden çıkıyorlar."],
    ["Biliyorlar. Haftalar önce kahvaltıda söylemiştin", "Bir şey söylemen gerekmiyor. Biri paltonu omuzlarına bırakmış, bir başkası arkasından tutuyor. Kirel içinden sayıyor, on dörde kadar. \"Hepsi,\" diyor Kirel. \"Öyleyse biz de hepimiz.\""]] },
  whatYouDid: { title: "İki kişinin ayak izi", text: "Her şey bitince basamağa oturuyorsun. Marra bir üst basamağa oturuyor. \"Sen hatırlamıyorsun,\" diyor. \"Ben hatırlıyorum. Kapıyı çaldı, sordu, sen de birini düşündün. Paltonu giydin. Sürgüyü kaldırmıştın, o bacakla yarı yarıya karın içindeydin, gülümsüyordun.\" Yanık eline bakıyor. \"Ben cesur değilim. Bunu otuz sekiz kere seyrettim. Ateşten ne kaldıysa aldım, ellerine koydum, seni geri çevirdim.\"", c: [
    ["\"Neden ben?\"", "\"Yorulmuştum,\" diyor Marra. Bir süre sonra, \"Ön eşiği onarmıştın,\" diyor. \"Otuz dokuzuncuda. Kimse senden istememişti.\""],
    ["\"Onları orada otururken bıraktım.\"", "\"Evet,\" diyor Marra. \"Ben de. Her yıl.\" Zararı yok demiyor. Sen içeri girene kadar basamakta kalıyor."]] },

  // ---- The end of the night ----
  reckoning: { title: "Eşikte", text: "Karanlık artık kıpırdamıyor. Tam ortasında, kapının önünde, bir kadın karda diz çökmüş, üstünde eski biçim bir palto. İri biri değil. Saçında kül var. Avuçlarında çok uzun zaman önce sönmüş bir ateş tutuyor, onu rüzgârdan koruyor.\n\nBaşını kaldırıp sana bakıyor. \"Kusura bakmayın,\" diyor. \"Vakit çok geç. Onu gördünüz mü?\"", c: [
    ["Onu söndür", "Tek bir kor yetiyor. Kor inerken kadın ona merakla bakıyor, bir penceredeki ışık olabilirmiş gibi. Sonra yalnızca kar var. Bütün yol boyunca, karanlıkta, yıllardır yürüyen insanlar yere uzanıyor."],
    ["\"Eve döndü. Burada.\" Çakmaktaşını çak", "Kendi ateşini sönmeye bırakıyorsun. Konağın karanlığında bir kıvılcım, sonra küçük, sade bir ışık, hani pencereye bırakılanlardan. Kardaki kadın o ışıkta, kapıda duran Marra'yı görüyor. \"Eve geldim,\" diyor Wren. \"Ateş yoktu.\" Uzun süre ses çıkmıyor. \"Üşüdün mü?\" diyor annesi."],
    ["Paltonu al, aramasına yardım et", "\"Ah,\" diyor. \"Ne kadar iyisiniz.\" Eli beklediğin kadar soğuk değil. Arkanda biri adını bağırıyor, orada iyi bir ateş var, kapı kapalı. Onu bulacaksınız. İçine öyle doğuyor. Çok uzakta olamaz artık."]] },
};

export const story = {
  /** The opening, one page at a time. */
  /** Title, and what it says under it. Nothing is said over the first one. */
  chapter: [
    ["Son Ocak", ""],
    ["İkinci Bölüm: Soru", "Biri o ateşleri ocaklarından alıp götürdü. Defterde bir cevaba yer var."],
    ["Üçüncü Bölüm: Aynı El", "Gecelerin yarısı bitti. Kapıdaki ses artık seninkilerin adlarını söylüyor."],
    ["Dördüncü Bölüm: Uzun Gece", "Güneş öğle vakti tepelerin bir karış üstünde. Marra çentikleri yüksek sesle saymaya başladı."],
  ],
  begin: "Ateşi yak", skip: "Geç", next: "Devam", enter: "İçeri gir", dark: "Karanlıkta kalan, geri alınmayan: {names}.",
  now: "Şimdi", seen: "Bildiklerin", hint: "Marra'ya sor",
  goal: {
    light: "Konak karanlık. Elindeki koru ocağa koy.",
    hire: "Kapıda seninle duracak biri lazım. Tezgâhtaki yabancılarla konuş. İlkinin parasını Marra veriyor.",
    send: "Bataklıkta iş var. Tahtayı oku, elinde kim varsa yolla.",
    end: "Yola çıktılar. Günü bitir, gece geldiğinde burada ol.",
    coming: { grukthak: "Bazı geceler bataklıktan davul sesi geliyor. {n} gün sonra oradan bir şey çıkacak.", redLedger: "Kral Yolu'nda atlılar görülmüş, bacaları sayıyorlarmış. {n} gün sonra buradalar.", barrowKing: "Höyüklerin altında bir çan var, sesi gittikçe yükseliyor. Bu gidişle {n} gün.", whisper: "" },
    party: "Dört kişilik ekip eve daha sık döner. Tezgâhta hâlâ insan var.",
    boss: { grukthak: "Gruk'thak otuz yedinci evi in yapmış. Bataklık düşmeden onu bitir.", redLedger: "Kral Yolu Kızıl Defter'in elinde, sönmüş evlerin son sayfaları da.", barrowKing: "Höyüğün altında çan çalıyor. Höyük Kralı'nın misafirleri var." },
    truth: "Fısıltı Kuyusu'nun altında bir daha hiç yakılmamış bir ev var. Git bak, onu hâlâ kim bekliyor.",
    captain: "Senden önceki bekçi hâlâ Diken Ormanı'nda yürüyor. Buna bir son ver.",
    main: "En uzun geceye kadar ateşi yanık tut. Otuz dokuz ocağı kimin söndürdüğünü bul.",
    last: "Onları dinlendir. Yaralarını sar. Şimdi yola çıkan, vaktinde dönemez.",
  },
  /** The page at the back of the book. */
  question: {
    title: "Otuz dokuz ocağı kim söndürdü?", empty: "Henüz bir şey yazılmamış.", answer: "Bir cevap yaz", yours: "Yazdığın:", ask: "Yazdığını kapıdaki kadın da okuyor. Yanlış cevap sana bir geceden fazlasına mal olmaz. Doğrusu, sırası geldiğinde onu bir an durdurabilir.", wait: "Mürekkep daha kurumadı. Sabaha okumuş olur.", left: "Öğrenilecek {n} şey daha var.", early: "Bir şey yazacak kadar bilmiyorsun daha. Hele o okurken. Önce {n} şey daha.",
    options: { beasts: "Canavarlar bastı", greed: "Biri onları aç bıraktı", dead: "Ölüler dışarı çağırdı", cold: "Soğuk söndürdü", her: "Kapıdaki kadın", keepers: "Kendi bekçileri" },
    clue: {
      knock: "Kapıya üç kere vuruyor. Bir kadın sesi, tek bir şey soruyor: onu gördünüz mü?",
      ash: "Demirci: sönen ateş kül bırakır. Kül yokmuş. Biri ateşi ocaktan almış.",
      log: "Gözcü, otuz dokuzuncudan küçük bir ışığın çıktığını görmüş, alçakta. İki kişi, el ele.",
      captain: "Kapıdaki kadınla gidenin yüzü de kalıyor, adı da. Artık üşümüyor.",
      den: "Otuz yedinci, goblinlerden önce de açıkmış, soğukmuş. Sürgüsü iç taraftaymış, sağlammış.",
      birds: "Pencere önünde küçük tahta kuşlar. Boş evlerden çıkıyorlar.",
      debts: "Sönen evler borcunu ödemiş. Onları aç bırakan olmamış.",
      hand: "Dokuz evin son sayfası aynı elden. Marra'nın elinden.",
      hill: "Höyüğün altında otuz sekiz hane. Aralarında tek bir bekçi yok. \"El ele çıktılar.\"",
      door: "Sürgüyü kaldırmışım. Marra beni geri çevirmiş.",
      house: "Wren eve dönmüş. Ateş yokmuş, evde kimse yokmuş.",
    },
  },
  /** Said into the dark while the day turns. */
  murmur: {
    any: ["Vakit çok geç, dışarıda kalınmaz.", "Işığınızı gördüm.", "Otuz dokuz kapı çaldım.", "Size yalnızca bir şey sormak istiyorum.", "Hepsi içeride mi? Saydınız mı?", "Benim penceremde de ışık vardı.", "Kapıyı çok iyi sürgülüyorsunuz. Hepsi öyle yapardı.", "Buyur edilmeden içeri girmem."],
    dead: ["{dead} artık üşümüyor.", "{dead} bana sizi sordu, yemek yemiş mi diye.", "Bugün {dead'in} adını hiç anmadınız."],
    unpaid: ["Paralarını veremediniz. Ben kimseden para istemedim.", "Yevmiyeyi pek yüzünüze vurmuyorlar. Ne kadar inceler."],
    corrupt: ["{hero} ne güzel dinliyor.", "{hero} yine kapıdaydı. Git yat, dedim."],
    wounded: ["{hero'in} canı yanıyor. Buradan duyuyorum.", "Burada, dışarıda acımıyor. {hero'e} söyleyin."],
    away: ["Bu gece sizinkilerden yolda olanlar var. Yanlarındayım.", "Sizinkilerle biraz yürüdüm. Dönüp bakmadılar."],
    late: ["Az kaldı.", "Sizin eviniz için içimde öyle iyi bir his var ki.", "Yorgun görünüyorsunuz. Geldiğimde sizi çok tutmam.", "Son gece herkes hep öyle iyi ki."],
    steps: ["Döşemeniz sıcakmış.", "Kapının hemen içindeyim. Fark etmezsiniz bile.", "Buradan ateşi neredeyse görebiliyorum."],
    child: ["Kızınızın adı neydi? Bana hiç söylemediniz.", "Sizinki altı yaşındaydı. Anlatmıştınız, hatırlıyorum."],
    brother: ["Dışarıdayken kardeşinizi de arıyorum.", "Elinde sizin eldivenleriniz vardı. Bana siz anlattınız."],
    pupil: ["Ona hazırsın demişsiniz. Bana siz söylediniz.", "Dışarı çıktığımda sizinkine de bakınıyorum. Yetiştirdiğiniz kıza."],
    mother: ["Annenize bahardan önce dönerim demiştiniz.", "Yatağınızı hazır tutmuştur. Biz öyle yaparız."],
    truth: ["Evime girmişsiniz.", "Derli toplu muydu? Öyle aceleyle çıktım ki.", "Küçük bir yatak vardı. Küçük bir yatak gördünüz mü?"],
  },
  /** Who they are, and what they say when you meet. */
  boss: {
    grukthak: ["Kemikyiyen Gruk'thak", "Otuz yedinci evde uyuyor", "\"Açık buldum. Soğuk buldum. Benim artık.\""],
    redLedger: ["Kızıl Defter", "Her evin son sayfası onda", "\"Ölüden tek metelik almadım. Otur. Hesaba birlikte bakalım.\""],
    barrowKing: ["Höyük Kralı", "Onlara oturacak yer verdi", "\"Alçak sesle konuşun. Daha yeni yerleştiler.\""],
    warden: ["Son Bekçi", "Evinden el ele çıktı", "\"Onu yakamazsın. O kadın görür, sanır ki...\""],
    whisper: ["Fısıltı", "Otuz dokuz kapı", "\"Kusura bakmayın, vakit çok geç.\""],
  },
  /** One line for each time a boss changes the fight. */
  phase: {
    grukthak: ["\"Daha çok! Uyanın, daha çok!\"", "\"BENİM ARTIK.\""],
    redLedger: ["\"O zaman faizini de ekleriz.\"", "\"Defterde sen de varsın. Defterde herkes var.\""],
    barrowKing: ["\"Kalkın. Misafirimiz var.\"", "\"Bırakın uyusunlar. BIRAKIN UYUSUNLAR.\""],
    warden: ["\"Bir saatliğine çıkmıştım.\""],
    whisper: ["\"Sizin yanınızda mı?\"", "\"Biri onu görmüş olmalı.\"", "\"Çok üşümüştür.\""],
    hollow: ["\"...sen misin?\""],
  },
  rally: "Kapı açılıyor. Herkes dışarı çıkıyor.", rallyOld: "Kapı açılıyor. Alev Taşıyanlar dışarı çıkıyor.",
  end: {
    burn: ["Sabah", "Gri bir sabah, geç gelmiş, kimse ömründe bu kadar güzel bir şey görmemiş. Ateş hâlâ yanıyor. Bütün gün yoldan ona bakmaya insanlar geliyor. O kapıları çalan kimdi, bilen çıkmıyor."],
    name: ["Wren", "Sabah ocağın başına iki sandalye çekilmiş, ikisi de boş. Kapının önündeki kar ayak izi dolu. Her yandan geliyorlar, hepsi eve varıyor. O gece yolun ta aşağısında biri penceresine ışık koyuyor. Sonra biri daha."],
    dark: ["El ele", "Ocağı sensiz beklediler. Orada hâlâ yanıyor. En uzun gece ev halkı yatmıyor. Sürgüyü kancalarında bırakıyorlar, pencereye bir ışık koyuyorlar, bir çocuğun görebileceği kadar alçağa. Bazen avluda iki kişinin ayak izi oluyor."],
  },
  epilogue: "Onlara ne oldu", marra: "Marra",
  steward: "Eve o bakıyor",
  fate: {
    you: {
      burn: "Hâlâ her gece kepenkleri dolaşıyor, bir avucunu kapıya dayıyor. Kapı soğuk, ama tahta ne kadar soğuk olursa o kadar.",
      dark: "Biraz önden yürüyor, ışığı tutuyor. Her evde soruyorlar. Hep aynı şeyi soruyorlar, hep de teşekkür ediyorlar.",
      name: "Kırkıncı evin bekçisi. Eşik onarıldı. Pencerede bütün gece bir ışık yanıyor, yolun her yerinden görünüyor.",
      lost: "Sabah evde yoktu. Sürgü içeriden kaldırılmıştı.",
      ruin: "Anahtarları kancasına astı, kapıyı çekti, iki avucunda tek bir korla yoluna gitti.",
    },
    lived: "O kış kaldı, ertesi kış da. Asıl adını kimse öğrenemedi.",
    died: "Yol kenarında bir taşı var, taşın üstünde bir fener. O feneri yakmak birinin işi.",
    left: [
      "Ötekilerden bir gece fazla kaldı, yerleri süpürdü.",
      "Bir şey almadı. Bardağını yıkadı, tezgâha ters çevirip bıraktı.",
      "Güneye gitti. Bir kere yazdı, ateş hâlâ yanıyor mu diye sordu.",
      "Yolun dönemecinde durdu, dönüp dumana baktı, duman bitene kadar.",
      "Dokuz gecelik alacağı vardı. Giderken kimseye sözünü etmedi.",
      "En uzun gece görüldü. Ters yöne gidiyordu, elinde bir lamba.",
    ],
    walks: "Bir kere daha görüldü, çok uzaktan. Ötekilerle birlikte kuzeye yürüyordu.",
    marra: {
      burn: "Hesapları tuttu. Baharda küçük bir tahta kuş yontup pencerenin önüne koydu, yüzü dışarı. Kimin için olduğunu hiç söylemedi, bir daha da yontmadı.",
      name: "Defteri kapalı buldular. İçinde otuz dokuz ad vardı, en sonda da onunki, çocuk yazısıyla: Wren. Ateşin yanındaki sandalye hâlâ sıcaktı.",
      dark: "Anahtarlar artık onda. Her akşam aynı saatte yolun yukarısına bakıyor, iki kişiyi bekler gibi.",
      gone: "Ne yana gittiğini gören olmadı. Bıçağı masanın üstündeydi, yanında da küçük bir tahta kuş, bitmesine az kalmış.",
    },
  },
};
