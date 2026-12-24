import type { CastText } from "../types";

export const clerics: Record<string, CastText> = {
  maud: {
    story: "Sana yan dönmüş oturuyor, ellerini yenlerinin içine sokmuş. \"Bu kulağıma söyle,\" diyor, biraz fazla yüksek sesle. \"Öbüründe iş yok. Aziz Orrin'de çanı ben çalardım.\" Avluda rüzgâr kuyunun ipini oynatıyor. Kadın kalkıp ipi görmeyeceği bir sandalyeye geçiyor.",
    arrive: "\"Bu evde çan var mı? Yok mu? İyi. Alma da.\"",
    quirk: "Aziz Orrin'in Çancısı",
    confide: {
      title: "Kuyunun ipi",
      text: "Maud kuyunun ipini içeri getirmiş, dokunmamak için de sopayla taşımış. \"Sis vardı,\" diyor. \"Siste çan çalarsın. Dakikada bir vuruş, kırda kalan sese yürüsün diye. Dörtte başladım, geldiler. Altımda sıralar doluyordu, duyuyordum.\" Sağlam kulağını duvara dönüyor. \"Altıya doğru aklıma geldi. O gün herkes evindeydi. Dışarıda çan çalınacak kimse yoktu.\"",
      c: [
        ["İpi onun yerine dışarı götür", "Kapıda durup kuyuya kadar gidişini, sonra dönüşünü dinliyor. Sabah lapanın üstüne bir bez örtülmüş, soğumasın diye."],
        ["Kimlerin geldiğini sor", "\"Aileler,\" diyor Maud. \"El ele, sıraların arasından. En öndekilerin öbür kolu da uzanmıştı, böyle, sanki elinden tutan varmış gibi.\" Kendi eline bakıyor, yine yenine sokuyor."],
      ],
    },
    ask: {
      title: "Tanıdığı bir ses",
      text: "\"O benim çanım,\" diyor Maud, masadaki lafı kesecek kadar yüksek. Başka kimse bir şey duymuyor. \"Yukarıda, Kral Höyükleri'nde. Ağzında çatlak var, sesin sonu düşer.\" Çuvalından kolu kadar uzun, demir bir çan tokmağı çıkarıyor. \"Bunu ben söktüm içinden, bir daha çalınmasın diye. O gece kalkıp gittiklerinde benim köy de peşlerine takıldı. Altmış bir kişi. Kuleden inmedim, bahçe kapısının tıkırtısından saydım gidenleri.\"",
      c: [
        ["Onunla yukarı çık", "Tokmağı iki kemerle sırtına bağlıyor. Kapının yanında bir kangal sağlam ip duruyor, etrafından dolanıp geçiyor."],
        ["Şimdi olmaz", "\"Ne?\" diyor Maud. Bir daha söylüyorsun, öbür kulağına. \"Yok,\" diyor. \"Duymuştum.\""],
      ],
    },
    quest: "Aziz Orrin'in çanı",
    end: {
      title: "Dakikada bir",
      text: "Çanı geçidin üstündeki bir kirişe asmışlar. Vurmak için kullandıkları parmak kemikleri yerlere saçılmış. \"Erkeğe dokuz vuruş, kadına altı, çocuğa üç,\" diyor Maud. \"Ölü ancak öyle gider.\" Tepenin eteğinden beri sayıyormuş. \"Bu dakikada birdi. Dakikada bir, sis içindir.\" Kemiklerden birinde yüksük var, yüksüğü tanıyor. \"Ben kuleden inip kaçtım,\" diyor. \"Dışarıda kalan bir bendim. Bana çalıyorlarmış.\" Çana ip bağlanmış bile.",
      c: [
        ["Tokmağı as, yanında dur", "Hepsi için çalıyor, ad ad. Onun için çalacak kimse kalmıyor. Akşama kadar sürüyor, sayıyı bir kez şaşırmıyor. Son vuruştan sonra çana iki koluyla sarılıp susturuyor. Tepede rüzgârdan başka ses yok."],
        ["Çanı gömmesine yardım et", "Gösterdiği yeri kazıyorsun. \"Ses kesilince içeri girdim sanırlar,\" diyor Maud. Tokmak onda kalıyor. Dönüşte iki kez durup dinliyor. O günden sonra ona hangi ölü yaklaşsa, Maud'un başı önceden o yana dönüyor."],
      ],
    },
    barks: ["Bir daha söyle. Bu tarafa.", "Saat ondu o. Bakmama gerek yok.", "Bu ipi buraya kim bıraktı?", "Sis geliyor. Alçak sesle konuşun.", "Biri mırıldanıyor. Kessin, lütfen.", "Çan sesi döşemeden de gelir, bilesin."],
    late: ["Sis basarsa kimse seslenmesin.", "Senin için çalardım. Bil istedim."],
    battle: ["Vuruşumla beraber.", "Sisten çıkın, içeri gelin!", "Kalk. Çanını çalmadım daha."],
    fear: "Maud sisten korkuyor. Hepsi hâlâ yürüyor, bir sonraki vuruşu bekliyor diye korkuyor.",
    epilogue: "Maud Aziz Orrin'e döndü, kulenin dibinde oturuyor. Sisli günlerde bahçe kapısında durup kıra doğru kendi sesiyle sesleniyor. Gelenin adını sormadan kimseyi geçirmiyor.",
    lost: "Kadına altı vuruştur, biri hatırladı. Çan yoktu, demirci örse vurdu. Sonuncusunun sesi kesilene kadar kimse kımıldamadı.",
  },
  leof: {
    story: "\"Dostum, sizin o diz kötü, ta buradan belli,\" diye sesleniyor tezgâhın ucundaki adam. Sonra dili yanmış gibi ağzını kapatıyor. Paltosuna sıra sıra küçük cepler dikilmiş, biri hariç hepsi boş. Birasına bir metelik koyuyor, düşünüyor, bir tane daha koyuyor. \"Sayan vardır belki,\" diyor, gözü tavanda.",
    arrive: "\"Para iadesi yok dostum. Şakaydı. Hepsini geri alabilirsiniz.\"",
    quirk: "İçlerinden Biri Sahici",
    confide: {
      title: "İçinde ne vardı",
      text: "Leof küçük mavi bir şişeyi parlatıyor, dibinde bir parmak kara bir şey kalmış. \"Hendek suyu,\" diyor. \"Bal, tadı pahalı gelsin diye. Lamba isi, o da görünüşü için. Yirmi yıl sattım bunu dostum, bu yolun bir ucundan öbürüne. Bir hıçkırık bile kesmedi. İçim rahattı. Sonra bir tane de bir kadına sattım, kızının nefesi öğleyin durmuştu.\" Şişeyi mumun ışığına tutuyor. \"Saat dörtte kız benden ekmek istedi.\"",
      c: [
        ["Neyden korktuğunu sor", "\"Hesaptan,\" diyor Leof. \"Ömrümde kimseye, dönüp parasını istemeyi düşünmeden bir şey vermedim. O niye versin?\" Taburesini seninkine biraz daha yaklaştırıyor."],
        ["Kızın yalnızca uyuduğunu söyle", "\"Buna iyi para verirdim,\" diyor. \"Bir daha söyle, daha ağır. Yok. Yok dostum, ben bu işi fazla iyi bilirim.\""],
      ],
    },
    ask: {
      title: "Bardağı iki metelik",
      text: "\"Kral Yolu'nda, eski geçiş kulübesinin orada su satıyorlar,\" diyor Leof. İlk defa sesini alçak tutuyor. \"Kızın biri o suda elini yıkamış. Ayağa kalkan kız diyorlar ona. İple bağlamışlar, önlerine gelene de dostum diyorlar.\" Boş ceplerini birer birer yokluyor. \"Benim ağzım bu, kelimesi kelimesine. Ertesi sabah kızın köyünü kapı kapı dolaştım, kalan şişeleri de onlara sattım. Hafta dolmadan birbirlerini gömüyorlardı. Başka ayağa kalkan olmadı.\"",
      c: [
        ["Kızı almaya git", "\"Borcum ne?\" diye soruyor. Yok, diyorsun. Yüzünden belli, bundan kötü bir cevap veremezdin."],
        ["Şimdi olmaz", "\"Elbette dostum, elbette, hiç acele etmeyin,\" diyor, herkese gülümsüyor. Akşam yemeği mutfağa el sürülmemiş dönüyor."],
      ],
    },
    quest: "Ayağa kalkan kız",
    end: {
      title: "Annis'in hatırladığı",
      text: "Adı Annis, on üçüne basmış. Leof ayak bileğindeki ipi keserken kız dikkatle yüzüne bakıyor. \"Sen gitmeyen adamsın,\" diyor. \"Üç gece kaldın. Annem ayakta duramayınca ateşe sen baktın, bana yoldaki bütün kasabaları saydın.\" Leof üç geceden hiç söz etmemişti. Şişedendi, diyor, neredeyse eminim, şişedendi. \"Ben onu içmedim ki,\" diyor Annis. \"Hendek kokuyordu.\"",
      c: [
        ["Bir şey deme, bırak duysun", "Mantarı çekip şişeyi yola boşaltıyor, küçük, kara bir su birikintisi oluyor. Sonra kızı annesine götürüyor. Yol boyu kasabaları sırayla sayıyor, birini atlayınca Annis düzeltiyor."],
        ["Öyleyse kim yaptı, sor", "Leof kendini tutamadan yukarı bakıyor. Şişeyi cebine koyup düğmesini ilikliyor. O günden sonra, elinde hesap tahtasıyla biri başında dikiliyormuş gibi çalışıyor."],
      ],
    },
    barks: ["Bu ekmeği kutsayan oldu mu? Olmadı mı? İyi.", "Onu ödedim. İki kere ödedim. Yaz bir yere.", "Sana dostum diyen adama güvenme, dostum.", "Kışın gök mü gürler? Yok. Fıçıydı o.", "Bal kimde? Bal kokusu alıyorum.", "Bedava mı? Peki kaça patlıyor?"],
    late: ["Duaya başladım. Kısa tutuyorum, ayıp olmasın.", "Dostum, ölür de kalkarsam, sakın satma bunu."],
    battle: ["Buyurun dostlar, buyurun.", "Ne olur, bu da tutsun.", "Yok! Ben bunu düzeltirim."],
    fear: "Leof konuşurken onu biri dinliyor diye korkuyor. Onca yıl dinleyen yokmuş diye de korkuyor.",
    epilogue: "Leof'un dört yol ağzında bir dükkânı var, bal ve temiz sargı bezi satıyor. Kapının üstündeki tabelada, içeridekilerin hiçbiri mucize yaratmaz, yazıyor. Her bahar yeniden boyuyor, bitirince de göğe bakıyor.",
    lost: "Leof'un mezarı başında kuyruk oldu, kimse kimseye haber vermemişti. İçlerinde vaktiyle ondan hendek suyu alanlar vardı. Onca yolu, biz zaten biliyorduk, demek için yürümüşlerdi.",
  },
  kelda: {
    story: "Sen daha ağzını açmadan, temiz önlüklü, enli, yaşlı bir cüce elini alnına koyuyor, git bir şeyler ye, diyor. Bileğine kırmızı bir ip dört kez dolanmış, baştan sona düğümlü. \"Elime doğan her çocuğa bir düğüm,\" diyor Kelda. \"Üç yüz iki.\" Konuşurken başparmağı düğümlerin üstünden geçiyor. Birincisini atlıyor.",
    arrive: "\"İyi. Su kaynat. Yok, doğuran yok. Sen kaynat.\"",
    quirk: "Sıkı Kundak",
    confide: {
      title: "Atladığı düğüm",
      text: "\"Şu ucu tut. Çekme,\" diyor Kelda. Bir mektup gelmiş, başına oturmuş, bir düğüm çözüyor. Güneyde bir fırıncı, altmış yaşında. \"Ayakları önde geldi, bir bağırdı, ev ayağa kalktı.\" Düğüm açılıyor, yerini tırnağıyla düzlüyor. Senin tuttuğun uçta en eskisi var. Ellenmekten kararmış. \"Ona dokunma,\" diyor. \"O benim kendi kızım, Brenna. Öldü dediler. Ben duymadım.\"",
      c: [
        ["İpi bırakma", "Geri istemiyor. Sana fırıncıyı anlatıyor, ne biliyorsa, annesinin perdelerinin rengine kadar. Yatmaya çıktığında hiç görmediğin o adamı özlüyorsun."],
        ["Arada ne fark var, sor", "\"Ben çok kapının önünde bekledim yavrum,\" diyor Kelda. \"Duyunca bilirsin.\" İpi sarıyor, seni yatmaya yolluyor. Kendi evinde. Gidiyorsun."],
      ],
    },
    ask: {
      title: "Dört parça kâğıt",
      text: "Not katlana katlana dağılmış. Kelda dört parçayı masada yan yana getiriyor, başparmaklarıyla bastırıyor. Gelebildiğinde gel, anne, erken oldu. \"Brenna'nın kocası Diken Ormanı'nda kömür yakardı,\" diyor. \"Bu geldiğinde elimde ters gelen bir çocuk vardı, bir de avaz avaz bir yabancı. Gün ağarsın giderim, dedim. Gün ağardı, kar yolu kapatmıştı. Yol açılınca da bir baktım, uğranacak ne çok evim varmış.\"",
      c: [
        ["Onunla git", "\"Yünlüyü içine giy,\" diye buyuruyor. \"Önce de ye.\" Ebe çantasını hazırlıyor, eksiksiz, küçük battaniyeye kadar. Kimse bunun lafını etmiyor."],
        ["Şimdi olmaz", "\"Olmaz. Hiç olmadı zaten,\" diyor Kelda, birinin çürük dişine bakmaya gidiyor. Dört parça akşama kadar masada kalıyor, yemeği etrafından yiyorlar."],
      ],
    },
    quest: "Gelebildiğinde gel, anne",
    end: {
      title: "Kömürcünün kulübesi",
      text: "Avluya kurtlar girmiş, ama kapı dayanmış. Odun sandığı boş. Brenna yatakta, saçı taranmış, çocuk kolunun kıvrımında. Kelda, göbeği nasıl bağlamış diye battaniyeyi açıyor. Göbek düşmüş. Pencerenin önünde, kırmızı yüne sarılmış, birine gösterilsin diye saklanmış. \"Sekiz günde düşer,\" diyor Kelda. Notu yine çıkarmış. \"Tek başına doğurmuş, hepsini de doğru yapmış. Ebe çağırmıyormuş ki.\"",
      c: [
        ["İpi onun için tut", "\"Bu, anasının kendi eline doğdu,\" diyor Kelda. Yine de bir düğüm atıyor, çünkü çocuk doğdu, sayılması lazım. Sonra iki düğüm çözüyor. Işık gidene kadar sürüyor, bu arada sana tek bir emir vermiyor."],
        ["İsterse çözmeyebileceğini söyle", "\"Küçüğünkini sen at o zaman,\" diyor. \"Ben burada yoktum.\" Atıyorsun, kötü oluyor. İki düğüm de ipte kalıyor. O gün bugün, seslenenin sözü bitmeden Kelda yanında. Ne için çağrıldığını sonra soruyor."],
      ],
    },
    barks: ["Otur. Çizmeleri çıkar. En son ne zaman yedin?", "Sen erken doğmuşsun. Hâlinden belli.", "O bezi kaynat yavrum. Şimdi bir daha kaynat.", "Kahvaltıdan önce mektup istemem, sağ ol.", "Aeris'in elleri sıcacık. Oysa kuyudan yeni gelmişti.", "Üç yüz çocuk, hepsi de senin gibi öksürür."],
    late: ["Ye. Aç karnına kapı tutulmaz.", "Ben dünyaya getiririm. Gidişinizi seyretmem."],
    battle: ["Arkama geç yavrum.", "Nefes al! Nefes al dedim!", "Yok öyle şey. Aç gözünü."],
    fear: "Kelda, uzakta biri onu çağırıyor da o, gün ağarsın, demiş diye korkuyor.",
    epilogue: "Kelda Kral Yolu'nda anneler için bir ev açtı, kapısı kırmızı, battaniyesi gereğinden çok. İp artık bileğini beş kez dolanıyor. Çağırdıklarında elinde ne varsa bırakıp gidiyor. Ne için, diye sormuyor.",
    lost: "Kelda eve döndüğünde ip hâlâ bileğindeydi. Beş koca insan bir mumla sabaha kadar başında oturdu, ucuna onun için bir düğüm ekledi. Kötü bir düğüm. Çözülmedi.",
  },
  holga: {
    story: "Tezgâhtaki yarı ork kollarını sıvamış, yanında getirdiği leğende dirseklerine kadar yıkanıyor. \"Ben ölülere bakarım canım,\" diyor. \"Yıkarım, tararım, derler toplarım. Can yoldaşı oluyorlar. Sonuncusu, ben iki ayağını bitirene kadar kayınbiraderini anlattı durdu.\" Parmaklarının arasını kuruluyor. \"Seninkiler çok konuşur mu?\"",
    arrive: "\"Ne güzel. Suyu nerede ısıtayım? Soğuğu hiç sevmiyorlar.\"",
    quirk: "Ölülerle Arası İyi",
    confide: {
      title: "Hiç konuşmayan",
      text: "Elinin altında yıkanacak kimse yok, Holga da kemik tarakla yün bir atkıyı tarıyor. \"Bu annemindi,\" diyor. \"Benden önce bu işi o yapardı. Bir kere sordum, seninkiler yıkanırken ne anlatır, dedim. Bezi bıraktı, çıktı, avluda durdu. Yedi yaşındaydım. Demek onunkiler ayıp konuşuyor, dedim içimden.\" Tarak yünün içinden geçiyor. \"Sonra masaya o yattı canım. Saçını güzelce yaptım, bana tek laf etmedi. Gücendirmişim herhalde.\"",
      c: [
        ["Annesi nasıl biriydi, sor", "\"Eli çabuktu,\" diyor Holga. \"Yere damla dökmezdi.\" Mum bitene kadar anlatıyor. Tarak elindeyken senin saçını da tarıyor sonra. Elleri sıcacık."],
        ["Onları başka kimse duymuyor, de", "\"Nasıl, hiç kimse mi?\" diyor Holga. Atkı kucağında, epey düşünüyor. \"Peki bunlar kime anlatıyormuş?\""],
      ],
    },
    ask: {
      title: "Arabacının duyduğu",
      text: "\"Arabacı diyor ki, Kral Höyükleri'nde geceleri bir kadın konuşuyormuş,\" diyor Holga. \"Sesi de bana benziyormuş. E, annem orada yatıyor canım. Doğu yanında, iyi bir taşın altında.\" Masanın bir yerini ova ova bembeyaz etmiş. \"On bir yıldır öz kızına tek laf yok. Şimdi arabacıyla çene çalıyor. Ne yaptım ben ona, bir bilsem.\"",
      c: [
        ["Onunla git, annesine sorsun", "Holga leğeni, temiz bir çarşafı, iyi sabunu hazırlıyor. Biraz düşünüp ikinci bir havlu daha koyuyor, senin için."],
        ["Şimdi olmaz", "\"Aman, bekler o,\" diyor Holga. \"Beklemeyi iyi bilirler.\" Beyaz yerin üstünden bir daha geçiyor."],
      ],
    },
    quest: "Annesiyle bir çift laf",
    end: {
      title: "Ilık su",
      text: "Taş yana çekilmiş, mezarda gulyabaniler yatmış. Annesi onların döküntüsünün altında duruyor, elleri Holga'nın kavuşturduğu gibi. Holga ateş yakıp leğeni ısıtıyor, alnından başlayıp onu baştan aşağı yeniden yıkıyor. Köyden haber veriyor. Arada bir durup başını yana eğiyor. \"Yok,\" diyor sonunda, bezi sıkıyor. \"Burada konuşan hiç o değilmiş.\"",
      c: [
        ["Belki diyeceği kalmamıştı, de", "\"Konuşanların hepsi bir şey ister,\" diyor Holga, ağır ağır. \"Hiç aklıma gelmemişti. Demek onun bir derdi yokmuş. Bitirmiş işini, o kadar.\" Elini işten çekmeden biraz ağlıyor, taşı düzgünce yerine koyuyor."],
        ["Arabacı kimi duydu o zaman, sor", "\"Gelmemi isteyen birini,\" diyor Holga. Leğeni döküyor, geçidin karanlık ucuna bakıyor. \"Ben de geldim, değil mi canım?\" Artık adını bir kere duyunca cevap vermiyor."],
      ],
    },
    barks: ["Karın bana elini uzattı canım. Tutmadım.", "Kızgın değil. Çizmelerini istiyor, o kadar.", "Leğenimi kim çekti? Yok, sen değil. O.", "Hepsi üşüdüm der. Yoldan gelenler demez.", "Beni ittiler diyen hiç çıkmadı.", "Burası ne sessiz, bir tek siz varsınız."],
    late: ["İyi çarşafları ayırdım, ne olur ne olmaz.", "Sen gelirsen canım, önce suyu ısıtırım."],
    battle: ["İyi akşamlar. Kim başlıyor?", "Sonra anlatırsın canım!", "Ah canım. O yerde olmaz."],
    fear: "Holga bir gün hepsi susar da baştan beri orada yalnız olduğumu anlarım diye korkuyor.",
    epilogue: "Holga bir köyün son evinde oturuyor, köyün ona alışması biraz sürdü. Ölülerini yıkıyor, sonra kapı kapı gidip ailelerine ne dediklerini anlatıyor. Epey küslük böyle bitti.",
    lost: "Holga'nın ölülere yaptığını görmüşlerdi, ona da aynısını yaptılar, bir yandan hep konuştular onunla. Biri, su çok mu sıcak, diye sordu. Ayıp olmasın diye herkes biraz bekledi.",
  },
  elowen: {
    story: "Vakit öğle, dirseğinin yanındaki lamba yanıyor. \"Sol ayağını kolluyorsun,\" diyor sana dönerek. Gözleri solgun, yüzünün biraz yanına bakıyor. Lambayı soruyorsun. \"Ah, onun bana faydası yok,\" diyor Elowen. \"Arkamdan gelen için.\" Kapıya bakıyorsun. Kapalı, ondan sonra giren de olmadı.",
    arrive: "\"Ne incesin. Yola bakan bir pencerem olur mu acaba? Lamba için.\"",
    quirk: "Geleni Duyar",
    confide: {
      title: "Basamaktan kırk adım ötede",
      text: "Gece yarısı, Elowen dışarıda, basamakta lambayı dolduruyor, yağın yükseldiğini anlamak için bir parmağını kenarından içeri sarkıtmış. \"Ben durunca duruyor,\" diyor. \"İşte. Duydun mu? Sağ topuğunda bir çivi gevşek. Baktırsa iyi olur.\" Işığın vardığı yere kadar avlu boş. \"Altı yıldır kırk adımdan fazla yaklaşmadı. Galiba şimdiki hâlini görmemi istemiyor. Ona bunu nasıl söylesem, bir türlü bulamadım.\"",
      c: [
        ["Otur, onunla dinle", "Uzun sürüyor. Sonra avlu kapısının ötesinde deri gıcırdıyor, yorgun bir adam ağırlığını öbür ayağına verince nasıl gıcırdarsa. Elowen basamakta kayıp yer açıyor."],
        ["Avlu kapısını sürgüleyeyim mi, diye sor", "\"Rahat uyuyacaksan sürgüle,\" diyor. \"Bugüne kadar hiçbir kapıyı yoklamadı.\" Önünü göresin diye lambayı kaldırıyor."],
      ],
    },
    ask: {
      title: "Yolda kimse yok",
      text: "\"Adımlar kesildi,\" diyor Elowen. Değneksiz inmiş, elinde lamba titriyor. \"Gerilerde, Diken Ormanı'nda, dere yolunda. Kimin adımları olduğunu bilmiyorum sandılar, ben de düzeltmedim. Adı Taren. En uzun gece Vadi'de bir çiftlikte kalıyorduk. Sürgünün kalktığını duyunca arka pencereden çıktım. Kocama, arkamdan gel, diye seslendim. Gelebiliyor mu, durup dinlemedim.\"",
      c: [
        ["Onu almaya geri dön", "Fitili eliyle yoklayıp düzeltiyor, lambayı ağzına kadar dolduruyor. \"Önümden yürür müsün?\" diyor. \"Bir kere de arkadan gelen ben olayım.\""],
        ["Şimdi olmaz", "\"Olmaz tabii, bitkinsin. Merdivende duydum,\" diyor Elowen. Lambayı pencereye koyup yanına oturuyor, yanağını cama dayıyor."],
      ],
    },
    quest: "Adımlar kesildi",
    end: {
      title: "Sağ topukta gevşek bir çivi",
      text: "Adam dere yolunda, sırtı size dönük, ayakta duruyor. Önündeki ölü kurtlar sizin dövüştüklerinizden fazla. Omuzlarındaki kırağı erimiyor. Lambayı yere tutuyorsun. Donmuş çamurda ikisinin eski izleri duruyor. Elowen nerede durmuşsa, adam orada geriye dönmüş. \"Yüzünü saklamıyormuş,\" diyorsun. \"Arkanı kolluyormuş.\" Elowen o kırk adımı yürüyor. Yakasını bulup düzeltiyor. \"Zayıflamışsın,\" diyor. \"Söyleseydin ya.\"",
      c: [
        ["Taren artık durabilir, de", "Lambayı iki ıslak parmağıyla söndürüyor. Karanlıkta bir çivi tıkırdıyor, sonra birinin oturduğu duyuluyor. Işığı yaktığında adamın gözleri kapalı, paltosu Elowen'in omuzlarında. Dönüşte en arkadan Elowen yürüyor."],
        ["Lambayı doldur, eve dön", "Elowen önden gidiyor. Bir mil sonra arkanızda bir adım, taşa değen bir çivi. Elowen başını kaldırıyor. O geceden sonra karanlıkta ne varsa senden önce o duyuyor."],
      ],
    },
    barks: ["Çizmelerini değiştirmişsin. Eskiler güzeldi.", "Yanıyor mu? Kokusu geliyor ama söylensin isterim.", "O perdeyi açık bırakır mısın? Ne incesin.", "Şurada biri hiç kımıldamadan duruyor.", "Dışarıda ışıkları yok. Kimsenin aklına gelmiyor.", "Kapı konusunda hep nazikti."],
    late: ["Her pencereye bir lamba, lütfen. Yağı benden.", "Bu gece yolda ne çok ayak var."],
    battle: ["Solunda. Nefes alıyor.", "Bu yana! Işığa gelin!", "Kimin adımı kesildi?"],
    fear: "Elowen karanlıktan korkmuyor. Karanlıkta durmak zorunda olanlar için korkuyor.",
    epilogue: "Kral Yolu'nun lambalarına Elowen bakıyor, her mile bir tane. Akşam olunca elinde yağ ibriğiyle bütün yolu yürüyor. Sonuncuyu yakınca biraz başında duruyor, belki arkadan yetişen vardır diye.",
    lost: "Yanına vardıklarında Elowen'in lambası yanıyordu, eve kadar da söndürmediler. Şimdi yola bakan pencerede duruyor. Yatmaya en son kim çıkarsa o dolduruyor. Kimseye söylemek gerekmedi.",
  },
  yorick: {
    story: "Üç arabacı, hesabı kim ödeyecek diye çöp çekiyor. Yan masadan kahverengi cüppeli iri bir adam kalkıyor, çöpleri tutan yumruğun içinden alıp hepsini kırıyor. \"Ben öderim,\" diyor. \"Benim yanımda yapmayın şunu.\" Sonra gelip sana yevmiyesini söylüyor, yüksek. \"Hepsi bana değil,\" diyor Yorick. Bekliyorsun, gerisi gelmiyor.",
    arrive: "\"Birader Yorick. Biraderi at. İlk haftayı şimdi alırım.\"",
    quirk: "Kaba Saba Bir Dua",
    confide: {
      title: "Sekiz uzun, bir kısa",
      text: "Birinin çizmesinden yere saman dökülmüş. Yorick topluyor, her sapı da kırıyor. \"O evde dokuz kişiydik,\" diyor. \"Geceleri kapıya bir şey gelir, yardım isterdi. Kendi lafı bu. Pek de kibardı. Başrahip, bir adam yeter, dedi, kim olacağını da Tanrı seçsin. Eh. Sekiz uzun, bir kısa.\" Çıt. \"Anselm on yedisindeydi. Elindekine baktı, aa, benmişim, dedi. Bir şey kazanmış gibi.\"",
      c: [
        ["Eğil, samanı onunla topla", "Kapıya kadar yerde tek sap kalmıyor. \"Sor bana, çöpleri kim kesti,\" diyor o zaman. Soruyorsun. Dizlerinin üstünden kalkıp yatmaya gidiyor."],
        ["Birinin gitmesi gerekiyordu, de", "\"Gitti de. Hak haktır,\" diyor Yorick. \"Ben de böyle dedim, hem de herkesten yüksek sesle.\" Samanı ateşe atıyor, ateşin fazla yakınında duruyor."],
      ],
    },
    ask: {
      title: "Kahverengi cüppe, ip kuşak",
      text: "\"Kral Yolu'nda araba soyan bir çete var, keşiş kılığında,\" diyor Yorick. \"Kılık değil. Keşiş onlar. İri olanı duruşundan tanırım.\" Önüne bir saman çöpü koyuyor. Ucuna yakın bir çentik var, tırnakla açılmış gibi. \"Çöpleri ben kestim. Kısayı işaretledim, çeken ben olmayayım diye. Kim çeker, onu düşünmedim. Sabah olmadan gittim, demetin kalanını da onlara bıraktım.\"",
      c: [
        ["Onunla git", "\"Önce kim girecek diye çöp çekmek yok,\" diyor. \"Önce ben girerim.\" İp kuşağını kesip tezgâhta bırakıyor, onu ötekilerden ayırabilesin diye."],
        ["Şimdi olmaz", "\"Paramı vaktinde ver o zaman,\" diyor Yorick. \"Yarısı Anselm'in annesine gidiyor. Kadın, manastır yolluyor sanıyor.\""],
      ],
    },
    quest: "Kulübedeki biraderler",
    end: {
      title: "Demetin kalanı",
      text: "Birinin nefesi hâlâ var, kahverengi cüppesiyle bir araba tekerleğine yaslanmış. \"Senin çöplerinle devam ettik,\" diyor. \"Her gece çektik. Sonunda, çentiğin yerini bilen dördümüz kaldık.\" Yeninden demeti çıkarıyor. \"Anselm biliyordu Yorick. Seni keserken görmüş. Kapıda bana söyledi. Üstüne varmayın, dedi, çok korkmuş görünüyordu.\"",
      c: [
        ["Çöpleri onunla burada, yolda yak", "Onlar yanarken ne yaptığını anlatıyor, yüksek sesle, yolda kim durup dinlerse ona. Sonra Anselm'in duasını baştan sona okuyor. Sesi bir kez gidiyor, o satırı yeniden alıyor."],
        ["Kısa olan onda kalsın", "Bakmadan, başparmağıyla buluyor, yenine sokuyor. O günden beri, bir kapının ardında kötü bir şey varsa, daha kim gidecek diye sorulmadan Yorick o kapıdan girmiş oluyor."],
      ],
    },
    barks: ["Küçük parça benim. Uzatma.", "Önce paramı ver. Sonra işi söyle.", "Bu evde kimse yazı tura atmayacak.", "Hak haktır. Tanrım, nefret ederim bu laftan.", "Yardım istedi. Kullandığı kelime buydu.", "Sıra kimde? Yok. Otur. Ben giderim."],
    late: ["Birimizi isterse kura çekilmeyecek. Ben giderim.", "Hesabımızı bu gece kapatalım. Borç sevmem."],
    battle: ["Önce ben. Hak haktır.", "Acısını benden çıkar!", "O bana gelecekti!"],
    fear: "Yorick, ya adilse diye korkuyor.",
    epilogue: "Yorick yevmiyesini aldı, güneye yürüdü, bir kadına yıllardır gelen paranın nereden geldiğini söylemeye. Söyleyebilmesi bir hafta sürdü. Kadın onu dama çıkardı, tamir etsin diye. Dur diyen olmadı.",
    lost: "O kadar para isteyen bir adama göre Yorick'in kesesinde pek az şey vardı. Bir liste çıktı, güneyde bir kadına yollanan paralar. Şimdi onları lonca yolluyor, altına da onun gibi manastırın adını yazıyor.",
  },
};
