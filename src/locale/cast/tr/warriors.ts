import type { CastText } from "../types";
export const warriors: Record<string, CastText> = {
  halla: {
    story: "Tezgâhtaki herkes oturuyor, o ayakta. Kemerinde eli kadar uzun bir demir anahtar var. Nasıl kapandığını görmek için kapını iki kere yoklamış. \"Halla Dorn. Harrow Kalesi'nin kapı komutanıydım,\" diyor. \"Kalenin düştüğünü duymuşsundur. Nasıl düştüğünü duymamışsındır. Duymuş olsan sorardın.\"",
    arrive: "\"Kabul. Kapı bende. Dün gece nöbet kimdeydi?\"",
    quirk: "Kapı Komutanı",
    confide: {
      title: "Verilmemiş bir rapor",
      text: "\"Rapor veriyorum, hancı,\" diyor Halla. Gece yarısını geçmiş, hazır olda duruyor. \"Harrow Kalesi, en uzun gece. Kapı alacakaranlıkta kapatıldı. Kar kuzeyden geliyordu. İkinci çanda kapıyı içeriden kapı komutanı açtı.\" Gözünü başının üstündeki duvara dikmiş, bekliyor. \"Dinleyenler genelde burada kalkıp gider.\"",
      c: [
        ["Devam etmesini iste", "Raporun gerisini hazırlamamış. \"Kar yağıyordu,\" diyor. \"Dışarıda yedi çocuk vardı. Başları açıktı.\" Orada susuyor ve vakit ayırdığın için sana teşekkür ediyor."],
        ["Kaç kişinin öldüğünü sor", "\"Seksen dört kişi.\" Hepsini koğuş koğuş, yaşlarıyla biliyor, tek tek sayıyor. Bitirdiğinde mumdan parmak kadar bir şey kalmış. Sen yalnız kaç kişi diye sormuştun."],
      ],
    },
    ask: {
      title: "Gri üniformalı adamlar",
      text: "\"Kral Yolu'ndaki taş köprüde birileri geçiş parası alıyor,\" diyor Halla. \"Buna hakları yok. Sırtlarında Harrow Kalesi'nin gri üniforması var.\" Anahtarı masaya, kenara hizalayıp koymuş. \"O gece arka merdivenden on bir kişi kaçtı. Başlarında Çavuş Pell vardır, o yükü kaldıracak omuz onda. Benim emrimde olmaya yemin ettiler, hancı. Onları kimse terhis etmedi.\"",
      c: [
        ["Gidip onları terhis et", "\"Şafakta,\" diyor Halla. \"Yemek soğuk yenecek. Ateş yakılmayacak.\" Sen tebeşiri bulana kadar herkesin çizmesini denetlemiş, bir çiftini geri yollamış."],
        ["Şimdi olmaz", "\"Anlaşıldı.\" Küçük bir deftere saatiyle birlikte not düşüyor. Yanına da senin adını yazıyor."],
      ],
    },
    quest: "Garnizonu terhis et",
    end: {
      title: "İkinci çan",
      text: "Çavuş Pell sırtı korkulukta oturuyor, elleri Halla'nın görebileceği yerde. \"Kapıyı neden açtınız?\" diyor. Bunu daha önce soran olmadı. Halla ayakta, rapor verir gibi anlatıyor. Kar. Başı açık yedi çocuk. \"En küçüğü, artık bırakabilir miyiz, diye sordu. Neyi bırakacaksınız, dedim. Sürgüyü çoktan kaldırmıştım. Üstlerine yağan karın erimediğini o zaman fark ettim.\"",
      c: [
        ["Nöbetini devral, anahtarı al", "Daha sözün bitmeden anahtarı uzatıyor. Anahtarın dişleri avucunda iz bırakmış. \"Nöbeti devrettim,\" diyor Halla. Pell oturduğu yerden selam veriyor. O akşam yemekte Halla kendine bir sandalye çekip oturuyor."],
        ["Anahtar onda kalsın", "Anahtarı yeniden kemerine asıyor. \"Demek hâlâ bir kapım var,\" diyor. O geceden sonra her çan çaldığında hanı dolaşıyor, bütün ağırlığıyla yüklenip sürgüyü deniyor."],
      ],
    },
    barks: ["Sürgüyü alacakaranlıkta denedim. Sağlam.", "Ben ayakta dururum, sağ ol.", "İkinci çan. Ortalık sakin. Bunu yazın.", "Kapı kimde? Yüksek sesle söyleyin.", "Anahtar var, kapı yok. Yine de sayıyorum.", "Kar yağıyor. Pencereden uzak durun."],
    late: ["Gelenler çocuğa benziyorsa beni çağırın.", "Benim yerim kapı. Bu bir rica değil."],
    battle: ["Sıklaşın. Kalkanlar. Dayanın.", "Bu kapı kapalı kalacak.", "Biri düştü. Boşluğu kapatın."],
    fear: "Halla Dorn kar yağacak, kapıya yine birileri gelecek, kendisi de aşağı inecek diye korkuyor. İnmemekten daha çok korkuyor.",
    epilogue: "Halla Dorn, kapısı sağlam bir handa gece defterini tutuyor. Her tarihin yanına saati, havayı ve içeri kimin alındığını yazıyor. En kabarık sütun sonuncusu.",
    lost: "Harrow Kalesi'nin anahtarı artık kapının yanında asılı. Açacağı hiçbir kapı kalmadı, yine de gece nöbeti kimdeyse anahtarı o taşıyor. Saatini yazıp imzalayarak teslim alıyor.",
  },
  torga: {
    story: "Çizmelerinde üç ayrı renk çamur var. Başka bir misafirin kılıcını dayayacağı yere o bir kürek dayamış. Seni bir kez tepeden tırnağa süzüyor. \"Sana uzun bir mezar lazım,\" diyor Torga. \"Bana bakma sen kuzum. Alışkanlık.\"",
    arrive: "\"Ücret iyi. Peki burada karın altındaki toprak nasıl?\"",
    quirk: "Ölüleri Gömer",
    confide: {
      title: "Hesap",
      text: "Odun yığınının arkasında göğsüne kadar inen bir çukur var. Torga elinde lambayla içinde duruyor. \"Elim soğumasın diye,\" diyor. \"Dunmere'i ben tek başıma gömdüm, bilir misin. Ben soğan satmaya gitmişken köye öksürük hastalığı girmiş. Eve cebimde herkesin parasıyla döndüm.\" Küreğin ağzıyla bir kökü kesiyor. \"Dört yüz on kişiydiler. Toprağın donu çözülünce başladım, arpanın boy vereceği vakte kadar kazdım. Dört yüz on bir mezar kazmışım.\"",
      c: [
        ["Ona lambayı tut", "Kimin kimin yanında yattığını anlatıyor. Kapının yanında fırıncı yatıyor. Yıllardır konuşmayan iki kız kardeşi yan yana gömmüş, artık aralarında halletsinler. Duvar dibindeki mezarın lafını etmiyor. Yalnızca en iyi toprağın orada olduğunu söylüyor."],
        ["Hesabın bir fazla çıktığını söyle", "\"Öyle,\" diyor Torga. \"Ben de saydım, bir fazla çıktı.\" Çukurdan çıkıyor, toprağı geri dolduruyor, üstüne basa basa düzlüyor."],
      ],
    },
    ask: {
      title: "Dunmere'in taşları",
      text: "\"Mezarlığıma goblinler girmiş,\" diyor Torga. \"Bataklığın kıyısındaki. Mezar taşlarını söküp tencerelerine altlık yapmışlar. Geceleri de bir şaman elinde ışıkla dolaşıp ölülerin adlarını okuyormuş.\" Küreğini çoktan temizlemiş. \"Ölülerin çoğu biraz gürültüye katlanır. Ama bir mezar var, üstünde yalnız tahta duruyor kuzum. Tahtayı da yakarlar. O mezarın açıkta kalmasını istemem.\"",
      c: [
        ["Onunla Dunmere'e git", "\"Kürek getir,\" diyor. \"Benimkini ödünç vermem.\""],
        ["Şimdi olmaz", "\"Eh, ölüler bir yere gitmiyor,\" diyor Torga. Akşam yemeğine kadar odun yığınının arkasından donmuş toprağa vurduğu duyuluyor."],
      ],
    },
    quest: "Duvar dibindeki mezar",
    end: {
      title: "Dört yüz on bir",
      text: "Duvar dibindeki son taşta, kendi köşeli yazısıyla TORGA yazıyor. \"Ötekileri gömünce girip yattım,\" diyor. \"Herkes tamam, dedim. Sonra üstüme kar yağdı. Sabah da ötekilerin üstündeki karı birinin süpürmesi gerekti.\" Mezarın üstündeki tahtaları kaldırıyor. Şaman oraya bir goblin çocuğu yatırmış. Çocuğu yıkamışlar, yanına tahta bir çanakla bir kaşık koymuşlar.",
      c: [
        ["Doldurmasına yardım et", "Köşeleri eliyle düzeltiyor. Sonra taşı çeviriyor. Goblin taşına ne yazılır bilen yok, o da bir çanakla bir kaşık kazıyor. \"Hah,\" diyor Torga. \"Şimdi hesap tuttu.\""],
        ["Kendi nereye yatacak, sor", "Çocuğun yanında adımlarıyla bir boy ölçüyor, topuğuyla işaretliyor. \"Buraya. Kili güzel.\" Karanlık basmadan mezarı kazıp bitiriyor, boyuna uyuyor mu diye içine uzanıyor. Bundan sonra onu pek az şey korkutuyor."],
      ],
    },
    barks: ["Bu hanın altı kil. Çökmez.", "Ne güzel dümdüz uyuyorsun kuzum. İşimi kolaylaştırır.", "Toprak şimdiye üç karış donmuştur.", "Otuz sekiz çiftlik, gömülecek tek ölü yok.", "Bu sabah bir mezar kazdım. Küçük bir tane.", "O küreği silmeden yerine koyma."],
    late: ["Kazma işi bitti. Herkese yetecek kadar kazdım.", "Kuru köşeyi sana ayırdım kuzum."],
    battle: ["Toprak yumuşak. İyi.", "Hadi, içeri.", "Yat sen kuzum. Geleceğim."],
    fear: "Torga yine en sona kalmaktan, geriye mezar kazmayı bilen kimse kalmamasından korkuyor.",
    epilogue: "Torga Dunmere'e dönüp mezarlığın duvarını onardı. Orada yine dokuz ev var, hepsi kuru tarafta, çoğunun bacası tütüyor. Kuyuyu nereye açmayacaklarını onlara Torga gösterdi.",
    lost: "Torga'nın mezarı kendi küreğiyle kazıldı. İş bitince biri geri dönüp köşelerini düzeltti.",
  },
  krusk: {
    story: "\"Ben Gruk'thak'ın çetesindeydim,\" diyor Krusk, sen daha bir şey sormadan. \"Baştan söylüyorum ki başkasından duymayasın.\" Çetenin boyasını kollarından ovarak çıkarmış, derisinin bir kısmı da boyayla gitmiş. Oturmak için odada ateşe en uzak yeri seçiyor.",
    arrive: "\"Çalışırım. Bana teşekkür etme.\"",
    quirk: "Vicdan Azabı",
    confide: {
      title: "Kimsenin sormadığı kısım",
      text: "Krusk oturmadan önce en yakın mumu parmaklarıyla söndürüyor. Elinde bir ucu kararmış demir bir kama çeviriyor, kapıları kapalı tutmak için çakılanlardan. \"Bir değirmen vardı,\" diyor. \"Gruk'thak yakılsın istedi. İçinde insan vardı, yukarıda, çatı arasında. Ayak sesleri geliyordu.\" Kama parmaklarının arasında dönüyor. \"Ondan sonra Gruk'thak'tan ayrıldım.\"",
      c: [
        ["Gerisini bekle", "Uzun süre bekliyorsun. \"Böyle anlatınca herkes hayır dedim sanıyor,\" diyor Krusk. \"Ben de düzeltmiyorum.\" Battaniyesini alıp avluya çıkıyor, soğukta yatıyor."],
        ["Ayrılmakla doğru yaptığını söyle", "\"Ondan sonra,\" diyor Krusk. \"Ondan sonra ayrıldım, dedim.\" Merdivende önünü göresin diye mumu yeniden yakıyor."],
      ],
    },
    ask: {
      title: "Zift",
      text: "\"Dün gece goblinler bir araba ziftle Grubfang'den geçmiş,\" diyor Krusk. \"O arabayı tanırım. Eskiden ben çekerdim. Sallow Ford'da yeni bir değirmen var. Bataklık da taştı, bütün köy değirmenin çatı arasında uyuyor.\" Kamayı avucunda sıkıyor. \"Bu iş nasıl yapılır, bilirim. Ateşle başlamazsın. Önce kapıyı kapatırsın.\"",
      c: [
        ["Tahtaya yaz", "Sen tebeşiri bulmadan o çizmelerini giymiş. Yola çıkana kadar bir daha oturmuyor."],
        ["Şimdi olmaz", "\"O zaman köylülerin uykusu hafif olsa iyi olur,\" diyor Krusk. Gece nöbetini üstüne alıyor, yüzü bataklığa dönük bekliyor."],
      ],
    },
    quest: "Sallow Ford'daki değirmen",
    end: {
      title: "Çarkın yanından kaçan",
      text: "Krusk vardığında goblinler kapıya kamayı çakmıştı bile. Krusk kapıyı menteşelerinden söktü. On dokuz kişi onun yanından geçip çamura iniyor. En sonda boynunda yanık izi olan yaşlı bir kadın var, duruyor. \"Ben öteki değirmendeydim,\" diyor. \"Çarkın yanından kaçtım. Tahtaların arasından seni gördüm. Ağlıyordun. Sırtını da kapıya dayamıştın.\"",
      c: [
        ["O cevap verirken yanında dur", "\"Evet,\" diyor Krusk. \"Ben yaktım. Bendim.\" Kamayı uzatıyor, kadın alıp değirmen arkına atıyor. Sonra suda kırk çuval kaldığını, çıkarılması gerektiğini söylüyor. Karanlık basıp göz gözü görmez olana kadar kadın gösteriyor, Krusk taşıyor."],
        ["Onu oradan uzaklaştır", "Nereye götürsen geliyor. Yola varınca duruyor, kamayı kemerinin önüne takıyor. İsteyen görsün de sorsun diye."],
      ],
    },
    barks: ["Unun yanında mum yakılmaz. Çek onu.", "Yukarıda kaç kişi uyuyor? İkinci bir merdiven var mı?", "Sıcak tarafı başkasına ver.", "Bir keresinde bir çiftlik bulduk. Çorba hâlâ masadaydı.", "Gruk'thak bana iyi davrandı. İşin kötüsü de bu.", "O kepenge kim kama çaktı? Aç."],
    late: ["Çatı çökerse içeridekileri ben çıkarırım. Hepsini.", "Bir kapı nasıl tutulur, bilirim. Keşke bilmeseydim."],
    battle: ["Beni tanıyorsun. Kaç.", "Hıncını benden çıkar.", "Ben olmalıydım."],
    fear: "Krusk içeriye doğru açılan kapılardan korkuyor. Geceleri evi dolaşıp her kapıyı eliyle itiyor.",
    epilogue: "Sallow Ford'daki değirmenin dört kapısı var, dördünü de Krusk taktı. Hiçbirinde kilit yok. Eskiden yemeğini dışarıda, arabacılarla yerdi. Her seferinde biri çıkıp onu içeri çağırırdı. Bu yıl girdi.",
    lost: "Krusk çatı altını sevmezdi. Onu açık bir yere, yüzü yola dönük gömdüler. O gece biri evi dolaşıp açılıyor mu diye her kapıyı eliyle itti.",
  },
  edmund: {
    story: "\"Vane,\" diyor, karanlıkta basamak arayan biri gibi, bir an gecikerek. \"Edmund Vane. Memnun oldum efendim.\" Zırhı pek güzel, ama daha iri biri için yapılmış. Omuzlarını katlanmış bir atkıyla doldurmuş. Nezaket edip bundan söz etmeyeceğini umuyor.",
    arrive: "\"Çok naziksiniz. Buna layık olmaya çalışacağım, gerçekten.\"",
    quirk: "Ödünç Zırh",
    confide: {
      title: "Farz edin ki",
      text: "Edmund zırhındaki armayı parlatıyor; arma bir saat önce de tertemizdi. \"Size varsayım üzerinden bir şey sorabilir miyim?\" diyor. \"İki kardeş bir yol ağzında birtakım adamlara rastlıyor. Biri kılıcını çekiyor. Öteki bir de bakıyor, epey uzakta bir hendekte yatıyor, ortalık da sessizleşmiş. O ikinci kardeşe sizce ne denir?\"",
      c: [
        ["İkinci kardeş sonra ne yapmış, sor", "\"Ah, orada kaldı. En uzun geceydi, bitmek bilmedi. Önünden birileri geçti. Bütün bir ev halkı, ayaklarında terlik, karda el ele yürüyordu. Seslenmeye çekindi. Aile arasında bir hâlleri vardı.\" Armaya hohlayıp ovuyor."],
        ["Sağ kalmış denir, de", "\"Evet,\" diyor Edmund. \"Sanırım kendinde affedemediği de bu, sağ kalmış olması.\" Bezi dörde katlıyor, açık sözlülüğün için teşekkür ediyor."],
      ],
    },
    ask: {
      title: "Mavi taşlı bir kılıç",
      text: "Bir süredir yanı başında dikiliyor, işinin hafiflemesini bekliyor. \"Başınıza dert olmayı hiç istemem,\" diyor Edmund. \"Vane Konağı'nın altındaki yol ağzını tutan adamlar bir kılıç satıyormuş. Kabzasının başında mavi bir taş varmış. Edmund Vane'in kılıcı.\" Susuyor. \"Yani benim kılıcım. İnsanın dönüp alması gerekirdi. İki kere yola çıktım, ancak mil taşına kadar varabildim.\"",
      c: [
        ["Onunla mil taşının ötesine git", "\"Ötesine. Evet. Elbette,\" diyor Edmund. Sabaha cayarım diye o gece zırhıyla yatıyor."],
        ["Şimdi olmaz", "\"Yok, tabii. Düşüncesizlik ettim.\" Öyle rahatlıyor ki iki gün yüzüne bakamıyor."],
      ],
    },
    quest: "Vane Konağı'nın altındaki yol ağzı",
    end: {
      title: "Bir asker, adı bilinmiyor",
      text: "Dövüş bitti, Edmund hâlâ baştan beri durduğu yerde. Yol kenarında bir tümsek var, başında bir tahta, herhâlde bir arabacı dikmiş. BİR ASKER, ADI BİLİNMİYOR. \"Kendime hep, kardeşim bana kaç diye bağırıyordu, dedim,\" diyor. \"Öyle değildi, biliyor musunuz. Sadece adımı bağırıyordu.\" Eldiveninin tekini çıkarıyor. \"Benim adım Piers.\"",
      c: [
        ["Tahta için ona bir bıçak ver", "Tahtaya derin derin EDMUND VANE kazıyor, harf aralarını tutturamıyor. Sonra zırhın omuzlarındaki atkıyı çıkarıp tümseğin üstüne bırakıyor. Handa bir süre daha Edmund denince bakacakmış. Bu, akşam yemeğinde açılacak konu değilmiş."],
        ["Bu adı taşımanın ona düştüğünü söyle", "Tahtayı bir daha okuyor, olduğu gibi bırakıyor. \"O hâlde Edmund Vane'in cesur bir adam çıkması gerekecek,\" diyor, bütün kayışlarını birer delik sıkıyor. O günden sonra ilk seslenişte dönüp bakıyor."],
      ],
    },
    barks: ["Pardon, bana mı dediniz? Edmund. Evet. Tabii.", "Çok affedersiniz. Bu sandalyenin sahibi var mı?", "Kaçan kardeşimdi, biliyorsunuz.", "Onca karda, terlikle. Affedersiniz. Yok bir şey.", "Bu kayışlar galiba daha iri biri için kesilmiş.", "Yoldan uzağa otursak size zahmet olur mu?"],
    late: ["Kimse alınmazsa en önde durmak isterim.", "Geri adım atarsam lütfen bana bağırır mısınız?"],
    battle: ["Kusura bakmayın, ısrar ediyorum.", "Hâlâ buradayım. Bakın.", "Kaçmadım. Buradaydım."],
    fear: "Edmund, biri Edmund diye bağırdığında bunun kendisi olduğunu hatırlayana kadar çoktan kaçmış olmaktan korkuyor.",
    epilogue: "Vane Konağı'nın altındaki yol ağzında artık bir bank, bir de fener var. Karanlık basınca, zırhı üstüne tam oturan bir adam sana bir sonraki köye kadar eşlik eder, yolun hâli için de özür diler. Adını sorarsan, söylemeden önce bir an düşünür.",
    lost: "Ayakları yerinden kıpırdamamıştı. Lonca, Vane Konağı'na Edmund'un öldüğünü, ne kadar metin durduğunu yazdı. Gelen cevap kibar ve kısaydı. Teşekkür ediyor, hangi oğullarından söz edildiğini soruyorlardı.",
  },
  vaelis: {
    story: "İçeri girmeden önce eşiğindeki karları süpürdü. Sırtında yol muhafızlarının pelerini var. Böyle bir pelerin en son ne zaman dikildi, hatırlayan yok. \"İyi akşamlar, Fenn,\" diyor Vaelis, sonra sana dikkatle bakıyor. \"Yok. Artık başka bir hancı var. Yolda ağır ağır yürüyen, çok ağır yük taşıyan birine rastladın mı? Kendisi bekleniyor.\"",
    arrive: "\"Beklediğim dönene kadar, öyleyse. İki efendiye birden hizmet edebilirim.\"",
    quirk: "Krallardan Yaşlı",
    confide: {
      title: "Akşama kalmaz",
      text: "Herkes yukarı çıktı, bahçe kapısında hâlâ bir fener yanıyor. \"Bu yol kiminse, ben dönene kadar yolu bekle, dedi bana,\" diyor Vaelis. \"Ona yemin ettim. Kalamadı. Yükü çok ağırdı, her kapıda biraz daha ağırlaşıyordu. Akşama kalmaz dönerim, dedi.\" Feneri biraz daha yukarı kaldırıyor. \"Uzun bir akşam oldu.\"",
      c: [
        ["Yolu onunla birlikte bekle", "Gelen olmuyor. Sabaha karşı Vaelis küçük bir kızdan söz ediyor. Nöbetin üçüncü günü, kız koltuğunun altında bir bohçayla, tek başına yoldan aşağı yürüyüp geçmiş. Vaelis ona günaydın demiş. Vaelis'e yorgun birini gözlemesi söylenmişti."],
        ["Hangi kış olduğunu sor", "\"Bu kış,\" diyor Vaelis. Kapının direğine, sonra arkadaki huş ağaçlarının boyuna bakıyor. \"Bunlar o zaman daha küçüktü,\" diyor. Gün ağarana kadar bir daha konuşmuyor."],
      ],
    },
    ask: {
      title: "Merrin'le Oste'den haber yok",
      text: "\"Yolu beklemeye üç kişi yemin etmiştik,\" diyor Vaelis. \"Yolun höyükler tarafı Merrin'le Oste'de. Yaban arılarının bastığı hasattan beri haber yollamadılar.\" Masada öyle bir hasat hatırlayan yok. \"Böyle yapmazlar. Onları şikâyet etmek de istemem. Bir arabacı kapılarının açık olduğunu söylüyor. Oste'nin nöbet tuttuğu yerde eli yaylı bir şey geziyormuş, ölüleri de yola salmış.\"",
      c: [
        ["Gidip nöbeti devral", "Vaelis çantasının dibinden fırçalanıp katlanmış iki pelerin çıkarıyor. Merrin'le Oste eve dönerken giysinler diye."],
        ["Şimdi olmaz", "\"Karlar eriyince, öyleyse,\" diyor Vaelis. Hangi kışın karı olduğunu kimseye sorduğu görülmemiş."],
      ],
    },
    quest: "Höyük kapısında nöbet değişimi",
    end: {
      title: "Yolun höyükler tarafı",
      text: "Okçunun boğazında bir pelerin tokası vardı, kılıçlılardan birinde de. Üçüncü toka Vaelis'in üstünde. İkisini düzgünce yatırmış, ellerinden ne kaldıysa göğüslerinde kavuşturmuş. \"Nöbetlerini çok iyi tutmuşlar,\" diyor Vaelis. Kapının eşik taşı, iki kişi yıllarca aynı yerde dönüp durduğu için çukurlaşmış. Vaelis avucunu çukura koyuyor. \"Hancı. Bir taşın bu hâle gelmesi ne kadar sürer?\"",
      c: [
        ["Nöbetin bittiğini söyle", "Beklediğinin dört kış önce öldüğünü, bunu orada olduğun için bildiğini söylüyorsun. Vaelis seni, yoldan geçen herhangi birini dinler gibi, sonuna kadar nezaketle dinliyor. Sonra tokasını çözüp ötekilerin yanına bırakıyor. Dönüş yolunda adını soruyor. Bu sefer unutmuyor."],
        ["Yolu yine birinin beklemesi gerek, de", "\"Evet,\" diyor Vaelis. \"Ben de öyle düşünmüştüm.\" İkisinin üstünü temiz pelerinlerle örtüyor, üç tokayı da kendi pelerinine takıyor. Artık üç kişinin yerine nöbet tutacağı için dönüşte geldiğinden hızlı yürüyor."],
      ],
    },
    barks: ["Yazın bu yolda daha çok ışık vardı.", "Kimse geçmedi. Bakmayı seviyorum, o kadar.", "İyi akşamlar, Anselm. Yok. Bağışla.", "Son baktığımdan beri nehrin yerini değiştirmişler.", "Eşiği süpürdüm. Elbet yorgun biri gelir.", "Şimdi hangi kral tahtta?"],
    late: ["Hava kararıyor. Artık fazla gecikmez.", "Yolda biri var. Bu yürüyüşü tanımam lazım."],
    battle: ["Dur. Kim var orada?", "Şimdi geri döneceksin.", "Adı neydi? Çabuk, söyle."],
    fear: "Vaelis, beklediğim çoktan geçti de yürüyüşünü tanıyamadım diye korkuyor.",
    epilogue: "Vaelis yılda bir kez yolu bir ucundan öbür ucuna yürüyor, her kapıda orada artık kimin oturduğunu soruyor. Artık bunları yazıyor da. Defterin ikinci cildine geçti, adların çoğu doğru.",
    lost: "Vaelis'i, eskiden muhafızlar nasıl gömülürse öyle, yolun kenarına ayakta gömdüler. Karanlıkta oradan geçenler mezara iyi akşamlar diyor. Nedenini sorsan bilmezler.",
  },
  hodur: {
    story: "Daha iyi dört oturacak yer varken biri kapının yanına, cereyanın en kötü yerine, üç ayaklı bir tabure çekmiş. Üstünde oturan cücenin ara sıra dudakları kıpırdıyor. Adını soruyorsun. \"Hodur,\" diyor. Sonra daha alçak sesle, duvara doğru, \"Hayır hanımefendi. Gelen yalnız hancı.\"",
    arrive: "\"Kapının yanı. Lütfen.\"",
    quirk: "Karanlıkla Konuşur",
    confide: {
      title: "Konuşmanın yarısı",
      text: "Hodur taburesini kuzey kapısının dibine çekmiş, alnını tahtaya dayamış. \"Evet,\" diyor. \"Ayaz. Hayır hanımefendi, yok. Üzgünüm.\" Bir cevap sığacak kadar susuyor. \"Yok, ne zahmeti.\" Sonra karşısında seni geceliğinle görüyor, kalkıp tabureyi sana veriyor.",
      c: [
        ["Otur, dinle", "Rüzgârı duyuyorsun, bir de Hodur'un ona sabırla cevap verişini. Pencere ağarırken, \"Hep aynı soru,\" diyor. \"Her gece.\" Geldiğinden beri sana ettiği en uzun laf bu."],
        ["Susarsa ne olur, sor", "Hodur biraz düşünüyor. Gözleri tavana çıkıyor, orada yatak yatak ağır ağır ilerliyor. \"O zaman yukarıdakilerin yanına çıkar,\" diyor."],
      ],
    },
    ask: {
      title: "Kapı iki kere çalındı",
      text: "\"Kulübe,\" diyor Hodur. \"Diken Ormanı'nda. Benim kulübem.\" Akşam yemeğinden beri bunu söylemeye hazırlanıyor. \"En uzun geceydi. Kapı çalındı. Biri neyden korktuğumu sordu. Hiçbir şeyden hanımefendi, üzgünüm, dedim. Gitti.\" Parmaklarının boğumlarıyla masaya hafifçe vuruyor. \"Sonra kapı yine çalındı. Hiçbir şeyden hanımefendi, üzgünüm, dedim.\" Masaya bir daha vuruyor. Bu sefer daha aşağıdan, güçsüzce. \"Şimdi orada kurtlar var,\" diyor Hodur.",
      c: [
        ["Onunla kulübeye git", "Tabureyi sırtına bağlıyor, üstüne de bir kürek. \"Çıkıyorum hanımefendi,\" diyor kapıya. \"Evet. Hancı da.\""],
        ["Şimdi olmaz", "\"Acelesi yok,\" diyor Hodur. Kolundan tutmuştu. Bırakıyor."],
      ],
    },
    quest: "Kulübeye giden olmadı",
    end: {
      title: "İkinci vuruş",
      text: "Kulübeyi örümcek ağı ve kurt tüyü sarmış, kapısı hâlâ kapalı. Yandaki sundurmada, istiflenmiş odunların arkasında bir adamın kemikleri oturuyor, dizlerinde bir çerçi heybesi tutuyor. Heybeye kar gelmesin diye uğraşmış. Hodur tabureyi yere koyup bir süre kemiklerin karşısında oturuyor. \"Sana kibar davrandım,\" diyor.",
      c: [
        ["Kulübenin kapısını aç", "Hodur çerçinin kemiklerini içeri taşıyor, sobanın yanına oturtup sobayı yakıyor. \"Gel içeri,\" diyor. \"Beklettim, kusura bakma.\" Kemikler ısınınca onları gömüyorsunuz. O gece handa, epey erken bir saatte, Hodur'un \"İyi geceler hanımefendi,\" dediğini duyuyorsun. Ardından da horlamasını."],
        ["Heybe nereye gidiyormuş, öğren", "İçinde iğneler, kurdele, bir de Hodur'un bildiği bir köye yazılmış mektup var. Hodur mektubu kendi eliyle götürüyor. O günden beri kapıyı çalanın sözü bitmeden cevap veriyor. Hodur'un yakınındaki hiçbir kapı iki kere çalınmıyor."],
      ],
    },
    barks: ["Hayır hanımefendi. Uyuyorlar.", "Buradayım. Evet. Buyurun.", "Bir kere mi çalındı, iki kere mi?", "Ayaz, evet. Dışarısı zordur şimdi.", "Onu bırakın hanımefendi. Benimle konuşun.", "Hayır hanımefendi, yok. Üzgünüm."],
    late: ["Hanımefendi sormayı bıraktı. Yürüyor.", "Sen git yat. Hanımefendiyle ben konuşurum."],
    battle: ["Bir dakika hanımefendi.", "Hanımefendiyi siz dinleyin.", "Hayır hanımefendi. Onlar olmaz."],
    fear: "Hodur korkmuyor. Onun olduğu yer çok sessiz. Sonra yanı başında, sana: \"Hayır efendim. Bu gece değil. Uyuyun.\"",
    epilogue: "Hodur Diken Ormanı'na, evine döndü. Artık iki taburesi var. Çerçiler, insanı lafa tutmaz, diyor. Sen daha elini kaldırmadan kapı açılıyormuş.",
    lost: "Tabure başka birinin sırtında geri döndü. O gece kuzey kapısının yakınında yatanların hepsi dışarıdan bir ses duydu. Çok kibar bir ses, Hodur evde mi diye soruyordu.",
  },
};
