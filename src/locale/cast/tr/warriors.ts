import type { CastText } from "../types";
export const warriors: Record<string, CastText> = {
  halla: {
    story: "Tezgâhtaki herkes oturuyor, o ayakta. Kemerinde kendi eli boyunda demir bir anahtar var. Nasıl kapandığını görmek için kapını iki kere yokladı. \"Halla Dorn. Harrow Kalesi, kapı komutanı,\" diyor. \"Düştüğünü duymuşsundur. Nasıl düştüğünü duymamışsındır. Duymuş olsan sorardın.\"",
    arrive: "\"Kabul. Kapı bende. Dün gece kimdeydi?\"",
    quirk: "Kapı Komutanı",
    confide: {
      title: "Verilmemiş bir rapor",
      text: "\"Rapor veriyorum, bekçi,\" diyor Halla. Gece yarısı geçmiş, o hazır olda. \"Harrow Kalesi, en uzun gece. Kapı alacakaranlıkta kapatıldı. Kar kuzeyden. Kapı ikinci çanda açıldı, içeriden, kapı komutanı tarafından.\" Bekliyor, senin başının üstünden duvara bakıyor. \"Millet genelde burada kalkıp gider.\"",
      c: [
        ["Devam etmesini iste", "Gerisini hazırlamamış. \"Kar yağıyordu,\" diyor. \"Dışarıda çocuklar vardı. Yedi tane. Başları açıktı.\" Orada duruyor, vakit ayırdığın için teşekkür ediyor."],
        ["Kaç kişinin öldüğünü sor", "\"Altmış iki.\" Koğuş koğuş biliyor, yaşlarıyla. Hepsini tek tek sayıyor. Bitirdiğinde mumdan bir parmak kalmış. Sen yalnızca bir sayı sormuştun."],
      ],
    },
    ask: {
      title: "Harrow grisi giyen adamlar",
      text: "\"Kral Yolu'nda, taş köprüde geçiş parası alıyorlar,\" diyor Halla. \"Yasal değil. Alanların sırtında Harrow grisi var.\" Anahtarı masaya koymuş, kenara hizalamış. \"O gece arka merdivenden on bir kişi çıktı. Başlarında Çavuş Pell vardır, o yükü kaldıracak omuz onda. Benim emrime yemin ettiler, bekçi. Kimse onları terhis etmedi.\"",
      c: [
        ["Gidip onları terhis et", "\"Şafakta,\" diyor Halla. \"Soğuk yemek. Ateş yok.\" Sen tebeşiri bulana kadar herkesin çizmesini denetlemiş, bir çiftini geri yollamış."],
        ["Şimdi olmaz", "\"Anlaşıldı.\" Küçük bir deftere yazıyor, saatiyle birlikte. Yanına da senin adını."],
      ],
    },
    quest: "Garnizonu terhis et",
    end: {
      title: "İkinci çan",
      text: "Çavuş Pell sırtını korkuluğa vermiş oturuyor, elleri Halla'nın görebileceği yerde. \"Neden açtınız?\" diyor. Bunu ona daha önce soran olmadı. Halla cevabı ayakta veriyor, rapor gibi. Kar. Yedi çocuk, başları açık. \"En küçüğü, onu gördünüz mü, dedi. Kimi, dedim. Sürgüyü kaldırmıştım bile. Karın üstlerinde erimediğini o zaman fark ettim.\"",
      c: [
        ["Nöbetini devral, anahtarı al", "Daha sözün bitmeden anahtarı uzatıyor. Dişleri avucunda iz bırakmış. \"Nöbeti devrettim,\" diyor Halla. Pell oturduğu yerden selam veriyor. O akşam yemekte Halla kendine bir sandalye çekiyor."],
        ["Anahtar onda kalsın", "Anahtarı yeniden kemerine asıyor. \"Demek hâlâ bir kapı var,\" diyor. O geceden sonra her çanda konağı dolaşıyor, sürgüye bütün ağırlığıyla yükleniyor."],
      ],
    },
    barks: ["Sürgü alacakaranlıkta denendi. Sağlam.", "Ben ayakta dururum, sağ ol.", "İkinci çan. Ortalık sakin. Bunu yazın.", "Kapı kimde? Yüksek sesle söyleyin.", "Bir anahtar. Kapı yok. Yine de sayıyorum.", "Kar yağıyor. Pencereden uzak durun."],
    late: ["Çocuğa benziyorlarsa beni çağırın.", "Benim yerim kapı. Rica etmiyorum."],
    battle: ["Sıklaş. Kalkanlar. Dayan.", "Bu kapı kapalı kalacak.", "Bir eksik. Boşluğu kapat."],
    whisper: "Komutanınız, çocuk değillerdi, diyor. Çocuktular. Uzun zamandır dışarıdaydılar, o kadar. Üşüyorlar mı diye bakmaya aşağı inen bir tek o oldu.",
    epilogue: "Halla Dorn, kapısı sağlam bir konakta gece defterini tutuyor. Her tarihin yanına saati, havayı ve içeri kimin alındığını yazıyor. En uzun sütun sonuncusu.",
    lost: "Harrow Kalesi'nin anahtarı onsuz döndü. Şimdi kapının yanında asılı. Açtığı hiçbir şey kalmadı, yine de gece nöbeti kimdeyse anahtarı o taşıyor.",
  },
  torga: {
    story: "Çizmelerinde üç ayrı renk çamur var. Başka bir misafirin kılıcını dayayacağı yere kürek dayamış. Seni bir kere, tepeden tırnağa süzüyor. \"Sana uzunundan lazım,\" diyor Torga. \"Sen bana bakma kuzum. Alışkanlık.\"",
    arrive: "\"Yevmiye güzel. Peki toprağı nasıl buranın, karın altı?\"",
    quirk: "Yürüyeni Gömer",
    confide: {
      title: "Hesap",
      text: "Odun yığınının arkasında göğüs boyu bir çukur var, içinde elinde lambayla Torga duruyor. \"Elim soğumasın diye,\" diyor. \"Dunmere'i ben tek başıma gömdüm, bilir misin. Soğan satmaya gitmiştim, köye öksürük girmiş. Eve cebimde herkesin parasıyla döndüm.\" Küreğin ağzıyla bir kökü kesiyor. \"Dört yüz on kişi. İlk çözülmede başladım, arpanın boy vereceği vakte kadar kazdım. Dört yüz on bir mezar.\"",
      c: [
        ["Ona lambayı tut", "Kim kimin yanında yatıyor, anlatıyor. Kapının yanı fırıncının. Yıllardır konuşmayan iki kız kardeş yan yana, artık aralarında hallederler. Duvar dibindeki yerin lafını etmiyor. Yalnızca, en iyi toprak orada, diyor."],
        ["Hesabın bir fazla çıktığını söyle", "\"Öyle,\" diyor Torga. \"Ben de öyle buldum.\" Çukurdan çıkıyor, toprağı geri dolduruyor, üstüne basa basa düzlüyor."],
      ],
    },
    ask: {
      title: "Dunmere'in taşları",
      text: "\"Mezarlığıma goblinler girmiş,\" diyor Torga. \"Bataklığın kıyısında. Taşları söküp üstüne tencere oturtmuşlar. Geceleri de bir şaman elinde ışıkla dolaşıp isimleri okuyormuş.\" Küreğini temizlemiş bile. \"Çoğu biraz gürültüye katlanır. Ama bir yer var, üstünde yalnız tahta duruyor kuzum. Tahta da yanar. Orası açıkta kalsın istemem.\"",
      c: [
        ["Onunla Dunmere'e git", "\"Kürek getir,\" diyor. \"Benimkini ödünç vermem.\""],
        ["Şimdi olmaz", "\"Eh, onların bir yere gittiği yok,\" diyor Torga. Akşam yemeğine kadar odun yığınının arkasından sesi geliyor, donmuş toprağı kırıyor."],
      ],
    },
    quest: "Duvar dibindeki yer",
    end: {
      title: "Dört yüz on bir",
      text: "Duvar dibindeki son taşta, kendi köşeli yazısıyla TORGA yazıyor. \"Ötekileri bitirince girip yattım,\" diyor. \"Herkes tamam, dedim. Sonra üstüme kar yağdı. Sabah olunca da ötekilerin karını birinin süpürmesi lazımdı.\" Tahtaları kaldırıyor. Şaman oraya bir goblin çocuğu yatırmış. Yıkamışlar. Yanına tahta bir çanak koymuşlar, bir de kaşık.",
      c: [
        ["Doldurmasına yardım et", "Köşeleri eliyle yapıyor. Sonra taşı ters çeviriyor. Bir goblin taşında ne yazsın ister, bilen yok, o da bir çanakla bir kaşık kazıyor. \"Hah,\" diyor Torga. \"Şimdi hesap tuttu.\""],
        ["O zaman kendisi nereye yatacak, sor", "Çocuğun yanında bir boy adımlıyor, topuğuyla işaretliyor. \"Buraya. Kili güzel.\" Karanlık basmadan kazıp bitiriyor, boyuna uyuyor mu diye içine uzanıyor. Bundan sonra onu pek az şey korkutuyor."],
      ],
    },
    barks: ["Bu konağın altı kil. Çökmez.", "Ne güzel dümdüz uyuyorsun kuzum. İşi kolaylaştırır.", "Don üç karış inmiştir şimdiye.", "Otuz dokuz soğuk konak, gömecek tek ceset yok.", "Bu sabah bir tane kazdım. Küçük bir şey.", "O küreği yerine koymadan sil."],
    late: ["Kazma işi bitti. Herkese yetecek kadar kazdım.", "Kuru köşeyi sana ayırdım kuzum."],
    battle: ["Toprak yumuşak. İyi.", "Hadi, içeri.", "Seninle sonra ilgilenirim."],
    whisper: "Mezar kazan kadın toprağın içinde kendine bir yatak hazırlamış. Öyle de yorgun ki. Yanımda çok insan var, hiçbirinden karanlıkta tek başına yatmasını istemedim.",
    epilogue: "Torga Dunmere'e döndü, mezarlığın duvarını onardı. Orada yine dokuz ev var, kuru tarafta, çoğunun bacası tütüyor. Kuyunun nereye açılmayacağını onlara o gösterdi.",
    lost: "Toprak demir gibiydi, loncada don vurmuş toprağı kazmış kimse yoktu. Onun küreğiyle iki gün uğraştılar. Köşelerin düzgün olmasına dikkat ettiler.",
  },
  krusk: {
    story: "\"Ben Gruk'thak'ın yanındaydım,\" diyor Krusk, sen daha bir şey sormadan. \"Baştan söylüyorum. Başkasından duyma.\" Çetenin boyasını kollarından ovarak çıkarmış, derisinin bir kısmı da onunla gitmiş. Oturmak için odada ateşe en uzak yeri seçmiş.",
    arrive: "\"Çalışırım. Teşekkür etme.\"",
    quirk: "Boynunun Borcu",
    confide: {
      title: "Herkesin atladığı yer",
      text: "Krusk oturmadan önce en yakın mumu parmaklarıyla söndürüyor. Elinde bir şey çeviriyor. Demir bir kama, kapılara çakılanlardan, bir ucu kararmış. \"Bir değirmen vardı,\" diyor. \"Gruk'thak yakılsın istedi. İçinde insan vardı, yukarıda, çatı arasında. Ayak sesleri geliyordu.\" Kama dönüyor. \"Sonra ayrıldım ondan.\"",
      c: [
        ["Gerisini bekle", "Epey bekliyorsun. \"Herkes böyle duyunca, hayır demişim sanıyor,\" diyor Krusk. \"Ben de ses etmiyorum.\" Battaniyesini alıp avluya çıkıyor, soğukta yatıyor."],
        ["Ayrılmakla doğru yaptığını söyle", "\"Sonra,\" diyor Krusk. \"Sonra, dedim.\" Merdiveni çıkarken önünü gör diye mumu yeniden yakıyor."],
      ],
    },
    ask: {
      title: "Zift",
      text: "\"Dün gece Grubfang'den goblinler geçmiş, bir araba ziftle,\" diyor Krusk. \"O arabayı bilirim. Eskiden ben çekerdim. Sallow Ford'da yeni bir değirmen var. Bataklık da taştı, bütün köy çatı arasında yatıyor.\" Avucu kamanın üstüne kapanmış. \"Bu iş nasıl yapılır, bilirim. Ateşten başlamazsın. Kapıdan başlarsın.\"",
      c: [
        ["Tahtaya yaz", "Sen tebeşiri bulmadan çizmelerini giymiş. Yola çıkana kadar bir daha oturmuyor."],
        ["Şimdi olmaz", "\"O zaman uykuları hafif olsa iyi olur,\" diyor Krusk. Gece nöbetini alıyor, yüzü bataklığa dönük bekliyor."],
      ],
    },
    quest: "Sallow Ford'daki değirmen",
    end: {
      title: "Çarkın oradan çıkan",
      text: "Krusk vardığında kapıya kama çakılmıştı bile. Kapıyı menteşesinden söktü. On dokuz kişi onun yanından geçip çamura iniyor. En sonda boynu yanık, yaşlı bir kadın var, duruyor. \"Ben ötekindeydim,\" diyor. \"Çarkın oradan çıktım. Tahtaların arasından gördüm seni. Ağlıyordun. Sırtını da kapıya dayamıştın.\"",
      c: [
        ["O cevap verirken yanında dur", "\"Evet,\" diyor Krusk. \"Ben yaktım. Bendim.\" Kamayı uzatıyor, kadın alıp değirmenin arkına atıyor. Sonra, ıslaktan çıkarılacak kırk çuval var, diyor. Krusk hava kararıp kadının eli görünmez olana kadar taşıyor."],
        ["Onu oradan uzaklaştır", "Nereye götürsen geliyor. Yola varınca duruyor, kamayı kemerinin önüne geçiriyor. İsteyen görsün, sorsun diye."],
      ],
    },
    barks: ["Unun yanında mum olmaz. Çek onu.", "Yukarıda kaç kişi yatıyor? İkinci merdiven var mı?", "Sıcak tarafı başkasına ver.", "Bir konak bulduk bir kere. Çorba hâlâ masadaydı.", "Gruk'thak bana iyi davrandı. Kötüsü de bu.", "O kepenge kim kama vurdu? Aç."],
    late: ["Çatı giderse ben çıkarırım. Hepsini.", "Kapı nasıl tutulur, bilirim. Keşke bilmesem."],
    battle: ["Beni tanıyorsun. Kaç.", "Acısını benden çıkar.", "Ben olmalıydım."],
    whisper: "Bir keresinde yanan bir değirmenin önünden geçtim. O iri olan, sırtını kapıya dayamıştı. Ona seslendim, ama içeriden öyle çok ses geliyordu ki beni duyamadı.",
    epilogue: "Sallow Ford'daki değirmenin dört kapısı var, dördünü de Krusk taktı. Hiçbirinde kilit yok. Eskiden yemeğini dışarıda, arabacılarla yerdi. Her seferinde biri çıkıp onu içeri çağırırdı. Bu yıl girdi.",
    lost: "Krusk'un yumruğunda demir bir kapı kaması vardı, elini açıp alamadılar. Ne olduğunu bilenler söylemedi. Onunla birlikte gömdüler.",
  },
  edmund: {
    story: "\"Vane,\" diyor, bir an geç, karanlıkta basamak arayan biri gibi. \"Edmund Vane. Memnun oldum efendim.\" Zırhı pek güzel, ama daha geniş biri için yapılmış. Omuzlarına katlanmış bir atkı doldurmuş. Nezaket gösterip lafını etmeyeceğini umuyor.",
    arrive: "\"Çok naziksiniz. Layık olmaya çalışacağım, gerçekten.\"",
    quirk: "Daha Geniş Birinin Zırhı",
    confide: {
      title: "Farz edin ki",
      text: "Edmund bir armayı parlatıyor, arma bir saat önce de tertemizdi. \"Size bir şey sorabilir miyim?\" diyor. \"Farz edin ki iki kardeş, bir yol ağzında birtakım adamlara rastlıyor. Biri kılıcını çekiyor. Öteki bir bakıyor, epey uzakta bir hendekte yatıyor, ortalık da sessizleşmiş. Böyle birine ne denir sizce? İkinci kardeşe yani.\"",
      c: [
        ["İkinci kardeş sonra ne yapmış, sor", "\"Ah, orada kaldı. En uzun geceydi, bitmek bilmedi. Önünden birileri geçti. Koca bir ev halkı, ayaklarında terlik, karda, el ele. Seslenmeye çekindi. Mahrem bir hâlleri vardı.\" Armaya hohluyor, ovuyor."],
        ["Sağ kalmış denir, de", "\"Evet,\" diyor Edmund. \"Sanırım kendinde affedemediği de bu.\" Bezi dörde katlıyor, açık sözlülüğün için teşekkür ediyor."],
      ],
    },
    ask: {
      title: "Mavi taşlı bir kılıç",
      text: "Bir süredir yanı başında dikiliyor, işinin hafiflemesini bekliyor. \"Başınıza dert olmayı hiç istemem,\" diyor Edmund. \"Vane Konağı'nın altındaki yol ağzını tutan adamlar bir kılıç satıyormuş. Kabzasının ucunda mavi bir taş var. Edmund Vane'in kılıcı.\" Susuyor. \"Benim yani. İnsanın dönüp alması gerekirdi. İki kere yola çıktım, mil taşına kadar varabildim.\"",
      c: [
        ["Onunla mil taşının ötesine git", "\"Ötesine. Evet. Elbette,\" diyor Edmund. O gece zırhıyla yatıyor, sabaha caymış olmasın diye."],
        ["Şimdi olmaz", "\"Yok, tabii. Ne düşüncesizim.\" Öyle rahatlıyor ki iki gün gözlerine bakamıyor."],
      ],
    },
    quest: "Vane Konağı'nın altındaki yol ağzı",
    end: {
      title: "Bir asker, adı bilinmiyor",
      text: "Bitti, o hâlâ baştan beri durduğu yerde duruyor. Yol kenarında bir tümsek var, başında bir tahta, herhâlde bir arabacı dikmiş. BİR ASKER, ADI BİLİNMİYOR. \"Kendime hep, bana kaç diye bağırıyordu, dedim,\" diyor. \"Öyle değildi, biliyor musunuz. Sadece adımı bağırıyordu.\" Eldiveninin tekini çıkarıyor. \"Adım Piers.\"",
      c: [
        ["Tahta için ona bir bıçak ver", "Derin derin EDMUND VANE kazıyor, harflerin arasını tutturamıyor. Sonra zırhın omuzlarından atkıyı çekip tümseğin üstüne bırakıyor. Konakta bir süre daha Edmund denince bakacakmış. Akşam yemeğinde açılacak konu değil, diyor."],
        ["Bu adı taşımanın ona düştüğünü söyle", "Tahtayı bir daha okuyor, olduğu gibi bırakıyor. \"O hâlde Edmund Vane'in cesur çıkması gerekecek,\" diyor, bütün kayışlarını birer delik sıkıyor. O günden sonra ilk seslenişte dönüp bakıyor."],
      ],
    },
    barks: ["Pardon, bana mı dediniz? Edmund. Evet. Tabii.", "Çok affedersiniz. Bu sandalye birinin mi?", "Kaçan kardeşimdi, biliyorsunuz.", "O karda, terlikle. Affedersiniz. Bir şey yok.", "Bu kayışlar daha iri biri için kesilmiş sanırım.", "Yoldan uzağa otursak size zahmet olur mu?"],
    late: ["Kimse gücenmezse önde durmak isterim.", "Geri adım atarsam lütfen bana bağırır mısınız?"],
    battle: ["İyi günler. Israr edeceğim.", "Hâlâ buradayım. Bakınız.", "Kaçmadım. Buradaydım."],
    whisper: "Bir yol ağzında genç bir adam vardı. Ölmesi sabahı buldu, ben de başında oturdum. Kardeşine iletmem için bana bir söz bıraktı. Sizinki onun zırhını giyiyor, gelip sorar sandım.",
    epilogue: "Vane Konağı'nın altındaki yol ağzında bir bank, bir de fener var. Karanlık basınca, zırhı üstüne tam oturan bir adam seni bir sonraki köye kadar geçirir, yolun hâli için özür diler. Adını sorarsan, Piers, der.",
    lost: "Ayakları yerinden oynamamıştı. Lonca, Vane Konağı'na Edmund'un öldüğünü, ne kadar sağlam durduğunu yazdı. Cevap kibar ve kısaydı. Teşekkür ediyor, hangi oğulları olduğunu soruyorlardı.",
  },
  vaelis: {
    story: "İçeri girmeden önce eşiğindeki karı süpürdü. Sırtında yol muhafızlarının pelerini var. Böylesinin dikildiğini hatırlayan kalmadı. \"İyi akşamlar, Fenn,\" diyor Vaelis, sonra sana iyice bakıyor. \"Yok. Artık başka bir bekçi var. Yolda bir kadına rastladın mı? Kendisi bekleniyor.\"",
    arrive: "\"O dönene kadar, öyleyse. İki bekçiye hizmet edebilirim.\"",
    quirk: "Krallardan Yaşlı",
    confide: {
      title: "Bir akşam bile sürmez",
      text: "Herkes yukarı çıktı, bahçe kapısında hâlâ bir fener var. \"İlk ocağın bekçisi, ben dönene kadar yolu bekle, dedi,\" diyor Vaelis. \"Ona yemin ettim. Acelesi vardı. Demir bir tavada kor taşıyordu, rüzgâr almasın diye elini siper etmişti. Bir akşam bile sürmez, dedi.\" Feneri biraz daha yukarı kaldırıyor. \"Uzun bir akşam.\"",
      c: [
        ["Yolu onunla birlikte bekle", "Gelen olmuyor. Sabaha karşı Vaelis bir çocuktan söz ediyor. Üçüncü gün geçmiş, yoldan aşağı, tek başına, koltuğunda bir bohçayla. Vaelis günaydın demiş. Kendisine, bir kadını gözle, demişlerdi."],
        ["Hangi kış olduğunu sor", "\"Bu kış,\" diyor Vaelis. Kapının direğine bakıyor, sonra arkasındaki huşların boyuna. \"Bunlar daha küçüktü,\" diyor. Gün ağarana kadar bir daha konuşmuyor."],
      ],
    },
    ask: {
      title: "Merrin'le Oste'den haber yok",
      text: "\"Üç kişi yemin etmiştik,\" diyor Vaelis. \"Yolun höyükler tarafı Merrin'le Oste'de. Yaban arılı hasattan beri haber yollamadılar.\" Masada yaban arılı bir hasat hatırlayan yok. \"Böyle yapmazlar. Onları şikâyet etmek de istemem. Bir arabacı kapılarının açık olduğunu söylüyor. Oste'nin yolunda elinde yayla bir şey geziyormuş, ölüleri de yola salmış.\"",
      c: [
        ["Gidip nöbeti devral", "Vaelis çantasının dibinden iki pelerin çıkarıyor, fırçalanmış, katlanmış. Merrin'le Oste eve dönerken giysinler diye."],
        ["Şimdi olmaz", "\"Karlar eriyince, öyleyse,\" diyor Vaelis. Hangi kışın karı, diye kimseye sormuş değil."],
      ],
    },
    quest: "Höyük kapısında nöbet değişimi",
    end: {
      title: "Yolun höyükler tarafı",
      text: "Okçunun boğazında bir toka vardı, kılıçlılardan birinde de. Üçüncüsü Vaelis'in üstünde. İkisini düzgünce yatırmış, ellerinden ne kaldıysa kavuşturmuş. \"Burayı çok iyi beklemişler,\" diyor Vaelis. Kapının eşiği çukurlaşmış, iki kişi yıllarca aynı yerde dönmüş. Vaelis avucunu çukura koyuyor. \"Bekçi. Bir taşın bu hâle gelmesi ne kadar sürer?\"",
      c: [
        ["Nöbetin bittiğini söyle", "Otuz dokuz kış geçtiğini, ilk ocağın soğuduğunu söylüyorsun. Vaelis seni sonuna kadar dinliyor, yoldan geçen herhangi birini dinler gibi, nezaketle. Sonra tokasını çözüp ötekilerin yanına bırakıyor. Dönüş yolunda adını soruyor. Bu sefer unutmuyor."],
        ["Yolu yine birinin beklemesi gerek, de", "\"Evet,\" diyor Vaelis. \"Ben de öyle düşünmüştüm.\" İkisinin üstünü temiz pelerinlerle örtüyor, üç tokayı da kendi pelerinine takıyor. Dönüşte geldiğinden hızlı yürüyor. Artık üç kişilik yolu var."],
      ],
    },
    barks: ["Haziranda bu yolda daha çok ışık vardı.", "Buradan geçti mi? Yok. Daha erken.", "İyi akşamlar, Anselm. Yok. Bağışla.", "Son baktığımdan beri nehrin yerini değiştirmişler.", "Eşiği süpürdüm. Yorgun gelir.", "Şimdi hangi kral var?"],
    late: ["Hava kararıyor. Artık fazla gecikmez.", "Yolda biri var. Bu yürüyüşü tanımam gerekir."],
    battle: ["Dur. Kim var orada?", "Şimdi geri döneceksin.", "Adı neydi? Çabuk, söyle."],
    whisper: "Uzun boylu olan, ben geçerken iyi akşamlar diyor, yolunuz uzun mu, diye soruyor. O yolda başka soran yok. Adını bilmem gerekirdi.",
    epilogue: "Vaelis yılda bir kere yolu bir ucundan öbür ucuna yürüyor, her kapıda şimdi orada kimin oturduğunu soruyor. Artık yazıyor da. Defterin ikinci cildine geçti, isimlerin çoğu doğru.",
    lost: "Vaelis'i yolun kenarına, ayakta gömdüler, eskiden muhafızlar nasıl gömülürse öyle. Karanlıkta oradan geçenler iyi akşamlar diyor. Nedenini sorsan bilmezler.",
  },
  hodur: {
    story: "Daha iyi dört yer varken biri kapının yanına, cereyanın en kötü yerine, üç ayaklı bir tabure koymuş. Üstünde oturan cücenin ara sıra dudakları kıpırdıyor. Adını soruyorsun. \"Hodur,\" diyor. Sonra daha alçak sesle, duvara doğru, \"Hayır hanımefendi. Yalnızca bekçi.\"",
    arrive: "\"Kapının yanı. Lütfen.\"",
    quirk: "Onu Yalnız Bırakmaz",
    confide: {
      title: "Konuşmanın yarısı",
      text: "Hodur taburesini kuzey kapısının dibine çekmiş, alnını tahtaya dayamış. \"Evet,\" diyor. \"Ayaz. Hayır hanımefendi. Üzgünüm.\" Bir cevap sığacak kadar susuyor. \"Yok, ne zahmeti.\" Sonra seni orada geceliğinle görüyor, kalkıyor, tabureyi sana veriyor.",
      c: [
        ["Otur, dinle", "Rüzgârı duyuyorsun, bir de Hodur'un ona sabrını. \"Aynı soru,\" diyor, pencere ağarınca. \"Her gece.\" Geldiğinden beri sana ettiği en uzun laf bu."],
        ["Sussa ne olur, sor", "Hodur biraz düşünüyor. Gözleri tavana çıkıyor, orada ağır ağır ilerliyor, yatak yatak. \"Onlara sorar,\" diyor."],
      ],
    },
    ask: {
      title: "Kapı iki kere çalındı",
      text: "\"Kulübe,\" diyor Hodur. \"Diken Ormanı'nda. Benim.\" Akşam yemeğinden beri bunu söylemeye hazırlanıyor. \"En uzun gece. Kapıyı çaldı. Sordu. Hayır hanımefendi, üzgünüm, dedim. Gitti.\" Parmaklarının boğumları masaya değiyor, hafifçe. \"Sonra yine çalındı. Hayır hanımefendi, üzgünüm, dedim.\" Masaya bir daha dokunuyor. Bu sefer daha aşağıdan, elinde hiç güç yok. \"Şimdi kurt var orada,\" diyor Hodur.",
      c: [
        ["Onunla kulübeye git", "Tabureyi sırtına bağlıyor, üstüne de bir kürek. \"Çıkıyorum hanımefendi,\" diyor kapıya. \"Evet. Bekçi de.\""],
        ["Şimdi olmaz", "\"Acelesi yok,\" diyor Hodur. Yeninden tutmuştu. Bırakıyor."],
      ],
    },
    quest: "Kulübeye giden olmadı",
    end: {
      title: "İkinci vuruş",
      text: "Kulübe örümcek ağı ve kurt tüyü içinde, kapısı hâlâ kapalı. Yanındaki sundurmada, istiflenmiş odunların arkasında, bir adamın kemikleri oturuyor, dizlerinin üstünde bir çerçi heybesi. Kar almasın diye uğraşmış. Hodur tabureyi yere koyuyor, bir süre karşısında oturuyor. \"Sana kibar davrandım,\" diyor.",
      c: [
        ["Kulübenin kapısını aç", "Hodur çerçiyi içeri taşıyor, sobanın yanına oturtuyor, sobayı yakıyor. \"Gel,\" diyor. \"Beklettim, kusura bakma.\" Isınınca onu gömüyorsunuz. O gece konakta \"İyi geceler hanımefendi,\" dediğini duyuyorsun, epey erken. Arkasından da horladığını."],
        ["Heybe nereye gidiyormuş, öğren", "İçinde iğneler var, kurdele, bir de Hodur'un bildiği bir köye yazılmış mektup. Mektubu kendi eliyle götürüyor. O günden beri kapıdakinin sözü bitmeden cevap veriyor. Hodur'un yakınında hiçbir kapı iki kere çalınmıyor."],
      ],
    },
    barks: ["Hayır hanımefendi. Uyuyorlar.", "Buradayım. Evet. Buyurun.", "Bir kere mi çalındı, iki kere mi?", "Ayaz, evet. Dışarısı zordur şimdi.", "O olmaz hanımefendi. Benimle konuşun.", "Hayır hanımefendi. Üzgünüm."],
    late: ["Sormayı bıraktı. Yürüyor.", "Git yat, bekçi. Onunla ben konuşurum."],
    battle: ["Bir dakika hanımefendi.", "Onu dinle o zaman.", "Hayır hanımefendi. O olmasın."],
    whisper: "Tabureli cüce ne iyi bir yoldaş. İsterse dinlenebileceğini, konuşacak başka birini bulacağımı söyledim. Daha değil hanımefendi, dedi.",
    epilogue: "Hodur Diken Ormanı'na, evine döndü. Artık iki taburesi var. Çerçiler, insanı lafa tutmaz, diyor. Sen daha elini kaldırmadan kapı açılıyormuş.",
    lost: "Tabure başka birinin sırtında geri geldi. O gece kuzey kapısının yakınında yatanların hepsi dışarıda bir ses duydu. Çok kibar bir ses, Hodur evde mi, diye soruyordu.",
  },
};
