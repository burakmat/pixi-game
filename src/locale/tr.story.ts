import type { events } from "./en.events";

/** The main story in Turkish. Read docs/story.md and docs/turkish.md before changing a word: some of these lines are clues. */
type Scene = (typeof events)[string];

export const storyEvents: Record<string, Scene> = {
  // ---- One: the guild ----
  pastTheDoor: { title: "Kapının önünden geçenler", text: "Evde ayakta bir sen kaldın. Dışarıda yağmura benzer bir ses var, ama yağmur yağmıyor. Ayak sesi bu. Yoldan geyikler geçiyor, bacaklarının arasında tavşanlar, arkalarında üç kurt. Uzansalar ısıracaklar, başlarını bile çevirmiyorlar. Hepsi Vadi'den aşağı iniyor. Bütün gece, aynı hızla, bahçe kapının ve penceredeki ışığın önünden geçip gidiyorlar.\n\nBunu daha önce bir kere görmüştün.", c: [
    ["Kirel'i uyandır", "Ses seyrelene kadar pencerede yanında duruyor. \"O öldü,\" diyor. \"Biz öldürdük.\" Sonra soruyor: \"Peki neyden kaçıyorlar?\" Bunu tam sen ona soracaktın."],
    ["Kapıyı sürgüle, bırak uyusunlar", "Sabaha karşı yaşlı bir kurt basamakta duruyor, bir köpek gibi kapına yaslanıp yatıyor. Hava aydınlanınca kalkıyor, sana bakıyor, ötekilerin peşinden gidiyor."]] },
  branethComes: { title: "Kapalı odalar", text: "Hanın üst katında beş oda var, Aeris anahtarları bulmuş. Yataklar yapılı. Dört yıldır kimse yatmamış. O zamandan beri kimsenin Vadi'de işi yok, oradan inecek kimse de kalmadı.\n\nÖğleyin bahçe kapısında bir keçi beliriyor, arkasında da bağıran Braneth. \"Kirel yazdı! Sanki soyuluyormuş gibi yazıyor!\" Şişmanlamış. Seni bacağınla birlikte yerden kaldırıyor, sonra epey dikkatle geri bırakıyor. Aeris'in iki elini tutuyor. Gerektiğinden biraz uzun tutuyor, başparmağı bileğinde, sonra bırakıyor. \"Söyleyin bakalım,\" diyor. \"Kim kanıyor? Her zaman kanayan biri vardır.\"", c: [
    ["\"Şişmanlamışsın.\"", "\"İyileştim,\" diyor Braneth. Sol kaburgalarını tutuyor. Baktığını görünce, \"Yemekten,\" diyor."],
    ["Şilteleri aşağı taşı", "Herkese bakıyor, bakarken de türkü söylüyor. Bacağına kendisi sormuyor, sen söyleyince bakıyor. Uzun uzun bakıyor. Sonra sargıyı geri sarıp akşama ne yemek olduğunu soruyor."]] },
  mavrenComes: { title: "Bir çatıya karşılık", text: "Avluda bir araba var, Mavren çoktan eve kaç para verdiğini soruyor. Bir zamanlar yüklerinizi o taşırdı, o gece de atları o tutmuştu. Parasını peşin almıştı. \"İşe geri dönmüşsün diye duydum,\" diyor. \"Mal getirdim. Bir de onu getirdim.\"\n\nArabanın arkasında bir adam var. Kızağında örs, ama at yok. Vadi'de demirhanesi varmış. \"Para istemiyorum,\" diyor. \"Bir duvar istiyorum, öbür yanında insan olsun.\" Örsün üstünde demir ayaklı, üç fitilli bir fener duruyor. \"Bu seninkilerle gider,\" diyor demirci. \"Onlara ulaşamayan buna saldırır. Benimkilerde öyle oldu.\" Aeris onlara sıcak bir şey getiriyor. Mavren bardağı alıp teşekkür ediyor. Sonra, eskiden atları saydığı gibi, avludakileri içinden sayıyor. Beklediğinden bir fazla çıkmış gibi duruyor.", c: [
    ["Arabalığı demirciye ver", "Akşama doğru çekiç sesi başlıyor. Bu evin yoldan duyulan ilk sesi."],
    ["\"Ne sayıyorsun?\"", "\"Mal,\" diyor Mavren. Arabalık için kırk altını peşin veriyor. Bu ona o kadar yakışmıyor ki paraları tek tek yokluyorsun."]] },
  darkHand: { title: "Ateşteki el", text: "İçerisi aydınlandığı için uyanıyorsun. {hero} karanlıkta ocağın başında oturuyor, bir kolunu dirseğine kadar ateşe sokmuş, eline bakıyor. El bileğe kadar kara. Yanmıyor. \"Acımıyor,\" diyor {hero}. \"Bir tek orası acımıyor zaten.\"\n\nBraneth geceliğiyle kapıda duruyor, adını o söylüyor. Karanlık. O kıştan beri ortalıkta, nereden geldiğini bilen yok. Önce güç veriyor. Sonra yoruyor. Seni bitirdiğinde bir sabah yine kendi yüzünle kalkıyorsun, ama içeride kimse olmuyor.", c: [
    ["\"Bunu içlerinden nasıl çıkarırız?\"", "\"Şunlardan biriyle.\" Korları gösteriyor. \"Tene yakın tutacaksın. Köpek sahibine döner gibi ona dönüyor.\" Lafı bitince kaşlarını çatıp ateşe bakıyor, sanki cümleyi başkası söylemiş gibi."],
    ["Şapeli aç", "İçinde on iki lambalı bir dolap var, on üçüncü için de bir raf. Önündeki döşemeyi dizler oymuş. \"Bazılarına, gidip de görünmeyecekleri bir yer lazım olacak,\" diyor Braneth."]] },
  theLine: { title: "Karda bir çizgi", text: "Gün ağarmadan avluda bağırış var. Kirel küreğinin ucuyla kara bir çizgi çekmiş, hepsini boyunca dizmiş. Ağırların ayak ucu çizgide, ötekiler bir adım arkada. \"Öndeysen duvarsın,\" diyor. \"Arkadaysan, duvar senin için duruyor. Hangisi olduğunu bilmiyorsan ölüsün.\" Göstermek için birini sağlam eliyle itip deviriyor.\n\n\"Birinin gücü bittiyse onu orada öyle bırakmayacaksın. Adını söyleyeceksin, bir daha diyeceksin. İçinde vardır. Hiçbiri var sanmaz.\" Karda yatana bakıyor. \"Sen de,\" diyor Kirel. \"Kal...\" Susuyor. Avlunun öte yanından sana, pencereye bakıyor, epey uzun. Sonra elini uzatıp yatanı çekiyor, sözün gerisini getirmiyor.", c: [
    ["Çık, sen de çizgide dur", "Bacak nasıl da hatırlıyor. Öğlene kalmadan çok ayaklı tek bir hayvan gibi yürüyorlar. Artık dövüşte bağırabileceğin bir şey de var, gücü bitmiş birinden bir darbe daha çıkaran."],
    ["\"Kal ne?\"", "\"Hiç,\" diyor Kirel. \"Kötü alışkanlık. İnsanlara öyle bağırırız.\" Çizginin üstünden kürekle bir daha geçiyor, oysa yeterince belli. O akşam herkes birlikte yemek yiyor, kolunu kaldırabilen yok."]] },
  theStair: { title: "Rafların arkası", text: "Mahzendeki rafların yeri değişmiş, ben yaptım diyen yok. Arkalarında bir merdiven var, bir mahzenin ineceğinden daha derine iniyor. Aşağıdan gelen hava pis değil. Kar kokuyor.\n\n\"Yolun dönemecinden duydum onu,\" diyor arkanda bildiğin bir ses. Solira'nın iki omzu da kar içinde. Bir süredir orada duruyor olmalı. Yedi yüz elli yaşında, ilk yüz yılını iyi hatırlıyor. \"Bu yoldaki her hanın altında bir tane vardır,\" diyor. \"Saklayamadıklarını, yakamadıklarını oraya indirirlerdi. Gelsem iyi olur dedim. Hâlâ kış mı?\" Aeris ıslak pelerinini alıyor. Solira bir an ona bakıyor, kibarca, unuttuğun bir kelimeye bakar gibi.", c: [
    ["\"Aeris'i tanıyorsun.\"", "\"Evet,\" diyor Solira. \"Tabii tanıyorum.\" Yine merdivene dönüyor. \"İnsan bazı şeyleri yazmalı,\" diyor."],
    ["Önüne kapı yaptır", "Demirci bir kapı yapıyor, kilidi de sağlam. Sabah kapı açık duruyor. \"Yalnız bu taraftan açılır,\" diyor demirci. Bundan çok emin."]] },
  oldWage: { title: "Bir ad fazla", text: "Kirel her geceki gibi yevmiyeleri yüksek sesle okuyor, ad ad. Listenin ortasında \"{before},\" diyor ve birinin masaya gelmesini bekliyor. Kimse gelmiyor. Burada {before} diye biri yok. Vardı, başka bir evde. O evi Kirel'e hiç anlatmadın.\n\nBir süre sayfaya bakıyor. Yazı kendi yazısı. \"Bu kim, bilmiyorum,\" diyor.", c: [
    ["Paraları al, ateşin yanına bırak", "Sabah para yok, ateş de olması gerekenden iyi yanmış. Aldım diyen çıkmıyor. Zaten çıkar diye düşünmemiştin."],
    ["\"Ben biliyorum.\"", "{before'in} nasıl biri olduğunu anlatıyorsun. Bir tabak yemeği bitirene kadar sürüyor. Nerede, ne zaman diye soran yok. Kirel de adın üstünü çizmiyor."]] },
  towerLog: { title: "Gözcünün yazdığı", text: "Evin tepesinde dört yanı pencere bir oda var, bir kayıt defteri, bir de son gözcünün paltosu. Yazısı güzelmiş. Hep hava, hep posta arabası. Sondan dokuz gün önce şunu yazmış: bugün öğle olmadı. Buluttandır. Son sayfa dört kış öncesinden.\n\n\"Vadi'de bir ışık, beyaz, ay kadar. Bir nefes durdu. Sonra bir ikincisi, daha küçük, bu sönmedi. Yürüdü. Gece yarısından beri yoldan aşağı iniyor, ağır ağır, topallar gibi. Az önce aşağıdan geçti. Kızakta bir adam, çeken birkaç kişi. Kimsenin elinde lamba yoktu.\" Ondan sonrası boş.", c: [
    ["Kuleye yine gözcü çıkar", "Yukarıda biri olunca yollar kısalmış gibi geliyor. İlk gece aşağı seslenip odanda neden bu kadar ışık olduğunu soruyorlar. Sen hiçbir şey yakmamıştın."],
    ["Gidip ocağa bak", "İçinde odun yok. İlk akşamdan beri yok. Herkes, başkası bakıyordur diye düşünmüş."]] },
  atHome: { title: "Dışarı hiç çıkmayan biri", text: "\"Sana bir şey göstereceğim,\" diyor Braneth, mutfağın kapısını kapatıyor. {hero'in} elini tutmuş. Tırnakların dibi kara. \"Höyüklerden böyle dönüyorlar. Onu anlarım. Yıkarım, söverim, geçer.\" Eli çeviriyor. \"{hero} bu ay evden çıkmadı. Bu nereden geldi?\"\n\n{hero} evin iyi olduğunu söylüyor. Sıcak olduğunu. Kim uyuyamazsa Aeris'in gelip yanında oturduğunu, günün en güzel vaktinin de o olduğunu. Meyhanede Aeris bir şeye gülüyor. Braneth önce kapıya bakıyor, sonra yere.", c: [
    ["\"Çıkar, sonrasına bakarız.\"", "Çıkıyor. Unun arkasına, duvara, küçücük bir tarih yazıyor. Bir hafta sonra altında bir tarih daha var, yanında başka bir ad."],
    ["\"Eski ev. Duvarlara sinmiştir.\"", "\"Evet,\" diyor Braneth, fazla çabuk. \"Evet. Duvarlara.\" {hero} ikinize de teşekkür edip sıcağa dönüyor."]] },
  aerisSong: { title: "Bulamadığı kıta", text: "Biri türküyü istiyor. Sen olmaz diyorsun, Aeris neden olmasın diyor, lavtayı indiriyor. Evde hiç söylememişti. Güzel söylüyor. Köprü var içinde, dördünüz varsınız, hiçbir kılıcın kesmediği canavar var. Millet masalara vurarak tempo tutuyor.\n\nSonra duruyor. Eli bir iki ölçü daha tek başına çalıyor. \"Bir kıta daha var,\" diyor. \"Var, değil mi? Şey üstüneydi...\" Notayı deniyor. Yanındakini deniyor. Ateşin başında biri mırıldanıyor, tam oraya uyacak bir şey. Herkes dönüp ona bakınca anlıyorlar ki kendisi de farkında değil. \"Bu sabah aklımdaydı,\" diyor Aeris.", c: [
    ["Alkışla, herkes alkışlayana kadar", "Eğilip selam veriyor. Yüzü bembeyaz. Gece uyanıyorsun, yatağın kenarında sırtı sana dönük oturuyor, notayı deniyor."],
    ["Lavtayı elinden al, elini tut", "Eli sıcak. Sonradan aklına takılıyor. Dışarısı ayaz, kuyudan eldivensiz geldi, eli de her zamanki kadar sıcak. Tam o kadar."]] },
  kirelGone: { title: "Kürek", text: "Aeris sofrayı kuruyor. \"Kirel gelmeyecek,\" diyor. \"Çıktı. Küreği de almış.\" Kar başladı der gibi söylüyor. \"Gece kar yağdı mı yapar. Bir kere sordum, bir şey mi gömüyorsun diye. Gömülü kalsın diye bakıyorum, dedi.\"\n\nTabağını önüne koyuyor, kendininkini karşına. Seni güldürmek için havuçlarla bir şey yapmış, görüyorsun. Epey sonra, sen bitirmişsin, başka şeylerden konuşuyorsunuz, bir şey daha görüyorsun. Onunki hâlâ dolu.", c: [
    ["\"Yemiyorsun.\"", "\"Mutfakta atıştırdım,\" diyor Aeris. Onu en son ne zaman yerken gördüğünü düşünüyorsun. Zor bir soru değil. Yalnız, cevabı yok gibi."],
    ["Yola bak", "Tarlayı geçip ormana giden tek sıra iz var. Dikkatli bir adamın izleri. Yirmi adımda bir durmuş, tam dönmüş, arkasında kimse var mı diye bakmış."]] },
  whoFollows: { title: "Arkasındaki", text: "Kar yağdı, durdu. Gün ağarırken avludasın, tarladan Diken Ormanı'na iki sıra iz gidiyor. Biri Kirel'in, gitmiş, dönmüş. Öbürü yanında, birkaç adım geriden gidiyor, dönmüyor. Bir ayağı sağlam basıyor, bir ayağı sürüyor.\n\nBütün gece yataktaydın. Aeris öyle diyor. Yalağın kenarına oturup çizmeni çıkarıyorsun. Çorap ıslak. İçinde çam iğnesi var. Bacak sıcak. Elini kara yerin üstüne koyunca içeride bir şey atıyor, ama yüreğinle aynı anda atmıyor.", c: [
    ["İki izi de takip et", "Ağaçların altında bir yere giriyorlar, kar dalla süpürülmüş. Görünürde bir şey yok. Uzun süre orada duruyorsun. İçeri girdiğinde Kirel çizmelerine bakıyor, bir şey söylemiyor."],
    ["Kendi izlerini süpür", "Bir dalla, geri geri yürüyerek süpürüyorsun. Eve varmak üzereyken fark ediyorsun: nasıl yapılacağını biliyorsun, çünkü daha önce de yaptın."]] },

  // ---- What the months bring, afterwards ----
  shamanFire: { title: "Neyden kaçıyordu", text: "Vadi'den iki yüz kişiyle inmişti, bataklığa otuzu varabildi. Kalanlar dövüşerek ölmemiş. Seninkiler, duvarı yanlış tarafa örmüş diyor. İyi bir duvarmış, kazıklı, ama yüzü kuzeye bakıyormuş, soyduğu bütün çiftliklere sırtı dönük. \"Sizden değil,\" demiş çamurun içinde, sırtüstü. \"Sizden mi sandınız? O ölmüştü! Öldü diye türküsünü söylediler!\" Sonra omuzlarının üstünden bir şeye bakmış. Orada bir şey yokmuş. Son nefesinde de hâlâ oraya bakıyormuş.", c: [
    ["Yaptığını yak, duvarı bırak", "Duvarı yıkmak uzun sürerdi. Kimse istemiyor zaten, nedenini de söylemiyor."],
    ["Yığdıklarını al", "Çoğu kaşık. Çiftlik kaşıkları, takım takım, üstlerinde adlar. Birini bile satmamış. Sanki misafir gelecekmiş gibi dizmiş."]] },
  ledgerBook: { title: "Kararanların fiyatı", text: "Defteri bileğine zincirlemişti, onunla övünürdü. Sen borç defteri sanmıştın. İlk yarısı borç. İkinci yarısında her satırda bir ad var, bir yaş, sonra bir kelime: el. Dirsek. Omuz. Göz. İçinde karanlık olanları satın alıyormuş, ne kadar ilerlemişse o kadar çok ödüyormuş. Dörder dörder, perdeleri kapalı arabalarla gönderiyormuş.\n\nBirine satıyormuş. O sütunda ad yok, hep aynı küçük çizim var: bir liste, tepesinde bir taç.", c: [
    ["Adları Kral Yolu'nda oku", "Akşama doğru fenerlerle insanlar geliyor, boş sandığın çiftliklerden. Elleri yenlerinde pencerenin altında duruyorlar. Tek istedikleri, kendi yakınlarının adı geçiyor mu, duymak."],
    ["Ona borçlu olanlardan topla", "Epey para ediyor. Oswald'a çizimi soruyorsun, çok sık rastlanan bir çizim olduğunu söylüyor. Pastasını yarım bırakıyor."]] },
  kingsCrown: { title: "Kimse uyuyamıyor", text: "Tepenin altındaki salon dolu. Kendi mezarlarının üstünde oturuyorlar, elleri kucaklarında: askerler, ebeler, köpekli bir adam. Hiçbiri seninkilere dokunmamış. Yalnız saatin kaç olduğunu sormuşlar.\n\n\"Demek sizsiniz,\" demiş kral, tacı çıkınca, yumuşak bir sesle. \"Onu bizim yerimize tutan biri vardı. Son anda neyden korktuysak onu. Islak palto gibi kapıda ona bırakır, uyurduk. Dört kış önce uyandım, hepsi yine üstümdeydi. Hepimiz öyle uyandık.\" Elini başına götürmüş, sanki başı ağırmış gibi. \"Ne işe yaradığını sormalıydınız,\" demiş kral.", c: [
    ["Gün ışıyana kadar yanlarında otur", "Birer birer başlarını kollarına koyuyorlar. Braneth bunun uyku olmadığını söylüyor. Ama en azından rüzgâr almıyorlar."],
    ["Kralın işine yaramayanı al", "Güzel iş, çok da eski. Seninkiler sıraların arasından geçirip çıkarıyor. Ölülerden birkaçı, zahmet olmazsa kapıyı kapatmalarını istiyor."]] },
  theGrave: { title: "Tek kelime", text: "\"Hadi gel,\" diyor Kirel. \"Oraya gittin zaten. Hatırlamıyorsun, o kadar.\" Uzak değil. Büyük bir çam var, dalla süpürülmüş kar, bir de taş. Yazıyı keskiyle değil, bıçakla oymuşlar.\n\nAERIS.\n\n\"O gece peşimizden gelmiş,\" diyor. \"İki gün yürümüş. Orada, karanlıkta, yerdeydi. Kılıcını almaya dönünce buldum. Tek kesik vardı. Ben kesikten anlarım.\" Sağlam eliyle kötü kolunu tutuyor. \"Gömdüm onu. Sana söyleyeyim diye yola indim, orada duruyordu, mavi elbisesiyle, senin koluna girmiş.\" Kar başlıyor. \"Dört yıldır bunu söylemeye çalışıyorum,\" diyor Kirel. \"Sensiz yapamam dedim. Ne demek istediğimi anladın sandım.\"", c: [
    ["\"O zaman evimdeki kim?\"", "\"Çoraplarımı yamıyor,\" diyor Kirel. \"Kolumu soruyor. Bir kötülüğünü görmedim.\" Taşa bakıyor. \"Ona bir kere bile sırtımı dönmedim,\" diyor."],
    ["Diz çök", "Dizlerin yerdeki iki çukura oturuyor, tam sana göre. Eski çukurlar, içlerine çam iğnesi dolmuş. Ortalık çok sessiz. Kendi sesini hatırlıyorsun, ne kadar yüksek çıktığını."],
    ["\"O kesiği kim attı?\"", "Cevabı fazla gecikiyor. \"O şey,\" diyor Kirel. \"Karanlıktaki. Herkese öyle söylüyorum.\" Sonra küreği alıyor, eve kadar önünden yürüyor ki yüzünü görmeyesin."]] },

  // ---- Two: the flame ----
  atTheDoor: { title: "Kendi kapında", text: "Uyumamış, seni beklemiş. Bir lamba, mavi elbisesi, bir tabağın altında yemeğin. \"Sırılsıklamsın,\" diyor Aeris. Diz çöküp çizmenin bağını çözüyor, bacağın yüzünden, dört yıldır her gece yaptığı gibi. Saçında bir beyaz tel var. Onda olabileceğini bilmiyordun.\n\n\"Ormandan döndüğünden beri bir hâlin var,\" diyor. \"Ne dedi sana?\" Ormanda üstünde adı yazan bir taş duruyor. Başını kaldırmış, sana bakıyor. Bu o. Baştan aşağı o.", c: [
    ["Anlat", "Hepsini söylüyorsun. Bağ parmaklarında, öyle kalıyor. \"Yok,\" diyor bir süre sonra, sanki biri bir şey ikram etmiş gibi. \"Üşüyordum. Çok üşüdüğümü hatırlıyorum, sonra sen adımı söyledin.\" Sabah ekmek var, dilimleri dümdüz kesmiş. \"Bilmek istiyorum,\" diyor. \"Ne çıkarsa çıksın. Benden önce öğrenmeyeceksin.\""],
    ["\"Hiç. Kar yağıyor işte.\"", "\"Gel yat o zaman,\" diyor Aeris. Uzanıp nefesini dinliyorsun. Sen dinlediğinde nefes alıyor. Bunu nereden bildiğini bilmiyorsun."]] },
  oneTable: { title: "Herkes neyi sakladı", text: "Kirel onlara, artık biliyor, demiş. Hepsi aynı masada, kapı kapalı, Aeris kuyuda. Kimse bardakları doldurmamış.\n\n\"O sabah yolda elini tuttum,\" diyor Braneth. \"Nabza bakarım hep. Alışkanlık.\" Başparmağına bakıyor. \"Soğuktandır dedim kendime.\" Mavren atları tutuyordu. \"Beşinizi girerken saydım,\" diyor. \"Beşinizi çıkarken saydım. Biri de hâlâ içerideydi. O hesap hiç tutmadı. Kılıcını da ben sildim, hep ben silerdim. Hani o şeylerden kan akmazdı, öyle demiştin.\"\n\n\"Mavren,\" diyor Kirel.\n\nSolira'nın gözleri kapalı. \"Elle değil, tek kelimeyle yapılan bir iş vardır,\" diyor. \"Hiçbir insan yapamadı diye okumuştum. Aeris'in üstünde gördüm onu, camda kırağı görür gibi. Eve gittim, unutmak için uğraştım.\" Artık kapıya bakmıyorlar. Sana bakıyorlar.", c: [
    ["Eski sancağı masaya koy", "Braneth'in çantasındaymış, sargıların altında. Dört el, bir meşale. Kimse iyi fikir demiyor. Kururken herkes bir ucundan tutuyor. Aeris suyla girince ona da yer açıyorlar."],
    ["\"Ona ne dedim?\"", "\"Sözleri duymadık,\" diyor Kirel. \"Dışarıdaydık. Bütün lambalar söndü, ağaçların üstündeki bütün kar düştü.\" Arkanda ocaktan iki kor sıçrıyor, tahtanın üstünde duruyor. Tahtada iz bırakmıyorlar."]] },
  thirteenthLamp: { title: "Yağ isteyen lamba", text: "Aziz Orrin'in altında on üç lamba var, her ayın tanrısına bir tane, yanlarına tarikattan başka kimse inemez. On ikisine hiç yağ konmamış. Yanıyorlar, çünkü yanıyorlar. Yaşlı bir birader sırayı seninle yürüyor, kolunu ağzına kapamış, gösteriyor. On üçüncü de ötekiler gibi, yalnız isten kararmış. Altında yağ küpleri var, bir de nöbetçinin hasırı. Öteki on ikisi kısık yanıyor, alevleri hep bir yana yatmış. Sıranın sonuna varınca dönüp bakıyorsun, bu sefer öbür yana yatmışlar.\n\n\"Dört kış oldu,\" diyor. \"Gece söndü, kimse görmeden biz yaktık. Halka duanız duyuluyor dedik. Öteki on iki ay duyuluyor.\" Fenerci önce yağla başlamış. Sonra biri ona, içinde karanlık olanların daha uzun yandığını söylemiş.", c: [
    ["Bir şey söyleme. Korlarından birini ver", "Kor kâsenin içinde bembeyaz doğruluyor, altında yağ yok. Yaşlı adam taşın üstüne diz çöküyor. Işıktandır, diyor. Dört yıldır bu ışığı görmemiş."],
    ["İnsanlara anlat", "Akşama kadar bütün Harl duyuyor. Kimi inanmıyor. Kalanlar eve gidip kendi mumlarının başında oturuyor, kimin için olduğunu da söylemiyor."]] },
  shortDays: { title: "Avludaki çubuk", text: "Solira karın içine bir çubuk dikmiş, yanına da bir sıra küçük taş. Geldiğinden beri her öğle için bir tane. Bir yay olmalıydı, diyor. O yayı ilk çizene de kendisi öğretmiş. \"Şuna bak.\" Taşlar uzaklaşıyor, dönüyor, ama gitmeleri gereken yere kadar gitmiyor. \"Yanlış sayıyorum sandım,\" diyor Solira. \"Saydığım olur. Sonra ormandaki en yaşlı ağaca sordum. Dört ince halkası var, her biri öncekinden ince.\"", c: [
    ["\"Ne kadar var?\"", "\"Öğle kalmayana kadar mı?\" Parmaklarıyla sayıyor, duruyor, iki yumruğunu kaldırıyor. \"Yılla birlikte bitiyor,\" diyor. \"Bu yılla.\" Birinin dinlediğini görünce çubuğu alıyor, ona yazı bilip bilmediğini soruyor."],
    ["Akademi'ye yaz", "Aynı gün cevap geliyor, içinde para var. Başka kimsenin çubuğu yoktur diye umuyorlarmış."]] },
  dayCount: { title: "Neyi saymış", text: "Geçidin tepesinde tek dar pencereli bir kule var, arkasında da sokak boyu bir duvar, baştan başa çentik. Akademi, Gün Sayan'ı öğleyi ölçsün diye yollamış. Dört yıl tek başına ölçmüş. Bir yerden sonra, bir an önce bitsin diye günleri kendisi kısaltmaya başlamış.\n\nSon kâğıdı gayet aklı başında. \"On üç ışık var. Bu dua değil, hesap. Biri söndürüldü. Hangi gece, hangi saatin hangi çeyreğinde, söyleyebilirim. Kalanlar, on üç direk üstüne kurulmuş bir damı tutuyor. Bunu yapan bilmiyordu. Keşke ondan nefret edebilseydim.\" Altında tarih var. O tarihi biliyorsun. Duvarda ondan dokuz gün önce bir çentik eksik. Boşluğun yanına şunu yazmış: neredeydi?", c: [
    ["Kâğıdı Akademi'ye ver", "Teşekkür ediyorlar. Aynı şeyi söyleyen on bir kâğıdın durduğu çekmeceye koyuyorlar. İyi para veriyorlar, çekmeceden de söz etmemeni rica ediyorlar."],
    ["Kendi insanlarına oku", "Uzun bir sessizlik oluyor. Sonra biri herkesin sormak istediğini soruyor: göğü o tutuyorduysa, neydi o?"]] },
  oswaldPaper: { title: "Oswald ayık", text: "Oswald yürüyerek gelmiş. İmzalanacak bir şey getirmemiş, pasta da istemiyor. \"On dokuz yıldır sıralamayı ben tutarım,\" diyor. \"İnsan ne işe yaradığını sormaz. Arşive sandalye aramaya indim, ilkini buldum.\"\n\nMasaya koyuyor. Kâğıt değil, deri. Taht'tan bile eski. Onunkinde Liyakat Sırası yazan yerde şu yazıyor: Bir alev boş kaldığında en yukarıda duran. \"Bu, en iyisi kim diye tutulmuş bir liste değil,\" diyor Oswald. \"Sırada kim var, onun listesi.\" Yüzünü siliyor. \"Yukarıdakiler ne demek olduğunu unutmuş. Bacağınızdaki nereye kadar çıktı, onu sormayı unutmamışlar. Bu gece cevap yazmam gerekiyor.\"", c: [
    ["\"Ne görüyorsan onu yaz.\"", "Gerektiği kadar bakıyor, yazıyor, kurutuyor. Böyle raporlara para veriyorlar. Deriyi sana bırakıyor, parayı da tabağının altına, o gidene kadar bulma diye."],
    ["Loncanı listeden sil", "Onun kalemiyle siliyorsun. Mürekkebin kurumasını izliyor. \"Böyle olmuyor bu,\" diyor Oswald. \"Ama birinin yaptığını gördüğüme çok sevindim.\" Bacak sorusuna da, evde yoktu diye yazıyor."]] },
  candidate: { title: "Büyüttükleri", text: "Zırhın içinden çıkan Aday on dokuz yaşında. Miğferini çıkarmışlar, altında sakalı yeni terlemiş bir yüz, saç dibine kadar kara. Taht onu altı yaşında satın almış. Eline kılıç vermişler, her sabah sütüne biraz karanlık katıp nasıl dayandığına bakmışlar. Başlangıçta kırk kişilermiş. Kirel sağlam elinin parmaklarıyla sayıyor. \"Daha yer boşalmadan dokuz yıl önce,\" diyor.\n\n\"Ben bir ay olacaktım,\" diyor. Terbiyeli. Bugüne kadar not tutmayan kimseyle konuşmamış. \"Ondan sonra hiç korkmayacaksın dediler.\" Sana bakıyor, sonra bacağına. Yüzündeki bütün kaygı gidiyor. Niye, söylemiyor.", c: [
    ["Onu eve al", "Adı Orrin'miş. Kırk kişilermiş, hepsinin adı Orrin'miş. Masada yemek yemeyi bilmiyor, Aeris gösteriyor. Senin yanın hep böyle sıcak mı, diye soruyor."],
    ["Taht'a bir haberle geri yolla", "Haberin parasını ödüyorlar. Haberde listeyi gördüğün yazıyor. Çocuğun bacağına nasıl baktığı yazmıyor, sen de kimseye söylemiyorsun."]] },
  supperForTwo: { title: "İki kişilik sofra", text: "Kimi dışarıda, kimi uyuyor. Uzun masanın ucunda bir siz varsınız, bir de lamba. Senin tabağın boş. Onunki dolu, dumanı çoktan kesilmiş.\n\n\"Her gece ona bakıyorsun,\" diyor Aeris. \"Başka şeylerden konuşuyorsun, ona bakıyorsun.\" Tabağı kenarından tutup çeviriyor. \"Unutuyorum işte. Beğenmediğimden değil. Ben yaptım.\" Kaşığı alıp bekliyor, birinin haydi demesi gerekirmiş gibi.", c: [
    ["Yemesini iste", "Hepsini yiyor, son havuca kadar, gözü sende. Tuzu az olmuş, diyor. Sevinçten bağırabilirsin. Gece uyanıyorsun. Kuyunun başında biri var, kovayı indirip çekiyor, indirip çekiyor, başka bir şey duyulmasın diye. Sabah sana iyi uyudun mu diye soruyor."],
    ["Tabağını önüne çek, sen ye", "Soğumuş, yine de çok güzel. \"Oldu,\" diyor Aeris. \"Şimdi ödeştik.\" O günden sonra her akşam iki tabak koyuyor, biri görünsün diye. Masada kimse anlamıyor. Kirel anlıyor."]] },
  legGrows: { title: "Dizin üstü", text: "\"Bir bakayım,\" diyor Braneth. Daha önce hiç istememişti. Bir lamba getirmiş, bir de testere, testereyi arkasında tutuyor. Dört yıl dizine kadardı. Şimdi epey üstünde. Avucunu karanın üstüne koyuyor, çekiyor, avucuna bakıyor.\n\n\"Ben insanlardan karanlık kestim,\" diyor. \"Islaktır, kokar. Evde kimse olmayınca öyle olur. Bu öyle değil.\" Duvarı dinler gibi kulağını bacağına dayıyor. \"Bu kuru. Temiz. Güneşte kalmış taş gibi sıcak.\" Takkesini çıkarıyor. Öğle'nin rahibi o. \"Takkemi niye çıkardım, bilmiyorum,\" diyor Braneth.", c: [
    ["\"Testereyi kaldır.\"", "İrkiliyor. Elinde olduğunu unutmuş. O gece ateş öyle yükseliyor ki sıraları geri çekiyorlar. Bacağın hiç ağrımıyor. Bu daha kötü."],
    ["\"İstiyorsan dua et.\"", "Ediyor, diz çöküp gözlerini kapatarak. Evdeki herkes sabaha kadar deliksiz uyuyor. \"Cevap geldi,\" diyor kahvaltıda. Sesi seninkiymiş."]] },
  oneWord: { title: "Dökülen bira", text: "Solira'nın dediğine göre, yollar yapılmadan önce de Vadi'nin dibindeymiş. Bir zamanlar alevlerden birini o tutmuş. Yorulmuş, yere bırakmış, başkası almış. Ondan geriye bir biçim kalmış, elinde bir şey tutan birinin biçimi.\n\nOnu durdurmuşlar. O da hepsinin üstünden sana bakmış, bir kelime söylemiş, iki dizinin üstüne çökmüş. Solira kelimeyi biliyormuş. Altı yüz yıldır duymamış. \"Bunu yalnız diz çökünce söylersin,\" diyor. Parmağıyla dökülen biraya tekrar tekrar yazıyor. \"Birbirine yapışmış iki küçük kelime. Biri alev. Öbürü, onu kim taşıyorsa.\" Yazmayı bırakıyor. \"Siz adınızı bir meyhane türküsünden aldınız,\" diyor. \"O türküyü kim yazmış, hiç soran oldu mu?\"", c: [
    ["Masayı sil", "İçine işlemiş. Tahtayı rendeletiyorsun. Yıllar sonra bile elini koyan hissedecek, yıllar olursa."],
    ["\"Öldürülünce ne oluyor onlara?\"", "\"Bilirdim bunu,\" diyor Solira. Yüzünü ellerine gömüyor. \"Galiba tam da bunu bilirdim.\""]] },
  lucanDrinks: { title: "Kızılkurt'un en iyi yılı", text: "Kızılkurt bir aydır ne varsa kazanıyor. Lucan bunu sana kendisi anlatmaya gelmiş, kalkansız, gece vakti. Her zamanki kadar yakışıklı. Elinde eldiven var, yemek yerken de çıkarmıyor.\n\n\"Şişeyle satıyorlar,\" diyor, eldivenlere yeterince baktığında. Birini masaya, aranıza koyuyor. \"Kara. Tadı, en son neyden utandıysan onun tadı. Bir arabayı kaldırdım.\" Mantarını açmadan geri itiyorsun. Gülüyor, gülmesi biraz uzun sürüyor. \"İyiydim ben. İyiydim, biliyorsun değil mi? O kadar çalıştım.\" Sana bakmıyor. Ateşe bakıyor, kollarındaki bütün tüyler ateşe doğru dikilmiş. \"Ne var burada,\" diyor Lucan, \"benimkinden bu kadar iyi olan?\"", c: [
    ["\"Bu gece kal. Braneth ellerine baksın.\"", "Düşünüyor. Gerçekten düşündüğünü görüyorsun. \"Üçüncü savaşçın mı olayım?\" diyor Lucan. Çorbanın parasını bırakıyor."],
    ["\"Öğrenmeden çık git.\"", "\"İşte o,\" diyor Lucan, usulca. \"Türküdeki adam bu.\" Eldivenlerin dikişi patlamış. Nedense pencereden çıkıyor. Epey yüksek, ama topallamıyor."]] },
  whatYouKilled: { title: "Neyi öldürdün", text: "\"On üçüncüydü,\" diyor Solira. \"İnsanlar neyden korkuyorsa onu tutardı, uyuyabilsinler diye. Sonunda taşıyamaz oldu, kalktı yürüdü, vardığı her kapıda ne taşıyorsa onu gördüler. Artık tutan yok, korku da insanların içine yerleşti. Karanlık dediğiniz o.\" Bacağına bakıyor. \"Ama alev sönmez. Kim söndürdüyse ona geçer. Aeris kardan içeri girdiğinde bir saattir sendeydi. Bu yüzden kalktı.\"\n\nKimse devam et demiyor. Kirel masadakileri torbaya geri koymaya başlamış, çok sessiz, evde hasta varmış gibi.", c: [
    ["Bir şey söyleme. Ellerini ateşe uzat", "Ateş ocaktan çıkıp bütünüyle sana eğiliyor, çağrılmayı beklemiş gibi. Kollarına tırmanıyor, yakmıyor. Kirel adını söylüyor. Dört kere söylemesi gerekiyor."],
    ["\"Ben bacağı sakat bir kiralık kılıcım.\"", "\"Evet,\" diyor Kirel. \"O da sensin.\" Sandalyesini seninkine değene kadar çekiyor. Sonra Braneth de çekiyor. Sobanın başında oturanlara benziyorlar."],
    ["\"Bir süredir biliyorum.\"", "Epey bir süre kimse konuşmuyor. \"Kahvaltıya da indin,\" diyor Kirel. \"Her gün. Bana şalgamı sordun.\" Ağlıyor, buna da çok kızıyor."]] },
  lucanKneels: { title: "İkinci", text: "Yolun kenarında, karın içinde dizlerinin üstünde. Ağzından duman gibi kara bir şey çıkıyor. Kılıcını düşürmüş. Boyalı kalkan altında, yüzükoyun. Seninkiler durmuş, sana bakıyor.\n\n\"Bundan korkmaktan o kadar yoruldum ki,\" diyor Lucan. \"İkinci olmaktan. Hepsi bu, biliyor musun? İçine baktım. Daha büyük bir şey çıkar sanıyordum.\" Eskiden seyircinin önünde kalktığı gibi kalkmaya çalışıyor, olmuyor. \"Eh,\" diyor. \"En güçlü sensin. Âdet neyse onu yap artık.\"", c: [
    ["Elini uzat", "Elin ne için uzandığını anlaması biraz sürüyor. Karanlığın onun kolundan seninkine geçtiğini duyuyorsun, içeride yer var. Bıraktığında avucu pembe, çocuk avucu gibi. \"Gelirim,\" diyor Lucan. \"Ne olacaksa. Karanlık bastığında. Nereye koyarsan orada dururum.\""],
    ["Orada bırak, adını tahtadan sil", "Heybelerden epey para çıkıyor. Dönemeçten dönüp baktığında kalkanı çevirmiş, koluyla kurdu silmeye çalışıyor."]] },

  // ---- Three: the going out ----
  starsOut: { title: "İlki", text: "Herkes avluda, başlar yukarıda. İlk ayın bir yıldızı vardır. Bu memlekette her evin kapısının üstünde durur, çocuklara onu bulmak öğretilir, çünkü onu bulabilen kaybolmaz. İzliyorsun. Önce sararıyor, sonra kızarıyor, sonra inceliyor, sonra yeri boş kalıyor.\n\nÇok uzakta bir köpek başlıyor, ardından bütün köpekler. \"Bir etti,\" diyor Kirel. Boğazını temizliyor. \"Bak, düşündüm de. Yukarıya bir şey yapamayız. Ama Vadi'den Harl'a on iki tepe var. Her birinde bir ateş olsa, insan neyin nerede olduğunu görür. Yürüyecek bir yeri olur.\" Utanmış. \"Gelen de önce onları geçmek zorunda kalır,\" diyor.", c: [
    ["\"Taş ocağının oradakinden başla.\"", "Millet elinde ne varsa getiriyor: bir kapı, bir beşik, yarım araba. Mavren ömründe ilk defa elini kendi cebine atıyor, çıkardığında içinde para var."],
    ["İçeri gir, insanlarını say", "Arkandan birer birer giriyorlar, kimse yatmaya çıkmıyor. Biri, kim hangi ateşin başında bekler diye bir liste tutmaya başlamış. Şimdiden on ikiyi geçmiş."]] },
  kirelsPeople: { title: "Hâlâ cevap veren var", text: "Tezgâhın ucunda bir kadın oturuyor, girdiğini gören yok. Yanında bir sepet yumurta var. Kirel önce sepete, sonra uzun uzun sana bakıyor. \"Hâlâ birilerini tanıyorum,\" diyor. \"Kimse kalmamıştır diye umuyordum.\"\n\n\"Senin için başka bir evin içine bakarlar,\" diyor. \"Ya da orada bir iş ters gider.\" Sonra koynundan bir kâğıt çıkarıyor. Dört yıllık, altında çiftliğin çarpı işareti var. \"Bir inek on bir altın,\" diyor Kirel. \"Mavren'in dediğine göre bize doksan verildi. Üstünü kim tamamlamış, onu bulsun istedim.\" Kadın tek kelime etmiyor. Kim nerede oturuyor, ona bakıyor.", c: [
    ["\"Para alıyorlar mı?\"", "\"Her zaman,\" diyor Kirel. \"Dosttan öyle ayırırsın.\""],
    ["Kadına bir sandalye bul", "İki kapıyı da gören sandalyeyi seçiyor. Öbürüne Kirel oturuyor. Bir kere bile birbirlerine bakmıyorlar. Kadın gidince Kirel onun yaşlandığını söylüyor. Buna üzüleceğini sanmazmış."]] },
  household: { title: "Çiftliktekiler", text: "Günün son ışığında yoldan geliyorlar, gömlekle, elleri boş. Birgit'i tanıyorsun, çorbayı o yapmıştı. İhtiyar Bertram'ı baltasından tanıyorsun. Lambalara bakan Tobias'ı tanıyorsun, on yaşındaydı, hâlâ on yaşında. Bir gece mutfaklarında uyuyasın, sabah gidip bir şeyi öldüresin diye inek satmışlardı. Işığının bittiği yerde duruyorlar. Yüzleri kapına dönük, hepsi mırıldanıyor.\n\n\"{you},\" diyor Tobias, çok tatlı bir sesle. \"Ne oldu, bize hiç anlatmadın.\"", c: [
    ["Herkesle birlikte yanlarına çık", "Sürgüyü kendi elinle indiriyorsun. \"Kötü oldu, Tobias,\" diyorsun. Başını sallıyor. Öyledir diye düşünmüş. \"Öteki de hiç dönmedi,\" diyor Tobias. \"Bize adlarınızı söyleyen. Oturmadı. O gidene kadar hava hiç kararmadı.\""],
    ["Kim olduklarını söyle, sonra çık", "Açıkça söylüyorsun: bunu biz yaptık. Duyması zor, ama kimse gözünü kaçırmıyor. Arkandan değil, önünden çıkıyorlar. Tobias kimseye bakmadan konuşuyor. \"Öteki de hiç dönmedi,\" diyor. \"Bize adlarını söyleyen. Oturmadı. O gidene kadar hava hiç kararmadı.\""]] },
  fourFacesAfter: { title: "Bu oyunu artık biliyorsun", text: "Kancadan kayan paltolar gibi katlanıyorlar, yerde ıslaklıktan başka bir şey kalmıyor. En son senin yüzünü takan düştü. Kirel kendininkinin başında duruyor. Koluna bakıyor. Kol sağlammış.\n\n\"İlk seferinde,\" diyor, \"olmaktan korktuğumuz şeydiler. Çok düşündüm bunu. Benimki bırakıp giden bir adamdı.\" Boş paltoyu ayağıyla çeviriyor. \"Bu sefer gitmekten söz etmedi. Ona çok geç söyledin, dedi.\" Sana bakıyor. \"Seninki ne dedi?\"\n\nKalk demişti. Çok alçak sesle söylemişti. Alıştırma yapıyordu.", c: [
    ["Söyle", "Senden iyi karşılıyor. \"Demek son gece senin kılığında gelecek,\" diyor Kirel. \"İyi. Nasıl dövüştüğünü bilirim. Solunu düşürürsün.\""],
    ["\"Duymadığım bir şey değil.\"", "\"Yalan söylemeyi beceremiyorsun,\" diyor Kirel. \"Hiç beceremedin. En iyi yanın buydu.\" Düştüğü yerde, karın içinde iki kor var. Senin korların. Alıyorsun."]] },
  greatTable: { title: "Tek masa", text: "Hepsi gelmiş, çünkü kimsenin aklına gidecek başka yer gelmemiş. Taht'ın mareşali kendi sandalyesini getirmiş. Aziz Orrin'in başrahibi uyumamış. Akademi yüz yaşlarında bir kadın yollamış. Loncalar duvar dibinde, sıralamaya göre duruyor. Aeris çorba neredeyse oraya oturun deyince oturuyorlar.\n\nBeş yıldız gitti. Dört yıl önce sizi kim çağırdı diye bir saat bağrışıyorlar. Herkes öbürü çağırdı sanmış. \"Kırk çocuk hep vardı,\" diyor mareşal. \"Defterlerde yazar. Ne için, soran olmadı.\" Sonra başrahip, pek de yüksek olmayan bir sesle, inip baktığını söylüyor. On iki lambanın on ikisi de yanıyormuş. Kimse cevap vermiyor. Biri kalkıp perdeyi çekiyor.\n\n\"Beyler,\" diyor Oswald. Duyan yok. Oswald sıraya çıkıyor, sonra biraz yardımla masaya. \"Bende bir liste var,\" diyor Oswald. \"Buradan denize kadar bütün kapıların listesi. Çoğunun karşısı boş. Ölmeden önce onu doldurmuş olmak isterim.\"", c: [
    ["Haritayı göster, herkese bir parça ver", "Bütün gece sürüyor. Sonunda mareşal, başrahibe lamba tutuyor. Herkes kendi yerini tutacak. Kapı senin. Kapı için tartışan çıkmıyor."],
    ["Sözü kendi insanlarına bırak", "Alışık değiller. Ne gördüklerini, nasıl durdurulduğunu, neye mal olduğunu sırayla anlatıyorlar. Mareşal yazmaya başlıyor. Birine, bir salcının adının nasıl yazıldığını soruyor."],
    ["Lucan'a bak", "Arkada duruyor, elleri çıplak. Gelip boyalı kalkanı masaya, haritanın üstüne koyuyor. \"Bir zamanlar burada birinciydim,\" diyor Lucan. \"Arkamdaki duvar boş. Orada durmaktan kim utanacak?\" Hepsi imzalıyor."]] },
  lastVerse: { title: "Son kıta", text: "Koro halka olmuş kırk kişiydi, ağızları açık, sesleri tek. Her biri birinin yakınıydı. İş bitince mırıltı bitmedi. Bütün akşam yemeğinde seninle aynı masadaydı. Mırıldanan Aeris'ti.\n\nKaşığı bırakıyor. \"Ha,\" diyor. \"Yukarı çıkıyormuş. Ben hep aşağı indiriyordum.\" Sonra söylüyor, hiç süslemeden, sana bakarak. Anahtar kilide nasıl oturursa öyle oturuyor.\n\nAlevi söndüren alev olur,\nne evi kalır, ne adı olur.\nKimin korkusu varsa dünyada\nyola düşer de onu bulur.\n\nKimse alkışlamıyor. \"Bu türkü seni anlatmıyor,\" diyor Aeris. \"Senden öncekini anlatıyor. Evde birini bırakıp gitmiş.\" Düşünüyor. \"Karısıdır,\" diyor. \"Çok kızmış olmalı.\"", c: [
    ["Deftere, sorunun altına yaz", "Mürekkep kuruyana kadar odadaki herkes ezberlemiş. Rahatlıyorlar. Hastalığın adını öğrenmek gibi bir şey bu."],
    ["\"Bir daha söyle.\"", "Söylüyor. İçinde karanlık olanlar başlarını kaldırıyor. Türkü sürdüğü kadar elleri kendilerinin."]] },
  aerisAsks: { title: "Görmek istiyor", text: "\"Nerede olduğumu görmek istiyorum,\" diyor Aeris. Paltosunu giymiş. \"Söyledin bana, ben de seninle bileceğim dedim, epey zamandır da cesur duruyorum. Sekiz yıldız gitti. Görmüş olayım istiyorum. Çok kalmam.\"\n\nBen de geleyim diyorsun. Üst düğmeni ilikliyor. \"Yok,\" diyor. \"Yalnız biz olalım, daha iyi.\" Öbürünün kim olduğunu anlaman biraz sürüyor. \"Kızgın değilim,\" diyor Aeris. \"Korkmuş insanlar senden bir şey istedi, ben de evde oturmalıydım. Sonra kalk dedin, kalktım. Dört yılım oldu, {you}. Her gece üşüyor musun diye sordun. Beyaz bir saç telim oldu.\"", c: [
    ["Bırak gitsin", "Hava kararana kadar kapıda duruyorsun. Artık öğleden sonra ikide kararıyor. Lavtayı da almış. Ağaçların orada bir kere döndü, bütün koluyla el salladı, gemideki birine sallar gibi."],
    ["Yolunu görsün diye bir kor ver", "Kor avucuna onu tanıyan bir kuş gibi yerleşiyor. \"Ben de bundanım,\" diyor. \"Bak.\" Bileğine tutuyor, arada çizgi yok. Onunla ormana giriyor, uzun süre görüyorsun."]] },
  aerisFinds: { title: "Görmüş", text: "Aeris mutfakta yok. Paltosu askıda değil. Masada bir tabağın altında yemeğin duruyor, yanında yarı erimiş bir parça kar. Karın üstüne bir harf çıkmış: A.\n\n\"Beni takip etmiş,\" diyor Kirel. Yüzü duvar gibi. \"Bakarım. Hep bakarım. Bugün bakmadım, aklım sendeydi.\" Masaya bir şey koyuyor. Aeris'in yüzüğü. \"Taşın üstündeydi. Seslendim. 'O biliyor mu?' dedi. Evet, dedim. 'Ne zamandır?' dedi. Söyledim, {you}. Başka ne diyeceğimi bilemedim. 'Her gece bana üşüyor musun diye soruyordu,' dedi.\"", c: [
    ["Kapıya çık, onu çağır", "Kendi sesinle çağırıyorsun, öbürüyle değil. Öbürüyle de çağırabilirdin. Gelmek zorunda kalırdı. Orada durup herkes gibi bağırıyorsun, boğazın acıyor, gelen olmuyor."],
    ["Bıraktığı yemeği ye", "Onun istediğini bildiğin tek şey bu. Güveç. Çok güzel olmuş. O gece evdeki herkes bunu ellerinde duyuyor."]] },
  bringHerHome: { title: "Onu eve getir", text: "Çamın dibine oturuyor, kucağı kar, bugünlük bu kadar der gibi. \"Bana gerçek olmadığımı anlatıyorlardı,\" diyor Aeris. \"İyi de anlatıyorlardı. Bütün tarihleri biliyorlardı. Peki dedim, güveci sana kim öğretti? Çizmelerinin bağını kim çözüyor, dedim.\" Üşüyebilse dişleri birbirine vuracak.\n\nÜst düğmesini ilikliyorsun.", c: [
    ["\"Kalk,\" de. Ama kendi sesinle", "\"Belki kalkmam,\" diyor Aeris. \"Otururum şurada. O zaman ne yaparsın?\" Sonra yenini tutuyor, kendisi kalkıyor, epey de söverek."],
    ["Yanına otur", "Sağlam bacağını duymaz olana kadar sırtınız ağaçta oturuyorsunuz. Kimse akıllıca bir şey söylemiyor. Bir süre sonra mırıldanmaya başlıyor. Ezginin sonu bu sefer inmiyor, çıkıyor. Eve dönüyorsunuz."]] },
  sheWalksHome: { title: "Kendi başına", text: "Sabah basamakta, dizine kadar kar, sırtında lavta. Kimse getirmemiş. \"Hâlâ orada,\" diyor Aeris. \"Yüzü benim yüzüm, benim yattığım yerde oturuyor. Beş gecedir bana gerçek olmadığımı anlatıyor.\" Üşüyebilse dişleri birbirine vuracak. \"İyi de anlatıyor. Bütün tarihleri biliyor.\"\n\n\"Sen ne dedin?\" diyor Kirel.\n\n\"Eve dönmem lazım dedim,\" diyor Aeris, \"çizmelerini kim çözecek onun.\"", c: [
    ["Diz çök, onun bağlarını çöz", "Donup taş kesmişler, uzun sürüyor. Elini başının üstüne koyuyor, orada bırakıyor. \"Elin alışkanlığını kaybetmiş,\" diyor."],
    ["\"Onun için geri döneceğim.\"", "\"Dön,\" diyor Aeris. \"Ama dinleme. O yalnızca gözünü kapatınca gördüğün şey.\" Çoktan mutfağını ne hâle getirdiklerine bakıyor."]] },
  herCoat: { title: "Paltosunu giymiş", text: "Aeris paltosunu askıdan indirmiş. \"Bir yıldır bu insanları doyuruyorum,\" diyor. \"Yaralarını diktim, eve girerlerken saydım. Neyin karşısına çıktıklarını bir kere bile görmedim.\" Ekmek bıçağını kemerine sokmuş. \"Beni de götür. Bir kerecik. Ne diyeceğini biliyorum. Bana ne olabilir ki?\"\n\nOdadakilerin aklına bir cevap gelmiyor. Kirel yere bakıyor.", c: [
    ["\"Yanlarından ayrılma.\"", "\"Tabii,\" diyor Aeris. Öğlene tahtada, kendi yazısıyla. Ötekilerin ücreti yazdığı yere şunu yazmış: hava izin verirse."],
    ["\"Sen olmaz.\"", "Paltoyu yerine asıyor, hiç de darılmıyor. Akşam yemekte iyi kâseyi sana veriyor. \"Herkesle birlikte dışarıda olmak istemiştim, o kadar,\" diyor."]] },
  sheGotUp: { title: "Kimse bir şey dememişti", text: "Hepsi gördü. Karda yatıyordu, paltosu açıktı, insanın kalkabileceği bir şey değildi. Sonra kalktı. Yenlerini silkeledi, hepsine tek tek baktı, ekmek bıçağı kimde diye sordu. Kimse ona bir şey dememişti.\n\nEve dönerken kimse lafını etmiyor. Çantasını {hero} taşıyor, biraz geriden yürüyor.", c: [
    ["Yanında yürü", "\"Ne kadar kibarlar,\" diyor Aeris. Bir süre başka bir şey söylemiyor. \"Acımıyor. Bilmek istersin diye düşündüm.\" Kar ikinizin de üstüne yağıyor, yalnız birinizin üstünde eriyor. \"Acısın isterdim,\" diyor."],
    ["Ne olduğunu onlara söyle", "Oracıkta, yolda, altı kelimeyle söylüyorsun. {hero} bir mil boyunca düşünüyor, sonra adımını açıp ona yetişiyor. \"O türkü nasıldı?\" diyor {hero}. Aeris öğretiyor. Kapıya vardıklarında neredeyse doğru söylüyorlar."]] },
  outWithThem: { title: "Dışarıda", text: "Aeris giderken yol boyu türkü söyledi. Dönüşte söylemiyor. Yolda hepsine tek tek bakıyor.\n\n\"Bunu her gün mü yapıyorlar?\" diyor Aeris. Çoğu gün, diyorsun. \"Sonra eve giriyorlar, ben de ayağınızı silin diyorum.\" Biraz yürüyor. \"Hepsine diyorum.\"", c: [
    ["\"Hoşlarına gidiyor.\"", "\"Biliyorum,\" diyor Aeris. Yüzünün rengi kaçmış. \"Kibarlık ediyorlar sanıyordum.\""],
    ["Bir şey deme, koluna gir", "O akşam eve girerlerken kapıda duruyor. Söylemiyor. Her biri paspasın üstünde durup bekliyor. Sonunda söylemek zorunda kalıyor."]] },
  twelfth: { title: "On ikinci", text: "Bu sefer avluda kimse yok. Herkes duydu. Sesi yok, ama duyuyorsun, duran bir saati duyar gibi. Harl'ın üstündeki son yıldız sararıyor, kızarıyor, sonra koca bir gök kalıyor, içinde hiçbir şey yok.\n\n\"Hepsi bitti,\" diyor Kirel. Sonra sana bakıyor. Basamakta oturuyorsun, lamba sönük, ama o senin ışığında okuyabiliyor. Elini kaldırıyor, duvara düşen gölgesine bakıyor. \"Yok,\" diyor. \"Bitmemiş. Sen varsın.\"\n\nOturuyor. \"Dört gece,\" diyor Kirel. \"Yaşlanınca yerim diye para biriktirmiştim. Bütün gün ona gülüyorum.\"", c: [
    ["\"Harca.\"", "Akşama avlu araba dolu. Bu çevrede ne kadar sağlam çizme varsa almış, bir fıçı bir şey, bir de şapka."],
    ["\"Herkesi avluya topla. Talim yapacağız.\"", "Senin ışığında yapıyorlar. Bunu söyleyen olmuyor. Sonuna doğru gülüyorlar, çünkü Oswald mızrağı ters tutuyor, ters de çok iyi kullanıyor."],
    ["Uyumadan önce hepsine elini değdir", "Kepenkleri yoklar gibi yatak yatak dolaşıyorsun. Karanlık içlerinden çıkıp koluna tırmanıyor, sana yük olmuyor. Hatırlamayacaklar. Sabah, çocukken uyuduğumuz gibi uyuduk diyecekler."]] },
  fears: { title: "Sen neyden korkuyorsun?", text: "Lafı {hero} açıyor. Odun içeride, sürgü yerinde, uyuyormuş gibi yapmaya daha saatler var. \"Söyleyelim bari,\" diyor {hero}. \"Gelen nasılsa bilecek. Önce benden duyun isterim.\" Sonra söylüyor: tek, kısa bir cümle, gözleri yerde.\n\nGülen yok. Söz ateşin etrafını dolaşıyor. Kimininki çok küçük. Kirel diyor ki: bir kere sırtımı döndüm. Braneth diyor ki: dua ettiğim kişi ya kendimsem. Mavren yüksek sesle, yoksulluktan, diyor. Bir süre sonra bir şey daha diyor: ya beni bir tek atlar özlerse. Sıra sana geliyor, bekliyorlar.", c: [
    ["\"Hoşuma gitmesinden.\"", "Düşünüyorlar. \"Peki,\" diyor Kirel. \"Hoşuna gittiği gün söyleriz sana.\" Biri ekmeği uzatıyor. Ne kadar hafiflediği tuhaf. Sanki tek büyük bir şeymiş de şimdi bir sürü küçük şey olmuş."],
    ["Artık konuşamayanların yerine sen söyle", "Hepsini biliyorsun. Hep biliyordun. Bu ateşin başında kimin yeri boşsa ad ad söylüyorsun, neyden korktuğunu da. Bitirdiğinde odada onlardan geriye yalnız iyi tarafları kalıyor."]] },
  lastEvening: { title: "Bir gece önce", text: "Bugün güneş doğru dürüst doğmadı. Gri bir saat oldu, insanlar yüzlerini oraya dönüp durdular, sonra o da gitti. Kimse yatmadı. Sıraları ocağa çekmişler, herkese yer var. Hiçbir zaman olmazdı.\n\nAeris gelip yere, sırtını kötü bacağına dayayıp oturuyor. \"Sıcakmış,\" diyor. Kucağında bir tabak var. Bakıyor, ekmeği alıyor, yiyor. Hepsini. O da senin kadar şaşkın. Birer birer sana dönüyorlar, bir şey söylemen gerekiyor galiba.", c: [
    ["\"Adlarınızı söyleyin. Hepsini. Ağır ağır.\"", "Gecenin yarısı böyle geçiyor. Kiminin üç dört adı var, birinin de yalnız kız kardeşinin kullandığı bir adı. Hepsini tutabildiğini görüyorsun. Ateş tavandan yüksek yanıyor, tavanı yakmıyor."],
    ["\"Hâlâ gidebilirsiniz.\"", "Uzun bir sessizlik. Biri kalkıyor, kapıya gidiyor, sürgüyü yokluyor, gelip yerine oturuyor."],
    ["Bir şey söyleme. İyi şişeyi çıkar", "Şişe iki tur dönüyor. İkincisinde birbirlerine yaslanmışlar. Oldukları yerde uyuyorlar, iyi de uyuyorlar. Sen uyumuyorsun. Artık ihtiyacın yok gibi."]] },

  // ---- What you say, and what comes of it ----
  wishQuiet: { title: "Yalnızca söyledin", text: "Yollarda kötü bir hafta geçti. Tezgâhta bir yığın ilan var, her biri birinin ineği, birinin kardeşi. Başlarında tek başınasın. Vakit geç. Bacağın sıcak.\n\nSövebilirsin. Ya da ne istediğini söyleyebilirsin, boş odaya, kimseye değil. Şimdi, boğazında duran o sesle söylesen, sanki çok sessiz bir iş olacak.", c: [
    ["\"Bir yol sussun istiyorum. Yalnız bir tane.\"", "Sabah bir arabacı gelip en kötü yolun kilise gibi sustuğunu söylüyor. Kuş bile yokmuş. Kenarda, patilerini bitiştirmiş oturan bir kurt görmüş. Yalnızca söylemiştin. Yüksek sesle bile söylememiştin."],
    ["Söv, git yat", "Izgaraya bir tekme atıyorsun, sağlam bacağınla, yukarı çıkıyorsun. Dönüp baktığında ocakta fazladan bir kor var."]] },
  wishRaise: { title: "Dört harf", text: "{hero'i} uzun masanın üstüne yatırmışlar, çünkü toprak kazılamayacak kadar sert. Sonra yatmaya gitmişler. Ben beklerim dedin. Çarşaf temiz, çenesini Braneth bağlamış. İyi bir yüz. Tam bir şey söyleyecekmiş gibi duruyor.\n\nNe diyeceğini biliyorsun. Nereden bildiğini bilmiyorsun. Tek kelime, daha önce bir kere söyledin. Diz çökmüştün, onu hatırlıyorsun, bir de sesinin ne kadar yüksek çıktığını.", c: [
    ["\"Kalk.\"", "Lambalar sönüyor. Damdaki bütün kar bir anda düşüyor. Sonra karanlıkta biri, burası buz gibi, bu çarşaf kimin fikriydi, diye soruyor. Sabah {hero} tezgâhın başında, her zaman anlattığı şakayı anlatıyor. Önündeki bardak dolu. Dolu kalıyor."],
    ["Ellerini kavuştur, sabaha kadar otur", "Hatırladığın en uzun gece, biri dışında. İndiklerinde hâlâ oradasın. Kimse bir şey söylemiyor, ama biri omzuna palto bırakmış. O akşam birbirlerine gerektiğinden iyi davranıyorlar."]] },
  gotUp: { title: "Eve dönerken", text: "Kimse lafını etmiyor. Seni hepsi duydu, hangi dilde olduğunu söyleyebilen yok. Braneth {hero'in} bileğini parmaklarının arasına almış, gereğinden çok uzun tutuyor. \"Yavaş,\" diyor sonunda. \"Soğuktandır.\"\n\nSiz bahçe kapısına varmadan Aeris kapıyı açmış. {hero'e} bakıyor, {hero} da ona bakıyor. Birbirlerine baş sallıyorlar. Aynı küçük kasabadan iki kişi nasıl selamlaşırsa öyle.", c: [
    ["{hero'in} önüne çorba koy", "{hero} teşekkür ediyor, her zaman anlattığı şakayı anlatıyor. Şakanın hak ettiğinden çok gülüyorlar. Kâseler toplanırken biri hâlâ dolu. En son o kalkıyor, çünkü herkes onu bir başkasına bırakmış."],
    ["{hero'e} nasıl olduğunu sor", "\"Karanlıktı,\" diyor {hero}. \"O kadar kötü değildi. Sonra biri bağırdı.\" Bir çocuğun sorusunu düşünür gibi, nezaketle düşünüyor. \"Sesin çok yüksekti,\" diyor {hero}."]] },
  wishLighten: { title: "Bana ver", text: "Döşemenin altından seslerini duyuyorsun. Hep duyardın: biri mahzenden korkuyor, biri foyasının çıkmasından, biri de sayıyor. Bu gece daha kötü. {hero} bir elini ötekinin içinde tutmuş, bir aşağı bir yukarı yürüyor. Karanlık artık hepsinde var, kiminde az kiminde çok, bir arada olmayı da seviyor.\n\nSenin o, tabii. Başkasının üstündeki paltonu nasıl tanırsan öyle tanıyorsun. Geri istemen yeter.", c: [
    ["\"Bana verin. Hepsini.\"", "Merdivenden ters akan su gibi çıkıyor. Aç, sersem ve iyi kalpli uyanıyorlar, evde tek kara tırnak yok. Sen kahvaltıya inmiyorsun. Bacağındaki kara bir karış yukarı çıkmış. Duvardaki gölgen de senden biraz geç geliyor."],
    ["Aşağı in, {hero'le} otur", "Kâğıt oynuyorsunuz. {hero} hile yapıyor. Sabahın dördüne doğru iki eline birden bakıyor, masaya koyuyor, orada bırakıyor. \"Odada biri olunca oluyor,\" diyor {hero}."]] },
  answerRight: { title: "Yazdın", text: "Kısa bir kelime. Ondan öncekileri o kadar çok çizmişsin ki kâğıt delinmiş. Kalemi kaldırdığında mürekkep kurumuyor. Kenarları altın rengi oluyor, sonra sönüyor, kelime arka kapağa kadar yanıp geçmiş.\n\nAteş ayağa kalkmış. Evdeki bütün lambalar dönmüş, sana bakıyor. Kalabalıkta bir ad seslenmişsin de dönüp bakan sen çıkmışsın gibi.", c: [
    ["Defteri kapat, elini üstüne koy", "Sıcak, ekmek gibi. Vadi'deki çiftliği düşünüyorsun, bunun parası için satılan ineği. Sana ne kadar sevinmişlerdi. Sen de bu işte ne kadar iyiydin."],
    ["Kirel'i uyandır, deliği göster", "Deliğe bakıyor, sana bakıyor, sana daha uzun bakıyor. \"Bir şey ye,\" diyor Kirel. Yumurta yapıyor. Ömründe yediğin en kötü yumurta. Bitirene kadar başından kalkmıyor."]] },
  answerWrong: { title: "Tutmuyor", text: "Yazıp bakıyorsun. İyi bir cevap. Hemen her şeyi açıklar, kimsenin de içi pek sızlamaz. Sonra sayfayı çeviriyorsun. Arkada, mürekkebi çoktan kurumuş, açıklamadığı şeyler duruyor. Epey çoklar.\n\nKalemi aldığından beri bacağın ağrıyordu. Şimdi durdu. Sanki biri dinliyormuş da ilgisini kaybetmiş.", c: [
    ["Üstünü çiz", "Her zaman başka bir şey yazabilirsin. Zaten uyuyan yok."],
    ["Bırak, ipuçlarına dön", "Birini her seferinde okuyup geçiyorsun. Başkası bulmuş olsa hemen anlardın."]] },

  // ---- The landlord before you ----
  oldCaptain: { title: "Senden önceki hancı", text: "Tezgâhın altına bir ad kazınmış: {hero}. Eski müşterilere sorunca bardaklarına bakıyorlar. {hero} bu hanı yirmi yıl işletmiş. Sonra o şeyin kapı kapı gezdiği kış gelmiş. Bir gece kapı çalınmış, {hero} kim diye delikten bakmış. Başka gören olmamış. {hero} gayet olağan bir sesle, \"Ha, sen misin,\" demiş, sağlam çizmeleriyle çıkıp gitmiş.\n\nDün gece bir çoban {hero'i} Diken Ormanı'nın üstündeki sırtta yürürken görmüş. \"Seslendim,\" diyor çoban. \"Döndü de. Pek kibardı. Mırıldanıyordu. Ama yüz dediğin ne işe yarar, durup düşünüyordu sanki.\"", c: [
    ["Tahtaya as", "Çivi yamuk giriyor. Demek onlara bu oluyor. Adları kalıyor, kılıçları kalıyor, yürüyüşleri kalıyor, içeride kimse olmuyor. Millet onlara Kovuk diyor."],
    ["Bunun ne demek olduğunu konağa anlat", "\"O zaman o kapıyı kimse tek başına açmasın,\" diyor sonunda biri. Masanın bir ucundan öbür ucuna el sıkışıyorlar.", "Konuşan yok. Birkaçı sandalyesini çeviriyor, sırtı kapıya gelmesin diye."]] },
  captainYours: { title: "Bildiğin bir ad", text: "Tezgâhın altına bir ad kazınmış: {guild'den} {hero}. Eski müşterilere sormana gerek yok. Yüzünü de biliyorsun, hangi sandalyede oturduğunu da, o evin nasıl bittiğini de. Dün gece bir çoban {hero'i} Diken Ormanı'nın üstündeki sırtta görmüş. Tek başına, düzgün adımla yürüyormuş, sanki nöbet hiç bitmemiş gibi. \"Bağırdım,\" diyor çoban. \"Eve sağ salim vardınız mı diye sordu. Bir şey mırıldanıyordu.\"", c: [
    ["Tahtaya as", "Çivi yamuk giriyor. {hero'e} o sırttan iyisini borçlusun. O zaman da borçluydun."],
    ["{hero'in} kim olduğunu konağa anlat", "Bir saat konuşuyorsun. Sonunda biri bir bardak doldurup boş yere koyuyor, kimse ondan içmiyor.", "Doğru dürüst anlatamıyorsun. Yerine oturuyorsun. Anladıkları tek şey, bunu daha önce de yaptığın."]] },

  // ---- At your own door ----
  raid: { title: "Yolun sonunu buldular", text: "Günün ortası, ışık çekiliyor. Biri bahçe kapısını yokluyor. Cevap veren olmayınca kepenkleri. Yollara ne salındıysa, yolun sonuna gelmiş. {hero} çoktan merdivende, bir elinde çizme, bir elinde çelik. \"Kaç kişiyiz?\" diyor {hero}. \"Evde kim var?\"", c: [
    ["Ayakta duran herkes kapıya", "Biri uzun masayı çeviriyor. Biri evdeki bütün lambaları yakıyor. Sonra sürgü kancalarından iniyor, çünkü beklemektense bunu isterler."],
    ["Para sandığını dışarı at, nefesini tut", "Saydıklarını duyuyorsun. Gittiklerini duyuyorsun. Günlerce yoldan geçenler bacana eskisinden biraz uzun bakıyor."],
    ["Ateşi gürleyene kadar besle", "İki kor atıyorsun, konak bembeyaz oluyor. Gölgesi olan hiçbir şey bunun önünde duramaz. Bittiğinde avluda kavrulmuş izler var, yönleri dışarı doğru."]] },
  raidAgain: { title: "Sürgü yerinde değil", text: "Bu sefer bahçe kapısını yoklayan yok. Sürgü düzgünce duvara dayanmış, kapı açık, içeri kar giriyor. Kim yaptı, gören olmamış. En yakında {hero} duruyor, içlerinde bir şey olmadığını göstermek için iki elini uzatıyor. \"Uyuyordum,\" diyor {hero}. \"Rüyamda birini içeri almam gerekiyordu.\" Sonra avludaki lambalar bahçe kapısından içeri doğru birer birer sönüyor.", c: [
    ["Ayakta duran herkes kapıya", "Kim yaptı diye soran yok. O sonra gelecek. Açık kapıdan sırayla çıkıyorlar, çünkü tutulacak bir kapı kalmadı."],
    ["Para sandığını at, arkasından sürgüle", "Yere düşünce yarılıyor. Tek tek topladıklarını duyuyorsun. Sonra sürgü kancalarına dönüyor. O gece iki kişi sürgüyü bekliyor, bir üçüncü de o ikisini."],
    ["Ateşi gürleyene kadar besle", "Işık avluyu bir anda baştan başa geçiyor. Sabah, ışığın durduğu yerde ayak izleri var. Basamağa çok yaklaşmışlar."]] },
  emptyPlace: { title: "Boş yer", text: "{other} o günden beri oturmadı. Sırada artık yer var, bunu söyleyen yok.", c: [
    ["Silahını da yanına göm", "Bu evde yalnız onun olan tek şey oydu. Kaç para ederdi, soran yok."],
    ["Silahı {other'e} ver", "{other} ağırlığını tartıyor, bir şey demiyor. Sabaha bilenmiş."],
    ["Yatağını kapıyı ilk çalana ver", "Kirel kapıya yazıyor. Bir sonraki bedavaya gelecek. Ötekiler önce battaniyeye bakıyor, sonra sana."]] },
  firstGrave: { title: "Ters çevrilmiş bir bardak", text: "Mezarı Kirel kazdı. Yardım istemedi. Derin, köşeleri dümdüz. {hero'in} adını tahtaya bıçakla oymuş, çabucak, bunu daha önce yapmış biri gibi. Aeris elleri yenlerinde, mezarın başında duruyor. \"Ne kadar küçük bir yer,\" diyor. Kirel bıçağı düşürüyor.\n\nİçeride biri {hero'in} bardağını yıkayıp ters koymuş. \"Bir şey söylesen iyi olur,\" diyor Kirel. \"Ne dediğin pek önemli değil. Sonradan, bir şey söylendi diyebilmek istiyorlar.\"", c: [
    ["{hero'in} adını söyle, burada ne yaptığını anlat", "Açıkça söylüyorsun. Biri senin bilmediğin bir şey ekliyor. Biri bir kere gülüyor, sonra utanıyor, sonra yapılacak işler var."],
    ["\"Bunu daha önce de yapmışsın.\"", "\"Adam gömdüm,\" diyor Kirel. \"Kim gömmedi?\" Ellerini yıkamaya gidiyor. Uzun uzun yıkıyor, dirseklerine kadar, sağlam kolu da, ötekini de."]] },
  carriedHome: { title: "Ölmüş olman gerekirdi", text: "Seni eve bir kapının üstünde taşıdılar. Braneth gömleğini kesti, sonra durdu. \"Lambayı yaklaştır,\" diyor birine. Delik orada, önden girmiş, arkadan çıkmış. İçine başparmak girer. Kan yok denecek kadar az, olan da tütüyor.\n\nO bakarken delik kapanıyor. Braneth kovanın üstüne oturuyor. \"Bu yüreğinden geçmiş,\" diyor. \"Yakınından demiyorum. Yeterince yüreğe elimi koydum ben.\"", c: [
    ["\"Yaram hep çabuk kapanır.\"", "\"Hayır,\" diyor Braneth. \"Kapanmaz. Low Sallow'da bir ay nezle yattın sen.\" Bacağın bütün gece sıcak. Sabah çarşafta senin biçiminde kavrulmuş bir yer var."],
    ["Eline bir kor al, durana kadar tut", "Avucunda sönüyor, belki de avucunun içine giriyor. Delik pembe bir iz oluyor, sonra o da yok. Braneth unun arkasına, tarihlerin altına bir şey yazıyor, ne yazdığını söylemiyor."]] },

  // ---- The end of the night ----
  reckoning: { title: "Geriye kalan", text: "Karın içinde dizlerinin üstünde, senin biçiminde, büyük de değil. Bir şeye benzemeye çalışmayı bırakmış. Çevrende insanlar ayağa kalkıyor. Sevinen yok. Sana bakıyorlar, bakabilmek için ellerini gözlerine siper ediyorlar.\n\nDünyanın bütün korkusu avluda, sahipsiz yatıyor. Gökte tam senin boyunda bir boşluk var. Sandalyeden kalkar gibi kalkıp oraya geçebilirsin, bir daha da inemezsin. O biçimin altında bir yerde de öldürdüğün tanrı yatıyor, bunların hepsini eskiden o tutardı. \"{you},\" diyor Aeris. Yanına yaklaşan bir o. Yenini tutmuş, sendeki ışık onun parmaklarında da var. \"Ne yapacaksan,\" diyor, \"kendi yüzünle yap.\"", c: [
    ["Boş yeri al", "Eğilip topluyorsun, hepsini, mahzeni, kapıdaki vuruşu, ertesi sabahı. Ağır, ama tutabiliyorsun. Sonra ayağa kalkıyorsun. Kalkman bitmiyor. Bu yanda duyduğun son şey, yenini çeken küçük bir el."],
    ["\"Bu tek kişilik iş değildi. Sıradaki nöbet kimin?\"", "Bir tanrıya ağır gelmemişti. Uzun gelmişti. Bunca zaman bir kişi çıkıp da, sen git yat, bende, dememişti. Kimse soluk almıyor. Sonra {hand} avluyu geçip çıplak elini uzatıyor. \"Gece yarısına kadar,\" diyor. \"Gece yarısına kadar her şeye dayanırım.\" Arkasında bir sıra oluyor, ucu kapının dışında. Kirel lonca defterini açmış, adları yazıyor."],
    ["\"Kalk.\" Bunu öldürdüğün tanrıya söyle", "Bir kere daha diz çöküyorsun, son kez söylüyorsun, bu sefer seninkilerden birine değil. Kardaki şey senin biçimini bırakıyor. Ayağa kalkan, dokuz yaşlarında, yalınayak bir kız. Tepelerden yaşlı. Alevi bacağından kıymık çıkarır gibi çekip alıyor. \"Geciktin,\" diyor on üçüncü tanrı. Bacağın acıyor. Pembe, incecik, acıyor, yüksek sesle gülüyorsun. Sonra yenini kimsenin tutmadığını fark ediyorsun."]] },
};

export const story = {
  /** Title, what it says under it, and the name of the act where one begins. The first is over the opening. */
  chapter: [
    ["On Üçüncü Alev", ""],
    ["Eşik ayı", "Kapıların tanrısı. Bu gece herkes kapısını aralık bırakır, nedenini söylemez.", "Bir. Lonca"],
    ["Don ayı", "Kar artık dinmeliydi. Herkes öyle diyor."],
    ["Tohum ayı", "Yine de ektiler. Toprağı kazmayla kırmak gerekti."],
    ["Su ayı", "Hâlâ kuyularda duruyor, üstü kabuk bağlamış."],
    ["Yol ayı", "Ormana giden izler var, yemek de sofrada.", "İki. Alev"],
    ["Başak ayı", "Beyaz çıktı, bir karış boyunda."],
    ["Öğle ayı", "Yılın ortası. Lambalar üçte yakılıyor."],
    ["Terazi ayı", "Taht'ta biri seni tartıyor."],
    ["Türkü ayı", "Artık her handa söylüyorlar, hepsi aynı yerde duruyor."],
    ["Duman ayı", "Hiç rüzgâr yok. Geceleri herkes avlusunda duruyor, ne beklediğini söyleyen yok.", "Üç. Sönüş"],
    ["Bıçak ayı", "Gökte birkaç ışık kaldı. Herkes saymayı öğrendi."],
    ["Mezar ayı", "Bahar ne zaman diye soran yok."],
    ["Adı olmayan ay", "Bir adı vardı. Birinin söylemesi gerekecek."],
  ],
  begin: "Ateşi yak", next: "Devam et", enter: "İçeri gir", dark: "Karardı, geri alınmadı: {names}.",

  goal: {
    light: "Eldeki bütün para bu konağa gitti. Seni indirdiklerinde avcunda bir kor vardı, tenekesinde hâlâ yanıyor. Onu ocağa koy.",
    hire: "Bunu tek başına yapamazsın, Kirel de yapamaz. Tezgâhtaki yabancılarla konuş. İlkinin parası ödendi.",
    send: "Bataklıkta iş var. Tahtayı oku, kimin varsa yolla.",
    end: "Yola çıktılar. Günü bitir, gece geldiğinde burada ol.",
    coming: {
      grukthak: "Bazı geceler bataklıktan davul sesi geliyor. Oradan {n} gün içinde bir şey çıkacak.", redLedger: "Kral Yolu'nda perdeleri kapalı arabalar görülmüş. Kimin olduğunu {n} güne öğreniriz.", barrowKing: "Höyüklerin altında bir çan var, gittikçe yükseliyor. Bu gidişle {n} gün.",
      digger: "Diken Ormanı'nda geceleri bir şey kazıyor. Kirel bundan konuşmak istemiyor. {n} gün.", lampwright: "İçinde karanlık olanlar şifa için Aziz Orrin'e çıkıyor, inen yok. {n} gün.", daykeeper: "Akademi geçitteki kulesinden haber alamıyor. {n} gün.",
      chosen: "Taht sana bakmaya birini yolluyor. {n} gün.", oldBearer: "Vadi'nin dibinde bir ateş yanıyor. {n} gün.", lucan: "Lucan artık meydana gelmiyor. {n} gün.",
      fourFaces: "Hayvanlar yine kapının önünden geçiyor. {n} gün.", choir: "Rüzgâr uygun esince Vadi'den türkü sesi geliyor. {n} gün.", her: "Diken Ormanı'na gitti. {n} gün.",
    },
    party: "Dört kişilik ekip eve daha sık döner. Tezgâhta hâlâ adam var.",
    boss: {
      grukthak: "Gruk'thak bataklıkta kendine duvar örmüş, gözü Vadi'de. Bataklık düşmeden işini bitir, nedenini de öğren.", redLedger: "Kral Yolu Kızıl Defter'in elinde, insan satın alıyor.", barrowKing: "Tepenin altında çan çalıyor. Höyük Kralı uyuyamıyor.",
      digger: "Diken Ormanı'nda kolları toprak içinde bir şey kazıyor. Kirel acele etmeni istiyor.", lampwright: "Fenerci, Aziz Orrin'in altında bir lambayı besliyor. İn, durdur onu.", daykeeper: "Gün Sayan geçitte günleri kısaltıyor.",
      chosen: "Taht'ın Adayı Kral Yolu'nda, seni adınla soruyor.", oldBearer: "Vadi'nin dibinde çok yaşlı biri oturuyor. Oraya ilk o gelmiş.", lucan: "Lucan Kral Yolu'nda bekliyor, kılıcı var, eldiveni yok.",
      fourFaces: "Dördünüz Diken Ormanı'nda duruyor. Oysa hepiniz evdesiniz.", choir: "Koro Vadi'de. Son kıta onda.", her: "Onu eve getir.",
    },
    captain: "Senden önceki hancı hâlâ Diken Ormanı'nda yürüyor. Buna bir son ver.",
    beacons: "Yıldızlar sönüyor. On iki tepe var, her diyarda iki tane. Yanana kadar başlarında dursunlar diye birilerini gönder.",
    main: "Ayakta durabilecek bir lonca kur. Neyi öldürdüğünüzü de öğren.",
    main2: "Aeris Diken Ormanı'nda gömülü. Aeris mutfakta. Sen ne yaptın, onu öğren.",
    paid: "Aeris Diken Ormanı'nda gömülü. Aeris mutfakta. Sen ne yaptın, parayı kim verdi, ikisini de öğren.",
    main3: "On üçüncünün tuttuğu ne varsa başıboş dolaşıyor. Yılın son gecesi bu kapıya gelecek. Hazır ol.",
    last: "Dinlendir. İyileştir. Artık yolladığın hiçbir şey vaktinde dönmez.",
  },
  /** The page at the back of the book. */
  question: {
    fled: "Gruk'thak da iki yüz kişiyle kaçmış. Duvarını ona karşı örmüş.",
    title: "Neyi öldürdük?", empty: "Henüz bir şey yazılmadı.", answer: "Bir cevap yaz", yours: "Yazdığın:", ask: "Türkü ona canavar diyor. Yanlış cevapla yalnız o geceyi kaybedersin. Doğrusu, son gece işine yarar.", wait: "Mürekkep hâlâ ıslak. Bir gece uyu üstüne.", paid: "Parayı kim verdi?", left: "Öğrenilecek {n} şey daha.", early: "Bir şey yazacak kadar bilmiyorsun. Önce {n} şey daha.",
    options: { beast: "Bir hayvan", sorcerer: "Bir büyücü", dead: "Ölmüş bir şey", faces: "Kendi korkularımız", alive: "Hiçbir şeyi. Kaçtı", god: "Bir tanrı" },
    clue: {
      flee: "Hayvanlar hâlâ ondan kaçıyor, Vadi'den aşağı. Oysa öleli dört yıl oldu.",
      faces: "Bir biçimi yoktu. Bizimkini aldı. Her birimiz en çok neyden korkuyorsa onu gördü.",
      fire: "Gözcü o gece yoldan ikinci bir ışığın indiğini görmüş. Kimsenin elinde lamba yokmuş. Benim ateşimde odun yok.",
      home: "Bu evden hiç çıkmayanların içinde de karanlık var.",
      song: "Türkünün bir son kıtası var. Bulan yok, Kovuklar onu mırıldanıyor.",
      kept: "Ölüler neyden korkuyorsa kapıda birine verir, öyle uyurmuş. Dört kış önce kapıda alacak kimse kalmamış.",
      captain: "Biz öldürmeden önce kapı kapı geziyordu. Açan herkes, ha, sen misin, demiş.",
      grave: "Aeris Diken Ormanı'nda gömülü. Tek kesik.",
      lamp: "Aziz Orrin'in altında on üç lamba var. On üçüncüsü dört yıldır yağ istiyor.",
      days: "O geceden beri günler kısalıyor. Hepsi. \"On üç ışık vardı.\"",
      list: "Sıralama en iyilerin listesi değil. Bir alev boş kalınca sırada kim var, onun listesi.",
      word: "Çok yaşlı biri önümde diz çöküp bana yalnız dualarda geçen bir kelimeyle seslendi. İçinde bizim adımız var.",
      fee: "O gece için bize doksan verildi. Çiftlik bir inek satmıştı. Bir inek on bir altın.",
      noon: "Gün Sayan'ın duvarında bir öğle eksik, biz yukarı çıkmadan dokuz gün önce. Kendi kulemizdeki gözcü buluttandır demiş.",
      boys: "Taht o boş yere çocuk büyütmeye, yer boşalmadan dokuz yıl önce başlamış.",
      name: "Çiftliğe adlarımızı söyleyen biri var. Oturmamış. O gidene kadar hava hiç kararmamış.",
      lamps: "Bizi o masadakilerin hiçbiri çağırmamış. Yıldızlar sönüyor, on iki lambanın on ikisi de yanıyor. Tanrılar ölmüyor. Saklanıyorlar. Neyden, söyleyen yok.",
      carried: "Beş kişi girdik. Beş kişi çıktı, biri hâlâ içerideydi. Ona kalk dedim, bütün lambalar söndü.",
    },
  },
  /** The night when it is said. A wrong answer costs nothing but one more look at what is on the table. */
  table: {
    ask: "Bulduğunuz ne varsa uzun masanın üstünde. Solira parçaları birbirine değene kadar itiyor. Bilmek onun işi. Ağzını açıyor, kapatıyor.\n\n\"Yok,\" diyor. \"Sen söyle, daha iyi. Biz neyi öldürdük?\"",
    written: "Bulduğunuz ne varsa uzun masanın üstünde. Solira ağzını açıyor, Kirel lonca defterini önüne koyuyor. Son sayfa açık, senin yazın. İki kere okuyor. Okuyacak pek bir şey de yok.\n\n\"Yüksek sesle söyle,\" diyor Solira.",
    wrong: {
      beast: "\"Bir hayvan ölünce bir hayvan eksilir,\" diyor Solira. Üstü küçük çizgilerle dolu bir kâğıdı önüne itiyor. \"Bu ölünce öğle vakti kısaldı.\"",
      sorcerer: "\"Onların çoğunu tanırdım,\" diyor Solira. \"Arayan olmadı.\" Önüne boş bir yağ küpü koyuyor. \"Kimse fark etmesin diye biri dört yıldır on üçüncü lambayı besliyor.\"",
      dead: "Braneth başını sallıyor. \"Onu en çok arayan ölüler,\" diyor. \"Neyden korkuyorlarsa kapıda ona verirlerdi, ıslak palto gibi. İnsan bunu kendi gibisine yapmaz.\"",
      faces: "\"O, taşıdığı şeydi,\" diyor Solira. \"Ben sana sepette ne vardı diye sormadım. Sepeti kim taşıyordu, onu sordum.\"",
      alive: "\"O zaman kimse sıradakini aramazdı,\" diyor Kirel. Eski deriyi sağlam eliyle önüne itiyor. Üstünde yazıyor: Bir alev boş kaldığında en yukarıda duran.",
    },
    dark: "Masanın ucundaki mum sönüyor. Sonra yanındaki. Sonra sırayla hepsi, kimse elini sürmedi.\n\nKaranlık olmuyor. Masadaki her yüzü görebiliyorsun. Onları neyin ışığında gördüğünü anlaman biraz sürüyor.",
    told: "Kapıda Aeris elindeki ekmeği bırakıyor.",
    untold: "Mutfak kapısının ardında Aeris türkü söylüyor. Hep durduğu yerde duruyor.",
  },
  /** After the fight on the grave. Nothing here says how to tell them apart, except the cold. */
  two: {
    look: "Kestiğin şey mezarın üstünde yatıyor, ıslak kâğıt gibi dağılıyor. Yüzü karının yüzü. İki tane daha var, taşın iki yanında, aynı mavi elbiseyle.\n\n\"Hangimiz olduğunu bilemezsin demişti,\" diyor biri. \"Onu bana demişti,\" diyor öbürü.",
    ask: "\"Üşüyor musun?\"",
    asked: "\"Her gece,\" diyor ikisi de. \"Her gece bunu soruyorsun.\" Aynı kelimede susuyorlar, dönüp birbirlerine bakıyorlar.\n\nHava çok soğuk. Öyle bir soğuk ki, insanın ağzından çıkan söz görünüyor.",
    left: "Soldakinin elini tut", right: "Sağdakinin elini tut",
    knew: "Arkanda öbürü adını söylüyor. Gittikçe alçalan bir sesle söyleyip duruyor, sonunda karda yalnızca bir palto kalıyor.\n\n\"Nasıl bildin?\" diyor Aeris.\n\n\"Nefes alıyordu,\" diyorsun.",
    wrong: "Eli sıcak, elini kavrıyor. Nefesini veriyor. Öyle memnun ki. Sonra boynunda bir bıçak, bıçağın öbür ucunda Aeris.\n\n\"Nefes alan oydu,\" diyor Aeris. Bıçağı silerken yüzüne bakmıyor.",
    evening: { knew: "\"Nefes alıyordu,\" diyor Aeris bir süre sonra, kimseye bakmadan, gözü tabağında, gülüyor.", wrong: "\"Onun elini tuttun,\" diyor Aeris bir süre sonra. \"Kızgın değilim. Gördüğümü bil istedim.\"" },
  },
  supper: { ate: "\"Bu sefer içimde kalıyor,\" diyor Aeris, yalnız senin duyacağın kadar. Demek o gece uyanık olduğunu biliyormuş.", leftIt: "\"Bundan sonra kendi tabağına bak,\" diyor Aeris, ekmeğin son parçasıyla tabağı sıyırıyor." },
  /** What a scene says at the end of itself, to somebody who has done a certain thing (or, with no:, has not). Read by `echoes` in screens/say.ts. */
  echo: {
    firstGrave: { "cast:torga": "Torga köşelere bakmış. \"Bunu eli alışık biri kazmış kuzum,\" diyor, pek yüksek sesle değil." },
    aerisSong: { "cast:ithil": "Sıranın ucunda Ithil iki eliyle atkısına bastırıyor. Altında bir şey mırıldanıyor, ezgiyi de tutturuyor." },
    ledgerBook: { "cast:vola": "Vola parmağını sütunda gezdiriyor, bir yerde duruyor. \"Bunu ona ben götürdüm,\" diyor. Yanında hangi kelimenin yazdığını söylemiyor." },
    kingsCrown: { "cast:orsik seen:orsikEnd": "\"Ön sırada hâlâ bir boşluk var mıydı?\" diyor Orsik. Bakmak kimsenin aklına gelmemiş." },
    gotUp: { "cast:nimue": "Nimue başını masadan kaldırmıyor. \"Bugündü,\" diyor. \"Bende bugün diye yazıyordu.\"" },
    shamanFire: { "cast:krusk": "Krusk duvarın hangi yana baktığını soruyor, söylüyorlar. \"O hiçbir şeyden kaçmazdı,\" diyor Krusk. \"Ondan ben kaçtım.\"" },
    given: { "dead": "Çitin oradakiler gitmiş. Bahçe kapısını da arkalarından kapatmışlar." },
    risen: { "lampKept": "Aziz Orrin'in altında yaşlı bir adam yağ küplerini kaldırmış. Nedenini kimseye söylememiş.", "lampTold": "Aziz Orrin'in altına artık isteyen inip bakıyor. On üçüncünün altında yağ yok." },
    oneTable: { "told": "Benden önce öğrenmeyeceksin, demişti. Kuyudan kovanın sesi geliyor. Yerinden kıpırdamıyorsun." },
    aerisWindow: { "told": "\"Sana, o gece adımı söyledin, demiştim,\" diyor Aeris. \"Adım değildi galiba.\"" },
    supperForTwo: { "told": "\"Acıkmayı bekliyorum,\" diyor Aeris. \"Geri gelir sandım.\"", "no:told": "Söylemenin tam yeri. Ormandan beri dilinin ucunda. \"Soğumuş,\" diyorsun." },
    greatTable: { "did:ledgerBook.1": "Arkada duranların bir kısmı Kral Yolu'ndan yürüyüp gelmiş. Birinde hâlâ kardeşinin adının yazdığı sayfa var.", "did:ledgerBook.2": "Mareşal, Defter'in parası ne oldu, diye soruyor. Sana değil, masaya soruyor.", "lampKept": "Verdiğin kor başrahibin yanında, bir kavanozda, paltosunun altında.", "sentBack": "Mareşalin sandalyesinin arkasında yeni bir beyaz zırh duruyor, siperliği inik. Elleri çok küçük.", "orrin": "Çorbayı Orrin dağıtıyor. Mareşal ona teşekkür ediyor, hangisi olduğunu bilmiyor.", "spared": "En son dört adam girmiş, ayaklarında sağlam çizmeler. Kapının iki yanında duruyorlar, surda nöbet tutar gibi. Oswald onları görüyor, sayfayı çeviriyor." },
    household: { "cast:ulric": "Ulric herkesten önce davranıp elini sürgüye koymuş. \"Uyanığım,\" diyor.", "cast:sabine": "Sabine pencereden sayıyor onları, sonra ellerini yenlerine sokuyor, orada dursunlar diye.", "cast:corin": "Corin kapıya paltosuz gelmiş. \"Bunlar bir aşağıki çiftlik,\" diyor. \"Son çiftlik bizimki sanırlardı. Biz de bizimki sanırdık.\"", "cast:elowen.2": "Arkalarında, yolda bir çivi taşa değiyor. \"O değil,\" diyor Elowen. \"O benimle.\"" },
    fears: { "cast:norri": "Norri, benimki katır, diyor. Kimse sormuyor.", "cast:kelda": "\"Gece kapı çalınır,\" diyor Kelda, \"yol uzundur, varırım, ses yoktur.\" İpi eline iki kat dolamış.", "child": "Odun yığınındaki çocuk senden önce davranıyor. \"Hepiniz çıkıp gidersiniz diye,\" diyor. \"Çorba da ocakta kalır.\"" },
    corinEnd: { "seen:peddler": "Pencerenin önündeki sırada bir boşluk var. Oranın kuşunu görmüştün. En iyi masanda, bir çerçinin battaniyesinin köşesini tutuyordu, satılık da değildi." },
    kirelRoof: { "raised": "\"Birinden de hiç ses gelmiyor,\" diyor Kirel. \"Damda bir saat bekledim. Emin olayım dedim.\"" },
    twelfth: { "cast:joss": "Joss takvimin son yaprağını açmış, tezgâhın yanına iğnelemiş.", "cast:shautha": "\"Benimki daha önce biter sanırdım,\" diyor Shautha.", "did:kingsCrown.1": "Tepenin altındaki ölüler bahçe kapısına kadar gelmiş. İçeri girmiyorlar. Köpekli adam şapkasını çıkarmış.", "did:kingsCrown.2": "Tepenin altından yine vuruyorlar. Yavaş yavaş, pek kibarca.", "seen:prophet": "Basamakta, yanında dört çakıl duruyor. Oturduğunda yoktular.", "cast:vaelis.1": "Vaelis feneri alıp yine bahçe kapısına inmiş. Bitti demiştin ona. Sana bakıyor, karın üstündeki ışığa bakıyor, feneri söndürüyor.", "cast:vaelis.2": "Bahçe kapısında Vaelis dönmüş. Uzun uzun sana bakıyor, sonra fenerini söndürüyor." },
    starsOut: { "cast:halla": "Halla kapıya bakmaya gitmiş. Dönüp kapalı olduğunu söylüyor. Biraz sonra yine bakmaya gidiyor.", "cast:leof": "\"Onu satardım ben dostum,\" diyor Leof, başı yukarıda. \"Şişeyle. Yıldız ışığı. Tuzlu suydu.\" Gülen yok, en az gülen de Leof.", "cast:yorick.1": "\"Biri inip köye haber versin. Çöp çekelim,\" diyor biri. \"Olmaz,\" diyor Yorick, nedenini de anlatıyor. Artık iki cümle sürüyor.", "cast:yorick.2": "\"Biri inip köye haber versin. Çöp çekelim,\" diyor biri. Yorick çizmelerini giymiş bile." },
    lastEvening: { "cast:edmund.1": "\"Piers,\" diyor, ondan yalnız tuzu istemiş birine. \"Adım Piers aslında. Söylemem gerekirdi.\"", "cast:tamsin.1": "Tamsin dipteki pencereyi kapatmış, sırtını verip oturmuş.", "cast:tamsin.2": "Dipteki pencere bir karış açık. Tamsin'e kapat diyen yok.", "cast:holga": "Holga elini önlüğüne siliyor, Aeris'e uzatıyor. İlk defa. Aeris tutuyor. İkisi de hemen bırakmıyor.", "cast:sylvar.1": "Sylvar yanına bir elma koymuş, kabuğu tek parça soyulmuş. Bu sefer kâğıt yok.", "cast:sylvar.2": "Sylvar yanına katlı bir kâğıt koyuyor, üstüne de bıçağını. \"Vadesi yarın, hancı,\" diyor. \"Gecikeceğim.\"" },
    candidate: { "cast:vola": "\"On üç yıl önce kapalı bir araba sürdüm,\" diyor Vola. \"İçinde ne var, dedim. Defter'in hanımı, kalan hesap, dedi.\"" },
    lastVerse: { "cast:ithil": "\"Öğrendi işte,\" diyor Ithil'in ağzındaki ses. \"Benim saklamam gerekmiyor artık.\" O gece Ithil atkıyı bağlamadan yatıyor." },
    thirteenthLamp: { "cast:maud": "\"Çancımız sizdeymiş,\" diyor yaşlı birader. \"Ona söyleyin, o çanın yerine başkasını asmadık.\"" },
    shauthaAsk: { "cast:krusk": "\"Değirmen için de atmıştı,\" diyor Krusk, odanın öbür ucundan. \"Kemikler olur dedi.\"" },
    tamsinConfide: { "cast:hodur": "Aşağıda, kuzey kapısında Hodur konuşuyor. \"Hayır hanımefendi,\" diyor. \"Kız kardeşi olmaz.\"" },
    yorickConfide: { "cast:vaelis": "Kapının yanında Vaelis başını kaldırıyor. \"Bana, uzak mı, diye sordu,\" diyor." },
    ulricAsk: { "cast:corin": "\"Böreğin kenarını bize ayırırdı,\" diyor Corin, hiç ilk söze girmez oysa. \"Mutfak kapısından verirdi.\" Ulric, nasıl biriydi, diye soruyor, laf olsun diye sorar gibi." },
  } as Record<string, Record<string, string>>,
  /** What the house is afraid of, said into the dark while the day turns. */
  murmur: {
    any: ["Benim suçumdu, onlar da biliyor.", "Mahzen. Bu yaşta, hâlâ.", "Gittiğimi kimse fark etmeyecek.", "Bahçe kapısını açık bıraktım.", "Adımı duyacağım, döneceğim.", "Yalnızca nazik davranıyorlar.", "Ya iyi günler bunlarsa.", "Biri soracak, ben de söyleyeceğim."],
    dead: ["{dead} seslendi, duymazdan geldim.", "{dead'in} yatağında yatıyorum.", "{dead'in} sesini unutmaya başladım."],
    unpaid: ["Cuma günü de para olmayacak.", "Türküsü söylenenler biz olacağız, o da gülünç bir türkü olacak."],
    corrupt: ["Artık acımıyor. {hero} bundan korkuyor.", "{hero} hoşuna gitmesinden korkuyor."],
    wounded: ["{hero} sargının kokusundan korkuyor.", "Kapanacak, kaskatı kalacak, {hero} işe yaramayacak."],
    away: ["Bu gece yoldakilerin hepsi aynı ağaçtan korkuyor.", "Dışarıdakilerden biri uyanık. Bir mektup yüzünden."],
    late: ["Sabah olmayacak.", "Olacak.", "Ne yapacağını biliyorsun. Bilmiyorsun.", "Bu gece hepsi. Aynı şeyden."],
    flame: ["Sende bir tuhaflık var.", "Önce gölgenin kıpırdadığını gördüler.", "Bir gün bir şey söyleyeceksin, sahiden isteyerek."],
    known: ["Senden korkuyorlar. Sana çay getiriyorlar.", "Gideceksin, hem de bizim için.", "Aeris, onun için kalmandan korkuyor."],
  },
  /** Who they are, and what they say when you meet. */
  boss: {
    grukthak: ["Kemikyiyen Gruk'thak", "Duvarını yanlış tarafa ördü", "\"Arkanızda! Ben değil! Arkanızda!\""],
    redLedger: ["Kızıl Defter", "Karış hesabı ödüyor", "\"Ellerini göster. Hah. Bu, para eder.\""],
    barrowKing: ["Höyük Kralı", "O da uyuyamıyor", "\"Sesinizi alçaltın. Daha yeni sakinleştiler.\""],
    digger: ["Kazıcı", "Dirseklerine kadar toprak", "\"Orayı değil. Orası olmaz. Size başka bir tane kazarım.\""],
    lampwright: ["Fenerci", "Dört yıldır onu yanık tutuyor", "\"Biraz daha istiyor. Hep biraz daha istiyor.\""],
    daykeeper: ["Gün Sayan", "Bitsin istiyor", "\"Sonu yarım geçiyor. Geç kaldınız.\""],
    chosen: ["Aday", "On üçüncü olsun diye büyütüldü", "\"Benden iyi misiniz, ona bakacağım. Buyurun, başlayın.\""],
    oldBearer: ["Bir Önceki", "Bir alev tuttu, yere bıraktı", "\"Sabah mı oldu? Öyleyse kim tutuyor onu?\""],
    lucan: ["Lucan Verros", "İkinci", "\"Kalkan yok. Seyirci yok. Öğrenelim bakalım.\""],
    fourFaces: ["Kendi dört yüzünüz", "Alıştırma yapmışlar", "\"Kalk,\" diyor seninki."],
    choir: ["Koro", "Kırk kişi, tek ses", "\"Alevi söndüren... alevi söndüren...\""],
    her: ["Gözünü kapatınca gördüğün", "Mavi elbise üstünde", "\"Yüzüme bakmadın bile.\""],
    fear: ["Dünyanın Korkusu", "Onu tutan yok", "Bir şey söylemiyor. Herkes duyuyor."],
    you: ["{you}", "Olabileceğin sen", "\"Kalkın,\" diyor, kalkıyorlar."],
  },
  /** Said once, as they begin on the thing they do to everybody. Each says where it will not reach. */
  great: {
    barrowKing: "\"Yatın,\" diyor hepinize, şefkatle. Sesi, girdiğiniz yere kadar ulaşmıyor.",
    digger: "Sizi tek tek gözüyle ölçüyor. Toprak ortadan yumuşuyor. Kenarlar hâlâ sert.",
    lampwright: "Kapağını açıyor. \"Biraz daha, o kadar. Her birinizden.\" Kendi ışığının yanında o çekiş yok.",
    daykeeper: "Saymayı bırakmış, yukarı bakıyor. Girdiğiniz yerde günden biraz kalmış.",
    chosen: "\"Şimdi son soruyu soracağım. Bana yakın durmanız daha iyi olur.\"",
    oldBearer: "Elindekini yere bırakacak. Orada birinin durduğunu görmüyor. Kendi ışığının yanından ayrılma.",
    lucan: "\"Öyleyse hepiniz birden. Ortada kimi bırakacaksın, görelim.\"",
    choir: "Hepsi birden nefes alıyor. Yakınlarında, bunun yalnızca insan nefesi olduğu duyuluyor.",
    her: "\"Yüzüme bak.\" Hepiniz bakmaya başlıyorsunuz. Fenerin yanında bakmamak daha kolay.",
  },
  /** One line for each time a boss changes the fight. */
  phase: {
    grukthak: ["\"Daha! Kalkın, daha!\"", "\"ARKANIZDA DİYORUM.\""],
    redLedger: ["\"O hâlde faizini de ekleyelim.\"", "\"Defterdesiniz. Herkes defterde.\""],
    barrowKing: ["\"Kalkın. Misafir var.\"", "\"Bırakın uyusunlar. BIRAKIN UYUSUNLAR.\""],
    digger: ["\"O kadar hafifti ki. O kadar hafifti ki.\"", "\"O BUNU GÖRMEYECEK.\""],
    lampwright: ["\"Kapıyı kapatın, söndüreceksiniz!\"", "\"Bu da yanar. Bunların hepsi yanar.\""],
    daykeeper: ["\"Salı. Hayır. Artık salı yok.\"", "\"Öğle,\" diyor Gün Sayan, hava kararıyor."],
    chosen: ["\"Çok iyiydi bu. Şimdi şunu yapmam gerekiyor.\"", "\"Doğru mu yapıyorum? DOĞRU MU YAPIYORUM?\""],
    oldBearer: ["\"Çok ağırdı. Göreceksin.\"", "\"Ver onu. Bir tutayım. BİR TUTAYIM YETER.\""],
    lucan: ["\"Daha iyisi olsun. Sen bundan iyisin!\"", "\"İkinci olmayacağım. OLMAYACAĞIM.\""],
    choir: ["İki ses daha giriyor, üçlü yukarıdan.", "\"...alev olur, alev olur, alev olur...\""],
    her: ["\"İki gün yürüdüm.\"", "\"Söyle öyleyse. Kalk de. Bak bakalım hangimiz kalkıyor.\""],
    fear: ["Avludaki herkes, altı yaşındayken bildiği bir kokuyu duyuyor.", "Kapıyı Aeris tutuyor. Kirel önünden geçip çıkıyor, dönüp arkasına bakmıyor.", "Yere yatıyor. Her şey susuyor."],
    you: ["\"Üşüyor musun?\" diye soruyor Aeris'e. Ses tıpatıp senin sesin.", "\"KİM TUTACAK ONU, SÖYLE?\""],
    hollow: ["\"...sen misin?\""],
  },
  /** When it gets up again, once a round, until there is only one thing left to try. */
  despair: [
    "Kalkıyor. Üstünde tek iz yok. Şimdi senin yüzünü takmış.",
    "\"Başını kestik,\" diyor Kirel. \"Gözümle gördüm.\" O şey yine kalkıyor. \"Bunu nasıl öldüreceğiz?\"",
    "Braneth dua ediyor. Sonra susuyor, çünkü dua ettiği yerde kimse yok. O şey yine kalkıyor.",
  ],
  /** Before it is said, and after. */
  awaken: ["Cevap veren olmuyor.\n\nAğzında tek bir kelime var. Bu sefer ne olduğunu biliyorsun.", "Evdeki bütün lambalar sönüyor, kimsenin lambaya ihtiyacı kalmıyor. Avlunun öbür ucunda o, bu gece ilk defa bir adım geri atıyor."],
  /** Whoever you lost, or nobody. */
  lost: ["Kalkıyorlar. Hepsi. Sen yalnız avludakilere söylemiştin.", "Çitin orada kimse yok. Hepsini hayatta tutmuşsun."],
  /** The first time that one of yours goes down in front of you, once you have begun to know what you could say. */
  fallen: ["{hero} yerde", "Ortalık sessizleşti. {hero} yüzükoyun yatıyor. Kalkacak olan nasıl yatar, bilirsin. Bu öyle değil.\n\nAğzında bir şey var. Dört yıldır orada. Tek kelime, daha önce bir kere söyledin.", "Meydandaki bütün ateşler sönüyor. {hero} kalkıyor."], getUp: "Kalk", hush: "Bir şey söyleme",
  given: "Kılıcı bırakıyorsun. İhtiyacın olmayacak. Gece uyanmış bir çocuğa gider gibi kollarını açıp yürüyorsun. O kadar şaşırıyor ki karşı koymuyor.",
  faces: "Yoldan dört kişi geliyor. Hepsini yürüyüşünden tanıyorsun.",
  herself: "Aeris kalkıyor. Kimse ona bir şey dememişti.",
  rally: "Kapı açılıyor. Herkes dışarı çıkıyor.", rallyOld: "Kapı açılıyor. Alev Taşıyanlar çıkıyor.",
  end: {
    given: ["Sabah", "Sabah oluyor. İnce, sarı bir sabah, kimse ömründe bu kadar güzel bir şey görmemiş. Karda ev kadar geniş kara bir halka var, ortasında hiçbir şey yok.\n\nHava kararınca on iki yıldız hep birden çıkıyor, yoldan bir şey geçip gidince kapıya çıkanlar gibi. İnsanların korkusunu artık tutan yok. Herkeste yalnız kendininki var. O gece Aeris üşüyor, üşüyor musun diye soran yok. Türküyü baştan söylüyor, son kıtada bir kelimeyi değiştiriyor: bir adı olur. Diken Ormanı'nda biri taşı çevirmiş, o adı temiz yüzüne oymuş: {you}."],
    risen: ["Ayın bir adı var", "On üçü de yine yukarıda. On ikisi eskisinden biraz daha yakın duruyor birbirine. Harl'da son ayın adı neydi diye tartışıyorlar, meğer herkes biliyormuş. Çocuklar uyuyor. Eski askerler uyuyor. Ölüler korkularını ıslak palto gibi kapıda bırakıyor, biri de ellerinden alıyor.\n\nOnun bir zamanlar insan olduğunu hatırlayan yok. Eski hanı hep bir kadın işletti sanıyorlar. O kadın her yılın son gecesi pencerede bir lamba bırakıyor, sofraya iki tabak koyuyor. Sabah tabaklardan biri boş."],
    shared: ["Nöbet", "On üçüncü alev yine yanıyor, içinde tanrı yok. Bir sandalye var, bir battaniye, bir de Kirel'in yazısıyla bir ad listesi. Her gece loncadan biri orada oturup dünyanın korkusunu tutuyor. Sabah bir başkası geliyor. Sen git yat, diyor, bende. Artık evde herkesin saçında bir tel beyaz var. Deliren olmadı. Korku da bir daha yürümedi.\n\nBaharda tepelerden yalınayak yaşlı bir adam iniyor, ellerinde bir ışık. Altı bin yıldır oturmamış. \"Ben Öğle,\" diyor kapıda. \"Parayı ben vermiştim, inek hariç. Sizinle ben de çıkmalıydım.\" Sonra, \"Bu evde nöbet devralınıyormuş, öyle duydum.\" Aeris önüne bir tabak koyuyor. Sen adamın arkasına, yola bakıyorsun. On bir kişi daha var, sıra olmuş iniyorlar."],
    loosed: ["Öteki On İki", "Kız basamakta oturuyor, ayakları karda, üstünde senin palton. Alevi karda bulmuş, dokuz yaşındaymış. Biri yere bırakmış. Hiç ağır gelmedi, diyor. İnsanlar o kadar da korkmaz. \"Tanrılar korkar,\" diyor kız. Öteki on ikisi neyden korkuyorsa altı bin yıl ona doldurmuş, sonunda korku yürümüş. O zaman içlerinden biri bir çiftliğe inip senin adını söylemiş, ineğin üstünü de o tamamlamış, o gün hiç öğle olmamış. \"Bir tanrı neyden korkar?\" diyor Kirel. Kız sana bakıyor. \"Bir tanrıyı öldürmüş birinden.\"\n\n\"Yukarıda sönen olmadı,\" diyor kız. \"Senden saklanıyorlardı.\" Sonra yukarı çıkıyor. Aeris'i de elinden tutup götürüyor, sen gelene kadar saklayacak. Sende incecik bir bacak kaldı, bir de eski kılıcın. Tepelerin üstünde on iki yıldız sırayla yanıyor, her biri dönüp sana bakıyor. \"Kaç ettiler?\" diyor Kirel. Çizmelerini bağlamaya başlamış bile."],
  },
  /** One line for every morning that you have not seen. */
  unseen: { given: "Kılıcı bırakabilirdin.", risen: "Gökte bir boşluk vardı, tam senin boyunda.", shared: "Evdekiler seni seviyorsa, ona da söylediysen, biri elini uzatır.", loosed: "Yere yatırdığın biri daha vardı." },
  epilogue: "Sonra ne oldu", again: "Son geceye yeniden gir",
  fate: {
    you: {
      given: "Diken Ormanı'nda, büyük çamın altında bir taşı var. Önü hep süpürülmüş.",
      risen: "Karanlıkta, orada. Uzun süre uyuyamayan fark ediyor. Neyden korktuğunu söylemen yeter.",
      shared: "Artık çoğu gece uyuyor. En uzun gecenin nöbetini her yıl kendi tutuyor, başkasına bırakmıyor.",
      loosed: "Baharda tepelere çıktı. İncecik bir bacak, eski bir kılıç, bir de kimsenin yenemediği o dört kişi.",
      lost: "Sonunda bir şey söyledi. Ne dediğini duyacak kadar yakında kimse yoktu.",
      ruin: "Anahtarları kancasına astı, kapıyı çekti, evine, onun yanına döndü. Ateş bahçe kapısına kadar peşlerinden geldi.",
    },
    lived: "O kış kaldı, ertesi kış da. Nereli olduğunu öğrenen olmadı.",
    orrin: "O addan kırk kişi vardı. Taht'a mektup yazmış, ötekileri soruyor. Yemeğini masada yiyor.",
    died: "Yol kenarında bir taşı var, üstünde lamba. Onu yakmak birinin işi.",
    left: [
      "Ötekilerden bir gece fazla kaldı, yerleri süpürdü.",
      "Hiçbir şey almadı. Bardağını yıkayıp tezgâha ters bıraktı.",
      "Güneye gitti. Bir kere yazdı, ateş hâlâ yanıyor mu diye sordu.",
      "Yolun dönemecinde durdu, duman görünmez olana kadar baktı.",
      "Dokuz gecelik yevmiyesi içeride kaldı, kimseye söylemedi.",
      "En uzun gecede görülmüş, ters yöne gidiyormuş, elinde lamba.",
    ],
    walks: "Bir kere daha görülmüş, çok uzakta, ötekilerle kuzeye yürüyormuş.",
  },
};
