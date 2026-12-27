import type { CastText } from "../types";
export const rogues: Record<string, CastText> = {
  corin: {
    story: "Arkası duvara gelen tabureyi seçmiş, parasını verdiği içkiye dokunmamış. Parmaklarından üçünü don vurmuş. \"Tuzak kurarım,\" diyor. \"Yürürüm. Kapıya en yakın odada yatmam.\"",
    arrive: "\"Arka kapın nereye çıkıyor? Yok. Göster.\"",
    quirk: "İz Okur",
    confide: {
      title: "Odunluktaki",
      text: "Corin odunları sayıyor. İki kere saymış zaten. \"Vadi'deki son çiftlikteydim,\" diyor. \"Oduna çıkmıştım. Kapının üç kere çalındığını duydum, sonra sürgünün kalktığını. Bağıran olmadı. Bunu anlamanı istiyorum. Gün ağarana kadar o odunlukta durdum, kimsenin bağırmayışını dinledim.\"",
      c: [
        ["Kal, onunla birlikte say", "İki yüz altı tane. Sayıyı yüksek sesle söylüyor. Sonra ilk defa ötekilerin yanına oturuyor, sıranın ucuna."],
        ["Sürgüyü kimin kaldırdığını sor", "\"Annem,\" diyor hemen. \"Baban gelmiş, dedi.\" Bir odunu ters çeviriyor. \"Babamı baharda gömmüştük.\""],
      ],
    },
    ask: {
      title: "Başkasının boşalttığı tuzaklar",
      text: "\"Diken Ormanı'nda bir sıra tuzağım var. Beş kış önce oradan çıkarken kurdum,\" diyor Corin. \"Bu hafta uğradım. Boşaltılmış, yeniden kurulmuş. Benim düğümümle.\" Bardağını çeviriyor. \"O evde on bir kişiydik. Aç olan kim, bilmek isterim.\"",
      c: [
        ["Onunla git", "Başını sallıyor, çizmelerini yağlamaya gidiyor. Seninkileri de yağlıyor."],
        ["Şimdi olmaz", "\"Olmaz,\" diyor o da. \"Kimse, bugüne kadar idare etmiş.\""],
      ],
    },
    quest: "Başkasının attığı düğümler",
    end: {
      title: "Tuzakların sonuncusu",
      text: "Son tuzak bir avcı barınağının kapısına bağlı. İçeride çam dallarından bir yatak var, iğneleri hâlâ yeşil. Çivide, on bir kişinin en küçüğüne büyük gelen palto asılı. Kolları iki kere uzatılmış, yine kısa kalmış. Pencerenin önünde tahta kuşlar, bir bıçak, taze talaş. \"Geldiğimizi duymuş,\" diyor Corin. \"Onu da ben öğretmiştim.\"",
      c: [
        ["Bırak seslensin", "Corin kapıda durup bir ad söylüyor. Bu adı ilk defa duyuyorsun. Ağaçların arasında kıpırdayan yok. Bir daha söylüyor, sonra ormana konağın yolunu, kaç kapısı olduğunu anlatıyor. Üç sabah sonra bahçe kapında bir tavşan asılı. Düğüm Corin'in düğümü."],
        ["Onu rahat bırakın", "\"Ben de çıkmazdım,\" diyor Corin. Ceplerini yatağın üstüne boşaltıyor: tuz, tel, iyi eldivenler. Bir kuş alıyor, tuzakların hiçbirine dokunmuyor. O günden sonra ormanda başka türlü yürüyor, dinleyen varmış gibi."],
      ],
    },
    barks: ["En son kim oturduysa sandalyeyi oynatmış.", "Akşama kar var. Kokusunu alıyorum.", "O sürgüyü biri yağlasın.", "Bir zamanlar on bir kişiydik. Saymıştım.", "Pencerede ışık bırakıyorsun. Niye?", "Karın gece dışarı çıkıyor. Karda izi yok."],
    late: ["Çalınırsa bana bak. Kapıya değil.", "Odunluk tarafı bende."],
    battle: ["Ağaçlara dikkat.", "Çaldığını duydum.", "Yok. Bir daha olmaz."],
    fear: "Corin Vale gelen gerçekten babamdı diye korkuyor. Onu dışarıda bıraktılar diye korkuyor.",
    epilogue: "Corin Vale son çiftliğin yerine bir ev yaptı, iki kapılı. Pencerenin önünde bir sıra küçük kuş duruyor. Kışın yola en yakın odada yatıyor.",
    lost: "Corin'i sırtı bir ağaca dayalı buldular, bütün tuzakları çevresine kuruluydu. Onu almaya gelen her neyse, epey uğraşmak zorunda kalmış.",
  },
  joss: {
    story: "İçkisini ayakta içiyor, çantası hâlâ omzunda. Tezgâhın yanındaki takvimi biri ellemiş, yılın son haftası okunmasın diye alta katlanmış. \"Bugün ne? Yok. Dur. Söyleme.\"",
    arrive: "\"Bir gece. İki. Bak, ne zaman gideceğimi ben söylerim, oldu mu?\"",
    quirk: "Çoktan Gitti",
    confide: {
      title: "Merdivende bir battaniye",
      text: "Joss yine yatak değiştirmiş. Bu gece merdivende. \"Bir mezar buldum,\" diyor. \"Diken Ormanı'nda. Taze toprak, çiçekler, vah zavallı dedim, sonra yazıyı okudum. Joss. Bir de gün, en uzun gece, yıl yok. Kim yılı yazmaz ki?\" Çizmesinin tekini bağlamış bile. \"Ben de yer değiştirip duruyorum. Altı boş çiftlikte yattım. Sandalyeler hep kapıya dönük oluyor, biliyor muydun?\"",
      c: [
        ["Uyuyana kadar orada otur", "Saat dördü buluyor. Kolunu çantanın askısından geçirip uyuyor. Kahvaltıda hâlâ burada, buna en çok da Joss şaşıyor."],
        ["Başka bir Joss'tur, de", "\"Ben de öyle dedim. Denize varana kadar öyle dedim.\" Öteki çizmesine geçiyor."],
      ],
    },
    ask: {
      title: "Karda açan",
      text: "\"Bir arabacı var,\" diyor Joss, konuşurken sandalyenin çevresinde dönüyor. \"Diken Ormanı'ndan geçmiş, görmüş. Toprağı yine kabartmışlar. Mavi çiçekler varmış. Bu havada, yani olamaz ki... O mavide tek bir şey biliyorum. Yok. Boş ver. Gelir misin? Şimdi yani, ben düşünmeye başlamadan.\"",
      c: [
        ["Hemen git", "Sen paltonu bulana kadar kapıdan çıkmış. Bahçe kapısında durup seni bekliyor. Bu yeni."],
        ["Bugün olmaz", "\"İyi. Tamam. Evet.\" Takvimi açıyor, bakıyor, yine katlıyor, bu sefer daha küçük."],
      ],
    },
    quest: "Bir ad, bir gün, yıl yok",
    end: {
      title: "Mavi çiçekler",
      text: "Çiçekler bezden, bir çocuk battaniyesinden kesilmiş. Joss birini çevirip dikişine bakıyor. \"Dikiş bilmez ki,\" diyor. \"Babam. Şuna bak, hiç bilmiyor. On bir yaşındayken çekip gittim. Bir şeye hayır demişti. En uzun geceydi, bir daha da yazmadım.\" Ağaçların ardında tek bir baca var, tütüyor.",
      c: [
        ["Onunla eve kadar yürü", "Kapıyı yaşlı bir adam açıyor, yenine bir iğne batırmış. \"Yılı yazmamışsın,\" diyor Joss. \"Hiç emin olamadım,\" diyor adam. Joss çantasını yere bırakıyor."],
        ["Dönmek istiyorsa dönsün", "Çiçeklerden birini cebine koyuyor, toprağı eliyle düzlüyor. Dönüş boyunca hep biraz önünde yürüyor, hızlı, sessiz. Dumana dönüp bakmıyor."],
      ],
    },
    barks: ["Bugün ayın kaçı? Yok, söyleme.", "Şimdi denize varmıştım... yok. Otur. Otur yerine.", "Bu yatak iyi. Önceki de iyiydi.", "Çantamı kimse boşaltmasın. Ciddiyim. Sağ olun.", "Altı boş çiftlik, bütün sandalyeler kapıya dönük.", "Burada kim dikiş diker? Hiç. Öylesine sordum."],
    late: ["Bu seneki, değil mi? En uzun gece, bu seneki.", "Artık kaçmıyorum. Ayaklarımın haberi yok."],
    battle: ["Hızlı, hızlı ol, hadi.", "Geç kaldın! Çok geç!", "Yok, dur. Kalk. Dur."],
    fear: "Joss bir tarihten korkuyor. Yatağının altında o gün için hazırlanmış bir çanta var.",
    epilogue: "\"Bugün ne?\" dedi Joss ertesi sabah, bu sefer cevabı bekledi. Baharda Diken Ormanı'na gidip taşı söktü. Taş şimdi kapısının eşiğinde. Çizmelerini ona siliyor.",
    lost: "Diken Ormanı'nda Joss'a hazır bir mezar vardı. Biri toprağını hep yumuşak tutmuştu. Taşçıya yalnızca yılı eklemek kaldı.",
  },
  sylvar: {
    story: "Senin yerinin tam karşısına oturmuş, iki elini de görebileceğin şekilde masaya koymuş. Ellerinin yanında bir elma var, kabuğu tek parça hâlinde soyulmuş. \"İyi akşamlar, hancı. Elimde kapanmamış tek bir iş var. Vadesi gelene kadar emrinizdeyim.\"",
    arrive: "\"Anlaştık, hancı. Kapıyı her zaman çalarım. Buna özen gösteririm.\"",
    quirk: "Temiz İş",
    confide: {
      title: "Senin için soyulmuş bir elma",
      text: "Sylvar elmayı masanın senden yanına koyuyor, bıçağı da yanına, sapı sana dönük. \"Kırk iş, hancı, bir kere bile kabalık etmedim. Kırk birincisi ceketimde. Geciktirdim.\" Ellerini kavuşturuyor. \"Şahıs kötü uyuyor, gece ateşi bir daha küllemeye kalkıyor. Evrakta hata arar oldum.\"",
      c: [
        ["Elmayı ye", "Bitene kadar seni izliyor. \"Zararsız mı diye sormadınız,\" diyor. Bunu affetmek ona çok zor geliyor gibi."],
        ["Kâğıtta kimin adı var, sor", "\"Bu gizlidir.\" Kabuğu mendiline sarıyor. \"Yerinizde olsam bu gece kapımı sürgülerdim, hancı. Sırf usulen.\""],
      ],
    },
    ask: {
      title: "Vadesi geçmiş",
      text: "Sylvar tabağının yanına katlı bir kâğıt koyuyor, üç adım çekiliyor. Kâğıttaki ad senin adın. \"Müşterimin sabrı tükendi, hancı, başka birilerini tutmuş. Kral Yolu'nda bekliyorlar. Titiz çalışan insanlar değil. Kaporayı elden iade etmek isterim. Hazır bulunmak sizin de hakkınız.\"",
      c: [
        ["Kâğıdı ona geri ver, git", "Kâğıdı özenle yerine koyuyor. \"Solumdan yürüyün lütfen,\" diyor. \"Sağımı kullanıyorum.\""],
        ["Beklemesi gerektiğini söyle", "\"Öyleyse gecikmeye devam ederim.\" O gece kapının önünde bir sandalye duruyor. Sylvar sabaha kadar orada oturuyor, yüzü merdivene dönük."],
      ],
    },
    quest: "Kaporanın iadesi",
    end: {
      title: "Müşteri",
      text: "Kiralık bir arabada oturan yaşlı bir kadın, dizlerinde battaniye. Oğlu siz gelmeden bir kış önce Vadi'deki bir çiftlikten çıkıp gitmiş. \"O şeyin arkasından yürüyorlardı,\" diyor sana. \"Hepsi. O yürüdükçe yürüyorlardı. Gidip baktım. Onu öldürdüğünüz yere kadar iz var, ondan sonra yok.\" Sylvar kadının kesesini oturduğu yere, yanına bırakıyor. \"Bende ona verecek tek bir ad vardı,\" diyor kadın. \"Bu iş oldu mu, olmadı mı?\"",
      c: [
        ["Orada ne duyduğunu söyle", "O karanlıkta biri şarkı söylüyordu, sesi biraz kayıyordu, kim diye durup bakmadın. Kadın hangi şarkı olduğunu söyletiyor sana. Sylvar kâğıdı onun lambasına tutuyor, alev eldivenine varana kadar da bırakmıyor."],
        ["Cevabı Sylvar versin", "\"Ertelendi, efendim,\" diyor Sylvar, eğiliyor. Kâğıt onda kalıyor. Bazı akşamlar bileği taşının yanında açıp sonuna kadar okuyor, sonra bilemeye devam ediyor."],
      ],
    },
    barks: ["Pencerenizin mandalı gevşekti, hancı. Hallettim.", "Kapı çalınır. Bu kadarı görgüdür.", "Elma, hancı? Önce ben tattım.", "Odanıza dört yerden girilirdi. Artık üç.", "Bıçağımı kim aldıysa lütfen temiz iade etsin.", "Müşterim beş ad verdi. Ben bir tane alırım, dedim."],
    late: ["Bu gece ölemezsiniz, hancı. Kabalık sayarım.", "Sizde önce benim hakkım var. O sırasını beklesin."],
    battle: ["İyi akşamlar. Başlayalım mı?", "Müşterimin selamıyla.", "Anlaşmada bu yoktu."],
    fear: "Sylvar gecikmenin sebebini soracaklar, doğrusunu söyleyeceğim diye korkuyor.",
    epilogue: "Sylvar bir meyve bahçesi aldı, nazik bir komşuymuş. Her kış eve bir mektubu geliyor, hancının sağlığını soruyor. Mektup hep aynı mektup, yanında da hep bir elma.",
    lost: "Sylvar'ın ceketinden çok düzgün bir elyazısıyla yazılmış bir kâğıt çıktı. Odana nerelerden girilebileceğinin listesiydi. Birer birer çizmişti üstlerini, sonuncusunu o hafta.",
  },
  norri: {
    story: "Çanağı dolu, üstüne şapkasını kapatmış. Yanındaki direğe vuruyor, dinliyor, taburesini bir adım sola çekiyor. \"Bu direk iyi. Ben olsam gözümü yanındakinden ayırmam.\"",
    arrive: "\"Hangi delik dersen inerim. Yemeği yalnız yerim.\"",
    quirk: "Yerin Altında Dokuz Gün",
    confide: {
      title: "Dört kaşık",
      text: "Norri'nin dizinde bir teneke kutu, içinde dört kaşık var, üçüncüsünü parlatıyor. \"Dokuz gün,\" diyor. \"Osk, Dree, Bettan, ben. Tavan bacaklarımın üstündeydi. Kim ne yapıyor, göremiyordum.\" Kaşığa hohluyor. \"Et vardı. Bettan yedirdi bana. Sordum, katır, dedi.\" Kaşığı yerine koyuyor. \"Evirdim çevirdim. Bizim hiç katırımız olmadı.\"",
      c: [
        ["Dördüncü kaşığı al, bir de bez", "O kaşık Bettan'ın. Karışmıyor, parlatıyorsun. Sonra senin soğumuş yemeğini önüne çekip yarısını yiyor, gözünün önünde."],
        ["Yaşıyorsun ya, bu yeter, de", "\"Rahip de öyle dedi. Önce sandalyesini geri çekti.\" Kutuyu kapatıyor."],
      ],
    },
    ask: {
      title: "Tünel açılmış",
      text: "\"Bizim tünel Kral Höyükleri'nin altına girerdi,\" diyor Norri. \"Mezarcı diyor ki, yine yol açılmış. Gulyabaniler. Köpek gibi kazıyorlar.\" Masaya iki kere vuruyor, sesini dinliyor. \"Osk'la Dree'yle Bettan aşağıda. Yedirmem onları.\" Parmağı vurduğu yerde kalıyor. \"Bir daha olmaz,\" diyor. \"Gel ya da gelme.\"",
      c: [
        ["Bir lamba, üç battaniye getir", "\"Üç,\" diyor Norri. \"Evet. Doğrusu üç.\" Battaniyeleri kimseye taşıtmıyor."],
        ["Daha değil", "O da gidip mahzenin tavanına bakıyor. Gecenin çoğunda aşağıdan sesi geliyor, vurup dinliyor."],
      ],
    },
    quest: "Göçük altında üç kişi",
    end: {
      title: "Çiviyle yazılmış",
      text: "Osk'la Dree yan yana yatıyor, elleri kavuşturulmuş. Bettan oturuyor, çünkü onunkini kavuşturacak kimse kalmamış. Duvarın dibinde, Norri'nin başının geldiği yerde çizikler var. Başparmağıyla okuyor. SORARSA KATIRDI. Altında üç ad, üç ayrı el yazısı. \"Osk da yazmış,\" diyor Norri. \"Demek ilk gün. Osk ikinci güne çıkmadı.\"",
      c: [
        ["Onları gün ışığına çıkar", "Açık yamaçta yatsınlar istiyor, üstlerinde çatı namına bir şey olmasın. Her birinin yanına bir kaşık konuyor. O akşam uzun masaya oturup yiyor, ağır ağır, çanak boşalana kadar."],
        ["Bırak, tüneli kendi çökertsin", "Direkleri Norri kendi eliyle deviriyor, gerektiğinden yakın duruyor. Kutu eve dört kaşıkla dönüyor. Artık bir avucu duvarda uyuyor, daha bir şey düşmeden ayağa kalkmış oluyor."],
      ],
    },
    barks: ["Vur şuna. Sesi toksa altına otur.", "Osk olsa bu kilidi çoktan açmıştı.", "Ekmek yeter. Et olmasın. Ekmek yeter.", "Boş bir çiftliği soydum. Zorlanmış tek kilit yoktu.", "Höyüklere giren ayak izi var. Küçük. Çıkan yok.", "Onu bırakan kimse sarsın, kaldırsın. Ziyan etmeyin."],
    late: ["Çatı inerse merdiven altına. Üst sofaya değil.", "Bir gece. Ben dokuz gün gördüm."],
    battle: ["Başınıza dikkat.", "Tavan iniyor!", "Nefes al. Kazarım ben."],
    fear: "Norri biri çıkıp dokuz gün nasıl dayandığını soracak, hem de iyi niyetle soracak diye korkuyor.",
    epilogue: "Norri başkalarının madenlerine direk vuruyor, onun tuttuğu tavan kıpırdamıyor. İşçiler onu seviyor. Yemekte oturmadan önce masayı baştan sona yürüyor, herkesin tabağı var mı diye bakıyor.",
    lost: "Norri açıkta düştü, üstünde gökten başka bir şey yoktu. Kutusu hâlâ ceketindeydi. Akşam yemeğinde tabaklar dolduruldu, elden ele geçti, ilk lokmayı kimse alamadı.",
  },
  vola: {
    story: "Sen kupayı elinden bırakmadan parası tezgâhta, tam tamına. Göğsünde çapraz bir defter kayışı var, kayışta defter yok. \"Bana kapıyı tuttun,\" diyor. \"Bu kaç para eder?\"",
    arrive: "\"Yarısı peşin, yarısı sonra. İyilik etme. Altından kalkamam.\"",
    quirk: "Son Kuruşuna Kadar",
    confide: {
      title: "Kapandı yazan satır",
      text: "Vola eski bir hesap pusulasının arkasında bir sütun topluyor. Sütunda tek satır var. \"On dört yıl Kızıl Defter'e tahsilat yaptım,\" diyor. \"Bir fıçıcının parası çıkışmadı, oğlunu rehin aldım. Bir ay, dedim. El sıkıştık. Gününde ödedi, son kuruşuna kadar. Oğlanı almaya gittim, Defter'in hanımı başkasına satmış bile.\" Toplamın altına bir çizgi çekiyor. \"Ben de kapandı yazdım.\"",
      c: [
        ["Oğlanın adını sor", "\"Perrin.\" Rakamın geleceği yere yazıyor. Sonra elinin yanına bir para koyuyor, dinlediğin için. Sabah para yerinde yok, Vola odanın öbür ucundan sana başıyla selam veriyor."],
        ["Borç Defter'in borcu, de", "\"Para onundu. El benimdi.\" Pusulayı çeviriyor, mumun parasını kendi hesabına yazıyor."],
      ],
    },
    ask: {
      title: "Kral Yolu'ndan bir makbuz",
      text: "\"Geçiş parası alan bir çete var,\" diyor Vola, \"makbuz da kesiyorlar.\" Birini önüne koyup masanın kenarına hizalıyor. Altındaki imza Perrin. \"On iki yaşındaydı. Bir ay, demiştim. Yedi yıl on bir ay geciktim.\" Makbuzun yanına birkaç para diziyor, vaktinin karşılığı. Çok fazla.",
      c: [
        ["Parayı geri it, paltonu al", "Paralara öyle uzun bakıyor ki, anlamadı mı, diye düşünüyorsun. \"O zaman sana borçlandım,\" diyor Vola. Bunu söylemek ona pahalıya geliyor. Yine de lafını geri almıyor."],
        ["Bu hafta olmaz", "\"Yedi yıl, on bir ay, bir hafta,\" diyor Vola, yazıyor."],
      ],
    },
    quest: "Fıçıcının borcuna rehin",
    end: {
      title: "Kaç para eder",
      text: "Makbuzları imzalayan, yolun ortasında oturuyor, yanında boş bir arbalet. \"Babam öderse bir ay, demiştin,\" diyor Vola'ya. \"Demek ödemedi.\" Defterini uzatıyor. En başta fıçıcının borcu var, çocuk yazısıyla. Borç makbuz makbuz iniyor, sonlara doğru yazı bir adamın yazısı. \"İki kış daha,\" diyor Perrin. \"Sonra eve dönerim, babam da yüzüme bakmaya utanmaz.\" Vola son satıra kadar okudu. Gözünü son satırdan kaldırmıyor.",
      c: [
        ["O söylerken yanında dur", "\"Gününde ödedi,\" diyor Vola. \"Son kuruşuna kadar. Geri verecek sen yoktun.\" Perrin defteri özenle kapatıyor. Fıçıcının kapısında yaşlı adam oğlunun yenine yapışıyor, bırakmıyor. Vola eşikte durup borcunu söylemelerini bekliyor. Bir süre sonra biri, soğukta durma, gel, diyor. Giriyor."],
        ["Kalanını Vola ödesin", "Yolun ortasında sayıyor, son kuruşuna kadar. Perrin makbuzu yazıp evin yolunu tutuyor, okuldan salınmış çocuk gibi hızlı. \"Babası daha çizmelerini çıkarmadan söyler,\" diyor Vola. \"Ben söyleyebilirdim.\" Makbuzu boş kayışta taşıyor, silahına davranmadan önce ona dokunuyor."],
      ],
    },
    barks: ["Büyük çanağı bana verdin. Ne karşılığında?", "Kasada iki kuruş fark var. Bulurum.", "Vadi'deki çiftliklerin defteri düzgün. Hepsi ödenmiş.", "İçinde çocuk olan işe el sıkışılmaz.", "Senin yerinde bir saat oturdum. Bir kuruş bıraktım.", "Herkes öder. Eskiden bunu tehdit diye söylerdim."],
    late: ["Defterlere baktım. Burada bana borcu olan yok.", "Bu geceyi benim hesabıma yaz."],
    battle: ["Vade doldu.", "Hepsi. Şimdi.", "Onu ben ödeyecektim."],
    fear: "Vola biri onu bağışlayacak, o da deftere ne yazacağını bilemeyecek diye korkuyor.",
    epilogue: "Vola beş köyün defterini tutuyor, hesabını denetleyen yok. Geçen kış bir fıçıcı ona bir fıçı yolladı. Pusulası nerede diye iki kere evirip çevirdi. Sonunda fıçıyı geri göndermedi.",
    lost: "Vola kesesi için talimat bırakmıştı. Konaktaki herkesin adının karşısında bir tutar vardı, tarihi ve ne için olduğu da yazılıydı. Tutulan bir kapı. Büyük bir çanak. Sıcak geri verilmiş bir battaniye.",
  },
  tamsin: {
    story: "\"Çorba alalım,\" diyor, sonra, \"Alayım. Bir çorba.\" En fazla on dokuzunda. Sol elinde kırmızı yün bir eldiven var, sağ eli çıplak. Yanındaki pencereyi itip açmış, masaya kar yağıyor.",
    arrive: "\"Pencereli bir oda alabilir miyiz? Alabilir miyim, yani.\"",
    quirk: "Hep Yarışırlardı",
    confide: {
      title: "Beş nota",
      text: "Tamsin karanlığa sarkıyor, ıslıkla beş nota çalıyor, bekliyor. \"Sonunu Wil çalar,\" diyor. \"Dört kış önce bir gece kalktı. Dışarıda birini kaybetmiş biri var, dedi, hemen dönerim. Bizim evde de bir kural vardır. Karanlık basınca açılmaz, ne derse desin.\" Beş notayı bir daha deniyor. \"Bir saat yoktu,\" diyor Tamsin. \"Sonra biri kepenge vurdu.\"",
      c: [
        ["Onunla birlikte dinle", "Olukta rüzgârdan başka ses yok. Omzunda uyuyakalıyor, kar ikinizin de üstünde birikiyor. Pencereyi olduğu gibi bırakıyorsun."],
        ["Pencereyi kapat", "\"Peki,\" diyor Tamsin. Seni yattı sanana kadar bekliyor. Sonra mandalın sesini duyuyorsun."],
      ],
    },
    ask: {
      title: "Goblinler ezgiyi biliyor",
      text: "\"Kayıkçı bataklıkta duymuş,\" diyor Tamsin. \"Sonunu. Goblinler ıslıkla çalıyormuş, onu bir tek Wil'den öğrenmiş olabilirler.\" Eldiveni yumruğunda top etmiş. \"Geri geldi o gece. Kepenge vurdu, Tam, benim, dedi. Ben de ona kuralı söyledim. Tahtanın arkasından söyledim. O yüzden gitmemiz lazım. Gitmemiz lazım, anlıyorsun, değil mi?\"",
      c: [
        ["Onunla git", "Her şeyden iki tane koyuyor. Çanta kapanmayınca ikinci battaniyeyi sen alıyorsun, sen taşıyorsun."],
        ["Yollar düzelmeden olmaz", "\"Sabırlı olan hep oydu,\" diyor Tamsin, penceresine bakmaya çıkıyor."],
      ],
    },
    quest: "Ezginin sonu",
    end: {
      title: "Buzun öbür yanında bir ışık",
      text: "Wil sazdan bir çatının altında oturuyor, sağ elinde kırmızı bir eldiven. Soğuk onu saklamış. Goblinler de dokunmamış, yalnız biri kucağına bir çanak koymuş, her gün de doldurmuş. Tamsin onun neye baktığını görmek için yanına çöküyor. Buzun öbür yanında, küçücük, kendi evlerinin penceresi. \"Lambayı yakmıştım,\" diyor. \"Hep görüyormuş beni.\"",
      c: [
        ["Onu eve taşımasına yardım et", "Yürürken ıslık çalıyor, ezginin tamamını, hem onun yerini hem kendi yerini. Konağa varınca pencereyi kendi eliyle kapatıyor, camın buğusu gidene kadar önünde duruyor."],
        ["Evi gördüğü yerde kalsın", "Kendi sol eldivenini ona giydiriyor, onun sağını alıyor. Konaktaki pencere açık kalıyor. Artık uykusu öyle hafif ki merdivende bir kedi yürüse elinde bıçakla ayağa kalkıyor."],
      ],
    },
    barks: ["O pencereyi bana bırak.", "Islık mı çaldı biri? Şimdi, avluda?", "Wil ekmeğin kabuğunu sever. Şuraya bırakayım.", "Kırmızı eldiven gören var mı? Sağ teki?", "Sesi çok üzgündü diye gitti. Başka şeyden değil.", "Benim, derse, nereden bileceksin? Sahiden?"],
    late: ["Çalarsa ona soracağım. Bir tek Wil'in bildiği şeyler.", "Biz en uzun gece doğduk. Önce o."],
    battle: ["Önce varan kazanır!", "Şimdi, Wil!", "Ne olur. Ne olur, ben Tam."],
    fear: "Tamsin kapıyı çalacak diye korkuyor. Ona kimsin diye soracağım diye korkuyor.",
    epilogue: "Bataklığın kıyısında bir ev var, her penceresinde lamba yanıyor. Tamsin çalan herkese açıyor, saat kaç olursa olsun. Kim olduklarını soruyor, ne derlerse inanıyor.",
    lost: "O gece Tamsin'in penceresini açtılar, niye, söyleyen olmadı. Sabaha karşı bütün konak avluda ıslıkla çalınan beş notayı duydu. Arkasından da ezginin sonunu.",
  },
};
