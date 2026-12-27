import type { CastText } from "../types";
export const mages: Record<string, CastText> = {
  sabine: {
    story: "Taburesini ateşe öyle yaklaştırmış ki eteğinin ucundan duman çıkıyor, eldivenlerini de çıkarmamış. Gözleri odayı dolaşıyor, her kafada bir kez duruyor. \"Sabine Roe. Öğretmendim,\" diyor. \"Bu insanların hepsi kapıdan mı girdi? Her birini girerken gördünüz mü?\"",
    arrive: "\"Burada kimlerin yattığını gösteren bir liste isteyeceğim. Adları ve yatakları.\"",
    quirk: "Ateşi Geç Söner",
    confide: {
      title: "Bir kişi fazla",
      text: "Sabine ötekilerin uyuduğu odanın önünde, koridorda, elinde mumla duruyor. \"O gece yirmi üç çocuk yatmaya çıktı,\" diyor. \"Yoklamayı karanlıkta yaptım, öyle severlerdi. Hepsi ses verdi. Sonra yatakların arasında yürüyüp her battaniyeye elimi koydum.\" Mumu eldivenine akıyor. \"Yirmi dört çocuk vardı.\"",
      c: [
        ["Yatakları onunla dolaş", "Yatakları birlikte dolaşıyorsunuz, sayı tutuyor. Sabine bir de tek başına sayıyor. Ondan sonra mumu elinden almana izin veriyor."],
        ["Ne yaptığını sor", "\"Uyanık olan tek öğretmen bendim,\" diyor. \"Yatakhanenin iki kapısı vardı, ikisinin de anahtarı bendeydi.\" Ateşin başına dönüp ellerini neredeyse alevlerin içine sokuyor."],
      ],
    },
    ask: {
      title: "Tartıyla satılan demir",
      text: "Bir çerçi tezgâha bir menteşe bırakmış; dirsekten bileğe kadar uzun, bir yüzü yanıp kapkara olmuş. Sabine menteşeyi elinden bırakmıyor. \"Okulumdan geriye ne kaldıysa, içinde hırsızlar yaşıyormuş,\" diyor. \"Sıra kapılara gelmiş. O kapıları ben kilitledim, ateşi ben yaktım, çatı çökene kadar da basamakta bekledim. Kapıların yalnız dış yüzünü gördüm. Sökülüp çivi olmadan önce iç yüzlerini de görmek istiyorum.\"",
      c: [
        ["Onunla okula git", "Boynundan bir anahtar çıkarıp eldiveninin içine, avucuna doğru itiyor. \"Güzel,\" diyor. \"Herkes sıkı giyinsin, lütfen.\""],
        ["Şimdi olmaz", "Menteşeyi kendi parasıyla alıyor. Yastığının altına koyuyor, sabah yanağında pas var."],
      ],
    },
    quest: "Okulun iki kapısı",
    end: {
      title: "Kapıların iç yüzü",
      text: "Hırsızlar iki kapıyı da sehpaların üstüne yatırmış, parçalamaya hazırlanmışlar. Sabine ilk kapıyı tek başına çeviriyor. İç yüzü yanmış, dümdüz. Eldivenini çıkarıp parmaklarını aşağılarda, bir çocuğun eli nereye yetişirse orada gezdiriyor. \"Kimse tırmalamamış,\" diyor. \"Kapının kolunu deneyen bile olmamış.\" Arkasında, külün içinde yatakların demir iskeletleri duruyor. Hepsi bu tarafa çevrilmiş.",
      c: [
        ["Yoklama bitene kadar yanında kal", "Çocukların adlarını ezbere biliyor, her addan sonra biraz bekliyor. Sonra anahtarını kilide sokup orada bırakıyor. Dönüşte daha bir mil gitmeden paltosunun düğmelerini çözüyor."],
        ["Yatakları say, ona söyle", "Yirmi dört tane. \"Yirmi dördüncüye de yatak getirmişler,\" diyor Sabine. \"Sandık odasından. Altı çocuk ancak taşır.\" İki kapıyı da yattıkları yerde kilitleyip anahtarı saklıyor. O günden sonra elleri hiç titremiyor. Isınmıyor da."],
      ],
    },
    barks: ["Ateşe yaklaşın. Hepiniz.", "Herkes burada mı? Adlarınızı söyleyin.", "Bir nefes fazla duyuyorum.", "Sonbahardan beri üçüncü çift eldivenim.", "Kapı dışarı doğru açılmalı. Bunu unutmayın.", "Soğuğu içeri kim aldı? Biri aldı."],
    late: ["Bu gece yoklama yapacağım. Ses verin.", "Yakın dersem yakacaksınız."],
    battle: ["Gözler tahtada.", "Herkes yerinde otursun.", "Kim eksik? Kim?"],
    fear: "Sabine Roe bu gece hepinizi sayacak. Sayı doğru çıkar da inanamam diye korkuyor.",
    epilogue: "Sabine Roe dört yol ağzında bir okul açtı, okulun hiçbir kapısında kilit yok. Yoklamayı hâlâ karanlık bastıktan sonra yapıyor. Bir yaz onu eldivensiz görmüşler.",
    lost: "Sabine Roe'yu içeri taşıdıklarında eldivenleri yoktu, elleri de sıcaktı. Akşama kadar sıcak kaldı.",
  },
  nimue: {
    story: "Önündeki tahta bardağı yanında getirmiş. Hanın kaşığını da bardağın yanına ters kapatmış. İçeri her gireni bir süzüyor, sonra çabucak gözünü yere indiriyor. \"Nimue,\" diyor. \"Yemeğini sıcakken ye, olur mu? Bir sebebi yok. Herkese söylerim.\"",
    arrive: "\"Gelirim. Varsa, penceresinde cam olmayan bir oda isterim.\"",
    quirk: "Sıradakini Bilir",
    confide: {
      title: "Kız kardeşine söylediği",
      text: "Dışarısı kararınca cam aynaya döndüğü için Nimue şalını pencereye asmış. \"Bir kez birine söyledim,\" diyor. \"Kız kardeşim doğum gününde ne zaman öleceğini sordu, ben de şarap içmiştim. İlk karda, dedim. Ysane teşekkür etti, çöreği kesmeyi bitirdi. Hafta dolmadan da çekip gitti, öldüğü gün yanında olmak zorunda kalmayayım diye.\"",
      c: [
        ["Ysane nasıl biriydi, sor", "\"İskambilde berbattı,\" diyor Nimue. \"Hile yaparken şarkı söylerdi.\" Mum bitene kadar anlatıyor, o süre boyunca dosdoğru sana bakıyor, gözünü hiç kaçırmıyor."],
        ["Ne kadar vaktin kaldığını sor", "Çiviye astığı şalı düzeltiyor. \"Yarın kalın paltonu giy,\" diyor. Ağzından başka laf alamıyorsun."],
      ],
    },
    ask: {
      title: "Bu kış, bir gün",
      text: "Aranızda siyah bir beze sarılıp bağlanmış bir ayna duruyor. \"Aynaya bir kez baktım,\" diyor Nimue. \"Öleceğim gün bu kışın içinde. O gün gelmeden öğrenmek istiyorum, gördüklerim hiç doğru çıkmış mı.\" Düğümü yokluyor. \"Avcının biri Diken Ormanı'nda örümcek ağı bürümüş bir kulübeden söz etti. Eskiden orada bir kadın ona böğürtlen reçeli satarmış. Şarkı da söylermiş.\"",
      c: [
        ["Kulübeyi aramaya git", "Heybesine önce aynayı koyuyor, sonra ekmeği. Kapıdan dönüp sana yemeğini bitirmeni söylüyor."],
        ["Şimdi olmaz", "\"Tabii,\" diyor Nimue. \"Başka bir gün.\" Bunu kimseye dediğini duymamıştın. Yüzüne bakılırsa o da duymamış."],
      ],
    },
    quest: "Ağ bürümüş kulübe",
    end: {
      title: "Son kavanozdaki yıl",
      text: "Ağları kesip kapıyı açıyorsunuz. Kulübe süpürülmüş, boş; paspasta çizme yok. Raf boyunca böğürtlen kavanozları dizili, her birinin üstünde yuvarlak bir yazıyla yılı yazıyor. Nimue hepsini sonuna kadar okuyor, sonra sondan başa bir daha okuyor. \"Kız kardeşim Ysane gününü atlatmış,\" diyor. \"Üç yıl daha yaşamış, reçel yapa yapa.\" Elindeki ayna hâlâ bağlı.",
      c: [
        ["Aynayı ona tut", "Bir nefes verecek kadar bakıyor. \"Ya,\" diyor. \"Günümün yeri değişmiş.\" Yeni gününü söylemiyor. Dönüş yolunda yarım kavanoz reçeli kaşıkla yiyor, kaşığın sırtında kendine bakıyor."],
        ["Hava kararmadan onu eve götür", "Aynanın bezini çözmüyor. \"Demek ecelle pazarlık olurmuş,\" diyor Nimue. O gece handaki herkese, nereden başlayacağına karar veren bir kadın gibi, insanı rahatsız edecek kadar uzun uzun bakıyor."],
      ],
    },
    barks: ["Annene mektup yaz. Bir sebebi yok.", "Şu pencereyi örter misin, lütfen?", "Son lokmayı sen ye. Hadi, ye.", "Senin son gününe baktım hancı. Yok öyle bir gün.", "Ben hoşça kal demem. Basamağa dikkat et, derim.", "İnsanlar sorar. Bilmek istediklerini sanırlar."],
    late: ["Kapıyı çalanın tek bir gecesi kalmış. Bizim de.", "Sabah sor bana. Lütfen, sabah mutlaka sor."],
    battle: ["Bugün yanımdan ayrılma.", "Şimdiymiş. Üzgünüm.", "Biliyordum. Ben biliyordum."],
    fear: "Nimue bir sorudan korkuyor, o da seninle ilgili. Cevabı hazır, ama cevap bir tarih değil.",
    epilogue: "Nimue üç köyde ölüm döşeğindekilerin başında bekliyor. Hep vaktinde geliyor, nereden bildiğini hiç söylemiyor. Kendi evinde, kapının yanında bir ayna var. Üstünü örtmemiş.",
    lost: "Nimue o hafta bütün borçlarını ödemiş, iyi battaniyesini de evin en küçüğüne vermişti. Bunu kimse fark etmemişti.",
  },
  orsik: {
    story: "Biri lambayı tezgâhın ucuna çekmiş, altında sakalı mürekkepli bir cüce oturuyor. \"Orsik,\" diyor. \"Birincisi, masrafımı çalışarak ödeyebilirim. İkincisi, duyduğuma göre Vadi'ye gitmişsiniz. Oradaki otuz sekiz çiftlik hakkında yazdım. Oradaydılar yani.\" Sen nasıl bittiğini göremeden kitabını kapatıyor.",
    arrive: "\"Kabul ediyorum. Geri alıyorum. Masa varsa kabul ediyorum.\"",
    quirk: "Kenar Notları",
    confide: {
      title: "Kopan sayfa",
      text: "\"Bana ne gördüğünüzü söyleyin,\" diyor Orsik. Koca kitabın en arkası açık duruyor. Son sayfa aceleyle koparılmış; ciltte başparmak eninde bir şerit kalmış, satır başları da şeridin üstünde. \"Birincisi, bu benim mürekkebim. İkincisi, bu benim el yazım. Üçüncüsünü hatırlamıyorum.\" Gözlüğünü çıkarmış. \"On dokuz yıllık emek. Herkese sayfayı bir hırsız koparmış dedim hep.\"",
      c: [
        ["Kalan şeridi onunla oku", "Yazılanların çoğu rakam. Son satır \"Artık\" diye başlıyor, yırtık da tam oradan geçiyor. Orsik o kelimeyi temiz bir kâğıda yazıyor, arkasında boşluk bırakıyor."],
        ["Yazarken neredeymiş, sor", "\"Kral Höyükleri'ndeydim, evvelki yaz,\" diyor. \"Otlar biçilirken içeri girdim. Koltuğumun altında kitapla çıktığımda elma topluyorlardı.\" Boğazını temizliyor. \"Bunu kötü not tutmama yormuştum.\""],
      ],
    },
    ask: {
      title: "Bakılacak bir kaynak",
      text: "Orsik'in en iyi cüppesine kil bulaşmış, o farkında değil. \"Bir mezar soyguncusundan bir gözlük satın aldım,\" diyor. \"Kral Höyükleri'ndeki bir yan odada, taş bir sıranın üstünde duruyormuş. Bir âlimin işine yarar diye düşünmüş.\" Gözlüğü kendi burnundan çıkardığının yanına koyuyor. İkisi aynı ustanın elinden çıkma, sol saplarında da aynı eğrilik var. \"O sırayı yerinde incelemek isterim.\"",
      c: [
        ["Onunla oraya in", "\"Not edildi,\" diyor Orsik. Merdivene kadar gidiyor. \"Teşekkür ederim,\" diye ekliyor, bunu da yazıyor."],
        ["Şimdi olmaz", "\"Ertelendi,\" diyor, sayfanın kenarına bir işaret koyuyor. Sonra eski gözlüğü takıp deniyor, hemen çıkarıyor."],
      ],
    },
    quest: "Höyüklerde bir taş sıra",
    end: {
      title: "Son sayfa",
      text: "Yan odadaki taş sıraların hepsi dolu. Orsik feneri alçakta tutmanı rica ediyor. En önde bir cüce eninde tek boşluk var; orada bir sayfa duruyor. Orsik sayfayı ciltte kalan şeride tutuyor, kenarlar uyuyor. Bir çizelge bu: otuz sekiz hane, her birinde kaç kişi yaşadığı, sonra otuz sekiz sıfır, sütunun başlığı karalanmış. En altta son satır: \"Artık üşümüyorum.\"",
      c: [
        ["Onu gün ışığına çıkar", "Otların üstünde hokkasını açıyor, son satırın altına \"Bunu geri alıyorum\" yazıyor. Eli öyle titriyor ki iki kez imzalaması gerekiyor. Senden şahit olmanı istiyor, oluyorsun."],
        ["Sayfayı yerine takmasını söyle", "O gece sayfayı siyah iplikle yerine dikiyor. Her sabah okuyor, başparmağıyla da sayfanın sonunu kapatıyor. \"Aşağıda bir şey bana iyi davrandı,\" diyor Orsik. \"Ne olduğunu tespit etmek niyetindeyim.\""],
      ],
    },
    barks: ["Bu bir tahmin. Beğendim, ama tahmin.", "Birincisi, mürekkebimi kim yerinden oynattı?", "Otuz sekiz bölüm. Hepsi aynı bitiyor.", "Odun hep istifliydi. Kimse buna değinmiyor.", "Koca bir yaz kaybettim. Bakmadığım yer kalmadı.", "Çorba hakkında söylediğimi geri alıyorum."],
    late: ["Bir bölüm daha için yer bıraktım.", "Birincisi, sağ kalın. İkincisi yok."],
    battle: ["Birincisi.", "Bakınız, not bir ila yedi.", "Üstünü çizin. Çizin."],
    fear: "Orsik, kendi el yazısıyla \"mutluydum\" diye yazılmış bir sayfa bulmaktan korkuyor.",
    epilogue: "Orsik kitabını baharda bitirdi. Otuz dokuz bölüm oldu; en uzunu sonuncusu, çünkü o bölümde sönen hiç kimse yok. Düzeltmelere başladı bile.",
    lost: "Orsik'in kitabı onsuz döndü. Temiz bir sayfaya tarihi, havayı ve \"Birincisi\" kelimesini yazmıştı.",
  },
  ulric: {
    story: "\"Yavaş dök. Yangın söndürmüyorsun,\" diyor yaşlı adam, sonra söylediğine pişman olmuş gibi bakıyor. Önünden uzanıp maşayı alıyor, ellerine bir kez bile bakmadan ocağı küllüyor, hem de senden iyi yapıyor. Adının Ulric Fenn olduğunu söylüyor. Az sonra da adını sana söyleyip söylemediğini soruyor.",
    arrive: "\"Ne iş olsa yaparım hancı. Yeter ki anahtar işi olmasın.\"",
    quirk: "Ocak Ustası",
    confide: {
      title: "Eskiden tanıdığı bir adam",
      text: "Gece yarısını çoktan geçmiş, Ulric'in bardağı boş, yine de doldurtmamış. \"Marl'daki hanın hancısını tanırdım,\" diyor. \"Vadi'de. İri adamdı. İçkiyi severdi. Kapı çalındığında uyanıktı. Karısı adını iki kere seslendi, o da yattığı yerden uyuyan biri gibi soluk aldı.\" O soluğu sana taklit ediyor. Çok iyi yapıyor. \"Kapıya onun yerine kadın indi. Adama ne oldu, unuttum.\"",
      c: [
        ["Bırak bildiği gibi anlatsın", "\"Karısını tanısan severdin hancı,\" diyor. \"Adam severdi.\" Bardağını masaya ters kapatıyor, ilk defa merdiveni yardımsız buluyor."],
        ["O adamın kim olduğunu bildiğini söyle", "\"Biliyor musun?\" diyor Ulric. \"Benden ilerdesin o zaman.\" Ertesi sabah sana yanlış bir adla sesleniyor, düzeltecek misin diye bekliyor."],
      ],
    },
    ask: {
      title: "Tütmemesi gereken baca",
      text: "Ulric tezgâha, hancıların anahtarlarına taktığı türden pirinç bir künye koymuş. Üstünde MARL yazıyor. \"Arabacının biri o hanın bacasında duman görmüş,\" diyor. \"Yol kesen oğlanlar yerleşmiş. Şimdi baca çekmiyordur. Kapağı takılır, bir yumruk vurman gerekir.\" İyice ayık. \"O han benimdi hancı. Arka kapıdan çıkıp gittim, karım orayı ne hâlde bıraktı, hiç görmedim. Benimle gelir misin?\"",
      c: [
        ["Onunla Marl'a git", "\"Peki,\" diyor. \"Peki madem.\" Tıraş oluyor, onu tıraş olurken gören olmamıştı. Çenesini kesiyor, kanı silmiyor."],
        ["Şimdi olmaz", "\"Unuttum bile,\" diyor Ulric. Künyeyi bardağının içine atıyor. Her içişinde içeride kaydığını duyuyorsun."],
      ],
    },
    quest: "Marl'daki handa duman",
    end: {
      title: "Kapının yanında üç çivi",
      text: "Haydutlar sandalyeleri yakmış. Ulric yumruğunun yanıyla baca kapağına vuruyor, baca çekmeye başlıyor. Sonra kapının yanında duruyor. Duvarda üç çivi var, üçü de boş, üçü de eski, kalın bir toz tutmuş. \"Benim paltom burada asılıydı. Demek karım almış,\" diyor. \"Feneri de.\" Üçüncü çivi alçakta, bir çocuğun boyunda. \"Oğlumuzun eldivenleri burada dururdu. O kış, çocuk kaybolalı iki yıl olmuştu.\" Başparmağını çivinin üstüne koyuyor. \"Onun eldivenlerini ne yapacaktı ki?\"",
      c: [
        ["Adlarını sor", "\"Anneth,\" diyor Ulric. \"Oğlan da Hob.\" Adlarını bir daha, daha yüksek sesle, merdivenden yukarı söylüyor. Çıkmadan, buraya ilk gelecek kişi için ocağa odun diziyor, kendi paltosunu da birinci çiviye asıyor."],
        ["Gel artık, de", "\"Uyanıktım hancı,\" diyor. \"Bunu bir yere yazdır.\" Dönüşte künyeyi yol boyunca avucunda sıkıyor. Artık hiçbir şeyi unutmuyor. Onu gafil avlamak da zorlaştı, yanında oturmak da."],
      ],
    },
    barks: ["İyi akşamlar Margery. Değil misin? Sen bilirsin.", "Aklımdan uçup gitmiş. İyi olmuş.", "Öne huş odunu konmaz. Kim öğretti sana?", "Benim uykum pek ağırdır. Kime istersen sor.", "Karım çıkarken paltoyu almış. Palto alan geri döner.", "Bir mutfak kızımız vardı, tahta yontardı. Adı neydi?"],
    late: ["Kapı çalınca uyur gibi görünürsem inanma, uyanığım.", "Önce beni uyandır hancı. Söz ver."],
    battle: ["Arkama geç Margery.", "Bir kor ayırmıştım.", "Uyanıktım. Gördüm."],
    fear: "Ulric Fenn uykuda olmaktan korkuyor. Uyanık olmaktan, birinin de ona iki kere adıyla seslenmesinden korkuyor.",
    epilogue: "Ulric Fenn yine Marl'daki hanın hancısı. Gece en ufak seste ayakta, her yolcunun adını da doğru söylüyor. Bir saatin varsa sana karısını anlatır.",
    lost: "Ulric Fenn ötekilerin önüne geçti, bunu ondan isteyen olmamıştı. Cebinden üstünde MARL yazan, o sabah parlatılmış pirinç bir künye çıktı.",
  },
  shautha: {
    story: "Dirseğinin dibinde iki boş kâse duruyor, yarı ork üçüncüyü de yarılamış. Yüzüne baksan kırk yaşında dersin. Kâseyi tutan eller en az yetmiş yaşında. \"Shautha. Bataklık cadısı,\" diyor ağzı dolu dolu. \"Ufak büyüler ücretin içinde. Büyüğünü istiyorsan önce bana sorarsın, sorarken de yüzüme bakarsın.\"",
    arrive: "\"Anlaştık. Pazarlık etseydin keşke. Bir çorbaya gelirdim.\"",
    quirk: "Bedelini Peşin Öder",
    confide: {
      title: "Bir fasulye, bir yıl",
      text: "Shautha deri bir keseyi masaya silkeliyor. Kara fasulyeler dökülüyor, kurumuş, taş gibi, sayıları da insanın içine sinmeyecek kadar az. \"Her büyük büyü ömrümden bir yıl götürür,\" diyor. \"Ardından bunlardan bir tane yerim, hesabım şaşmasın diye. Altmış taneyle başladım.\" Kalanları eliyle örtüyor. \"Herkes karşılığında ne aldığımı merak eder. O yıl kime gidiyor diye soran çıkmadı.\"",
      c: [
        ["Yılların kime gittiğini sor", "\"Hah,\" diyor Shautha, sana uzun uzun bakıyor. \"Bir sağ ol demek için bile haber yollamamış birine.\" Eline bir fasulye almana izin veriyor. Olması gerekenden çok daha ağır."],
        ["Lazım olana kadar saklamasını söyle", "\"Başkasının kesesinden konuşmak kolay,\" diyor, fasulyeleri avucuna süpürüyor. Biri testinin altına kaçmış. O bulunana kadar bütün masayı yerinden oynattırıyor."],
      ],
    },
    ask: {
      title: "Pazarlığın öteki yarısı",
      text: "\"Kardeşim sekiz yaşında bataklık hummasına tutuldu,\" diyor Shautha. \"Ben on birindeydim. Kara göle gittim, yıllarımı göle sattım. O gün bugün göl benim yıllarımı alıp kardeşime veriyor. Büyüler de paranın üstü.\" Ateşe tükürüyor. \"Oghul büyüdü, Gruk'thak'ın kemik falcısı oldu. Aşağıda yanan çiftlikleri gördün. O yangınları ben satın aldım. Kardeşimle bu fiyatı bir konuşmak istiyorum.\"",
      c: [
        ["Onu bataklığa götür", "Avucuna tükürüp uzatıyor, el sıkışıyorsunuz. \"Şimdi sana borçlandım,\" diyor Shautha. \"Ben borcumu öderim. İstersen göle sor.\""],
        ["Şimdi olmaz", "\"O zaman fiyat artar,\" diyor. Tabağında kalan ekmeği de peşinat diye alıyor."],
      ],
    },
    quest: "Oghul'un borcu",
    end: {
      title: "Oghul, kara gölün başında",
      text: "Dövüş bitince Shautha son şamanın kukuletasını çekip indiriyor. Karşısında kardeşi. Otuz beş yaşında, ama yüzü on dokuz yaşında bir oğlanın yüzü. Oghul başını kaldırıp ablasının yüzüne bakıyor. \"Yaşlanmışsın,\" diyor. \"Senin yerine,\" diyor Shautha. Oghul kendi pürüzsüz ellerinin sırtına bakıyor, bakmayı bırakamıyor. Arkasında göl kapkara, dümdüz yatıyor. Üstüne yağmur yağıyor, suda iz bırakmıyor.",
      c: [
        ["Hesabı kapatırken yanında dur", "\"Ona verdiğim yeter,\" diyor suya. \"Bundan sonra ne harcarsam kendim için harcarım.\" Gölden cevap gelmiyor. Oghul sazların arasından uzaklaşıyor, daha gözden kaybolmadan topallamaya başlıyor."],
        ["Bırak alacağını alsın", "Elini uzatıyor. Meğer Oghul'un da baştan beri ağzına kadar dolu bir fasulye kesesi varmış. Shautha dönüş yolunda onun fasulyelerinden birini ağır ağır yiyor. Oghul'a kaç tane bıraktığını söylemiyor."],
      ],
    },
    barks: ["Onu bitirecek misin? Ben bitireyim.", "Peki karşılığında bana ne vereceksin?", "Dizlerim senin ninenden yaşlı.", "Her şeyin bedeli var. Seninkini başkası ödemiş.", "On bir yaşındaki çocuğa pazarlık ettirilmez.", "Kardeşimin cildi pek güzeldir. Neden, sorsana."],
    late: ["Birkaç fasulyem kaldı. Bugün için saklıyordum.", "Dışarıdakinin dokunduğunu bataklık bile geri tükürür."],
    battle: ["Kim ödüyor? Yine ben.", "Gitti bir yıl.", "Yok. Bu çok pahalı."],
    fear: "Shautha hesabı yanlış yaptım, meğer son yılım buymuş diye korkuyor.",
    epilogue: "Shautha bir yılan balığı kayığı, bir de çok iyi bir soba aldı. Kesede kalan fasulyelere talip çıktı, hepsini geri çevirdi. Gittikçe şişmanlıyor, bunun kendisine kaça patladığını da herkese anlatıyor.",
    lost: "Shautha'nın kesesinde hâlâ fasulye vardı. Biri saydı, saydığına pişman oldu. Fasulyeleri hanın arkasına ektiler.",
  },
  ithil: {
    story: "Ses yetişkin bir kadının sesi, alçak ve hoş. İçinden çıktığı ince, genç elfe hiç uymuyor. \"Ithil size iyi akşamlar diliyor,\" diyor ses. Sonra elf paltosunun altından bir taş tahta çıkarıyor, tebeşirle bir şey yazıyor, yalnız sen okuyasın diye eğiyor. \"Ithil benim. Konuşan ben değildim.\"",
    arrive: "\"Kendime ait bir oda rica ediyorum.\" Taş tahtada şu yazıyor: \"Verme ona.\"",
    quirk: "Başkasının Nefesi",
    confide: {
      title: "Gece gelen şarkı",
      text: "Ithil kilerde, yerde uyuyor, ağzını atkıyla sımsıkı bağlamış. Şarkı yine de atkının altından geliyor, yavaş, çok şefkatli, hiç duymadığın bir dilde. Hep aynı kıta, tekrar tekrar, bir şeyin sonu gibi. Ithil uyanınca ışıktan önce tebeşire uzanıyor. \"Kendi sesimi altı yaşında kaybettim,\" diye yazıyor. \"Bu ses karanlıktaydı. Kullanan yoktu.\"",
      c: [
        ["Susana kadar yanında otur", "Ses bir saate yakın şarkı söylüyor. Bir ara, gerisini sen biliyorsundur diye bekler gibi oluyor. Ithil ilk kez şarkıya uyanmıyor, senin kolunu tutup uyuyor."],
        ["Sözlerin anlamını sor", "\"Sonu böyle,\" diyor ses, büyük bir nezaketle. Ithil başını iki yana sallıyor, sonra yazıyor: \"Yıllardır soruyorum. Bana hiç söylemedi.\""],
      ],
    },
    ask: {
      title: "Diken Ormanı'nda seslenen çocuk",
      text: "\"Ithil bu konunun açılmasını istemiyor,\" diyor ses. Oysa Ithil taş tahtanın iki yüzünü de çoktan doldurmuş. Kömürcüler her akşam Diken Ormanı'nda annesine seslenen bir çocuk duyuyormuş. Dokuz gece aramışlar, çocuk bulamamışlar. Tahtanın arkasını çeviriyorsun. \"O ormanda kaybolduğumda altı yaşındaydım. Üç gün bağırdım, sesim tükenene kadar. Kimseyi bulamayacaklar. Beni de bulamamışlardı.\"",
      c: [
        ["Akşam olunca onunla git", "Ithil soluğunu bırakıyor, içinde hiç ses yok. Taş tahtayı atkıya sarıp çizmelerini aramaya gidiyor."],
        ["Şimdi olmaz", "Tahtayı siliyor. Hava kararırken onu avluda görüyorsun, yüzü ağaçlara dönük, iki eliyle kulaklarını kapatmış."],
      ],
    },
    quest: "Akşamları seslenen çocuk",
    end: {
      title: "Yarık meşenin içi",
      text: "Meşe köküne kadar yarılmış, ses içinden geliyor. İçeride kimse yok. Kuru yaprakların arasında altı yaşında bir çocuk boyunda bir çukur var. Küçük, kısık bir ses buradayım diyor, buradayım, bu tarafta. Ithil karın üstüne diz çöküyor. O hoş ses, \"Bu hiç akıllıca değil,\" diye başlıyor. Ithil eliyle kendi ağzını kapatıp sesi susturuyor.",
      c: [
        ["Ithil'e cevap vermesini söyle", "Ithil ağacın içine eğilip soluk alıyor, seslenme kesiliyor. Sonra ağzından yarısı hava bir hırıltı çıkıyor. \"Bulundu,\" diyor Ithil, kendi sesiyle. Öteki ses bazı geceler hâlâ şarkı söylüyor. Ama artık önce izin istiyor."],
        ["Onu ağaçtan uzaklaştır", "\"O kadar küçük ki,\" diye yazıyor Ithil. \"Ona her şeyi anlatmam gerekir.\" Hiçbir şey duyulmayana kadar yarığı taşla, yosunla dolduruyor. Sonraki günlerde ödünç ses ona pek yumuşak davranıyor, ne istese yapıyor."],
      ],
    },
    barks: ["İçimdeki ses, yorgun görünüyorsun, diyor. Niyeti iyi.", "Demin konuşan sesti. Şimdi konuşan benim.", "Ses şarkının tek kıtasını biliyor. Sonuncusunu.", "Şarkıya başlarsam beni uyandır. Lütfen.", "Mahzeninin yolunu ses biliyordu. Ben bilmiyordum.", "Aeris içeri girince ses şarkıyı kesiyor."],
    late: ["Ses sustu. Galiba dinliyor.", "Kapıyı ses açmak istiyor. Olmaz dedim."],
    battle: ["Kulaklarınızı kapayın.", "Artık şarkısını söylesin.", "Ses ağlıyor. Ben de."],
    fear: "Ithil gece bir şarkının ortasında uyanıp söyleyenin kendisi olduğunu görmekten korkuyor.",
    epilogue: "Ithil her yıl ilk karda Diken Ormanı'nda seslene seslene dolaşıyor, orada kaybolmuş bir küçük varsa sesine doğru yürüsün diye. Şimdiye kadar dört çocuğu eve getirdi.",
    lost: "Ithil düşerken hiç ses çıkarmadı. Şarkı onsuz biraz daha sürdü, sonra hep sustuğu yerde sustu.",
  },
};
