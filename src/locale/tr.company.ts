import type { companyEvents as en } from "./en.company";

/** Eski ekip, üç güç ve öteki loncalar, Türkçesi. Onlar şaka yapabilir, anlatıcı yapmaz. */
export const companyEvents: typeof en = {
  oswald: { title: "Yollar Dairesi", text: "Hanın ortasında toparlak bir adam duruyor, soluk soluğa. Kardan korunmak için başının üstünde tuttuğu deri çantayı indirmeyi unutmuş. \"Ben Oswald,\" diyor, \"Yollar Dairesi'nden. Kral Yolu üzerinde ruhsatsız olarak kiralık silahlı şahıs barındırıyorsunuz. Mesele çok ciddi. O çorba mı?\"\n\nÇorbayı içiyor. Çoktan mühürlenmiş ruhsatı da yanında, üç de mektup getirmiş. Taht yolunu geri istiyor. Aziz Orrin'in biraderleri ölüler mezarında kalsın istiyor. Kış Akademisi senin ateşini ödünç almak istiyor, geri vereceği tarihi boş bırakmış. \"Üçü de size iş yollar,\" diyor. \"Yerinizde olsam üçünü de hoş tutmaya bakarım. Bunu başarana daha rastlamadım.\"", c: [
    ["İmzala", "Evin adı için bir satır var, kime haber verileceği için de bir satır. Oswald ikisinin de mürekkebini kurutuyor. \"Artık ülkenin beşinci loncasısınız,\" diyor. \"Beş lonca var.\""],
    ["\"Bu han bizden önce kimindi?\"", "Oswald uzun süre çantasının içine bakıyor. \"Bu yolda on bir han vardı,\" diyor. \"Bende hepsi açık görünüyor. Kapandığını bildiren olmadı.\" Yıllık yol ödeneğini bozuk parayla ödüyor, iki kere sayıyor, kapıya hiç bakmıyor."]] },
  lucanComes: { title: "Kızılkurt", text: "Önce bir kalkan giriyor. Bu hafta boyanmış: kızıl bir kurt, altında bir söz, onun altında da bir söze daha yer. Arkasındaki adam bütün han dönüp bakana kadar bekliyor. \"Lucan Verros,\" diyor. \"Adımı duymuşsundur. Demek Alev Taşıyıcısı sensin. Ben okumayı senin türkünden söktüm.\"\n\nBuyur edilmeden oturuyor. Sohbeti güzel, ikinci bardakta seninkiler onunla gülüyor. \"Bende altmış kılıç var, bir de kiremidi tam bir çatı,\" diyor. \"Sende eski bir ev, bir de sakat bacak. Ama Taht seni listesine yazmış, demek ki rakibiz. Ben de rakibimi yüzünden tanımak isterim. Harl'da turnuva kuruluyor. Kılıçlar kör, seyirci bol. Sen de gel. İnsanlar türküdeki birini görmek için para verir.\"", c: [
    ["\"Geliriz.\"", "\"Harika,\" diyor Lucan. İçten söylüyor, sinir bozucu yanı da bu. O gittikten sonra Kirel bir süre kapıya bakıyor. \"İyi dövüşür bu,\" diyor. \"Bir şeyden korkuyor. Böyleleri hep korkar.\""],
    ["\"Bu yolda nereye kadar çıktın?\"", "Lucan'ın bardağı bir an havada kalıyor. \"Vadi'ye kadar,\" diyor. \"Orada bir çiftlik var. İçeri girdim, biri vardır diye düşündüm. Sofra kuruluydu.\" Sonra gülüyor, masaya bir şaplak atıyor, içtiğinden fazla para bırakıp gidiyor."]] },
  crownSends: { title: "Taht adına", text: "Oswald basamakta duruyor, elinde bir ip, ipin öbür ucunda biri var. \"Taht size minnettar,\" diyor. \"Taht'ın parası pek yok, ama bir zindanı var. Bu şahıs bir salı günü, elinin alışkanlığı kaybolmasın diye, zindanın bütün kapılarını açmış. Müdürün koltuğunda otururken bulundu. Sizin işinize yarar diye düşündük.\"", c: [
    ["İpi çöz", "\"Kaşıkları sayın, iyi olur,\" diyor Oswald, eline kaşıklarla ilgili bir belge tutuşturuyor."],
    ["\"Onun yerine para versen daha iyi.\"", "\"Para olsa Taht da kendine isterdi,\" diyor Oswald. Yine de ne olur ne olmaz diye yanında bir kese getirmiş. Konuşmayan bir şey teslim etmek onu rahatlatmışa benziyor."]] },
  templeSends: { title: "Aziz Orrin adına", text: "Aziz Orrin'den biri yürüyerek gelmiş, elinde bir bohça, göğsünde kötü bir öksürük, bir de başrahipten mektup. Mektuba göre tarikat ölülere nasıl davrandığını izlemiş ve uygun bulmuş. Tarikatta iyi dua eden otuz birader, nerede durması söylenirse orada duran da bir kişi varmış. Sana o bir kişiyi yolluyor.", c: [
    ["Yatak bul", "Öksürük hafta bitmeden geçiyor. Meğer sebebi manastırmış. \"Orası çok soğuk bir ev,\" diyor. Ellerini hâlâ ateşten çekmiş değil."],
    ["Onun yerine ocağa bir dua iste", "Dua akşama kadar sürüyor. Bohçadan yumurta kadar bir çan çıkıyor. Çalınınca korlar yerine oturup birbirine sokuluyor, sandığından da çok görünüyorlar."]] },
  collegeSends: { title: "Akademi adına", text: "Kış Akademisi sana bir öğrenci, bir sandık, bir de sandıkta yan yana konmaması gereken şeylerin listesini yollamış. \"Bir tane görmek sana iyi gelir dediler,\" diyor öğrenci. Sonra bütün hanın dinlediğini fark ediyor. \"Bir ateş,\" diyor. \"Bir ateş görmek demek istedim.\"", c: [
    ["Sandığı içeri taşı, dikkatle", "Sandık merdivende hafiften uğulduyor. Akşama kadar dört ayrı kişi öğrenciye hangi sandalyeye oturmayacağını söylüyor, o da yazıyor."],
    ["Sandık kalsın, öğrenci evine dönsün", "Öğrenci çok seviniyor, belli etmemeye çalışıyor. Sandığın dibinde, listenin altında, yol parasından epey değerli bir şey var."]] },
  lucanBeaten: { title: "Yenilmesini bilen", text: "Lucan çenesine bir avuç kar bastırarak geliyor, meydanın kenarında senin yanına oturuyor. Kalabalık hâlâ bağırıyor, o ilk kez dönüp bakmıyor. \"Ağabeyimden beri kimse beni böyle yıkmamıştı,\" diyor. Karı çenesinden çekip bakıyor, yine bastırıyor.\n\n\"O işe ben de talip olmuştum, biliyor musun,\" diyor. \"Vadi'dekine. Elli altın istedim. O kadar paraları yoktu, bir inek satıp sizi tuttular. Herkese, zahmetime değmezdi dedim. Geceleri uyuyamaz, ben gitmeliydim diye düşünürdüm.\"", c: [
    ["\"Gel, bizimle dur.\"", "Gülmeye başlıyor, sonunu getirmiyor. \"Manzarası iyi mi bari?\" diyor Lucan. Sonra kar tutmayan elini uzatıyor. Tutuşu hiç de sağlam değil. Sen bundan söz etmiyorsun, o da etmiyor."],
    ["Ödülü al, ona bir içki ısmarla", "Dövüşü bütün çadıra iki kere anlatıyor. İkinci anlatışında kendisi çok daha iyi çıkıyor. İddia borcunu son kuruşuna kadar ödemiş. Sen kalkarken o hâlâ kuzeye giden yola bakıyor."]] },
  lucanWins: { title: "Kazanmasını bilen", text: "Lucan senin için kısa bir konuşma yapıyor. Cömert bir konuşma, çeyrek saat sürüyor. Sonra elinde iki bardakla yanına oturuyor, dolu olanı sana veriyor. \"Bacağın tutmayınca sol yanını açık bırakıyorsun,\" diyor alçak sesle. \"Oradan vurmadım. Gördüğümü bil istedim.\"\n\nKendi bardağını çeviriyor. \"O işe ben de talip olmuştum, biliyor musun,\" diyor. \"Vadi'dekine. Elli altın istedim, bulamadılar. Ben gitmeliydim.\"", c: [
    ["\"Gitmediğine şükret.\"", "O kadar uzun susuyor ki çadırın gürültüsü uzaklaşmış gibi oluyor. \"Şu sol yanı nasıl kapatacağımı bana da göster,\" diyor Lucan, \"belki bulaşıcıdır.\" Elini uzatıyor.", "\"Bir gün anlarım,\" diyor Lucan içtenlikle. Omzuna vurup ışığın olduğu yere dönüyor. Konuşmaya baştan başladığını duyuyorsun."],
    ["Onun sağlığına iç", "Onun için söyleyecek doğru bir söz buluyorsun, biraz zaman alıyor. Seninkiler gereğinden sert bir şekilde masaya vuruyor. Sonra eve sanki turnuvayı kazanmışlar gibi yürüyorlar."]] },
  wolfsLetter: { title: "İyi kâğıda yazılmış bir mektup", text: "{hero'e} bir mektup gelmiş, mührü kurt başlı. {hero} mektubu tezgâhın üstünde açık bırakmış, görmemen mümkün değil. Kızılkurt iki kat ücret veriyormuş. Pencere kenarında bir yatak, bir de astarlı pelerin varmış. Pelerinin resmini de çizmişler.\n\n\"Cevap yazmadım,\" diyor {hero}.", c: [
    ["{hero'e} mektupta ne yazıyorsa onu öde", "Parayı pelerin resminin üstüne koyuyorsun. {hero} bakıyor, sonra mektubu katlamadan ateşe atıyor. \"Pelerin de çirkindi zaten,\" diyor."],
    ["\"Gidersen üzülürüm.\"", "Daha fazlasını söylemeyecektin, ama söylüyorsun. {hero} sonuna kadar dinliyor. Sabah mektupla lambaları yakmışlar.", "{hero} sonuna kadar dinliyor, içtenlikle teşekkür ediyor. Öğlene yatağı toplanmış, battaniyeleri katlanmış. En son çizmeleri gidiyor."],
    ["\"Git. İyi bir teklif.\"", "{hero} bunu beklemiyordu. Bir sonraki postayla, zahmetinin karşılığı bir kese geliyor, yanında Lucan'ın kendi eliyle yazdığı bir not. Harl'da görüşmek için sabırsızlanıyormuş."]] },
  silverBox: { title: "Bir kutu için iki kişi", text: "Biri basamağa gümüş bir kutu bırakmış, içinde bir parmak var. Öğlene kalmadan kutu için iki kişi geliyor. Aziz Orrin'den gelen birader, bu mübarek bir adamın parmağı, gömülmesi gerekir, diyor. Kış Akademisi'nden gelen bey, öyle olabilir ama bu parmak kıpırdıyor, diyor. İkisi masanın iki ucuna oturtulmuş, kutu ortada duruyor.", c: [
    ["Biradere ver", "Birader kutuyu cübbesinin altında göğsüne bastırarak götürüyor, yuvadan düşmüş bir yavru taşır gibi. Akademi'den gelen bey avlu kapısına kadar arkasından bakıyor, parmağın hangi yanı gösterdiğini yazıyor."],
    ["Akademi'ye ver", "Bey hemen ödüyor, bir de makbuz istiyor. Birader sesini yükseltmiyor. Yalnızca evin adını bir daha soruyor, nasıl yazıldığını da."],
    ["\"Ne kutusu?\"", "İkisi de gücenip gidiyor. Kutuyu ocağın arkasına koyuyorsun. Geceleri parmağın kapağı içeriden tıkırdattığını duyuyorsun. Ateş bu arkadaşlıktan memnun gibi."]] },
  elevenNames: { title: "On bir ad", text: "Oswald bir liste getirmiş. Daha oturmadan, \"Bunu istemeye istemeye yapıyorum,\" diyor. Listede güzün surdaki nöbetini bırakıp kaçan on bir adamın adı var. Taht onları asmak için geri istiyor. On birin dördü senin ahırında uyuyor. Ayaklarına Aziz Orrin'den bir rahibe bakıyor. Rahibe elinde leğenle mutfak kapısında durmuş Oswald'a, Oswald da çorbasına bakıyor.", c: [
    ["Adları ver", "Oswald adları yazıyor, teşekkür ediyor, çorbasını bırakıyor. Ahırdaki dördünü götürüyorlar, hiçbiri ses çıkarmıyor. Rahibe leğeni yıkayıp asıyor, eve bir daha gelmiyor."],
    ["\"Ahırda kimse yok.\"", "\"Öyleyse bakmama gerek yok,\" diyor Oswald, kaşığını alıyor. Raporuna bir şeyler yazmak zorunda kalacak. Rahibe elinde dört çift çizmeyle arka kapıdan hızla çıkmış."],
    ["Listedeki yazım yanlışlarına bak", "İlk yanlışı siz buluyorsunuz. Sonrakileri Oswald sizden hızlı buluyor. Çorba soğuduğunda böyle adamların hiç yaşamadığı iyice anlaşılmış. Oswald basamaklardan inerken hafiflemiş görünüyor.", "Listeye bakmana izin veriyor. Aptal değil, bitirmeni bekliyor. \"Listeyi görmek istediğinizi yazmam gerekecek,\" diyor. Ahırdakiler sesleri duymuş, o saate kadar orada kimse kalmamış."]] },
  twoStudents: { title: "Ateşi ölçmek istiyorlar", text: "Kış Akademisi'nden iki öğrenci gelmiş, ellerinde bir merdiven, bir kutu mum, bir de tanıtma mektubu. Bir gece ocağının başında teraziyle oturmak istiyorlar. Ateşe soracakları soruların listesi de yanlarında. Birinci soru, \"Kaç okka çekersiniz?\" İkincisi, \"Ne yakıyorsunuz?\" Biri bunun altını çizmiş. On dokuz yaşında ya varlar ya yoklar, paltoları da ince.", c: [
    ["Bırak otursunlar", "Sabah kâğıdın iki yüzü de dolu, ortası delik. \"Siz aşağı inene kadar ateşin ağırlığı yok,\" diyor biri. \"Sonra masa kırılıyor.\" Öteki, odadan çıkıp bir daha girer misiniz, diye soruyor."],
    ["Hava kararmadan evlerine yolla", "Diretiyorlar, ama hava kararmaya başlayınca susuyorlar. Taşıdıkları merdiven yolun dönemecinde kaybolana kadar arkalarından bakıyorsun. Aziz Orrin'den mum getiren birader de görmüş, sana başıyla selam veriyor."],
    ["Onlara gözcünün sayfasını ver", "Sayfayı gündüz, uzun masada kopya ediyorlar. Sayfa, sönmeyen daha küçük ikinci bir ışığı anlatıyor. Öğrenciler saati not edip bakışıyor, satır başına bir altın ödüyor. Giderken mumları bırakıyorlar."]] },
  goat: { title: "Keçi ruhsatı yemiş", text: "\"Hepsini yemedi,\" diyor Braneth, elinde ruhsattan kalan parçayı tutuyor. Keçi arkasında, çenesini tezgâha dayamış, dudağında kraliyet mührünün bir köşesi. Braneth, huyu güzel olur diye ummuş, adını Şafak koymuş. Oswald'ın adamı avluda bekliyor, ruhsata bakıp altına imza atacak.", c: [
    ["Kalanını göster", "Oswald'ın adamı parçayı çevirip bakıyor. Sonra bir süre keçiye bakıyor, keçi de ona. Sonunda \"Görev sırasında hasar görmüştür,\" yazıyor. O gün merdivende kim kime rastlasa bunu söylüyor."],
    ["Mavren yenisini yapsın", "Mavren bunu çabucak yapıyor, sen de nasıl bildiğini sormamaya karar veriyorsun. Mühür eskisinden güzel olmuş. Oswald'ın adamı tek söz etmeden imzalıyor, çıkarken Mavren'den bir kemer alıyor."]] },
  aerisWindow: { title: "Uykunda konuşuyorsun", text: "Gece yarısı. Aeris pencerenin önünde oturuyor, dizlerini battaniyenin altına çekmiş. \"Uykunda konuşuyorsun,\" diyor. \"Sana hiç söylemedim. Her seferinde aynı şey. 'Kalk,' diyorsun.\" Dönüp bakmıyor. \"Öyle tatlı söylüyorsun ki. Ben de daha uyandığımı anlamadan doğruluyorum. Sonra yatıp gömleğinin arkasından tutuyorum.\"", c: [
    ["Ona bacağı anlat. Hepsini", "Bacağını dört kıştır biliyormuş, yine de anlatmana izin veriyor. Sabaha karşı, gerekirse gömleğini yatağa bağlarım, dokuz çeşit düğüm bilirim, diyor. Sonra ikiniz de uyuyorsunuz. Sanki bütün ev uykuya dalıyor."],
    ["Bahara kadar güneye gitmesini iste", "\"Ben, başkaları rahat uyusun diye geceleri yabancıların evine giren biriyle evlendim,\" diyor Aeris. \"O zaman da hoşuma gitmiyordu. Bu işi tek başına üstlenemezsin.\" İnip meyhaneyi erkenden açıyor, açarken türkü söylüyor, insanlar dinlemeye iniyor."]] },
  kirelRoof: { title: "Kim horluyor", text: "Kirel yine dama çıkmış. Bir evden dışarıya hangi seslerin gittiğini bilmek istiyor. \"Üçü horluyor,\" diyor. \"Biri dua ediyor, sözlerini de yanlış söylüyor. Yeni gelen, inip sürgüyü yokluyor, kimse fark etmedi sanıyor.\" Sağlam elini ısıtıyor, sonra alışkanlıkla ötekini de ateşe tutuyor. \"Onlara merdiveni bütün yola duyurmadan çıkmayı öğretebilirim.\"", c: [
    ["Öğretsin", "Basamaklara kuru bezelye döküp onları karanlıkta çıkartıyor. İki gece evde kimse uyuyamıyor. Üçüncü gece, hiçbir şey duymadığın için uyanıyorsun."],
    ["\"Dışarıdan nasıl duyuluyor?\"", "Kirel düşünüyor. \"İçinde insanlar var gibi,\" diyor. \"Bir süredir dışarıdaysan ta uzaktan duyarsın.\" O gece evi dolaşıp kepenklerin aralığını yünle tıkıyor."]] },
};

export const staff = {
  title: "Eski yoldaşlar", intro: "Peşinden buraya kadar geldiler, para da istemiyorlar. Tek istedikleri, işlerini görecek doğru dürüst malzeme. İkisi altın rütbenin üstüne çıkabilir, daha fazlası çıkamaz.",
  rank: ["", "Bronz", "Gümüş", "Altın", "Elmas", "Platin"], raise: "{rank}, {n}", top: "Daha iyisi yok", crowded: "İki kişi altın rütbeyi geçti. Üçüncüye yer yok.", away: "Henüz burada değil",
  job: { kirel: "İzci", aeris: "Meyhane", braneth: "Şifacı", mavren: "Tüccar", solira: "Hoca" },
  who: {
    kirel: "Adam bulur. Onlar seni görmeden o onları görmüş olur.",
    aeris: "Meyhaneyi o işletir. Yolcular çorba için uğrar, ikinci türküye de kalır.",
    braneth: "Eve dönenin yarasını Öğle adına, bağıra bağıra sarar.",
    mavren: "Alır, satar. Bir şeyi kaça aldığını sana bir kez olsun söylemedi.",
    solira: "Evde kim varsa ona ders verir. İstiyor mu diye sormaz.",
  },
  does: {
    kirel: ["", "Yabancıların gücünü kabaca tahmin eder. Huyları için bir şey diyemez.", "Daha yakın tahmin eder, huylarını da bilir. Belli bir meslekten birini aratabilirsin.", "Neredeyse hiç yanılmaz. Tezgâha bir yabancı fazla gelir.", "Kesin sayılar, çok daha iyi yabancılar. %30 ucuza gelirler.", "Yoldakilerin en iyileri. %45 ucuza gelirler."],
    aeris: ["", "Gecede 4 altın. Evde kalanlar eve biraz daha bağlanır.", "Gecede 8 altın, daha sıcak bir ev.", "Gecede 13 altın, daha da sıcak bir ev.", "Gecede 35 altın. Kimsenin gidesi gelmez. Her gece 1 ün.", "Gecede 70 altın. Adınız yola yayılır: her gece 4 ün."],
    braneth: ["", "Yaralılar günde fazladan %4 iyileşir. Dört günde bir şişe ilaç kaynatır.", "Yaralılar günde fazladan %8 iyileşir. Evde yarasız uyuyan, sonraki dövüşe küçük bir kalkanla başlar. Düşenlerden daha azı ölür.", "Yaralılar günde fazladan %12 iyileşir. Kalkan daha iyi. Ölecek beş kişiden biri yaşar.", "Yaralılar günde fazladan %22 iyileşir. Kalkan sağlam. Ölecek beş kişiden ikisi yaşar.", "Yaralılar günde fazladan %32 iyileşir. Kalkan çok sağlam. Ölecek beş kişiden üçü yaşar."],
    mavren: ["", "Demircide bir parça fazla satılır. Senin mallarını %10 pahalıya satar.", "Demircide bir parça fazla, %5 indirim. Senin mallarını %20 pahalıya satar.", "Demircide iki parça fazla, %10 indirim. Senin mallarını %30 pahalıya satar.", "Demircide üç parça fazla, %20 indirim, daha nadir mal. Senin mallarını %45 pahalıya satar.", "Demircide dört parça fazla, %30 indirim, en nadir mal. Senin mallarını %60 pahalıya satar."],
    solira: ["", "Evde kalanlar her gece biraz öğrenir.", "Evde kalanlar her gece daha çok öğrenir.", "Evde kalanlar daha da çok öğrenir. Avluda talim 2 puan verir. Bir kor 6 karanlık daha yakar.", "Evde kalanlar altın rütbedekinin iki katını öğrenir. Bir kor 14 karanlık daha yakar.", "Ondan iyi öğreten yok: evde kalanlar altın rütbedekinin üç katından fazlasını öğrenir. Avluda talim 3 puan verir. Bir kor 22 karanlık daha yakar."],
  },
  last: "Son gece Kirel, Braneth ve Solira dışarı çıkıp dövüşür. Rütbeleri ne kadar yüksekse o kadar güçlüler.",
  seek: "Kimi arasın?", seekOn: "Bir {cls} arıyor. {n} güne yeni yüzler gelir.", hidden: "Kirel diyor ki: \"Bunda bir şey var. Daha dibine inemedim.\"", guess: "Kirel'in tahmini",
};

export const companyTalk: Record<string, { greet: string[]; about: [string, string]; night: string; own: [string, string]; barks: string[]; paid?: [string, string, string]; later: Record<string, Partial<Record<"greet" | "about" | "night" | "own", string>>> }> = {
  kirel: {
    greet: ["\"Kapıyı gören yere otur,\" diyor Kirel. O sandalyeyi sana çoktan ayırmış.", "\"Yeni kimse yok,\" diyor Kirel. \"İki kere baktım.\"", "Başıyla selam veriyor, sonra yine bir kaşığın sırtındaki yansımadan odayı gözlüyor."],
    about: ["\"Aeris'in yahnisi güzel,\" diyor Kirel. Düşünüyor. \"Dört yıldır tıpatıp aynı yapıyor. Ben yapamazdım bunu. Sen yapabilir misin?\"", "\"Tabakları hâlâ sayıyorum,\" diyor Kirel. \"Aeris de hâlâ çoraplarımı yamıyor. Hesabı tutturmaya çalışmayı bıraktım.\""],
    night: "\"Kolumu konuşalım daha iyi,\" diyor Kirel. \"Kolumu da konuşmayalım.\"",
    paid: ["\"Parayı kimin verdiği belli mi?\"", "\"Yumurta satan kadın diyor ki, buradan Harl'a kadar hiçbir kasadan çıkmamış,\" diyor Kirel. \"Paralardan birini görmüş, üstünde yüz yokmuş. Hoşuna gitmemiş. Oysa çok yabancı para görmüştür.\"", "\"Herkesin üstünü çizdim,\" diyor Kirel. \"Kimse kalmadı, ama iş yapılmış. Böyle listeyi sevmem.\""],
    own: ["\"Lonca kimin fikriydi?\"", "\"Benimdi,\" diyor Kirel. \"Her bahar ellerinde ödünç bir kılıçla o yola çıkıyorlar, kimse de onlara bir şey anlatmıyor. Kenarda durup bakan olmak istemedim. Bir kere oldum.\""],
    later: {
      "seen:theGrave": { night: "\"Aeris'in başının altına koyacak bir şey bulamadım,\" diyor Kirel. \"Senin atkını koydum. Bütün kış bana atkını sordun.\"" },
      "seen:oneTable": { about: "\"Tabakları hâlâ sayıyorum,\" diyor Kirel. \"Braneth, Aeris'e söylemek zalimlik olur diyor. O, Aeris'in elini tuttu, sustu. Ben küreği tuttum, sustum. Dört yıl. Onun bu susmamıza ne ad verdiğini bilmiyorum.\"" },
      "seen:oneTable told": { about: "\"Sen Aeris'e söyledikten sonra yanıma geldi,\" diyor Kirel. \"Toprak çok sert miydi, diye sordu. Sertti, dedim. Kusura bakma, dedi.\"" },
      "out": { about: "\"Tabakları saydım,\" diyor Kirel. \"Sayı tutuyor.\" Kapıya bakıyor. \"Bu hoşuma gitmedi.\"" },
      "back": { about: "\"Aeris, A'yı eğri kazımışsın dedi,\" diyor Kirel. \"Taştaki A'yı.\" Düşünüyor. \"Eğri değil,\" diyor." },
      "mourning": { greet: "Ellerini yıkamış, hâlâ onlara bakıyor. Sen daha bir şey sormadan, \"Mezar yeterince derin,\" diyor Kirel." },
    },
    barks: ["İkisi tezgâhta, biri merdivende.", "Şu adam solak. Aklımda dursun.", "O pencere fazla sessiz.", "Alt tarafı bir kol. Bende bir tane daha var."],
  },
  aeris: {
    greet: ["\"Yine sakat bacağına yükleniyorsun,\" diyor Aeris, ayağıyla sana bir tabure itiyor.", "\"Şunun tadına bak,\" diyor Aeris. Önce ne olduğunu sorma.", "Kendi kendine bir şey mırıldanıyor. Seni görünce başka bir türküye geçiyor."],
    about: ["\"Kirel bana hiç sırtını dönüp oturmaz,\" diyor Aeris. \"Önce kolu yüzünden sandım. Bir şey mi yaptım diye sordum bir kere. Yok, dedi. Çok çabuk söyledi.\"", "\"Kirel bu sabah yanıma oturdu,\" diyor Aeris. \"Yanı başıma. Yaprak gibi titriyordu, tuzu istedi.\""],
    night: "\"Sana ateş püskürerek iki gün yürüdüm,\" diyor Aeris. \"Üşüdüğümü hatırlıyorum. Kapı gibi bir yer hatırlıyorum, sırtın bana dönüktü. Sonra adımı söyledin.\" Kaşlarını çatıyor. \"Eve nasıl yürüdük, hatırlamıyorum. Yorulmuşumdur.\"",
    own: ["\"Yolları özlüyor musun?\"", "\"Kasabaları özlüyorum,\" diyor Aeris. \"Beni susup dinlemek için para vermiş insanlarla dolu bir odayı özlüyorum.\" Seninkilere bakıyor. Onlar para vermemiş, susmuyorlar da. \"Bunlar da olur.\""],
    later: {
      "told": { night: "\"Sana ateş püskürerek iki gün yürüdüm,\" diyor Aeris. \"Kapı gibi bir yer vardı, sırtın bana dönüktü.\" Orada duruyor. \"Gerisini hatırlamıyorum. Eskiden yorgunluktandır derdim.\"" },
      "back": { night: "\"Artık hepsini hatırlıyorum,\" diyor Aeris. \"İki günlük azarım birikmişti. Sonra döndün, yüzünü gördüm. Neyse, sonra bağırırım, dedim.\"" },
      "mourning": { greet: "\"{dead'in} bardağını da doldurmuşum,\" diyor Aeris. Bardak tezgâhın ucunda tek başına duruyor, dolu." },
    },
    barks: ["İyi kepçeyi kim aldı, biliyorum.", "Bir kıta daha, sonra yatağa. Hepiniz.", "Bu çorba. İtiraz istemem.", "Bacağa dikkat. Seninkine değil. Masanınkine."],
  },
  braneth: {
    greet: ["\"Geldin mi! Göster bakayım bacağını,\" diyor Braneth, bütün han duyuyor.", "\"Otur, otur. Sıradaki hastam keçi. Bekler.\"", "Sakalını iki tarakla tarıyor. Bitirmeden başını kaldırmıyor, çünkü sakal öyle taranır."],
    about: ["\"Aeris bir gün bile hasta olmadı!\" diyor Braneth. \"Nezle bile olmadı! Beni işimden edeceksin diyorum.\" Gülüyor, sonra üstünde bir şey varmış gibi başparmağını önlüğüne siliyor.", "\"Aeris için dua ettim,\" diyor Braneth. \"Günah mı, diye sordum. Ses çıkmadı. Sonra yukarıda senin sandalyen gıcırdadı.\""],
    night: "Elini kaburgalarının üstüne koyuyor, sonra ne yaptığını fark ediyor. \"Peynirdendir,\" diyor Braneth. Hiçbir şeyi bu kadar alçak sesle söylemez.",
    own: ["\"Neden Öğle?\"", "\"Çünkü arkanda hiçbir şeyin duramadığı tek saat öğledir,\" diyor Braneth. \"Yazın uzun sürer. Bu mevsimde elini çabuk tutacaksın.\""],
    later: {
      "seen:oneTable": { about: "\"Kirel, Aeris'e söyleyelim diyor,\" diyor Braneth. \"Altmış yıldır ölüm döşeğindekilerin başında otururum. Sorana söylersin. O sormadı.\" Başparmağını önlüğüne siliyor.", night: "\"Aeris'in elini anlattım ya,\" diyor Braneth. Kendi eli kaburgalarının üstünde, bu sefer çekmiyor. \"Yemekten de değil,\" diyor." },
      "seen:oneTable told": { about: "\"Ben olsam ona söylemezdim,\" diyor Braneth. \"Sabah geldi, bileğini uzattı. Ee, dedi.\" Başparmağına bakıyor. \"Sayıyı karıştırdım, dedim.\"" },
      "clue:name": { night: "\"Biz Öğle'ye ayakta dua ederiz,\" diyor Braneth. \"Saygıdan.\" Üstünde oturduğu tabureye uzun uzun bakıyor." },
      "seen:greatTable": { own: "\"Yazın sor,\" diyor Braneth. Bu hafta her öğlen avluya çıktı, biraz durdu, içeri girdi." },
      "out": { about: "\"Aeris bu havada donacak,\" diyor Braneth, bütün han duyuyor. Sonra kendi de duyuyor." },
      "back": { about: "\"Aeris'in elini bir saat tuttum,\" diyor Braneth. \"Hiçbir şey saymadım.\"" },
      "mourning": { greet: "\"{dead'i} şu masaya kadar getirebilselerdi,\" diyor Braneth. Masayı yine de ovup temizlemiş." },
    },
    barks: ["Keçiye kim mum yedirdi?", "Nefes al. Öyle değil. Doğru düzgün.", "Bir yerlerde öğle olmak üzere.", "O yara değil, senin fikrin."],
  },
  mavren: {
    greet: ["\"Sana bir fiyat yaparım,\" diyor Mavren, ağız alışkanlığı. Sonra sen olduğunu görüyor, yapmıyor.", "\"Ona yaslanma. Satıldı.\"", "Küçücük bir deftere yazıyor. Defteri kapatıyor, ama bir şey saklar gibi değil."],
    about: ["\"Aeris dürüst kadın,\" diyor Mavren. \"Ne istersem ödüyor. Maliyetin üstüne koymayı bıraktım, tadı yok. Siz dört kişi misiniz, beş mi? Akşam yemeği için soruyorum.\"", "\"Aeris'i deftere yazdım,\" diyor Mavren. \"Bir satır boş bırakmıştım. İnsan bir satırı dört yıl boş bırakmak istemiyor.\""],
    night: "\"Ben atları tutuyordum,\" diyor Mavren. \"Bunu epey kasabada şaka diye anlattım. Ertesi gün öğlen hâlâ tutuyordum. İş bitti diye haber vermek kimsenin aklına gelmemiş.\"",
    own: ["\"Bu arabaya kaç para verdin?\"", "\"Orasını karıştırma, ayıp oluyor,\" diyor Mavren."],
    later: {
      "seen:oneTable": { night: "\"İş bitti diye haber veren olmadı derim, gülerler,\" diyor Mavren. \"Oysa hepiniz önümden geçtiniz. Ama benim sayımda içeride biri daha vardı. Belki çıkar diye öğlene kadar atları tuttum.\"" },
      "out": { about: "\"Aeris'in satırını kapatmadım,\" diyor Mavren. \"İnsan dışarı çıkar. Çıktı diye üstü çizilmez.\"" },
      "back": { about: "\"Beş,\" diyor Mavren, başını defterden kaldırmadan. \"Akşam yemeği için. Artık sormuyorum.\"" },
      "mourning": { greet: "\"{dead'in} bana bir çift çizme borcu vardı,\" diyor Mavren. Göresin diye defteri çeviriyor. Yanına yazmış: ödendi." },
    },
    barks: ["İki tanesi, hemen hemen iki tane parasına.", "At dışında her şey satılık.", "Onun alıcısı vardı. Kuzeye gitti.", "Bir daha say. Beklerim."],
  },
  solira: {
    greet: ["\"Yaşlanmışsın,\" diyor Solira. Kötü niyetle değil, merakla söylüyor. Dün de söylemişti.", "Kitabı yana tutmuş, göz ucuyla okuyor. \"Artık tam ortasını göremiyorum,\" diyor. \"İnsan yandan bakmayı öğreniyor.\"", "\"Hatırlat bana,\" diyor Solira insanlara bakarak, \"bunların hangisi bizim?\""],
    about: ["\"Tabii tanıyorum Aeris'i,\" diyor Solira. \"O bir... dilimin ucunda.\" Gözlerini kapatıyor. \"Ne tuhaf. İnsan için kullanılan bir kelime değil bu.\"", "\"Kelimeyi hatırladım,\" diyor Solira. \"Galiba yine unutacağım. Aeris türkü söylüyor. Dinle.\""],
    night: "\"O gece içeride olandan korkman ayıp değil,\" diyor Solira. \"Ben de korkuyorum, üstelik ondan çok daha yaşlıyım.\" Duruyor. \"Galiba yaşlıyım.\"",
    own: ["\"Hatırladığın ilk şey ne?\"", "\"Mavi bir kapı,\" diyor Solira, hiç düşünmeden. \"Ağabeyim boyamıştı, boyayı köpeğe de bulaştırmıştı.\" Bu, yedi yüz kırk altı yıl önceymiş. Akşam yemeğinde ne yediğini ise söyleyemiyor."],
    later: {
      "seen:whatYouKilled": { night: "\"O gece içeride olandan korkman ayıp değil,\" diyor Solira. Sonra başını kaldırıyor, bunu kime söylediğini görüyor. \"Kusura bakma,\" diyor." },
      "out": { about: "\"Kim?\" diyor Solira. Sonra kitabı bırakıyor. \"Yok, kimi dediğini biliyorum. Unutmuşumdur diye ummuştum.\"" },
      "back": { about: "\"O Aeris,\" diyor Solira hiç düşünmeden. Adını elinin üstüne mürekkeple yazmış. \"Bu adı unutmamaya karar verdim.\"" },
      "mourning": { greet: "\"Adını söyleme,\" diyor Solira. \"Aklımda. Ne kadar tutabilirim, görmek istiyorum.\"" },
    },
    barks: ["Hayır. Öbür sol.", "Büyükannene de ben ders verdim. Senden iyiydi.", "Alt tarafı ateş. Herkes ne istiyorsa onu istiyor.", "Akşam yemeği yedik mi?"],
  },
};
export const companyFate: Record<string, { lived: string; given?: string; risen?: string; shared?: string; loosed?: string; lost: string; ruin: string }> = {
  kirel: { ruin: "Her zamanki gibi önden yürüdü. Yalnız defter için bir kere geri döndü, arkadaki sayfayı yırttı, o sayfayı ne yaptığını söylemedi.",
    lived: "Loncayı o yönetiyor, ama sorsan yönetmiyorum diyor. Vadi'ye kadar bütün evlerde yine ışık var. Kirel hepsinde oturdu, hepsinde sırtını pencereye verdi.",
    given: "Her kış aynı gün, karı temizlemek için elinde kürekle Diken Ormanı'na gidiyor. Acele etmiyor. Yol boyunca konuşuyor.",
    risen: "Bazı geceler, dört kişiydik ama bir kişi daha vardı gibi geliyor ona. Sofraya beşinci bir bardak koyuyor, nedenini söyleyemiyor, soran da yok.",
    loosed: "Seninle gitti. Önden yürüdü, arkasında kim var diye bir kere bile dönüp bakmadı.",
    lost: "Sağlam elinde bir lambayla dışarı çıktı. Yüzünü görmeyesin diye önünden yürüdü." },
  aeris: { ruin: "Seninle eve döndü. O evde bir kere olsun üşüdüğünü söylemedi.",
    lived: "Meyhaneyi işletiyor, çorbada dilini yakıyor, iki kere nezle oldu. Bir beyaz saç teli daha çıktı, herkese gösteriyor.",
    given: "At gibi yiyor. Türküyü artık sonuna kadar söylüyor, yılda bir kere, ormandaki taşın başında. Yanında iki tabak götürüyor, ikisi de boş dönüyor.",
    risen: "Hanı o işletiyor. Bacağının sakat olduğunu, yatağın çoğunu kapladığını bir tek o hatırlıyor. Lambaya gününün nasıl geçtiğini anlatıyor.",
    loosed: "Yukarıda, küçük bir alevin yanında, elinde bir çocuk eli. Yeni bir türküye başladı. Tepeye tırmanan birilerini anlatıyor.",
    lost: "Kapı açıldığında oradaydı. Senin gömleğini arkadan tutuyordu." },
  braneth: { shared: "Bir zamanlar dua ettiği tanrı şimdi sofrasında oturuyor. Braneth ona çorbanı bitir diyor.", loosed: "Seninle gitti. Altmış yıl Öğle'ye dua etti, şimdi yüzüne karşı söyleyecekleri var.", ruin: "Keçiyle birlikte eve yürüdü, her mil taşında ağladı. Rüzgârdandı diyor.", lived: "Artık güneye bakan pencereli bir şapeli var. Öğleleri dua ediyor, kime ettiğini söylemiyor. Keçinin kendi sandalyesi var.", risen: "Öğle vaktinden başka, yılda bir gece, gece yarısı da dua ediyor. Öteki rahipler tuhaf buluyor. O, saygıdan, diyor.", lost: "Elinde çekiçle kapıda durdu. Gece bitene, kendisi de tükenene kadar." },
  mavren: { loosed: "Yolun bittiği yere kadar atları tuttu. Sonra onları bir ağaca bağladı, bu sefer o da geldi.", ruin: "Handaki sıraları değerinden ucuza aldı. Bir ahırda duruyorlar, satmıyor.", lived: "Sabah dışarı çıkanları saydı. Sayı tuttu. Arabasının basamağına oturup ağladı, sonra birine hesap pusulası yolladı.", given: "Sabah dışarı çıkanları saydı, bir kişi eksik çıktı, baştan saydı. O günden beri her yıl yolun dönemecinde öğlene kadar atları tutuyor.", lost: "Atları tutuyordu. Sonunda bıraktı." },
  solira: { ruin: "En son o gitti. Sonra gelecek olan için mahzende, merdivenin başında bir lamba yanık bıraktı.", lived: "Her şeyi yazmaya başladı. Uzun bir kitap oluyor. İlk sayfasında şöyle diyor: bu oldu, ben oradaydım, unutmayacağım.", loosed: "Seninle gitti. Bunu daha önce deneyenlerin yanında ben de vardım, diyor. Şimdiye kadar unutmayı başarmıştı.", lost: "Sabaha kadar yandı. Yoldaki son ışık oydu, maviydi." },
};

export const outside = {
  title: "Kapının ötesi", powers: "İşi verenler", ladder: "Taht'ın listesi", you: "Sen", favor: "İtibar {n}/100", ranks: ["Soğuk", "Tanıdık", "Güvenilir", "Yeminli"],
  power: {
    crown: ["Taht", "Yolunu geri istiyor, bir de defterine yazacak adlar.", "60'ta sana zindanından birini yollar.", "80'de bölgelerden gelen vergi üçte bir artar.", "20'nin altında vergi azalır, düzenbazlar evinde huzursuz olur."],
    temple: ["Aziz Orrin Tarikatı", "Ölüler mezarında kalsın, kendininkinden başka mucize olmasın istiyor. Seninkileri duyuyor.", "60'ta sana bir rahip yollar.", "80'de bir kor 10 karanlık daha yakar.", "20'nin altında rahipler evinde huzursuz olur."],
    college: ["Kış Akademisi", "Yalnız kar yağınca açılır. Ateşin nasıl çalıştığını bilmek istiyor.", "60'ta sana bir öğrenci yollar.", "80'de ocağın bir kor fazla tutar.", "20'nin altında büyücüler evinde huzursuz olur."],
  },
  last: "İtibarını 80'e çıkardığın her güç, Uzun Gece'de sana yardım da yollar.",
  rival: { wolf: ["Kızılkurt", "Lucan Verros, altmış kılıç, bir ayna"], bell: ["Dokuzuncu Çan", "Öteki sekiz çana ne olduğunu bilen yok"], salt: ["Tuz Yolu Bölüğü", "Fersah başına para alırlar, dönüş de dahil"], widow: ["Dulun Feneri", "Küçük, eski, bir kez olsun geç kalmadı"] } as Record<string, string[]>,
  prize: "Taht {n} gün sonra sıraya göre ödeme yapacak: {list}.", ring: "Harl turnuvası {n} gün sonra. Karşınızda {rival}.", ringNow: "Harl turnuvası açık. Kara tahtada yazıyor.", ringDone: "Uzun Gece'den önce Harl'da başka turnuva yok.", noLucan: "Öteki loncalardan seni görmeye gelen olmadı daha.",
  oswald: ["\"Sizi 'umut vadediyor' diye yazdım,\" diyor Oswald. \"Ya o yazılıyor ya da 'merhum'.\"", "\"Üçü de bana sizin hakkınızda yazdı,\" diyor Oswald. \"Mektupları ayrı ceplerde taşıyorum.\"", "\"Taht adınızın nasıl yazıldığını sordu,\" diyor Oswald. \"Bakmam gerekir dedim.\"", "\"Sizden şikâyetçi olan var,\" diyor Oswald. \"Kim olduğunu söylemem yasak. Çanı olan.\"", "\"Akademi son mektubunuzu geri yolladı,\" diyor Oswald. \"Yanlışlarını düzeltmişler.\"", "\"Liste neredeyse doldu,\" diyor Oswald. \"Vadi yolunda bir kapılık yer artmıştı, oraya kendimi yazdım.\""],
  lucan: { ahead: "\"Dert etme,\" diyor Lucan. \"Elinden geleni yapıp kaybeden biri de lazım.\"", behind: "\"Bir daha saymalarını istedim,\" diyor Lucan.", first: "\"Birinci,\" diyor Lucan. \"Demek öyle. Bacak nasıl?\"", gone: "Listenin kenarına, üstünde kurt olan bir kart sıkıştırılmış. Kartta, ne zaman uygunsanız, yazıyor.", stands: "\"Artık listeye bakmıyorum,\" diyor Lucan. Bakmış.", left: "Kalkanını Kral Yolu'nun kenarında bulmuşlar. Üstündeki kurt silinmiş, altından tahta çıkmış." },
  sponsor: "Bunu isteyen: {power}. Sonucu her durumda duyulur.", sealed: "Mühür: {power}",
};
export const ring = { quest: ["Harl turnuvası: Tuz Yolu Bölüğü", "Harl turnuvası: Dokuzuncu Çan", "Harl turnuvası: Kızılkurt"], open: "Halatla çevrili bir meydan, çiğnenmiş kar, iki uçta birer mangal. Biri adlarınızı tahtaya yazmış, bir tanesini de doğru yazmış.", win: "Omuzlarda çıkıyorsunuz", loss: "Kalabalık anlayışlıydı" };
