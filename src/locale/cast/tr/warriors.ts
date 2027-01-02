import type { CastText } from "../types";
export const warriors: Record<string, CastText> = {
  halla: {
    story: "Tezgâhtaki herkes oturuyor, o ayakta. Kemerinde eli kadar uzun bir demir anahtar var. Kapının nasıl kapandığını görmek için iki kere açıp kapattı. \"Halla Dorn. Harrow Kalesi'nin kapı komutanı,\" diyor. \"Kalenin düştüğünü duymuşsundur. Nasıl düştüğünü duymamışsındır, yoksa sorardın.\"",
    arrive: "\"Kabul. Kapı bende. Dün gece nöbet kimdeydi?\"",
    quirk: "Kapı Komutanı",
    confide: {
      title: "Hiç verilmemiş bir rapor",
      text: "\"Rapor veriyorum, hancı,\" diyor Halla. Gece yarısı çoktan geçti, o hazır olda duruyor. \"Harrow Kalesi, en uzun gece. Kapı alacakaranlıkta kapatıldı. Kar kuzeyden geliyordu. İkinci çanda kapıyı içeriden kapı komutanı açtı.\" Gözünü senin başının üstündeki duvara dikmiş, bekliyor. \"Dinleyenler genelde burada kalkıp gider.\"",
      c: [
        ["Devam etmesini iste", "Raporun gerisini hazırlamamış. \"Kar yağıyordu,\" diyor. \"Dışarıda yedi çocuk vardı. Başları açıktı.\" Orada susuyor, vakit ayırdığın için teşekkür ediyor."],
        ["Kaç kişinin öldüğünü sor", "\"Seksen dört kişi.\" Hepsini koğuş koğuş, yaşlarıyla biliyor ve birer birer sayıyor. Bitirdiğinde mumdan bir parmak kalmış. Sen yalnızca bir sayı sormuştun."],
      ],
    },
    ask: {
      title: "Harrow üniformalı adamlar",
      text: "\"Kral Yolu'ndaki taş köprüde birileri geçiş parası alıyor,\" diyor Halla. \"Buna hakları yok. Sırtlarında Harrow Kalesi'nin gri üniforması var.\" Anahtarı masanın kenarına hizalayıp koymuş. \"O gece arka merdivenden on bir kişi kaçtı. Başlarında Çavuş Pell vardır, adamları o toplar. Benim emrime yemin ettiler, hancı. Onları terhis eden olmadı.\"",
      c: [
        ["Gidip onları terhis et", "\"Şafakta,\" diyor Halla. \"Yemek soğuk yenecek. Ateş yakılmayacak.\" Sen tebeşiri bulana kadar herkesin çizmesini denetlemiş, bir çiftini geri çevirmiş."],
        ["Şimdi olmaz", "\"Anlaşıldı.\" Küçük bir deftere saatiyle birlikte not düşüyor. Yanına da senin adını yazıyor."],
      ],
    },
    quest: "Garnizonu terhis et",
    end: {
      title: "İkinci çan",
      text: "Çavuş Pell sırtını korkuluğa vermiş oturuyor, elleri Halla'nın görebileceği yerde. \"Kapıyı neden açtınız?\" diyor. Bunu ona daha önce soran olmamıştı. Halla ayakta, rapor verir gibi anlatıyor. Kar. Başı açık yedi çocuk. \"En küçüğü, artık bırakabilir miyiz, diye sordu. Neyi bırakacaksınız, dedim. Sürgüyü çoktan kaldırmıştım. Üstlerine yağan karın erimediğini o zaman fark ettim.\"",
      c: [
        ["Nöbeti ondan devral, anahtarı al", "Daha sözün bitmeden anahtarı uzatıyor. Anahtarın dişleri avucunda iz bırakmış. \"Nöbeti devrettim,\" diyor Halla. Pell oturduğu yerden selam veriyor. O akşam yemekte Halla bir sandalye çekip oturuyor."],
        ["Anahtarı saklamasını söyle", "Anahtarı yeniden kemerine asıyor. \"Demek hâlâ bir kapı var,\" diyor. O geceden sonra her çan çaldığında hanı dolaşıyor, bütün ağırlığıyla yüklenip sürgüyü deniyor."],
      ],
    },
    barks: ["Sürgüyü alacakaranlıkta denedim. Sağlam.", "Ben ayakta dururum, sağ ol.", "İkinci çan. Ortalık sakin. Bunu yazın.", "Kapı nöbeti kimde? Yüksek sesle söyleyin.", "Anahtar var, kapısı yok. Yine de zimmetimde.", "Kar yağıyor. Pencereden uzak durun."],
    late: ["Gelenler çocuğa benziyorsa beni çağırın.", "Benim yerim kapının başı. Bu bir rica değil."],
    battle: ["Sıklaşın. Kalkanlar. Dayanın.", "Bu kapı kapalı kalacak.", "Biri düştü. Boşluğu kapatın."],
    fear: "Halla Dorn korkuyor: kar yağacak, kapıya yine birileri gelecek, o da inip kapıyı açacak. Açmayacağından daha da çok korkuyor.",
    knew: "\"Kapıda durup onlara o sözü verdin,\" diyor Halla Dorn. \"Ben de bir kapıda durmuştum. Bilmiyordum. Sen biliyor muydun?\"",
    epilogue: "Halla Dorn, kapısı sağlam bir handa gece defterini tutuyor. Her tarihin yanına saati, havayı ve içeri kimin alındığını yazıyor. En uzun sütun sonuncusu.",
    lost: "Harrow Kalesi'nin anahtarı artık kapının yanında asılı. Açacağı hiçbir kapı kalmadı, yine de gece nöbeti kimdeyse anahtarı o taşıyor. Teslim alan saatini yazıp imza atıyor.",
  },
  torga: {
    story: "Çizmelerinde üç ayrı renk çamur var. Başka bir misafirin kılıcını dayayacağı yere o bir kürek dayamış. Seni bir kez tepeden tırnağa süzüyor. \"Sana uzun bir mezar lazım,\" diyor Torga. \"Aldırma kuzum. Alışkanlık.\"",
    arrive: "\"Ücret iyi. Peki burada karın altındaki toprak nasıl?\"",
    quirk: "Ölüleri Gömer",
    confide: {
      title: "Hesap",
      text: "Odun yığınının arkasında göğüs boyu bir çukur var. Torga elinde lambayla çukurun içinde duruyor. \"Elim paslanmasın diye,\" diyor. \"Dunmere'i tek başıma gömdüm, biliyor musun. Ben pazara soğan satmaya gitmiştim, o arada köye öksürük girmiş. Eve cebimde herkesin parasıyla döndüm.\" Küreğin ağzıyla bir kökü kesiyor. \"Dört yüz on kişiydiler. Toprağın donu çözülünce başladım, arpanın boy vereceği vakte kadar kazdım. Dört yüz on bir mezar.\"",
      c: [
        ["Lambayı sen tut", "Kimin kimin yanında yattığını anlatıyor. Fırıncı kapının dibinde yatıyor. Yıllardır birbiriyle konuşmayan iki kız kardeşi yan yana gömmüş, dertlerini artık orada halletsinler. Duvar dibindeki mezarın lafını etmiyor. Yalnızca en iyi toprağın orada olduğunu söylüyor."],
        ["Hesabın bir fazla çıktığını söyle", "\"Öyle,\" diyor Torga. \"Ben de saydım, bir fazla çıktı.\" Çukurdan çıkıyor, toprağı geri dolduruyor, üstüne basa basa düzlüyor."],
      ],
    },
    ask: {
      title: "Dunmere'in mezar taşları",
      text: "\"Mezarlığıma goblinler girmiş,\" diyor Torga. \"Aşağıda, bataklığın kıyısında. Mezar taşlarını söküp tencerelerine altlık yapmışlar. Geceleri de bir şaman elinde ışıkla dolaşıp ölülerin adlarını okuyormuş.\" Küreğini çoktan temizlemiş. \"Ölülerin çoğu biraz gürültüye katlanır. Ama bir mezarın üstünde yalnız tahta var kuzum, tahta da yanar. O mezarın açıkta kalmasını istemem.\"",
      c: [
        ["Onunla Dunmere'e git", "\"Kürek getir,\" diyor. \"Benimkini ödünç vermem.\""],
        ["Şimdi olmaz", "\"Eh, ölüler bir yere gitmiyor,\" diyor Torga. Akşam yemeğine kadar odun yığınının arkasından donmuş toprağa vurduğu duyuluyor."],
      ],
    },
    quest: "Duvar dibindeki mezar",
    end: {
      title: "Dört yüz on bir",
      text: "Duvar dibindeki son taşta, Torga'nın kendi köşeli yazısıyla TORGA yazıyor. \"Ötekileri gömünce girip yattım,\" diyor. \"Herkes tamam, dedim. Sonra üstüme kar yağdı. Sabah olunca ötekilerin üstündeki karı süpürecek biri lazımdı.\" Mezarın üstündeki tahtaları kaldırıyor. Şaman oraya bir goblin çocuğu yatırmış. Çocuk yıkanmış, yanına tahta bir çanakla bir kaşık konmuş.",
      c: [
        ["Mezarı doldurmasına yardım et", "Köşeleri eliyle düzeltiyor. Sonra taşı ters çeviriyor. Bir goblinin taşına ne yazılır, kimse bilmiyor; Torga da taşa bir çanakla bir kaşık kazıyor. \"Hah,\" diyor Torga. \"Şimdi hesap tuttu.\""],
        ["Peki kendisi nereye yatacak, sor", "Çocuğun yanına adımlarıyla bir boy ölçüp topuğuyla çiziyor. \"Burası. Kili iyi.\" Karanlık basmadan mezarı kazıp bitiriyor, boyuna uyuyor mu diye içine uzanıyor. Bundan sonra onu pek az şey korkutuyor."],
      ],
    },
    barks: ["Bu hanın altı kil. Çökmez.", "Ne güzel dümdüz uyuyorsun kuzum. İşimi kolaylaştırır.", "Toprak şimdiye üç karış donmuştur.", "Otuz sekiz çiftlik, gömülecek tek ölü yok.", "Bu sabah bir mezar kazdım. Küçük bir tane.", "O küreği silmeden yerine koyma."],
    late: ["Kazacağımı kazdım. Herkese yetecek kadar.", "Kuru köşeyi sana ayırdım kuzum."],
    battle: ["Toprak yumuşak. İyi.", "Gir bakalım içeri.", "Kıpırdama kuzum. Geliyorum."],
    fear: "Torga yine geride tek başına kalmaktan, mezar kazabilecek kimsenin kalmamasından korkuyor.",
    knew: "\"{other'i} de ötekilerle birlikte saydım kuzum,\" diyor Torga. \"Ben hep sayarım. O sözü söylerken biliyor muydun?\"",
    epilogue: "Torga Dunmere'e dönüp mezarlığın duvarını onardı. Orada yine dokuz ev var, hepsi kuru tarafta, çoğunun bacası tütüyor. Kuyuyu nereye açmamaları gerektiğini de Torga gösterdi.",
    lost: "Torga'nın mezarı kendi küreğiyle kazıldı. İş bitince biri geri dönüp köşelerini düzeltti.",
  },
  krusk: {
    story: "\"Ben Gruk'thak'ın çetesindeydim,\" diyor Krusk, sen daha bir şey sormadan. \"Baştan söylüyorum ki başkasından duymayasın.\" Çetenin boyasını kollarından kazıya kazıya çıkarmış, derisinin bir kısmı da boyayla gitmiş. Oturmak için odada ateşe en uzak yeri seçmiş.",
    arrive: "\"Çalışırım. Bana teşekkür etme.\"",
    quirk: "Vicdan Azabı",
    confide: {
      title: "Herkesin atladığı yer",
      text: "Krusk oturmadan önce en yakın mumu parmaklarıyla söndürüyor. Elinde bir ucu kararmış, kalın bir demir çivi çeviriyor, kapıları dışarıdan çivilemek için kullanılanlardan. \"Bir değirmen vardı,\" diyor. \"Gruk'thak onu yakmamızı istedi. İçinde insanlar vardı, yukarıda, çatı arasında. Ayak sesleri geliyordu.\" Çivi parmaklarının arasında dönüyor. \"Ondan sonra Gruk'thak'tan ayrıldım.\"",
      c: [
        ["Gerisini bekle", "Uzun süre bekliyorsun. \"Böyle anlatınca herkes, hayır dedim sanıyor,\" diyor Krusk. \"Ben de sesimi çıkarmıyorum.\" Battaniyesini alıp avluya çıkıyor, soğukta yatıyor."],
        ["Ayrılmakla doğru yaptığını söyle", "\"Ondan sonra,\" diyor Krusk. \"Ondan sonra ayrıldım, dedim.\" Merdivende önünü göresin diye mumu yeniden yakıyor."],
      ],
    },
    ask: {
      title: "Zift",
      text: "\"Dün gece goblinler bir araba ziftle Grubfang Bataklığı'ndan geçmiş,\" diyor Krusk. \"O arabayı tanırım. Eskiden ben çekerdim. Sallow Ford'da yeni bir değirmen var. Bataklık da taştı, bütün köy değirmenin çatı arasında uyuyor.\" Çiviyi avucunda sıkıyor. \"Bu iş nasıl yapılır, bilirim. Ateşle başlamazsın. Önce kapıyı çivilersin.\"",
      c: [
        ["Tahtaya yaz", "Sen tebeşiri bulmadan o çizmelerini giymiş. Yola çıkana kadar bir daha oturmuyor."],
        ["Şimdi olmaz", "\"O zaman köylülerin uykusu hafif olsa iyi olur,\" diyor Krusk. Gece nöbetini üstüne alıyor, yüzü bataklığa dönük bekliyor."],
      ],
    },
    quest: "Sallow Ford'daki değirmen",
    end: {
      title: "Çarkın yanından kaçan kadın",
      text: "Krusk vardığında kapı çoktan çivilenmişti. Kapıyı menteşelerinden söktü. On dokuz kişi onun yanından geçip çamura iniyor. En son, boynunda yanık izi olan yaşlı bir kadın iniyor ve duruyor. \"Ben öteki değirmendeydim,\" diyor. \"Çarkın yanından kaçtım. Tahtaların arasından seni gördüm. Ağlıyordun. Sırtını da kapıya dayamıştın.\"",
      c: [
        ["O cevap verirken yanında dur", "\"Evet,\" diyor Krusk. \"Ben yaktım. Bendim.\" Çiviyi uzatıyor, kadın alıp değirmen arkına atıyor. Sonra suda kırk çuval kaldığını, çıkarılması gerektiğini söylüyor. Karanlık basıp göz gözü görmez olana kadar kadın gösteriyor, Krusk taşıyor."],
        ["Onu oradan uzaklaştır", "Nereye götürsen geliyor. Yola varınca duruyor, çiviyi kemerinin önüne geçiriyor. İsteyen görsün de sorsun diye."],
      ],
    },
    barks: ["Unun yanında mum yakılmaz. Çek onu.", "Yukarıda kaç kişi uyuyor? İkinci bir merdiven var mı?", "Sıcak tarafı başkasına ver.", "Bir keresinde bir çiftlik bulduk. Çorba hâlâ masadaydı.", "Gruk'thak bana iyi davrandı. İşin kötüsü de bu.", "O kepengi kim çiviledi? Aç onu."],
    late: ["Çatı çökerse içeridekileri ben çıkarırım. Hepsini.", "Bir kapı nasıl tutulur, bilirim. Keşke bilmeseydim."],
    battle: ["Beni tanıyorsun. Kaç.", "Hıncını benden çıkar.", "Ben olmalıydım."],
    fear: "Krusk içeri doğru açılan kapılardan korkuyor. Geceleri evi dolaşıp her kapıyı eliyle itiyor.",
    knew: "\"Bir kere bana da, bu iş yapılacak, dediler,\" diyor Krusk. \"Yaptım. Sen biliyor muydun?\"",
    epilogue: "Sallow Ford'daki değirmenin dört kapısı var, dördünü de Krusk taktı. Hiçbirinde kilit yok. Eskiden yemeğini dışarıda, arabacılarla yerdi. Her seferinde biri çıkıp onu içeri çağırırdı. Bu yıl içeri girdi.",
    lost: "Krusk çatı altını sevmezdi. Onu açık bir yere, yüzü yola dönük gömdüler. O gece biri evi dolaşıp açılıyor mu diye her kapıyı eliyle itti.",
  },
  edmund: {
    story: "\"Vane,\" diyor, bir an gecikip, karanlıkta ayağıyla basamak arayan biri gibi. \"Edmund Vane. Memnun oldum efendim.\" Zırhı pek güzel, ama daha iri biri için yapılmış. Omuzlarını katlanmış bir atkıyla doldurmuş. Bundan söz etmeyecek kadar kibar olmanı umuyor.",
    arrive: "\"Çok naziksiniz. Buna layık olmaya çalışacağım, gerçekten.\"",
    quirk: "Ödünç Zırh",
    confide: {
      title: "Farz edin ki",
      text: "Edmund zırhındaki armayı parlatıyor; arma bir saat önce de tertemizdi. \"Size farazi bir soru sorabilir miyim?\" diyor. \"İki kardeş bir yol ağzında birtakım adamlara rastlıyor. Biri kılıcını çekiyor. Öteki bir de bakıyor, epey uzakta bir hendekte yatıyor, ortalık da sessizleşmiş. O ikinci kardeşe sizce ne denir?\"",
      c: [
        ["İkinci kardeş sonra ne yaptı, sor", "\"Ah, orada kaldı. En uzun geceydi, bitmek bilmedi. Önünden birileri geçti. Bütün bir ev halkı, ayaklarında terlik, karda el ele yürüyordu. Seslenmeye çekindi. Aile meselesi gibi duruyordu.\" Armaya hohlayıp ovuyor."],
        ["Sağ kalmış denir, de", "\"Evet,\" diyor Edmund. \"Sanırım kendini affedemediği şey de bu.\" Bezi dörde katlıyor, açık sözlü olduğun için teşekkür ediyor."],
      ],
    },
    ask: {
      title: "Mavi taşlı bir kılıç",
      text: "Bir süredir yanı başında dikiliyor, işinin azalmasını bekliyor. \"Başınıza dert olmayı hiç istemem,\" diyor Edmund. \"Vane Konağı'nın altındaki yol ağzını tutan adamlar bir kılıç satıyormuş. Kabzasında mavi bir taş varmış. Edmund Vane'in kılıcı.\" Susuyor. \"Yani benim kılıcım. Dönüp almam gerekirdi aslında. İki kere yola çıktım, ancak mil taşına kadar varabildim.\"",
      c: [
        ["Onunla mil taşının ötesine git", "\"Ötesine. Evet. Elbette,\" diyor Edmund. Sabaha cayarım diye o gece zırhıyla yatıyor."],
        ["Şimdi olmaz", "\"Yok, tabii. Düşüncesizlik ettim.\" Öyle rahatlıyor ki iki gün yüzüne bakamıyor."],
      ],
    },
    quest: "Vane Konağı'nın altındaki yol ağzı",
    end: {
      title: "Adı bilinmeyen bir asker",
      text: "Dövüş bitti, Edmund hâlâ baştan beri durduğu yerde. Yol kenarında bir mezar tümseği var. Başına, herhâlde bir arabacı, bir tahta dikmiş: ADI BİLİNMEYEN BİR ASKER. \"Kendimi hep, kardeşim bana kaç diye bağırıyordu, diye avuttum,\" diyor. \"Öyle değildi, biliyor musunuz. Yalnızca adımı bağırıyordu.\" Eldiveninin tekini çıkarıyor. \"Benim adım Piers.\"",
      c: [
        ["Tahtaya yazsın diye ona bıçak ver", "Tahtaya derin derin EDMUND VANE kazıyor, harf aralarını tutturamıyor. Sonra zırhın omuzlarındaki atkıyı çıkarıp tümseğin üstüne bırakıyor. Handa bir süre daha Edmund adına bakacağını söylüyor. Akşam yemeğinde açılacak bir konu değil, diyor."],
        ["Bu adı artık onun taşıması gerektiğini söyle", "Tahtayı bir daha okuyor, olduğu gibi bırakıyor. \"O hâlde Edmund Vane'in cesur bir adam çıkması gerekecek,\" diyor, bütün kayışlarını birer delik sıkıyor. O günden sonra ilk seslenişte dönüp bakıyor."],
      ],
    },
    barks: ["Pardon, bana mı dediniz? Edmund. Evet. Tabii.", "Çok affedersiniz. Bu sandalyenin sahibi var mı?", "Kaçan kardeşimdi, biliyorsunuz.", "Onca karda, terlikle. Affedersiniz. Yok bir şey.", "Bu kayışlar galiba daha iri biri için kesilmiş.", "Yoldan uzağa otursak size zahmet olur mu?"],
    late: ["Kimse alınmazsa en önde durmak isterim.", "Geri adım atarsam lütfen bana bağırır mısınız?"],
    battle: ["Kusura bakmayın, ısrar ederim.", "Hâlâ buradayım. Bakın.", "Kaçmadım. Buradaydım."],
    fear: "Edmund korkuyor: biri Edmund diye bağıracak, o da bunun kendi adı olduğunu hatırlamadan kaçacak.",
    epilogue: "Vane Konağı'nın altındaki yol ağzında artık bir oturak, bir de fener var. Karanlık basınca, zırhı üstüne tam oturan bir adam seni bir sonraki köye kadar geçirir, yolun hâli için de özür diler. Adını sorarsan, söylemeden önce bir an düşünür.",
    lost: "Ayakları yerinden kıpırdamamıştı. Lonca, Vane Konağı'na Edmund'un öldüğünü, ne kadar metin durduğunu yazdı. Gelen cevap kibar ve kısaydı. Teşekkür ediyor, hangi oğullarından söz edildiğini soruyorlardı.",
  },
  vaelis: {
    story: "Yeni gelen, içeri girmeden önce eşiğinin karını süpürmüş. Sırtında yol muhafızlarının pelerini var. Böyle bir pelerin en son ne zaman dikildi, hatırlayan yok. \"İyi akşamlar, Fenn,\" diyor Vaelis, sonra sana dikkatle bakıyor. \"Yok. Artık hancı başkası. Yolda yavaş yürüyen, sırtında çok yük taşıyan birine rastladın mı? Gelmesi bekleniyor.\"",
    arrive: "\"Beklediğim dönene kadar, öyleyse. İki efendiye birden hizmet edebilirim.\"",
    quirk: "Krallardan Yaşlı",
    confide: {
      title: "Akşama kalmaz",
      text: "Herkes yukarı çıktı, bahçe kapısında hâlâ bir fener yanıyor. \"Bu yolun sahibi, ben dönene kadar yolu bekle, dedi bana,\" diyor Vaelis. \"Ona yemin ettim. Kalamadı. Yükü çok ağırdı, her kapıda biraz daha ağırlaşıyordu. Akşama kalmaz dönerim, dedi.\" Feneri biraz daha yukarı kaldırıyor. \"Uzun bir akşam oldu.\"",
      c: [
        ["Yolu onunla birlikte gözle", "Gelen olmuyor. Sabaha karşı Vaelis küçük bir kızdan söz ediyor. Nöbetin üçüncü günü, kız koltuğunun altında bir bohçayla, tek başına yoldan aşağı yürüyüp geçmiş. Vaelis ona günaydın demiş. Vaelis'ten yorgun birini gözlemesi istenmişti."],
        ["Bunun hangi kış olduğunu sor", "\"Bu kış,\" diyor Vaelis. Kapının direğine, sonra arkadaki huş ağaçlarının boyuna bakıyor. \"Bunlar o zaman daha küçüktü,\" diyor. Gün ağarana kadar bir daha konuşmuyor."],
      ],
    },
    ask: {
      title: "Merrin'le Oste'den haber yok",
      text: "\"Yolu beklemeye üç kişi yemin etmiştik,\" diyor Vaelis. \"Yolun höyükler tarafını Merrin'le Oste bekler. Yaban arılarının bastığı hasattan beri haber yollamadılar.\" Masada öyle bir hasat hatırlayan yok. \"Böyle yapmazlar. Haklarında rapor yazmak istemem. Bir arabacı kapılarının açık olduğunu söylüyor. Oste'nin nöbet yerinde elinde yay olan bir şey dolaşıyormuş, ölüleri de yola salmış.\"",
      c: [
        ["Gidip onları nöbetten al", "Vaelis çantasının dibinden fırçalanıp katlanmış iki pelerin çıkarıyor. Merrin'le Oste eve dönerken giysinler diye."],
        ["Şimdi olmaz", "\"Bahara, öyleyse,\" diyor Vaelis. Hangi bahar, diye kimseye hiç sormadı."],
      ],
    },
    quest: "Höyük kapısında nöbet değişimi",
    end: {
      title: "Yolun höyükler tarafı",
      text: "Okçunun boğazında bir pelerin tokası vardı, kılıçlılardan birinde de. Üçüncü toka Vaelis'in üstünde. Vaelis ikisini yan yana düzgünce yatırmış, ellerinden ne kaldıysa göğüslerinde kavuşturmuş. \"Nöbetlerini çok iyi tutmuşlar,\" diyor. Kapının eşik taşı, iki kişi yıllarca aynı yerde dönüp durduğu için çukurlaşmış. Vaelis avucunu çukura koyuyor. \"Hancı. Bir taşın bu hâle gelmesi ne kadar sürer?\"",
      c: [
        ["Nöbetin bittiğini söyle", "Beklediği şeyin dört kış önce öldüğünü, bunu orada olduğun için bildiğini söylüyorsun. Vaelis seni, yoldan geçen herhangi birini dinler gibi, sonuna kadar nezaketle dinliyor. Sonra tokasını çözüp ötekilerin yanına bırakıyor. Dönüş yolunda adını soruyor. Bu sefer unutmuyor."],
        ["Yolu yine birinin beklemesi gerek, de", "\"Evet,\" diyor Vaelis. \"Ben de öyle düşünmüştüm.\" İkisinin üstünü temiz pelerinlerle örtüyor, üç tokayı da kendi pelerinine takıyor. Artık üç kişinin yerine nöbet tutacağı için dönüşte geldiğinden hızlı yürüyor."],
      ],
    },
    barks: ["Yazın bu yolda daha çok ışık vardı.", "Kimse geçmedi. Bakmayı seviyorum, o kadar.", "İyi akşamlar, Anselm. Yok. Bağışla.", "Son baktığımdan beri nehrin yerini değiştirmişler.", "Eşiği süpürdüm. Elbet yorgun biri gelir.", "Şimdi hangi kral tahtta?"],
    late: ["Hava kararıyor. Artık fazla gecikmez.", "Yolda biri var. Bu yürüyüş bana tanıdık geliyor."],
    battle: ["Dur. Kimsin sen?", "Şimdi geri döneceksin.", "Adı neydi? Çabuk, söyle."],
    fear: "Vaelis, beklediği kişinin çoktan geçip gittiğinden, yürüyüşünü tanıyamadığından korkuyor.",
    epilogue: "Vaelis yılda bir kez yolu bir ucundan öbür ucuna yürüyor, her kapıda orada artık kimin oturduğunu soruyor. Bunları yazmaya da başladı. Defterin ikinci cildine geçti, adların çoğu doğru.",
    lost: "Vaelis'i, eskiden muhafızlar nasıl gömülürse öyle, yolun kenarına ayakta gömdüler. Karanlıkta oradan geçenler mezara iyi akşamlar diyor. Nedenini sorsan bilmezler.",
  },
  hodur: {
    story: "Dört iyi yer boşken biri kapının yanına, cereyanın en kötü yerine, üç ayaklı bir tabure çekmiş. Üstünde oturan cücenin ara sıra dudakları kıpırdıyor. Adını soruyorsun. \"Hodur,\" diyor. Sonra daha alçak sesle, duvara doğru, \"Hayır hanımefendi. Gelen yalnızca hancı.\"",
    arrive: "\"Kapının yanında olsun. Lütfen.\"",
    quirk: "Karanlıkla Konuşur",
    confide: {
      title: "Konuşmanın yarısı",
      text: "Hodur taburesini kuzey kapısının dibine çekmiş, alnını tahtaya dayamış. \"Evet,\" diyor. \"Ayaz. Hayır hanımefendi, yok. Üzgünüm.\" Bir cevap sığacak kadar susuyor. \"Yok, ne zahmeti.\" Sonra karşısında seni geceliğinle görüyor, kalkıp tabureyi sana uzatıyor.",
      c: [
        ["Otur, dinle", "Rüzgârı duyuyorsun, bir de Hodur'un ona sabırla cevap verişini. Pencere ağarırken, \"Hep aynı soru,\" diyor. \"Her gece.\" Geldiğinden beri sana ettiği en uzun laf bu."],
        ["Cevap vermeyi bırakırsa ne olur, sor", "Hodur biraz düşünüyor. Gözleri tavana kalkıyor, tavan boyunca yavaşça, yatak yatak ilerliyor. \"Yukarı, onlara gider,\" diyor."],
      ],
    },
    ask: {
      title: "Kapı iki kere çalındı",
      text: "\"Kulübe,\" diyor Hodur. \"Diken Ormanı'nda. Benim kulübem.\" Akşam yemeğinden beri bunu söylemeye hazırlanıyor. \"En uzun geceydi. Kapı çalındı. Kapıyı çalan, neyden korktuğumu sordu. Hiçbir şeyden hanımefendi, üzgünüm, dedim. Gitti.\" Parmaklarının boğumlarıyla masaya hafifçe vuruyor. \"Sonra kapı yine çalındı. Hiçbir şeyden hanımefendi, üzgünüm, dedim.\" Masaya bir daha vuruyor, bu sefer daha aşağıya, gücü kalmamış gibi. \"Şimdi orada kurtlar var,\" diyor Hodur.",
      c: [
        ["Onunla kulübeye git", "Tabureyi sırtına bağlıyor, üstüne de bir kürek. \"Çıkıyorum hanımefendi,\" diyor kapıya. \"Evet. Hancı da.\""],
        ["Şimdi olmaz", "\"Acelesi yok,\" diyor Hodur. Meğer kolundan tutuyormuş. Bırakıyor."],
      ],
    },
    quest: "Kulübeye giden olmadı",
    end: {
      title: "Kapıyı ikinci çalan",
      text: "Kulübeyi örümcek ağı ve kurt tüyü sarmış, kapısı hâlâ kapalı. Yandaki sundurmada, istiflenmiş odunların arkasında bir adamın iskeleti oturuyor. Kucağındaki çerçi heybesine sarılmış. Heybeyi kardan korumaya çalışmış. Hodur tabureyi yere koyup bir süre iskeletin karşısında oturuyor. \"Seninle kibar konuşmuştum,\" diyor.",
      c: [
        ["Kulübenin kapısını aç", "Hodur çerçinin kemiklerini içeri taşıyor, sobanın yanına oturtup sobayı yakıyor. \"Gel içeri,\" diyor. \"Beklettim, kusura bakma.\" Kemikler ısınınca onları gömüyorsunuz. O gece handa, epey erken bir saatte, Hodur'un \"İyi geceler hanımefendi,\" dediğini duyuyorsun. Ardından da horladığını."],
        ["Heybenin nereye gittiğini öğren", "İçinde iğneler, kurdele, bir de Hodur'un bildiği bir köye yazılmış mektup var. Hodur mektubu kendi eliyle götürüyor. O günden beri karanlık daha sözünü bitirmeden cevabını veriyor. Hodur'un yakınında hiçbir kapı iki kez çalınmıyor."],
      ],
    },
    barks: ["Hayır hanımefendi. Uyuyorlar.", "Buradayım. Evet. Buyurun.", "Bir kere mi çalındı, iki kere mi?", "Ayaz, evet. Dışarısı zordur şimdi.", "Onu bırakın hanımefendi. Benimle konuşun.", "Hayır hanımefendi, yok. Üzgünüm."],
    late: ["Hanımefendi sormayı bıraktı. Yürüyor.", "Sen git yat. Hanımefendiyle ben konuşurum."],
    battle: ["Bir dakika hanımefendi.", "O zaman onu siz dinleyin.", "Hayır hanımefendi. Onlar değil."],
    fear: "Hodur korkmuyor. Onun yattığı yer çok sessiz. Sonra yanı başında onun sesini duyuyorsun, sana konuşuyor: \"Hayır efendim. Bu gece olmaz. Uyuyun.\"",
    knew: "\"{other} o sözden korkuyordu efendim. Bütün gece. Duydum,\" diyor Hodur. \"Biliyor muydunuz?\"",
    epilogue: "Hodur Diken Ormanı'na, evine döndü. Artık iki taburesi var. Çerçiler onun için, insanı lafa tutmaz, diyorlar. Kapıyı çalmak için elini kaldırmadan kapı açılıyormuş.",
    lost: "Tabure başka birinin sırtında geri döndü. O gece kuzey kapısının yakınında yatanların hepsi dışarıdan bir ses duydu. Çok kibar bir ses, Hodur evde mi diye soruyordu.",
  },
};
