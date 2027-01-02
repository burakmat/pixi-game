import type { CastText } from "../types";

export const clerics: Record<string, CastText> = {
  maud: {
    story: "Sana yan dönmüş oturuyor, ellerini yenlerinin içine sokmuş. \"Bu kulağıma söyle,\" diyor, biraz fazla yüksek sesle. \"Öbürü duymuyor artık. Aziz Orrin'de çanı ben çalardım.\" Avluda rüzgâr kuyunun ipini sallıyor. Maud kalkıp ipi göremeyeceği bir sandalyeye geçiyor.",
    arrive: "\"Bu evde çan var mı? Yok mu? İyi. Sakın alma.\"",
    quirk: "Aziz Orrin'in Çancısı",
    confide: {
      title: "Kuyunun ipi",
      text: "Maud kuyunun ipini içeri getirmiş, ipe dokunmamak için de sopayla taşımış. \"Sis vardı,\" diyor. \"Siste çan çalarsın. Kırda kalan, sese doğru yürüsün diye dakikada bir vurursun. Saat dörtte çalmaya başladım. Geldiler de. Aşağıda, kilisede sıraların dolduğunu duyuyordum.\" Sağlam kulağını duvara dönüyor. \"Altıya doğru aklıma geldi, o gün herkes evindeydi. Dışarıda, çanı duyup yolunu bulacak tek kişi yoktu.\"",
      c: [
        ["İpi onun için dışarı çıkar", "Maud kapıda durup senin kuyuya kadar gidip dönüşünü baştan sona dinliyor. Sabah, yulaf lapan soğumasın diye üstüne bir bez örtmüş."],
        ["Kimlerin geldiğini sor", "\"Aileler,\" diyor Maud. \"El ele yürüyüp sıraların arasından geldiler. Her ailenin en öndeki, boştaki kolunu ileri uzatmıştı, böyle, biri elinden tutuyormuş gibi.\" Kendi eline bakıyor, yine yenine sokuyor."],
      ],
    },
    ask: {
      title: "Tanıdığı bir ses",
      text: "\"O benim çanım,\" diyor Maud, masadaki lafı kesecek kadar yüksek sesle. Başka kimse bir şey duymuyor. \"Yukarıda, Kral Höyükleri'nde. Ağzının kenarı çatlaktır, sesi sonunda pesleşir.\" Çuvalından kolu kadar uzun, demir bir çan tokmağı çıkarıyor. \"Bir daha çalınmasın diye bunu ben söktüm içinden. O gece gelenler kalkıp giderken benim cemaatim de peşlerine takıldı. Altmış bir kişi. Kuleden inmedim, bahçe kapısının tıkırtısından gidenleri saydım.\"",
      c: [
        ["Onunla yukarı çık", "Tokmağı iki kemerle sırtına bağlıyor. Kapının yanında bir kangal sağlam ip duruyor. Maud ipin etrafından dolanıp geçiyor."],
        ["Şimdi olmaz", "\"Ne?\" diyor Maud. Öbür kulağına bir daha söylüyorsun. \"Gerek yok,\" diyor. \"Duymuştum.\""],
      ],
    },
    quest: "Aziz Orrin'in çanı",
    end: {
      title: "Dakikada bir",
      text: "Çan, dehlizin üstünden geçen bir kirişe asılmış. Çana vurmak için kullanılan parmak kemikleri yerlere saçılmış. \"Erkeğe dokuz vuruş, kadına altı, çocuğa üç,\" diyor Maud. \"Ölü ancak öyle gider.\" Maud tepenin eteğinden beri vuruşları sayıyor. \"Bu çan dakikada bir çalıyordu. Dakikada bir, sis içindir.\" Kemiklerden birinde bir yüksük var, Maud yüksüğü tanıyor. \"Sonunda ben de kuleden inip kaçtım,\" diyor. \"Dışarıda bir tek ben kalmıştım. Benim için çalıyorlarmış.\" Çana ip bağlanmış bile.",
      c: [
        ["Tokmağı as, yanında dur", "Maud çanı altmış bir kişinin her biri için, adını söyleyerek çalıyor. Artık burada Maud'u çanla çağıracak kimse kalmıyor. Akşama kadar sürüyor, sayıyı bir kez bile şaşırmıyor. Son vuruştan sonra çana iki koluyla sarılıp susturuyor. Tepede rüzgârdan başka ses yok."],
        ["Çanı gömmesine yardım et", "Gösterdiği yeri kazıyorsun. \"Çan susunca içeri girdim sanırlar,\" diyor Maud. Tokmağı yanına alıyor. Dönüşte iki kez durup dinliyor. O günden sonra ona bir ölü yaklaşsa, Maud daha görmeden başını o yana çeviriyor."],
      ],
    },
    barks: ["Bir daha söyle. Bu kulağıma.", "Saat onu vurdu. Bakmama gerek yok.", "Bu ipi buraya kim bıraktı?", "Sis geliyor. Alçak sesle konuşun.", "Kim mırıldanıyorsa kessin, lütfen.", "Çan döşemeden de hissedilir, bilesin."],
    late: ["Sis basarsa kimse seslenmesin.", "Senin için de çalarım çanı. Bil istedim."],
    battle: ["Ben vurunca vurun.", "Sisten çıkın, içeri gelin!", "Kalk. Çanın çalmadı daha."],
    fear: "Maud sisten korkuyor. Cemaatinin hâlâ sisin içinde yürüyüp çanın bir sonraki vuruşunu beklemesinden korkuyor.",
    epilogue: "Maud Aziz Orrin'e döndü, kulenin dibindeki bir evde yaşıyor. Sisli günlerde çan çalmıyor, bahçe kapısında durup kıra doğru kendisi sesleniyor. Gelenin adını sormadan kimseyi içeri almıyor.",
    lost: "Biri, ölen bir kadın için çanın altı kere çalındığını hatırladı. Çan yoktu, demirci örse vurdu. Son vuruşun sesi kesilene kadar kimse kımıldamadı.",
  },
  leof: {
    story: "\"Dostum, sizin o diz kötü, ta buradan belli,\" diye sesleniyor tezgâhın ucundaki adam. Sonra ağzı yanmış gibi susuyor. Paltosuna sıra sıra küçük cepler dikilmiş, biri hariç hepsi boş. Birası için tezgâha bir metelik bırakıyor, düşünüyor, bir tane daha bırakıyor. \"Belki sayan vardır,\" diyor, gözü tavanda.",
    arrive: "\"Para iadesi yok dostum. Şakaydı. Hepsini geri alabilirsiniz.\"",
    quirk: "İlaçlarından Biri Tuttu",
    confide: {
      title: "İçinde ne vardı",
      text: "Leof küçük mavi bir şişeyi parlatıyor, dibinde bir parmak kara bir şey kalmış. \"Hendek suyu,\" diyor. \"Tadı pahalı gelsin diye bal kattım, rengi olsun diye de lamba isi. Yirmi yıl sattım bunu dostum, bu yolun bir ucundan öbür ucuna. Bir hıçkırık bile kesmedi. İçim rahattı. Sonra bir gün, kızının nefesi öğle vakti durmuş bir kadına da sattım.\" Şişeyi mumun ışığına tutuyor. \"Saat dörtte kız benden ekmek istedi.\"",
      c: [
        ["Neyden korktuğunu sor", "\"Hesabın gelmesinden,\" diyor Leof. \"Ömrümde kimseye, dönüp parasını istemeyi düşünmeden bir şey vermedim. Tanrı niye bedavaya versin?\" Taburesini seninkine biraz daha yaklaştırıyor."],
        ["Kızın yalnızca uyuduğunu söyle", "\"Bunu duymak için iyi para verirdim,\" diyor. \"Bir daha söyle, yavaş yavaş. Yok. Yok dostum, ben bu işi fazla iyi bilirim.\""],
      ],
    },
    ask: {
      title: "Bardağı iki metelik",
      text: "\"Kral Yolu'nda, eskiden geçiş parası alınan kulübenin orada birileri su satıyor,\" diyor Leof. İlk defa sesini alçaltıyor. \"Bir kız o suda elini yıkamış. Ona ayağa kalkan kız diyorlar. Kızı iple bağlamışlar, önlerine gelene de dostum diyorlar.\" Boş ceplerini birer birer yokluyor. \"Bu benim satış ağzım, kelimesi kelimesine. Kız ayağa kalktıktan sonraki sabah köyünü kapı kapı dolaştım, elimde kalan şişeleri de köylüye sattım. Hafta dolmadan birbirlerini gömmeye başladılar. Başka kalkan olmadı.\"",
      c: [
        ["Kızı almaya git", "\"Borcum ne?\" diye soruyor. Borcun yok, diyorsun. Yüzünden belli, ona bundan kötü bir cevap veremezdin."],
        ["Şimdi olmaz", "\"Elbette dostum, elbette, hiç acele etmeyin,\" diyor, herkese gülümsüyor. Akşam tabağı el sürülmeden mutfağa geri gidiyor."],
      ],
    },
    quest: "Ayağa kalkan kız",
    end: {
      title: "Annis'in hatırladığı",
      text: "Kızın adı Annis, on üçüne basmış. Leof ayak bileğindeki ipi keserken Annis dikkatle onun yüzüne bakıyor. \"Sen başımda bekleyen adamsın,\" diyor. \"Üç gece kaldın. Annem ayakta duramayınca ateşe sen baktın, bana yoldaki bütün kasabaları saydın.\" Leof o üç geceden hiç söz etmemişti. Kızı ayağa kaldıranın şişe olduğunu söylüyor, bundan neredeyse emin. \"Ben onu içmedim ki,\" diyor Annis. \"Hendek kokuyordu.\"",
      c: [
        ["Bir şey deme, bırak duysun", "Mantarı çekip şişeyi yola boşaltıyor, küçük, kara bir birikinti oluyor. Sonra Annis'i annesine götürüyor. Yol boyu kasabaları sırayla sayıyor, birini atlayınca Annis düzeltiyor."],
        ["Öyleyse kızı kim kaldırdı, diye sor", "Leof kendini tutamadan yukarı bakıyor. Şişeyi cebine koyup düğmesini ilikliyor. O günden sonra, başında elinde hesap tahtasıyla biri dikiliyormuş gibi çalışıyor."],
      ],
    },
    barks: ["Bu ekmeği kutsayan oldu mu? Olmadı mı? İyi.", "Ben bu biranın parasını verdim. İki kere. Yaz.", "Sana dostum diyen adama güvenme, dostum.", "Kışın gök mü gürler? Yok. Fıçıydı o.", "Bal kimde? Bal kokusu alıyorum.", "Bedava mı? Peki bedeli ne?"],
    late: ["Duaya başladım. Kısa tutuyorum, ayıp olmasın.", "Dostum, ölür de kalkarsam, sakın bunu şişeleyip satma."],
    battle: ["Buyurun dostlar, buyurun.", "Ne olur, bu da tutsun.", "Dur! Ben bunu düzeltirim."],
    fear: "Leof konuşurken yukarıda birinin onu dinlemesinden korkuyor. Onca yıl orada dinleyen olmamasından da korkuyor.",
    knew: "\"Dostum, işe yaramayacağını bile bile çok şey sattım,\" diyor Leof. \"Satarken insanın yüzü nasıl olur, bilirim. Biliyor muydun?\"",
    epilogue: "Leof'un bir dört yol ağzında dükkânı var, bal ve temiz sargı bezi satıyor. Kapının üstündeki tabelada, buradaki hiçbir şey mucize göstermez, yazıyor. Tabelayı her bahar yeniden boyuyor, bitirince de göğe bakıyor.",
    lost: "Leof'un mezarının başında kuyruk oldu, oysa kimse kimseyi çağırmamıştı. Gelenlerin bir kısmı vaktiyle ondan hendek suyu almıştı. Şişede ne olduğunu hep bildiklerini söylemek için onca yolu yürümüşlerdi.",
  },
  kelda: {
    story: "Sen daha ağzını açmadan, temiz önlüklü, geniş omuzlu, yaşlı bir cüce kadın alnını yokluyor, git bir şeyler ye, diyor. Bileğine kırmızı bir ip dört kez dolanmış, baştan sona düğümlü. \"Elime doğan her çocuk için bir düğüm,\" diyor Kelda. \"Üç yüz iki.\" Konuşurken başparmağı düğümlerin üstünde geziyor. Birincisini atlıyor.",
    arrive: "\"İyi. Su kaynat. Yok, doğuran yok. Sen yine de kaynat.\"",
    quirk: "Sıkı Kundak",
    confide: {
      title: "Atladığı düğüm",
      text: "\"Şu ucu tut. Çekme,\" diyor Kelda. Bir mektup gelmiş, Kelda mektubun başında bir düğüm çözüyor. Güneyde bir fırıncı ölmüş, altmış yaşında. \"Ters geldiydi, ayakları önde. Bir bağırdı, ev ayağa kalktı.\" Düğüm açılıyor, Kelda yerini tırnağıyla düzlüyor. Senin tuttuğun uçtaki düğüm, düğümlerin en eskisi. Ellenmekten kararmış. \"Ona dokunma,\" diyor. \"O benim kendi kızım, Brenna. Öldü dediler. Ben kendi kulağımla duymadım.\"",
      c: [
        ["İpi bırakma", "İpi geri istemiyor. Sana fırıncıyı anlatıyor, annesinin perdelerinin rengine kadar, ne biliyorsa. Yatmaya çıktığında hiç görmediğin o adamı özlüyorsun."],
        ["Arada ne fark var, sor", "\"Ben çok kapının önünde bekledim yavrum,\" diyor Kelda. \"Duyunca bilirsin.\" İpi sarıyor, seni yatmaya yolluyor. Ev senin evin, yine de sözünü dinliyorsun."],
      ],
    },
    ask: {
      title: "Dört parça kâğıt",
      text: "Bir not, katlana katlana dört parçaya ayrılmış. Kelda dört parçayı masada bir araya getiriyor, başparmaklarıyla bastırıyor. Gelebildiğinde gel, anne, erken oldu, yazıyor. \"Brenna'nın kocası Diken Ormanı'nda kömürcüydü,\" diyor. \"Not elime geçtiğinde ters gelen bir çocukla uğraşıyordum, hiç tanımadığım anası da avaz avaz bağırıyordu. Gün ağarınca giderim, dedim. Gün ağardığında kar yolu kapatmıştı. Yol açılınca da bir baktım, uğramam gereken ne çok ev varmış.\"",
      c: [
        ["Onunla git", "\"Yünlünü içine giy,\" diye buyuruyor. \"Önce de karnını doyur.\" Ebe çantasını hazırlıyor, eksiksiz, küçük battaniyesine kadar. Kimse bunun lafını etmiyor."],
        ["Şimdi olmaz", "\"Olmaz. Hiç sırası gelmez zaten,\" diyor Kelda, birinin çürük dişine bakmaya gidiyor. Dört parça kâğıt akşama kadar masada kalıyor, herkes yemeğini etrafında yiyor."],
      ],
    },
    quest: "Gelebildiğinde gel, anne",
    end: {
      title: "Kömürcünün kulübesi",
      text: "Avluya kurtlar girmiş, ama kapı dayanmış. Odun sandığı boş. Brenna yatakta, saçı taranmış, çocuk kolunun kıvrımında. Kelda, göbek bağı nasıl bağlanmış diye bakmak için battaniyeyi açıyor. Bağ yok. Kuruyup düşmüş, kırmızı yüne sarılmış, biri görsün diye pencerenin önüne konmuş. \"Sekiz günde düşer,\" diyor Kelda. Notu yine çıkarmış. \"Tek başına doğurmuş, her şeyi de doğru yapmış. Meğer ebe çağırmıyormuş.\"",
      c: [
        ["İpi onun için tut", "\"Bu çocuğun ebeliğini anası kendi yapmış,\" diyor Kelda. Yine de bir düğüm atıyor, çünkü çocuk doğdu, sayılması lazım. Sonra iki düğüm çözüyor. Bu iş hava kararana kadar sürüyor, o arada sana tek bir emir vermiyor."],
        ["Düğümleri çözmesen de olur, de", "\"Küçüğün düğümünü sen at o zaman,\" diyor. \"Ben o doğarken yoktum.\" Düğümü atıyorsun, eğri büğrü oluyor. İki düğüm de ipte kalıyor. O gün bugün, biri seslendi mi sözü bitmeden Kelda yanında. Ne için çağırdığını sonra soruyor."],
      ],
    },
    barks: ["Otur. Çizmeleri çıkar. En son ne zaman yedin?", "Sen erken doğmuşsun galiba. Hâlinden belli.", "O bezi kaynat yavrum. Şimdi bir daha kaynat.", "Kahvaltıdan önce mektup istemem, sağ ol.", "Aeris'in elleri sıcacık. Kuyudan yeni gelmişti oysa.", "Üç yüz bebek, hepsi senin gibi öksürürdü."],
    late: ["Ye. Aç karnına kapı tutulmaz.", "Ben insanı dünyaya getiririm. Durup gidişine bakmam."],
    battle: ["Arkama geç yavrum.", "Nefes al! Nefes al dedim!", "Olmaz öyle şey. Aç gözünü."],
    fear: "Kelda uzaktan birinin onu çağırmasından, kendisinin de yine \"gün ağarınca gelirim\" demiş olmasından korkuyor.",
    knew: "\"{other} için düğümüm yoktu yavrum. Çözeyim diye bir tane aradım,\" diyor Kelda. \"Biliyor muydun?\"",
    epilogue: "Kelda Kral Yolu'nda anneler için bir ev açtı, kapısı kırmızı, battaniyesi gereğinden çok. İp artık bileğine beş kez dolanıyor. Çağırdıklarında elinde ne varsa bırakıp gidiyor. Ne için, diye sormuyor.",
    lost: "Kelda'yı eve getirdiklerinde ip hâlâ bileğindeydi. Beş koca insan bir mumun başında sabaha kadar oturdu, ipin ucuna onun için bir düğüm ekledi. Düğüm eğri oldu. Ama çözülmedi.",
  },
  holga: {
    story: "Tezgâhtaki yarı ork kadın kollarını sıvamış, yanında getirdiği leğende dirseklerine kadar yıkanıyor. \"Ben ölü yıkarım canım,\" diyor. \"Yıkarım, tararım, derler toplarım. İnsana arkadaş oluyorlar. Sonuncusu, ben iki ayağını bitirene kadar kayınbiraderini anlattı durdu.\" Parmaklarının arasını kuruluyor. \"Seninkiler çok konuşur mu?\"",
    arrive: "\"Ne güzel. Suyu nerede ısıtayım? Ölüler soğuğu hiç sevmez.\"",
    quirk: "Ölülerle Arası İyi",
    confide: {
      title: "Hiç konuşmayan",
      text: "Yıkayacak kimse bulamayınca Holga kemik tarakla yün bir atkıyı tarıyor. \"Bu annemindi,\" diyor. \"Benden önce bu işi o yapardı. Bir kere, yıkadıkların sana ne anlatıyor, diye sordum. Bezi bıraktı, çıktı, avluda durdu. Yedi yaşındaydım. Demek onunkiler ayıp şeyler anlatıyor, dedim içimden.\" Tarak yünün içinden geçiyor. \"Sonra bir gün masada yatan o oldu canım. Saçını güzelce yaptım, bana tek laf etmedi. Gücendirmişim herhalde.\"",
      c: [
        ["Annesi nasıl biriydi, sor", "\"Eli çabuktu,\" diyor Holga. \"Yere damla dökmezdi.\" Mum bitene kadar anlatıyor. Tarak elindeyken senin saçını da tarıyor. Elleri sıcacık."],
        ["Onları başka kimse duymuyor, de", "\"Nasıl, hiç kimse mi?\" diyor Holga. Atkı kucağında, epey düşünüyor. \"Peki o zaman kime anlatıyorlarmış?\""],
      ],
    },
    ask: {
      title: "Arabacının duyduğu",
      text: "\"Arabacı diyor ki, Kral Höyükleri'nde geceleri bir kadın konuşuyormuş,\" diyor Holga. \"Sesi de bana benziyormuş. E, annem orada yatıyor canım. Doğu yanında, iyi bir taşın altında.\" Masanın bir yerini ova ova bembeyaz etmiş. \"On bir yıldır öz kızına tek laf etmedi. Şimdi arabacıyla çene çalıyor. Ne yaptım ben ona, bir bilsem.\"",
      c: [
        ["Onunla git, annesine kendisi sorsun", "Holga leğeni, temiz bir çarşafı, iyi sabunu hazırlıyor. Biraz düşünüp senin için de ikinci bir havlu koyuyor."],
        ["Şimdi olmaz", "\"Aman, bekler o,\" diyor Holga. \"Ölüler beklemeyi iyi bilir.\" Beyaz yerin üstünden bir daha geçiyor."],
      ],
    },
    quest: "Annesiyle bir çift laf",
    end: {
      title: "Ilık su",
      text: "Mezar taşı kenara itilmiş, gulyabaniler mezarda yatıp kalkmış. Holga'nın annesi onların pisliğinin altında yatıyor, elleri Holga'nın kavuşturduğu gibi. Holga ateş yakıp leğeni ısıtıyor, alnından başlayıp annesini baştan aşağı yeniden yıkıyor. Ona köyde olup biteni anlatıyor. Arada bir durup başını yana eğiyor. \"Yok,\" diyor sonunda, bezi sıkıyor. \"Burada konuşan o değilmiş.\"",
      c: [
        ["Belki diyeceği kalmamıştı, de", "\"Konuşanların hepsi bir şey ister,\" diyor Holga, ağır ağır. \"Hiç aklıma gelmemişti. Demek onun bir derdi yokmuş. Sözü bitmiş, o kadar.\" Elini işten çekmeden biraz ağlıyor, taşı düzgünce yerine koyuyor."],
        ["Arabacı kimi duydu o zaman, sor", "\"Gelmemi isteyen birini,\" diyor Holga. Leğeni döküyor, dehlizin karanlık ucuna bakıyor. \"Ben de geldim, değil mi canım?\" O günden sonra adı ilk söylendiğinde cevap vermiyor, ikincisini bekliyor."],
      ],
    },
    barks: ["Eşin bana elini uzattı canım. Tutmadım.", "Kızgın değil rahmetli. Çizmelerini istiyor.", "Leğenimi kim çekti? Yok, sen değil. O.", "Ölüler hep üşüdüm der. Yoldan gelenler demiyor.", "Yıkadığım ölülerden, beni ittiler, diyen çıkmadı.", "Burası ne sessiz, bir tek siz varsınız."],
    late: ["İyi çarşafları ayırdım, ne olur ne olmaz.", "Sıra sana gelirse canım, önce suyu ısıtırım."],
    battle: ["İyi akşamlar. Kim başlıyor?", "Sonra anlatırsın canım!", "Ah canım. Yerde yatılmaz."],
    fear: "Holga bir gün ölülerin susmasından, onca yıl onların başında yalnız olduğunu anlamaktan korkuyor.",
    epilogue: "Holga bir köyün son evinde oturuyor, köyün ona alışması biraz sürdü. Köyün ölülerini yıkıyor, sonra kapı kapı gidip ailelerine ölülerin ne dediğini anlatıyor. Epey küslük böyle bitti.",
    lost: "Holga'nın ölülere nasıl baktığını görmüşlerdi, ona da aynısını yaptılar, bir yandan da hep onunla konuştular. Biri, su çok mu sıcak, diye sordu. Ayıp olmasın diye herkes biraz bekledi.",
  },
  elowen: {
    story: "Vakit öğle, ama kadının dirseğinin yanındaki lamba yanıyor. \"Sol ayağını kolluyorsun,\" diyor sana dönerek. Gözleri solgun, yüzünün biraz yanına bakıyor. Lambayı soruyorsun. \"Ah, onun bana faydası yok,\" diyor Elowen. \"Arkamdan gelen için.\" Kapıya bakıyorsun. Kapalı, Elowen'den sonra giren de olmadı.",
    arrive: "\"Çok naziksin. Yola bakan bir pencerem olur mu? Lamba için.\"",
    quirk: "Geleni Duyar",
    confide: {
      title: "Basamaktan kırk adım ötede",
      text: "Gece yarısı, Elowen dışarıda, basamakta lambayı dolduruyor. Yağın nereye geldiğini anlamak için bir parmağını lambanın ağzından içeri sarkıtmış. \"Arkamdaki adam, ben durunca duruyor,\" diyor. \"İşte. Duydun mu? Sağ topuğunda bir çivi gevşemiş. Baktırsa iyi olur.\" Işığın vardığı yere kadar avlu boş. \"Altı yıldır kırk adımdan fazla yaklaşmadı. Galiba şimdiki hâlini görmemi istemiyor. Bunu ona nasıl açsam, bir türlü bulamadım.\"",
      c: [
        ["Otur, onunla birlikte dinle", "Uzun sürüyor. Sonra avlu kapısının ötesinde deri gıcırdıyor, yorgun bir adam ağırlığını bir ayağından öbürüne verince nasıl gıcırdarsa. Elowen basamakta yana kayıp yer açıyor."],
        ["Avlu kapısını sürgüleyeyim mi, diye sor", "\"Rahat uyuyacaksan sürgüle,\" diyor. \"Bugüne kadar hiçbir kapıyı yoklamadı.\" Önünü göresin diye lambayı kaldırıyor."],
      ],
    },
    ask: {
      title: "Yolda kimse yok",
      text: "\"Adımlar kesildi,\" diyor Elowen. Değneksiz inmiş, elinde lamba titriyor. \"Geride, Diken Ormanı'nda, dere yolunda. Kimin adımları olduğunu bilmiyorum sandılar, ben de düzeltmedim. Adı Taren, kocam. En uzun gece Vadi'de bir çiftlikte kalıyorduk. Sürgünün kaldırıldığını duyunca arka pencereden çıktım. Ona arkamdan gelsin diye seslendim. Gelebiliyor mu, durup dinlemedim.\"",
      c: [
        ["Onu almaya geri dön", "Fitili eliyle yoklayıp düzeltiyor, lambayı ağzına kadar dolduruyor. \"Önümden yürür müsün?\" diyor. \"Bir kere de arkadan gelen ben olayım.\""],
        ["Şimdi olmaz", "\"Olmaz tabii, bitkinsin. Merdivende adımlarından anladım,\" diyor Elowen. Lambayı pencereye koyup yanına oturuyor, yanağını cama dayıyor."],
      ],
    },
    quest: "Adımlar kesildi",
    end: {
      title: "Sağ topukta gevşek bir çivi",
      text: "Taren dere yolunda, sırtı size dönük, ayakta duruyor. Önündeki ölü kurtlar sizin öldürdüklerinizden fazla. Taren'in omuzlarındaki kırağı erimiyor. Lambayı yere doğru indiriyorsun. Çamurda ikisinin eski izleri belli oluyor. Elowen nerede durmuşsa, Taren'in izleri orada geriye dönmüş. \"Senden yüzünü saklamıyormuş,\" diyorsun. \"Yolu gözlüyormuş.\" Elowen o kırk adımı yürüyor. Taren'in yakasını bulup düzeltiyor. \"Zayıflamışsın,\" diyor. \"Söyleseydin ya.\"",
      c: [
        ["Taren artık dinlenebilir, de", "Lambayı iki ıslak parmağıyla söndürüyor. Karanlıkta bir çivi tıkırdıyor, sonra birinin oturduğu duyuluyor. Sen ışığı yaktığında Taren'in gözleri kapalı, paltosu da Elowen'in sırtında. Dönüşte Elowen en arkadan yürüyor."],
        ["Lambayı doldur, eve dön", "Elowen önden gidiyor. Bir mil sonra arkanızda bir adım sesi, taşta bir çivi tıkırtısı. Elowen başını kaldırıyor. O geceden sonra karanlıkta ne varsa senden önce o duyuyor."],
      ],
    },
    barks: ["Çizmelerini değiştirmişsin. Eskiler güzeldi.", "Lambam yanık mı? Kokusu geliyor, ama söyle bana.", "O perdeyi açık bırakır mısın? Çok naziksin.", "Şurada biri hiç kımıldamadan duruyor.", "Dışarıdakilerin ışığı yok. Kimsenin aklına gelmiyor.", "Arkamdaki adam hiçbir kapıyı zorlamaz."],
    late: ["Her pencereye bir lamba, lütfen. Yağı benden.", "Bu gece yolda ne çok ayak sesi var."],
    battle: ["Solunda. Nefes alıyor.", "Bu yana! Işığa gelin!", "Kimin adımı kesildi?"],
    fear: "Elowen karanlıktan korkmuyor. Karanlıkta beklemek zorunda kalanlar için korkuyor.",
    epilogue: "Kral Yolu'nun lambalarına Elowen bakıyor, her milde bir lamba var. Akşam olunca elinde yağ ibriğiyle bütün yolu yürüyor. Sonuncuyu yakınca, arkadan yetişen biri vardır diye biraz başında duruyor.",
    lost: "Yanına vardıklarında Elowen'in lambası yanıyordu, eve kadar da söndürmediler. Şimdi yola bakan pencerede duruyor. Yatmaya en son kim çıkarsa o dolduruyor. Kimseye söylemek gerekmedi.",
  },
  yorick: {
    story: "Üç arabacı, hesabı kim ödeyecek diye çöp çekiyor. Yan masadan kahverengi cüppeli iri bir adam kalkıyor, çöpleri tutan adamın yumruğundan alıp hepsini kırıyor. \"Ben öderim,\" diyor. \"Benim yanımda yapmayın şunu.\" Sonra gelip sana istediği ücreti söylüyor. Yüksek bir ücret. \"Hepsi bana kalmıyor,\" diyor Yorick. Devamını bekliyorsun, gelmiyor.",
    arrive: "\"Kardeş Yorick. Kardeş deme, Yorick yeter. İlk haftanın parasını şimdi alırım.\"",
    quirk: "Yumruğu Ağır",
    confide: {
      title: "Sekiz uzun, bir kısa",
      text: "Birinin çizmesinden yere saman dökülmüş. Yorick samanları topluyor, her sapı da kırıyor. \"Manastırda dokuz kişiydik,\" diyor. \"Geceleri kapıya bir şey gelip yardım isterdi. Aynen böyle derdi, yardım edin. Pek de kibardı. Başrahip, dışarı bir kişinin çıkması yeter, kim olacağını da Tanrı seçsin, dedi. Eh. Sekiz uzun çöp, bir kısa.\" Çıt. \"Anselm on yedisindeydi. Elindekine baktı, aa, benmişim, dedi. Bir şey kazanmış gibi.\"",
      c: [
        ["Yere çök, samanları onunla topla", "Kapıya kadar yerde tek sap kalmıyor. \"Sor bana, çöpleri kim kesti,\" diyor o zaman. Soruyorsun. Yerden kalkıp yatmaya gidiyor."],
        ["Birinin gitmesi gerekiyordu, de", "\"Gitti de. Kura kuradır,\" diyor Yorick. \"Ben de böyle dedim, hem de herkesten yüksek sesle.\" Samanı ateşe atıyor, ateşin fazla yakınında duruyor."],
      ],
    },
    ask: {
      title: "Kahverengi cüppe, ip kuşak",
      text: "\"Kral Yolu'nda araba soyan bir çete var, keşiş kılığında,\" diyor Yorick. \"Kılık değil. Gerçekten keşiş onlar. İri olanı duruşundan tanırım.\" Önüne bir saman çöpü koyuyor. Ucuna yakın bir çentik var, tırnakla açılmış gibi. \"Çöpleri ben kestim. Kısa olanı ben çekmeyeyim diye işaretledim. Kim çeker, onu düşünmedim. Sabah olmadan gittim, kalan çöpleri de onlara bıraktım.\"",
      c: [
        ["Onunla git", "\"Önce kim girecek diye çöp çekmek yok,\" diyor. \"Önce ben girerim.\" Onu öbür keşişlerden ayırabilesin diye ip kuşağını kesip tezgâha bırakıyor."],
        ["Şimdi olmaz", "\"Paramı vaktinde ver o zaman,\" diyor Yorick. \"Yarısı Anselm'in annesine gidiyor. Kadın, parayı manastır yolluyor sanıyor.\""],
      ],
    },
    quest: "Kral Yolu'ndaki keşişler",
    end: {
      title: "Kalan çöpler",
      text: "Keşişlerden biri hâlâ nefes alıyor, kahverengi cüppesiyle bir araba tekerleğine yaslanmış. \"Senin çöplerinle devam ettik,\" diyor. \"Her gece çektik. Sonunda, çentiğin yerini bilen dört kişi kaldık.\" Yeninden çöp destesini çıkarıyor. \"Anselm biliyordu Yorick. Sen kısa çöpü işaretlerken görmüş. Kapıda bana söyledi. Yorick'e bir şey demeyin, dedi, zaten çok korkuyor.\"",
      c: [
        ["Çöpleri onunla burada, yolda yak", "Çöpler yanarken ne yaptığını yüksek sesle anlatıyor, yolda kim durup dinlerse ona. Sonra Anselm için duaları baştan sona okuyor. Sesi bir yerde kesiliyor, o satırı baştan alıyor."],
        ["Kısa çöp onda kalsın", "Kısa çöpü bakmadan, başparmağıyla buluyor, yenine sokuyor. O günden beri, bir kapının ardında kötü bir şey varsa, daha kim girecek diye sorulmadan Yorick o kapıdan girmiş oluyor."],
      ],
    },
    barks: ["Küçük lokma benim. Uzatma.", "Önce paramı ver. Sonra işi söyle.", "Bu evde kimse yazı tura atmayacak.", "Kura kuradır. Tanrım, nefret ederim bu laftan.", "Manastırın kapısındaki şey yardım istedi. Pek kibardı.", "Sıra kimde? Yok. Otur. Ben giderim."],
    late: ["Dışarıdakiler birimizi isterse kura yok. Ben giderim.", "Hesabımızı bu gece kapatalım. Borç sevmem."],
    battle: ["Önce ben. Kura yok.", "Bedeli benden çıksın!", "O bana gelecekti!"],
    fear: "Yorick, kısa çöpü çeken çocuğun çöpleri kimin kestiğini bilmiş olmasından korkuyor.",
    knew: "\"Benim geldiğim yerde kura çekerdik, kimse bilmek zorunda kalmasın diye,\" diyor Yorick. \"Sen kura çekmedin. Biliyor muydun?\"",
    epilogue: "Yorick ücretini alıp güneye yürüdü, bir kadına yıllardır gelen paranın nereden geldiğini söylemeye. Söyleyebilmesi bir hafta sürdü. Kadın onu damı onarmaya koydu. Yorick'e dur diyen de olmadı.",
    lost: "O kadar para isteyen bir adama göre Yorick'in kesesinde pek az şey vardı. Bir de liste çıktı, güneyde bir kadına yolladığı paralar. Şimdi o parayı lonca yolluyor. Yorick gibi, gönderen yerine manastırın adını yazıyor.",
  },
};
