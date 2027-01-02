import type { events } from "./en.events";

/** The main story in Turkish. Read docs/story.md and docs/turkish.md before changing a word: some of these lines are clues. */
type Scene = (typeof events)[string];

export const storyEvents: Record<string, Scene> = {
  // ---- One: the guild ----
  pastTheDoor: { title: "Kapının önünden geçenler", text: "Evde senden başka herkes yattı. Dışarıda yağmura benzer bir ses var, ama yağmur yağmıyor. Bu, ayak sesi. Yoldan geyikler geçiyor, bacaklarının arasında tavşanlar, arkalarında da üç kurt. Kurtlar onları ısıracak kadar yakın, ama başlarını bile çevirmiyorlar. Hepsi Vadi'den aşağı iniyor. Bütün gece, hep aynı hızla, bahçe kapının ve pencerendeki ışığın önünden geçip gidiyorlar.\n\nBunu daha önce bir kere görmüştün.", c: [
    ["Kirel'i uyandır", "Sürü seyrelene kadar seninle pencerede bekliyor. \"O şey öldü,\" diyor. \"Biz öldürdük.\" Sonra soruyor: \"Peki neyden kaçıyorlar?\" Sen de tam bunu ona soracaktın."],
    ["Kapıyı sürgüle, bırak uyusunlar", "Sabaha karşı yaşlı bir kurt basamakta duruyor, sonra köpek gibi kapına yaslanıp yatıyor. Hava aydınlanınca kalkıyor, sana bakıyor, sonra ötekilerin peşinden gidiyor."]] },
  branethComes: { title: "Kapalı odalar", text: "Hanın üst katında beş oda var, Aeris anahtarları bulmuş. Yataklar yapılı, ama dört yıldır içlerinde kimse yatmamış. O zamandan beri Vadi'ye çıkan da yok, oradan inen de.\n\nÖğleyin bahçe kapısında bir keçi beliriyor, arkasından da bağıra bağıra eski yoldaşın Braneth geliyor. \"Kirel bana mektup yazdı! Sanki evi soyuluyormuş gibi yazmış!\" Şişmanlamış. Seni sakat bacağınla birlikte havaya kaldırıyor, sonra epey dikkatle yere bırakıyor. Aeris'in iki elini tutuyor, başparmağı kadının bileğinde. Elleri gerektiğinden biraz uzun tutuyor, sonra bırakıyor. \"Söyleyin bakalım,\" diyor. \"Kim yaralı? Mutlaka yaralı biri vardır.\"", c: [
    ["\"Şişmanlamışsın.\"", "\"Şişmanlamadım, iyileştim,\" diyor Braneth. Sol kaburgalarını tutuyor. Baktığını görünce, \"Yemekten,\" diyor."],
    ["Şilteleri aşağı taşı", "Herkesi tek tek muayene ediyor, bir yandan da şarkı söylüyor. Sen isteyene kadar bacağına bakmıyor. İsteyince uzun uzun bakıyor, bezi yine sarıyor ve akşama ne yemek olduğunu soruyor."]] },
  mavrenComes: { title: "Bir çatıya karşılık", text: "Avluya bir araba girmiş. Eski yoldaşın Mavren daha selam vermeden eve kaç para verdiğini soruyor. Bir zamanlar yüklerinizi o taşırdı, o gece de atları o tutmuştu. Parasını peşin almıştı. \"Yine işe başlamışsın diye duydum,\" diyor. \"Mal getirdim. Bir de şunu getirdim.\"\n\nArabanın arkasında bir demirci duruyor. Atı yok, örsünü bir kızakla kendisi çekmiş. Vadi'de demirhanesi varmış. \"Para istemiyorum,\" diyor. \"Bir duvar istiyorum, öbür yanında da insanlar olsun.\" Örsün üstünde demir ayaklı, üç fitilli bir fener duruyor. \"Adamların işe çıkarken bunu da götürsün,\" diyor demirci. \"Onlara ulaşamayan buna saldırır. Benimkilerde öyle oldu.\" Aeris onlara sıcak bir şey getiriyor. Mavren bardağı alıp teşekkür ediyor. Sonra, eskiden atları saydığı gibi, dudaklarını kıpırdatarak avludakileri sayıyor. Yüzünden, beklediğinden bir kişi fazla saydığı anlaşılıyor.", c: [
    ["Arabalığı demirciye ver", "Akşama doğru çekiç sesleri başlıyor. Bu evden yola kadar ulaşan ilk ses bu."],
    ["\"Ne sayıyorsun?\"", "\"Mal,\" diyor Mavren. Arabalık için kırk altını peşin veriyor. Mavren'den hiç beklenmeyecek bir şey bu. Altınları tek tek yokluyorsun."]] },
  darkHand: { title: "Ateşteki el", text: "İçerisi aydınlandığı için uyanıyorsun. {hero} karanlıkta ocağın başında oturuyor, bir kolunu dirseğine kadar ateşe sokmuş, eline bakıyor. El bileğe kadar kara. Yanmıyor. \"Acımıyor,\" diyor {hero}. \"Bedenimde acımayan tek yer burası.\"\n\nKapıda geceliğiyle Braneth duruyor. Bunun adını o koyuyor: karanlık. Dört kıştır insanlara bulaşıyor, nereden geldiğini bilen yok. Önce güç veriyor. Sonra yoruyor. Her yanını sardığında bir sabah yine kendi yüzünle kalkıyorsun, ama o yüzün ardında artık kimse yok.", c: [
    ["\"Bunu içlerinden nasıl çıkarırız?\"", "\"Şunlardan biriyle.\" Korları gösteriyor. \"Tene yakın tutacaksın. Köpek sahibine nasıl dönerse karanlık da ona öyle döner.\" Bunu söyledikten sonra kaşlarını çatıp ateşe bakıyor, sanki o cümleyi başkası söylemiş gibi."],
    ["Şapeli aç", "İçeride bir dolapta on iki lamba duruyor, on üçüncünün rafı boş. Önündeki döşeme diz çöküle çöküle oyulmuş. \"Bazıları, kimse bakmadan gidip oturacak bir yer isteyecek,\" diyor Braneth."]] },
  theLine: { title: "Karda bir çizgi", text: "Gün ağarmadan avluda bağırışlar duyuluyor. Kirel küreğinin ucuyla karda bir çizgi çekmiş, seninkileri de çizgi boyunca dizmiş: ağır zırhlıların ayak uçları çizgide, ötekiler bir adım geride. \"Öndeysen duvarsın,\" diyor. \"Arkadaysan, duvar senin için orada. Hangisi olduğunu bilmiyorsan ölüsün.\" Göstermek için sağlam eliyle birini itip deviriyor.\n\n\"Birinin gücü bittiyse onu öyle bırakmayacaksın. Adını söyleyeceksin, 'bir daha' diyeceksin. O güç içinde vardır. Kendisi hiç öyle sanmaz.\" Karda yatana bakıyor. \"Sen de,\" diyor Kirel. \"Kal...\" Susuyor. Avlunun öte yanından, penceredeki sana uzun uzun bakıyor. Sonra elini uzatıp yerdekini kaldırıyor, sözünün gerisini de getirmiyor.", c: [
    ["Çık, sen de çizgide dur", "Bacağın bunu unutmamış. Öğlene kalmadan hepsi, çok ayaklı tek bir hayvan gibi hareket ediyor. Artık dövüşte bağırabileceğin bir söz de var: dermanı kalmamış birine bir darbe daha vurdurur."],
    ["\"Kal ne?\"", "\"Hiç,\" diyor Kirel. \"Kötü bir alışkanlık. İnsanlara bağırırsın işte.\" Yeterince belli olduğu hâlde küreğiyle çizginin üstünden bir daha geçiyor. O akşam herkes birlikte yemek yiyor, kimsenin kolunu kaldıracak hali yok."]] },
  theStair: { title: "Rafların arkası", text: "Biri mahzendeki rafları yerinden oynatmış, ama ben yaptım diyen yok. Arkalarında bir merdiven var, bir mahzenden beklemeyeceğin kadar derine iniyor. Aşağıdan gelen hava pis değil. Kar kokuyor.\n\n\"Yolun dönemecinden hissettim onu,\" diyor arkandan tanıdık bir ses: eski yoldaşın Solira. İki omzunda da kar var, bir süredir orada duruyor olmalı. Yedi yüz elli yaşında, ilk yüz yılını hâlâ hatırlıyor. \"Bu yoldaki her hanın altında böyle bir merdiven vardır,\" diyor. \"İnsanlar ne saklayabildikleri ne yakabildikleri şeyleri oraya indirirdi. Gelsem iyi olur dedim. Hâlâ kış mı?\" Aeris onun ıslak pelerinini alıyor. Solira da Aeris'e bir an kibarca bakıyor, unuttuğu bir kelimeye bakar gibi.", c: [
    ["\"Aeris'i tanıyorsun.\"", "\"Evet,\" diyor Solira. \"Tanıyorum tabii.\" Yine merdivene dönüyor. \"İnsan bazı şeyleri bir yere yazmalı,\" diyor."],
    ["Merdivene kapı yaptır", "Demirci kapıyı yapıyor, kilidi de sağlam. Sabah kapı ardına kadar açık. \"Bu kilit yalnız bu taraftan açılır,\" diyor demirci. Bundan çok emin."]] },
  oldWage: { title: "Bir ad fazla", text: "Kirel her geceki gibi ücretleri ad ad, yüksek sesle okuyor. Listenin ortasında \"{before},\" diyor ve o kişinin masaya gelmesini bekliyor. Gelen olmuyor. Bu evde {before} diye biri yok. Başka bir evde vardı. O evi Kirel'e hiç anlatmadın.\n\nBir süre sayfaya bakıyor. Yazı Kirel'in kendi el yazısı. \"Bu kim, bilmiyorum,\" diyor.", c: [
    ["Paraları al, ateşin yanına bırak", "Sabah paralar yok, ateş de olması gerekenden iyi yanmış. Aldım diyen çıkmıyor. Çıkacağını da sanmamıştın."],
    ["\"Ben biliyorum.\"", "{before'in} nasıl biri olduğunu anlatıyorsun. Bir yemek boyu sürüyor. Nerede, ne zaman diye soran yok. Kirel de adın üstünü çizmiyor."]] },
  /** Night 10: what the old party did the night before a job. Opens "Go through it with them". */
  overTheTable: { title: "Tepe yerine bardaklar", text: "Sabah yola çıkacak olanlar hâlâ ayakta. Uzun masanın çevresinde oturuyorlar, pek konuşmuyorlar. Kirel bir süre kapıdan onlara bakıyor. Sonra raftan bardakları indiriyor, masaya ters çevirip diziyor. \"Tepeler,\" diyor. Önlerine bir sıra kaşık koyuyor. \"İnsanlar.\" Tuzluğu masanın üstünden sana doğru itiyor. \"Bu da orada onları bekleyen.\"\n\nEskiden her işten önceki gece böyle yapılırdı, yola çıkan sen olduğun zamanlar. Mavren kaşıklarına ne olduğunu sormaya geliyor, görünce tek kelime etmeden oturuyor. \"İşi onlarla bir gözden geçir,\" diyor Kirel. \"Bütün akşamını alır. Hep alırdı.\"", c: [
    ["Kendin göster", "Kaşıkları bardakların arasından, iş nasıl yapılacaksa öyle yukarı yürütüyorsun. Toprağın nerede yumuşadığını, yumuşayınca kimin nerede duracağını söylüyorsun. Kimse bir şey yazmıyor. Sabah kapıda içlerinden biri söylediklerini sana kelimesi kelimesine geri söylüyor."],
    ["Kaşıkları onlar oynatsın, sen yalnız sor", "Daha uzun sürüyor. Bir bardak yüzünden tartışıyorlar. Işık sönünce ne yapacaklarını soruyorsun, biri cevap verene kadar bekliyorsun. Yatmaya çıkarken her biri sandalyenin yanında durup sana iyi geceler diyor. Bunu daha önce kimse yapmamıştı."]] },
  /** The third month: from now on somebody stays behind when a party runs. Opens the word at the gate. */
  atTheGate: { title: "Dönüp baktıkları", text: "Aşağı indiğinde Kirel kapının başında, yola çıkan bir ekibin ardından bakıyor. Onlar dönemeci geçene kadar bekliyor. \"Yollar bozuldu,\" diyor. \"Bundan sonra bir ekip kaçmak zorunda kalırsa hepsi birden kaçamaz. Biri geride kalır, ötekiler uzaklaşana kadar yolu tutar. Geride kalan eve dönmez.\"\n\nKapıyı kapatıyor. \"Çıkarken dönüp sana bakıyorlar. Her biri, son anda. Burada onlara bir şey söylesen iyi olur. Ya da onları hiçbir şey söylemeden gönderdiğini bil.\" Sürgüyü çekiyor. \"Ama ne dersen doğru çıksın. Sözün ne kadar doğru çıktıysa sana o kadar inanırlar.\"", c: [
    ["\"O zaman kapıda olurum.\"", "Sabah oradasın, soğukta, elin direğin üstünde. Henüz bir şey demiyorsun. Yine de her biri son anda dönüp bakıyor. En sonuncusu kapıyı, evde uyuyan biri varmış gibi usulca kapatıyor."],
    ["\"Bilmediğim bir şeyi söylemem.\"", "Kirel başını sallıyor, başka bir şeyin cevabını almış gibi. O akşam hava kararana kadar hepsini avluda tutuyor. İkişer üçer dönüp koşmayı, karda çizdiği çizgiye geri varmayı öğretiyor. \"Geriye en arkadaki bakar,\" diyor onlara. \"Başka kimse bakmaz.\""]] },
  towerLog: { title: "Gözcünün yazdıkları", text: "Evin tepesinde dört yanı pencereli bir oda var. İçeride bir kayıt defteri, bir de son gözcünün paltosu duruyor. Yazısı güzelmiş. Defterde hep hava durumu, hep posta arabaları var. Kayıtlar bitmeden dokuz gün önce şunu yazmış: bugün öğle olmadı. Buluttandır herhalde. Son sayfa dört kış öncesinden.\n\n\"Vadi'de ay kadar büyük, beyaz bir ışık yandı. Bir nefeslik durdu. Sonra daha küçük bir ışık belirdi, o sönmedi. Yerinden kımıldadı. Gece yarısından beri yoldan ağır ağır, topallar gibi iniyor. Az önce kulenin altından geçti. Kızakta bir adam, kızağı çeken birkaç kişi. Hiçbirinin elinde lamba yoktu.\" Ondan sonrası boş.", c: [
    ["Kuleye yine gözcü çıkar", "Yukarıda biri olunca yollar kısalmış gibi geliyor. Gözcü daha ilk gece aşağı seslenip odanda neden bu kadar ışık olduğunu soruyor. Oysa hiçbir şey yakmamıştın."],
    ["Gidip ocağa bak", "İçinde odun yok. İlk akşamdan beri yok. Herkes odunu başkası atıyor sanmış."]] },
  /** When the hearth is empty, or nearly. The first time he finds that he could. */
  handInFire: { title: "Ateş azaldı", text: "Vakit geç, ötekiler yatmaya çıktı. Ateş azalmış. Sabah biri yola çıkacakken bu kadarı sana az geliyor. Ateşin karşısında uzun süre oturuyorsun. Sonra elin ateşe giriyor. Buna sen karar vermiyorsun. Ilık suya girer gibi bileğine kadar giriyor, yanmıyor.\n\nAvucunda bir şey var. Bir kor, bütün bir kor, sanki istemeni bekliyormuş. Çizmenin içinde bacağının kara yeri çekmeye başlamış, yukarı çıkıp bakmak istiyormuş gibi. Havanın nasıl olacağını bilir gibi biliyorsun: bunu çıkarırsan yarın akşam yerinden kalkamayacaksın.", c: [
    ["Çıkar", "Sen onu külün arasına bırakana kadar avucunda kapkara duruyor. Sonra tutuşuyor. Bacağındaki kara bir parmak yukarı çıkmış. Ertesi akşam sandalyenden kalkmıyorsun. Kirel kara tahtayı, oturduğun yerden görebileceğin gibi çeviriyor."],
    ["Bırak, orada kalsın", "Elini boş çıkarıyorsun. Bacak sakinleşiyor. Sabah ellerinde ne varsa onunla yola çıkıyorlar. Sen de onları uğurlamak için kendi ayaklarınla kapıdasın."]] },
  atHome: { title: "Evden çıkmayan biri", text: "\"Sana bir şey göstereceğim,\" diyor Braneth ve mutfağın kapısını kapatıyor. {hero'in} elini tutuyor. Tırnaklarının dibi kara. \"Höyüklerden dönenlerin eli böyle olur, onu anlarım. Yıkarım, söylenirim, geçer.\" Eli çeviriyor. \"Ama {hero} bu ay evden hiç çıkmadı. Bu nereden geldi?\"\n\n{hero}, burasının iyi bir ev olduğunu söylüyor, sıcak olduğunu. Kim uyuyamasa Aeris'in gelip yanına oturduğunu, günün en güzel saatinin de bu olduğunu. Meyhanede Aeris bir şeye gülüyor. Braneth önce kapıya, sonra yere bakıyor.", c: [
    ["\"Sen çıkar, sonra bakarız.\"", "Braneth karanlığı çıkarıyor. Sonra un çuvallarının arkasındaki duvara küçük bir tarih yazıyor. Bir hafta sonra altında bir tarih daha var, yanında başka bir ad."],
    ["\"Eski ev. Duvarlara sinmiştir.\"", "\"Evet,\" diyor Braneth, fazla çabuk. \"Evet. Duvarlara.\" {hero} ikinize de teşekkür edip sıcağa dönüyor."]] },
  aerisSong: { title: "Bulamadığı kıta", text: "Biri türküyü istiyor. Sen olmaz diyorsun, Aeris neden olmasın diyor, lavtayı indiriyor. Bu türküyü evde hiç söylememişti. Güzel söylüyor. Türküde köprü var, dördünüz varsınız, bir de kılıç işlemeyen canavar. Herkes masalara vurarak tempo tutuyor.\n\nSonra duruyor. Eli bir iki ölçü daha kendi kendine çalıyor. \"Bir kıta daha var,\" diyor. \"Var, değil mi? Şeyle ilgiliydi...\" Bir notayı deniyor, sonra yanındakini. Ateşin başında biri tam oraya uyacak bir şey mırıldanıyor. Herkes dönüp bakınca anlaşılıyor ki mırıldanan, mırıldandığının farkında bile değilmiş. \"Bu sabah aklımdaydı,\" diyor Aeris.", c: [
    ["Alkışla, herkes alkışlayana kadar", "Eğilip selam veriyor. Yüzü bembeyaz. Gece uyanıyorsun, yatağın kenarında sırtı sana dönük oturuyor, o notayı deniyor."],
    ["Lavtayı elinden al, elini tut", "Eli sıcak. Bu, ancak sonradan aklına takılıyor. Dışarıda ayaz var, Aeris kuyudan eldivensiz geldi, ama eli her zamanki kadar sıcak. Ne eksik ne fazla."]] },
  kirelGone: { title: "Kürek", text: "Aeris sofrayı kuruyor. \"Kirel gelmeyecek,\" diyor. \"Çıktı. Küreği de almış.\" Bunu, kar başladı der gibi söylüyor. \"Gece kar yağdı mı böyle yapar. Bir kere, bir şey mi gömüyorsun diye sordum. Gömülü duruyor mu diye bakıyorum, dedi.\"\n\nSenin tabağını önüne, kendininkini karşısına koyuyor. Seni güldürmek için havuçlarla bir şey yapmış, görüyorsun. Epey sonra, yemeğini bitirmiş, başka şeylerden konuşurken bir şey daha görüyorsun: Aeris'in tabağı hâlâ dolu.", c: [
    ["\"Yemiyorsun.\"", "\"Mutfakta atıştırdım,\" diyor Aeris. Onu en son ne zaman yemek yerken gördüğünü düşünüyorsun. Zor bir soru değil. Yalnız, cevabı yok gibi."],
    ["Yola bak", "Tarladan ormana giden tek sıra iz var. Dikkatli bir adamın izleri. Yirmi adımda bir durmuş, arkasına dönüp peşinde biri var mı diye bakmış."]] },
  whoFollows: { title: "Peşinden giden", text: "Kar yağmış, dinmiş. Gün ağarırken avludasın. Tarladan Diken Ormanı'na doğru iki sıra iz uzanıyor. Biri Kirel'in: gitmiş ve dönmüş. Öbürü onunkinin yanında, birkaç adım geriden gidiyor ve geri dönmüyor. Bir ayak sağlam basmış, öbürü sürüklenmiş.\n\nBütün gece yataktaydın. Aeris öyle diyor. Yalağın kenarına oturup çizmeni çıkarıyorsun. Çorabın ıslak. İçinde çam iğneleri var. Bacağın sıcak. Elini kararmış yere bastırınca içeride bir şeyin attığını duyuyorsun, ama yüreğinin vuruşuyla aynı anda değil.", c: [
    ["İki izi de takip et", "İzler ağaçların altında, karı dalla süpürülmüş bir yere giriyor. Orada görünürde bir şey yok. Uzun süre öylece duruyorsun. Eve döndüğünde Kirel çizmelerine bakıyor, bir şey demiyor."],
    ["Kendi izlerini süpür", "İzlerini bir dalla, geri geri yürüyerek süpürüyorsun. Eve varmak üzereyken bir şeyi fark ediyorsun: bunun nasıl yapıldığını biliyorsun. Daha önce de yapmışsın."]] },

  // ---- What the months bring, afterwards ----
  shamanFire: { title: "Neyden kaçıyordu", text: "Gruk'thak Vadi'den iki yüz kişiyle inmiş, bataklığa ancak otuzu varabilmiş. Kalanlar dövüşte ölmemiş. Seninkilerin anlattığına göre duvarını yanlış tarafa örmüş. Kazıklı, sağlam bir duvarmış, ama kuzeye bakıyormuş, soyduğu çiftliklerin hepsine sırtı dönük. Çamurun içinde sırtüstü yatarken, \"Duvar size karşı değil,\" demiş. \"Size karşı mı sandınız? O ölmüştü! Öldü diye türküsünü söylediler!\" Sonra seninkilerin omuzlarının üstünden bir şeye bakmış. Orada hiçbir şey yokmuş. Can verirken hâlâ oraya bakıyormuş.", c: [
    ["Kampını yak, duvarı bırak", "Duvarı yıkmak uzun sürerdi. Yıkmak isteyen de yok, nedenini de pek söylemek istemiyorlar."],
    ["Hazinesini al", "Çoğu kaşık. Takım takım çiftlik kaşıkları, üstlerinde adlar yazılı. Birini bile satmamış. Misafir bekler gibi dizmiş."]] },
  ledgerBook: { title: "Kararanların fiyatı", text: "Kızıl Defter denen kadın, defterini bileğine zincirli taşır, onunla övünürdü. Sen borç defteri sanmıştın. İlk yarısı borç. İkinci yarısında her satırda bir ad, bir yaş, bir de kelime: el. Dirsek. Omuz. Göz. İçinde karanlık olanları satın alıyormuş, ne kadar ilerlemişse o kadar çok ödüyormuş. Dörder dörder, perdesi kapalı arabalarla gönderiyormuş.\n\nBirine satıyormuş. Alıcı sütununda ad yok, hep aynı küçük çizim var: bir liste, tepesinde de bir taç.", c: [
    ["Adları Kral Yolu'nda oku", "Akşama doğru yol fenerli insanlarla doluyor, boş sandığın çiftliklerden gelmişler. Elleri yenlerinin içinde, pencerenin altında duruyorlar. Tek istedikleri, kendi yakınlarının adının da okunup okunmadığını duymak."],
    ["Onun alacaklarını topla", "Borçlulardan epey para çıkıyor. Oswald'a çizimi soruyorsun, sık rastlanan bir çizim olduğunu söylüyor. Pastasını yarım bırakıyor."]] },
  kingsCrown: { title: "Kimse uyuyamıyor", text: "Tepenin altındaki salon ölülerle dolu. Her biri kendi mezarının üstünde, elleri kucağında oturuyor: askerler, ebeler, köpekli bir adam. Hiçbiri seninkilere zarar vermemiş. Tek istedikleri saatin kaç olduğunu öğrenmekmiş.\n\nTacı düşünce kral gayet yumuşak bir sesle, \"Demek sizdiniz,\" demiş. \"Ölürken neyden korktuysak, onu bizim için tutan biri vardı. Korkumuzu ıslak bir palto gibi kapıda ona bırakır, uyurduk. Dört kış önce bir uyandım, korkularımın hepsi yine üstümde. Hepimiz öyle uyandık.\" Elini başına götürmüş, başı ağırmış gibi. \"Öldürmeden önce ne işe yaradığını sormalıydınız,\" demiş kral.", c: [
    ["Gün ışıyana kadar yanlarında otur", "Birer birer başlarını kollarının üstüne koyuyorlar. Braneth bunun uyku olmadığını söylüyor. Ama en azından rüzgâr almıyorlar."],
    ["Kralın işine yaramayanı al", "Güzel iş, çok da eski. Seninkiler sıraların arasından geçirip çıkarıyor. Ölülerden birkaçı, zahmet olmazsa kapıyı kapatmalarını istiyor."]] },
  theGrave: { title: "Tek kelime", text: "\"Hadi gel,\" diyor Kirel. \"Oraya zaten gittin. Hatırlamıyorsun, o kadar.\" Yer uzak değil. Büyük bir çam var, karı dalla süpürülmüş bir yer, bir de taş. Taşın yazısını biri keskiyle değil, bıçakla kazımış.\n\nAERIS.\n\n\"O gece peşimizden gelmiş,\" diyor. \"İki gün yürümüş. İçeride, karanlıkta, yerde yatıyordu. Kılıcını almaya döndüğümde buldum. Tek bir kesik vardı. Kesikten anlarım ben.\" Sağlam eliyle kötü kolunu tutuyor. \"Gömdüm onu. Sonra sana söylemek için yola indim, bir baktım orada duruyor, üstünde mavi elbisesi, koluna girmiş seni ayakta tutuyor.\" Kar başlıyor. \"Dört yıldır bunu söylemeye çalışıyorum,\" diyor Kirel. \"Hep 'bunu sensiz yapamam' dedim. Ne demek istediğimi anladığını sanıyordum.\"", c: [
    ["\"O zaman evimdeki kim?\"", "\"Çoraplarımı yamıyor,\" diyor Kirel. \"Kolumu soruyor. Bir kötülüğünü görmedim.\" Taşa bakıyor. \"Ama ona bir kere bile sırtımı dönmedim,\" diyor."],
    ["Diz çök", "Dizlerin, yerdeki iki çukura tam oturuyor. Çukurlar eski, içleri çam iğnesiyle dolmuş. Ortalık çok sessiz. Kendi sesini hatırlıyorsun, ne kadar yüksek çıktığını."],
    ["\"O kesiği kim attı?\"", "Cevap vermesi fazla uzun sürüyor. \"O şey,\" diyor Kirel. \"Karanlıktaki şey. Herkese öyle söylüyorum.\" Sonra küreği alıyor, yüzünü görmeyesin diye eve kadar önünden yürüyor."]] },

  // ---- Two: the flame ----
  atTheDoor: { title: "Kendi kapında", text: "Aeris yatmamış, seni beklemiş. Bir lamba yanıyor. Üstünde mavi elbisesi var, yemeğin de bir tabağın altında bekliyor. \"Sırılsıklam olmuşsun,\" diyor Aeris. Diz çöküp çizmenin bağını çözüyor; bacağın yüzünden bunu dört yıldır her gece yapıyor. Saçında bir tel beyaz var. Saçının ağarabileceğini bilmiyordun.\n\n\"Ormandan döndüğünden beri yüzün bir tuhaf,\" diyor. \"Kirel sana ne dedi?\" Ormanda üstünde onun adı yazan bir taş duruyor. O ise başını kaldırmış, sana bakıyor. Bu, Aeris. Tepeden tırnağa Aeris.", c: [
    ["Anlat", "Her şeyi anlatıyorsun. Aeris bağı parmaklarının arasında, öylece kalakalıyor. Bir süre sonra, sanki biri bir şey ikram etmiş gibi, \"Yok,\" diyor. \"Üşüyordum. Çok üşüdüğümü hatırlıyorum, sonra sen adımı söyledin.\" Sabah sofraya ekmek koymuş, dilimleri dümdüz kesmiş. \"Bilmek istiyorum,\" diyor. \"Ne çıkarsa çıksın. Ben yanında olmadan öğrenmeyeceksin.\""],
    ["\"Hiç. Kar yağıyor işte.\"", "\"Gel yat öyleyse,\" diyor Aeris. Uzanıp nefesini dinliyorsun. Sen dinlerken nefes alıyor. Bunu nereden bildiğini bilmiyorsun."]] },
  oneTable: { title: "Kim neyi sakladı", text: "Kirel onlara mezarı gördüğünü söylemiş. Hepsi aynı masaya oturmuş, kapı kapalı, Aeris kuyuda. Kimse bardakları doldurmamış.\n\n\"O sabah yolda elini tuttum,\" diyor Braneth. \"Hep nabza bakarım. Alışkanlık.\" Başparmağına bakıyor. \"Soğuktandır dedim kendi kendime.\" O gece atları Mavren tutuyordu. \"İçeri girerken beşinizi saydım,\" diyor Mavren. \"Çıkarken de beş kişi saydım. Oysa biriniz hâlâ içerideydi. O hesap hiç tutmadı. Kılıcını da ben sildim, hep ben silerdim. Hani o şeylerden kan akmazdı? Sen öyle demiştin.\"\n\n\"Mavren,\" diyor Kirel.\n\nSolira'nın gözleri kapalı. \"El sürmeden, tek bir kelimeyle yapılan bir büyü vardır,\" diyor. \"Bunu bugüne kadar hiçbir insanın yapamadığını okumuştum. Aeris'in üstünde izini gördüm, camdaki kırağı gibi. Sonra eve gidip bunu unutmaya çalıştım.\" Artık kapıya bakmıyorlar. Sana bakıyorlar.", c: [
    ["Eski sancağı masaya koy", "Sancak Braneth'in çantasında, sargıların altındaymış. Üstünde dört el, bir de meşale var. Kimse iyi fikir demiyor. Kururken herkes bir ucundan tutuyor. Aeris suyla içeri girince ona da yer açıyorlar."],
    ["\"Ona ne dedim?\"", "\"Sözleri duymadık,\" diyor Kirel. \"Biz dışarıdaydık. Bütün lambalar söndü, ağaçlardaki bütün karlar döküldü.\" Arkanda ocaktan iki kor sıçrayıp döşemeye düşüyor. Tahtayı yakmıyorlar."]] },
  thirteenthLamp: { title: "Yağ isteyen lamba", text: "Aziz Orrin'in mahzeninde on üç lamba var, her ay ve o ayın tanrısı için bir tane. Yanlarına tarikattan başkası inemez. On ikisine hiç yağ konmamış, kendiliklerinden yanıyorlar. Yaşlı bir keşiş ağzını yeniyle kapatmış, sıra boyunca yürüyüp sana lambaları gösteriyor. On üçüncü lamba da ötekiler gibi, yalnız isten kararmış. Altında yağ küpleri, bir de nöbetçinin hasırı var. Öteki on iki lamba kısık yanıyor, alevleri hep aynı yana yatmış. Sıranın sonuna varıp dönünce bakıyorsun, bu sefer öbür yana yatmışlar.\n\n\"Dört kış oldu,\" diyor. \"Bir gece söndü, kimse görmeden kendimiz yaktık. Halka, dualarınız duyuluyor dedik. Öteki on iki ayda gerçekten duyuluyor.\" Fenerci işe yağla başlamış. Sonra biri ona, içinde karanlık olanların daha uzun yandığını söylemiş.", c: [
    ["Bir şey söyleme. Korlarından birini ver", "Kor, yağsız kâsede bembeyaz alevleniyor. Yaşlı adam taşın üstüne diz çöküyor. Gözlerinin ışıktan yaşardığını söylüyor. Dört yıldır bu ışığı görmemiş."],
    ["İnsanlara anlat", "Akşama kadar bütün Harl duyuyor. Kimi inanmıyor. Kalanlar eve gidip kendi mumlarının başında sabahlıyor, kime dua ettiklerini de söylemiyor."]] },
  shortDays: { title: "Avludaki çubuk", text: "Solira karın içine bir çubuk dikmiş, yanına da geldiğinden beri her öğle için bir taş dizmiş. Taşların bir yay çizmesi gerektiğini söylüyor. Bunu ilk çizen kişiye de kendisi öğretmiş. \"Şuna bak.\" Taşlar uzaklaşıyor, sonra dönüyor, ama gitmeleri gereken yere kadar gitmiyor. \"Yanlış sayıyorum sandım,\" diyor Solira. \"Bazen yanlış sayarım. Sonra ormandaki en yaşlı ağaca sordum. Son dört halkası incecik, her biri bir öncekinden ince.\"", c: [
    ["\"Ne kadar kaldı?\"", "\"Öğlenin büsbütün bitmesine mi?\" Parmaklarıyla saymaya başlıyor, sonra duruyor, iki yumruğunu kaldırıyor. \"Yılla birlikte bitiyor,\" diyor. \"Bu yılla.\" Birinin dinlediğini görünce çubuğu alıyor, ona okuma yazma bilip bilmediğini soruyor."],
    ["Akademi'ye yaz", "Aynı gün cevap geliyor, içinde para da var. Başka kimsenin çubuğu yoktur diye umuyorlarmış."]] },
  dayCount: { title: "Neyi saymış", text: "Geçidin tepesinde tek dar pencereli bir kule var. Arkasında sokak boyu uzanan, baştan başa çentik atılmış bir duvar. Akademi, Gün Sayan'ı öğleyi ölçsün diye buraya yollamış. Dört yıl tek başına ölçmüş. Bir yerden sonra da iş bir an önce bitsin diye günleri kendisi kısaltmaya başlamış.\n\nSon kâğıdını aklı başında biri yazmış. \"On üç ışık var. Bu dua değil, hesap. Biri söndürüldü. Hangi gece olduğunu, saati çeyreğine kadar söyleyebilirim. Kalanlar, on üç direk üstüne kurulmuş bir damı taşıyor. Bunu yapan, ne yaptığını bilmiyordu. Keşke ondan nefret edebilseydim.\" Altında bir tarih var. O tarihi biliyorsun. Duvarda ise o tarihten dokuz gün öncesinin çentiği eksik. Boşluğun yanına şunu yazmış: neredeydi?", c: [
    ["Kâğıdı Akademi'ye ver", "Teşekkür ediyorlar. Kâğıdı, aynı şeyi söyleyen on bir kâğıdın durduğu çekmeceye koyuyorlar. İyi para veriyorlar, çekmeceden kimseye söz etmemeni de rica ediyorlar."],
    ["Kendi insanlarına oku", "Uzun bir sessizlik oluyor. Sonra biri herkesin aklındaki soruyu soruyor: göğü o ışık tutuyorduysa, neydi o?"]] },
  oswaldPaper: { title: "Oswald ayık", text: "Oswald yürüyerek gelmiş. İmzalanacak bir şey getirmemiş, pasta da istemiyor. \"On dokuz yıldır sıralamayı ben tutuyorum,\" diyor. \"Ne işe yaradığı sorulmaz. Arşive sandalye aramaya indim, ilk listeyi buldum.\"\n\nListeyi masaya koyuyor. Kâğıda değil deriye yazılmış, Taht'tan bile eski. Onun listesinde Liyakat Sırası yazan yerde bunda şöyle yazıyor: Bir alev boş kaldığında en yukarıda duran. \"Bu, en iyiler kim diye tutulmuş bir liste değil,\" diyor Oswald. \"Sırada kim var, onun listesi.\" Yüzünü siliyor. \"Yukarıdakiler bunun ne demek olduğunu unutmuş. Bacağınızdaki karanın nereye kadar çıktığını sormayı ise unutmamışlar. Bu gece cevap yazmam gerekiyor.\"", c: [
    ["\"Ne görüyorsan onu yaz.\"", "Gerektiği kadar uzun bakıyor, yazıyor, mürekkebi kurutuyor. Taht böyle raporlara para verir. Deriyi sana bırakıyor, parayı da o gitmeden bulmayasın diye tabağının altına koyuyor."],
    ["Loncanın adını listeden çiz", "Onun kalemiyle üstünü çiziyorsun. Mürekkebin kurumasını seyrediyor. \"Bu iş böyle olmuyor,\" diyor Oswald. \"Ama birinin bunu yaptığını gördüğüme çok sevindim.\" Bacak sorusuna da, evde yoktunuz diye yazıyor."]] },
  candidate: { title: "Taht'ın yetiştirdiği", text: "Aday'ın zırhının içinden on dokuz yaşında biri çıkmış. Seninkiler miğferini çıkarınca bıyığı yeni terlemiş bir yüz görmüş, saç dibine kadar kara. Taht onu altı yaşında satın almış. Eline kılıç vermişler, her sabah sütüne biraz karanlık katıp nasıl dayandığına bakmışlar. Başta kırk çocukmuşlar. Kirel sağlam elinin parmaklarıyla hesaplıyor. \"Demek alev boşalmadan dokuz yıl önce başlamışlar,\" diyor.\n\n\"Ben yılın aylarından biri olacaktım,\" diyor çocuk. Terbiyeli. Bugüne kadar not tutmayan kimseyle konuşmamış. \"Ondan sonra hiçbir şeyden korkmayacaksın, dediler.\" Sana bakıyor, sonra bacağına. Yüzündeki bütün kaygı siliniyor. Nedenini söylemiyor.", c: [
    ["Onu eve al", "Adının Orrin olduğunu söylüyor. Kırk çocukmuşlar, hepsinin adı Orrin'miş. Sofrada yemek yemeyi bilmiyor, Aeris gösteriyor. Senin yanın hep böyle sıcak mı, diye soruyor."],
    ["Taht'a bir haberle geri yolla", "Götürdüğü haber için sana para veriyorlar. Haberde listeyi gördüğün yazıyor. Çocuğun senin bacağına nasıl baktığı yazmıyor, sen de bunu kimseye söylemiyorsun."]] },
  supperForTwo: { title: "İki kişilik sofra", text: "Kimi dışarıda, kimi uyuyor. Uzun masanın ucunda yalnız ikiniz varsınız, bir de lamba. Senin tabağın boş. Onunki dolu, dumanı çoktan kesilmiş.\n\n\"Her gece tabağıma bakıyorsun,\" diyor Aeris. \"Başka şeylerden konuşurken bile gözün onda.\" Tabağı kenarından tutup çeviriyor. \"Unutuyorum işte. Beğenmediğimden değil. Ben yaptım.\" Kaşığı alıp bekliyor, birinin haydi demesi gerekiyormuş gibi.", c: [
    ["Yemesini iste", "Gözlerini senden ayırmadan hepsini yiyor, son havuca kadar, sonra tuzu az olmuş diyor. Sevinçten bağıracak gibisin. Gece uyanıyorsun. Kuyunun başında biri var, başka ses duyulmasın diye kovayı indirip çekiyor, indirip çekiyor. Sabah Aeris sana iyi uyudun mu diye soruyor."],
    ["Tabağını önüne çek, sen ye", "Soğumuş, ama çok güzel. \"Oldu,\" diyor Aeris. \"Şimdi ödeştik.\" O günden sonra her akşam sofraya iki tabak koyuyor, biri yalnız göstermelik. Masadakiler fark etmiyor. Kirel fark ediyor."]] },
  legGrows: { title: "Dizden yukarı", text: "\"Bir bakayım,\" diyor Braneth. Bunu ilk defa kendisi istiyor. Bir lamba, bir de testere getirmiş; testereyi arkasında saklıyor. Karanlık dört yıl boyunca dizine kadardı. Şimdi dizini epey geçmiş. Avucunu karanın üstüne koyuyor, çekiyor, avucuna bakıyor.\n\n\"Ben insanların etinden karanlık kestim,\" diyor. \"Islak olur, kokar. İnsanın içinde kimse kalmayınca öyle olur. Bu öyle değil.\" Duvarı dinler gibi kulağını bacağına dayıyor. \"Bu kuru. Temiz. Güneşte kalmış taş gibi sıcak.\" Takkesini çıkarıyor. Öğle'nin rahibi o. \"Takkemi neden çıkardım, bilmiyorum,\" diyor Braneth.", c: [
    ["\"Testereyi kaldır.\"", "İrkiliyor. Testereyi tuttuğunu unutmuş. O gece ateş öyle yükseliyor ki sıraları geri çekiyorlar. Bacağın ise hiç ağrımıyor. Bu daha kötü."],
    ["\"İstiyorsan dua et.\"", "Diz çöküp gözlerini kapatarak dua ediyor. O gece evdeki herkes sabaha kadar deliksiz uyuyor. Kahvaltıda, \"Cevap geldi,\" diyor. Cevap veren ses seninkiymiş."]] },
  oneWord: { title: "Dökülen biranın üstünde", text: "Solira'ya göre Bir Önceki, daha yollar yapılmadan önce de Vadi'nin dibindeymiş. Bir zamanlar alevlerden birini o tutmuş. Yorulmuş, alevi yere bırakmış, başkası almış. Ondan geriye yalnız elinde bir şey tutan birinin biçimi kalmış.\n\nSeninkiler onu durdurmuş. O da hiçbirine bakmadan sana bakmış, bir kelime söylemiş ve iki dizinin üstüne çökmüş. Solira o kelimeyi biliyormuş. Altı yüz yıldır duymamış. \"Bu yalnız diz çökünce söylenir,\" diyor Solira. Dökülen biraya parmağıyla aynı kelimeyi tekrar tekrar yazıyor. \"Birbirine yapışmış iki küçük kelime. Biri alev. Öbürü, onu taşımak zorunda olan.\" Yazmayı bırakıyor. \"Siz adınızı bir meyhane türküsünden aldınız,\" diyor. \"O türküyü kimin yazdığını hiç soran oldu mu?\"", c: [
    ["Masayı sil", "Yazı tahtaya işlemiş. Rendeletiyorsun. Yıllar sonra bile elini süren onu hissedecek. Tabii önünde yıllar varsa."],
    ["\"Alevi tutan ölürse ne olur?\"", "\"Bunu bilirdim,\" diyor Solira. Yüzünü ellerine gömüyor. \"Galiba eskiden tam da bunu bilirdim.\""]] },
  lucanDrinks: { title: "Kızılkurt'un en iyi yılı", text: "Kızılkurt bir aydır girdiği her işi kazanıyor. Lucan bunu sana kendisi anlatmaya gelmiş, gece vakti, kalkansız. Her zamanki kadar yakışıklı. Ellerinde eldiven var, yemek yerken bile çıkarmıyor.\n\nSen eldivenlere yeterince bakınca, \"Şişeyle satıyorlar,\" diyor. Masaya, aranıza bir şişe koyuyor. \"Kapkara. Tadı, en son neden utandıysan onun tadı. Bir arabayı havaya kaldırdım.\" Mantarını açmadan şişeyi ona geri itiyorsun. Gülüyor, gülmesi biraz fazla uzun sürüyor. \"İyiydim ben. İyi olduğumu biliyorsun, değil mi? O kadar çalışmıştım.\" Sana değil, ateşe bakıyor; kollarındaki bütün tüyler ateşe doğru dikilmiş. \"Burada ne var da,\" diyor Lucan, \"benimkinden bu kadar iyi?\"", c: [
    ["\"Bu gece kal. Braneth ellerine baksın.\"", "Düşünüyor. Gerçekten düşündüğünü görüyorsun. \"Gelip senin üçüncü savaşçın mı olayım?\" diyor Lucan. Çorbanın parasını bırakıp gidiyor."],
    ["\"Öğrenmeden önce çık git.\"", "\"İşte,\" diyor Lucan usulca. \"Türküdeki işte bu.\" Eldivenlerinin dikişleri patlamış. Nedense pencereden çıkıyor. Epey yüksek, ama topallamıyor."]] },
  whatYouKilled: { title: "Neyi öldürdün", text: "\"Öldürdüğünüz on üçüncüydü,\" diyor Solira. \"İnsanlar uyuyabilsin diye onların korkularını tutardı. Sonunda taşıyamaz oldu, kalkıp yürüdü; vardığı her kapıda insanlar onun ne taşıdığını gördü. Artık korkuları tutan yok, korku da gidip insanların içine yerleşiyor. Karanlık dediğiniz bu.\" Bacağına bakıyor. \"Ama alev sönmez. Kim söndürdüyse ona geçer. Aeris kardan içeri girdiğinde alev bir saattir sendeydi. Sen kalk deyince Aeris bu yüzden kalktı.\"\n\nKimse devam et demiyor. \"Bizimkilerin hepsi dışarıdayken seni duydu,\" diyor Braneth, çok alçak sesle. \"Bütün yıl.\" Kirel masaya serdiklerinizi torbaya geri koymaya başlamış, evde hasta varmış gibi, sessiz sessiz.", c: [
    ["Bir şey söyleme. Ellerini ateşe uzat", "Ateşin tamamı, çağrılmayı bekliyormuş gibi ocaktan taşıp sana eğiliyor. Kollarına tırmanıyor, ama yakmıyor. Kirel adını söylüyor. Dört kere söylemesi gerekiyor."],
    ["\"Ben bacağı sakat bir kiralık kılıcım.\"", "\"Evet,\" diyor Kirel. \"O da sensin.\" Sandalyesini seninkine değene kadar çekiyor. Sonra Braneth de çekiyor. Soba başında oturan insanlara benziyorlar."],
    ["\"Bir süredir biliyorum.\"", "Epey bir süre kimse konuşmuyor. \"Yine de kahvaltıya indin,\" diyor Kirel. \"Her gün. Bana şalgamları sordun.\" Ağlıyor, ağladığına da çok kızıyor."]] },
  lucanKneels: { title: "İkinci", text: "Lucan yolun kenarında, karda diz çökmüş. Ağzından duman gibi kara bir şey çıkıyor. Kılıcını düşürmüş. Boyalı kalkanı altında, yüzüstü. Seninkiler durmuş, sana bakıyor.\n\n\"Bundan korkmaktan o kadar yoruldum ki,\" diyor Lucan. \"İkinci olmaktan. Hepsi bu, biliyor musun? Karanlığın içine bir baktım. Daha büyük bir şey çıkar sanıyordum.\" Eskiden seyirci önünde kalktığı gibi kalkmaya çalışıyor, olmuyor. \"Eh,\" diyor. \"En güçlü sensin. Âdet neyse onu yap artık.\"", c: [
    ["Elini uzat", "Uzattığın elin ne için olduğunu anlaması biraz sürüyor. Karanlığın onun kolundan seninkine geçtiğini hissediyorsun, içinde ona yer var. Bıraktığında avucu çocuk avucu gibi pespembe. \"Gelirim,\" diyor Lucan. \"Ne olacaksa olsun. Karanlık bastığında gelirim. Beni nereye koyarsan orada dururum.\""],
    ["Orada bırak, adını tahtadan sil", "Heybelerinden epey para çıkıyor. Dönemeçten dönüp baktığında kalkanı çevirmiş, yeniyle kurt resmini silmeye çalışıyor."]] },

  // ---- Three: the going out ----
  starsOut: { title: "İlk yıldız", text: "Herkes avluda, başlar yukarıda. İlk ayın bir yıldızı vardır. Bu memlekette her evin kapısının üstünde durur; çocuklara onu bulmayı öğretirler, çünkü onu bulabilen kaybolmaz. Gözünün önünde önce sararıyor, sonra kızarıyor, sonra inceliyor, sonra yeri boş kalıyor.\n\nÇok uzakta bir köpek havlamaya başlıyor, ardından bütün köpekler. \"Biri gitti,\" diyor Kirel. Boğazını temizliyor. \"Bak, düşündüm de. Yukarısı için bir şey yapamayız. Ama Vadi'den Harl'a kadar on iki tepe var. Her birinde bir ateş yansa, insanlar neyin nerede olduğunu görür. Yürüyecekleri bir yer olur.\" Biraz mahcup. \"Gelen her neyse, önce o ateşleri geçmek zorunda kalır,\" diyor.", c: [
    ["\"Taş ocağının yanındakinden başla.\"", "Herkes elinde ne varsa getiriyor: bir kapı, bir beşik, yarım bir araba. Mavren ömründe ilk defa elini kendi cebine atıyor, elini çıkardığında içinde para var."],
    ["İçeri gir, seninkileri say", "Arkandan birer birer giriyorlar, kimse yatmaya gitmiyor. Biri, hangi ateşin başında kim bekleyecek diye liste tutmaya başlamış. Liste daha şimdiden on iki kişiyi geçmiş."]] },
  kirelsPeople: { title: "Hâlâ cevap veren var", text: "Tezgâhın ucunda bir kadın oturuyor, içeri girdiğini gören olmamış. Yanında bir sepet yumurta var. Kirel önce sepete, sonra uzun uzun sana bakıyor. \"Hâlâ tanıdığım birileri varmış,\" diyor. \"Hiçbiri kalmamıştır diye umuyordum.\"\n\n\"Senin için başka bir loncayı gözetleyebilirler,\" diyor. \"Ya da orada bir işin ters gitmesini sağlarlar.\" Sonra koynundan dört yıllık bir kâğıt çıkarıyor, altında çiftliğin çarpı işareti var. \"Bir inek on bir altın eder,\" diyor Kirel. \"Mavren bize doksan verildiğini söylüyor. Üstünü kimin tamamladığını bulsun istedim.\" Kadın tek kelime etmiyor. Kimin nerede oturduğuna bakıyor.", c: [
    ["\"Para alıyorlar mı?\"", "\"Her zaman,\" diyor Kirel. \"Onları dosttan böyle ayırırsın.\""],
    ["Kadına bir sandalye bul", "İki kapıyı birden gören sandalyeyi seçiyor. Öbürüne Kirel oturuyor. Bir kere bile birbirlerine bakmıyorlar. Kadın gidince Kirel onun yaşlandığını söylüyor. Buna üzüleceğini hiç sanmazmış."]] },
  household: { title: "Çiftliktekiler", text: "Günün son ışığında yoldan geliyorlar, üstlerinde yalnız gömlek, elleri boş. Birgit'i tanıyorsun, çorbayı o yapmıştı. İhtiyar Bertram'ı baltasından tanıyorsun. Lambaları yakan Tobias'ı tanıyorsun; on yaşındaydı, hâlâ on yaşında. Bir gece mutfaklarında uyuyup sabah bir şeyi öldürmeye gidesin diye ineklerini satmışlardı. Işığının bittiği yerde duruyorlar. Yüzleri kapına dönük, hepsi mırıldanıyor.\n\n\"{you},\" diyor Tobias, çok yumuşak bir sesle. \"Nasıl geçtiğini bize hiç anlatmadın.\"", c: [
    ["Onlarla eşikten konuş", "Sürgüyü kendi elinle indiriyorsun. \"Kötü geçti, Tobias,\" diyorsun. Başını sallıyor. Öyle olacağını düşünmüş. \"Öteki de hiç dönmedi,\" diyor Tobias. \"Hani bize adlarınızı söyleyen. Bir kere bile oturmadı. O gidene kadar da hava hiç kararmadı.\" Sonra seninkiler yanından geçip avluya çıkıyor, sen kapıyı kapatıyorsun."],
    ["Seninkilere bunların kim olduğunu söyle", "Açıkça söylüyorsun: bunu biz yaptık. Duyması ağır bir şey, ama kimse gözünü kaçırmıyor. Dışarı çıkıyorlar, kapıyı arkalarından kapatıyorsun. Kapının öbür yanında Tobias kendi kendine konuşuyor. \"Öteki de hiç dönmedi,\" diyor. \"Hani bize onların adlarını söyleyen. Bir kere bile oturmadı. O gidene kadar da hava hiç kararmadı.\""]] },
  fourFacesAfter: { title: "Bu oyunu artık biliyorsun", text: "Dört şekil, askıdan kayan paltolar gibi katlanıp yere yığılıyor. Geriye yalnız ıslaklık kalıyor. En son senin yüzünü takan düşüyor. Kirel kendi yüzünü takanın başında duruyor. Onun koluna bakıyor. Kolu sağlammış.\n\n\"İlk seferinde,\" diyor, \"olmaktan korktuğumuz şeyin kılığındaydılar. Bunu çok düşündüm. Benimki çekip giden bir adamdı.\" Boş paltoyu ayağıyla çeviriyor. \"Bu sefer gitmekten hiç söz etmedi. 'Ona çok geç söyledin,' dedi.\" Sana bakıyor. \"Seninki ne dedi?\"\n\nSeninki \"kalk\" demişti. Çok alçak sesle söylemişti. Alıştırma yapıyordu.", c: [
    ["Söyle", "Bunu senden iyi karşılıyor. \"Demek senin kılığında gelecek,\" diyor Kirel. \"İyi. Nasıl dövüştüğünü bilirim. Sol tarafını açık bırakırsın.\""],
    ["\"Yeni bir şey söylemedi.\"", "\"Çok kötü yalan söylüyorsun,\" diyor Kirel. \"Hep öyleydin. En iyi yanın buydu.\" Senin yüzünü takanın düştüğü yerde, karda iki kor var. Korlar da senin. Alıyorsun."]] },
  greatTable: { title: "Tek masa", text: "Hepsi gelmiş, çünkü kimse gidecek başka yer bulamamış. Taht'ın mareşali sandalyesini de getirmiş. Aziz Orrin'in başrahibi uykusuz. Akademi yüz yaşlarında bir kadın yollamış. Loncalar sıralamadaki yerlerine göre duvar dibine dizilmiş; Aeris çorbanın olduğu yere oturun diyene kadar da ayakta duruyorlar.\n\nBeş yıldız söndü. Dört yıl önce sizi kim çağırdı diye bir saat bağrışıyorlar. Herkes ötekilerden biri çağırdı sanmış. \"Kırk çocuk hep vardı,\" diyor mareşal. \"Defterlerde yazar. Ne için diye soran olmamış.\" Sonra başrahip, pek de yükseltmediği bir sesle, inip baktığını söylüyor: on iki lambanın on ikisi de yanıyormuş. Kimse cevap vermiyor. Biri kalkıp perdeyi çekiyor.\n\n\"Beyler,\" diyor Oswald. Duyan yok. Oswald sıraya, sonra biraz yardımla masaya çıkıyor. \"Bende bir liste var,\" diyor Oswald. \"Buradan denize kadar bütün kapıların listesi. Çoğunun karşısı boş. Ölmeden önce o boşlukları doldurmak isterim.\"", c: [
    ["Haritayı göster, herkese bir yer ver", "Bütün gece sürüyor. Sonunda mareşal başrahibe lamba tutuyor. Herkes kendi payına düşen yeri koruyacak. Kapı senin. Kapı için tartışan çıkmıyor."],
    ["Sözü kendi insanlarına bırak", "Buna alışık değiller. Gördüklerini, neyi nasıl durdurduklarını, bunun neye mal olduğunu sırayla anlatıyorlar. Mareşal yazmaya başlıyor. Birine, bir salcının adının nasıl yazıldığını soruyor."],
    ["Lucan'a bak", "Arkada duruyor, eldivensiz. Gelip boyalı kalkanını masaya, haritanın üstüne koyuyor. \"Bir zamanlar sıralamada birinciydim,\" diyor Lucan. \"Arkamdaki duvar boş. Orada durmaktan kim utanacak?\" Hepsi imzalıyor."]] },
  lastVerse: { title: "Son kıta", text: "Koro halka olmuş kırk kişiydi, ağızları açık, sesleri tek. Her biri birinin yakınıydı. Koro dağıldı, ama mırıltı dinmedi. Akşam yemeği boyunca sofrada sizinle birlikteydi. Mırıldanan Aeris'ti.\n\nAeris kaşığı bırakıyor. \"Ha,\" diyor. \"Ezgi yukarı çıkıyormuş. Ben hep aşağı indiriyordum.\" Sonra sana bakarak, süslemeden söylüyor. Bu kıta türkünün kalanına, anahtarın kilide oturduğu gibi oturuyor.\n\nAlevi söndüren alev olur,\nne evi kalır, ne adı olur.\nKimin korkusu varsa dünyada\nyola düşer de onu bulur.\n\nKimse alkışlamıyor. \"Bu kıta seni anlatmıyor,\" diyor Aeris. \"Senden öncekini anlatıyor. Evde birini bırakıp gitmiş.\" Düşünüyor. \"Karısını bırakmıştır,\" diyor. \"Kadın çok kızmış olmalı.\"", c: [
    ["Deftere, sorunun altına yaz", "Mürekkep kurumadan odadaki herkes ezberlemiş. İçleri rahatlıyor. Bir hastalığın adını öğrenmek gibi."],
    ["\"Bir daha söyle.\"", "Söylüyor. İçinde karanlık olanlar başını kaldırıyor. Türkü sürdükçe elleri kendilerinin."]] },
  aerisAsks: { title: "Görmek istiyor", text: "\"Nerede yattığımı görmek istiyorum,\" diyor Aeris. Paltosunu giymiş. \"Sen bana söyledin, ben de bunu seninle birlikte bileceğim dedim, epeydir de cesur duruyorum. Sekiz yıldız söndü, geç olmadan görmek istiyorum. Çok kalmam.\"\n\nBen de geleyim diyorsun. Üst düğmeni ilikliyor. \"Yok,\" diyor. \"Yalnız ikimiz olsak daha iyi.\" İkimizden biri kendisi. Öbürünün kim olduğunu anlaman biraz sürüyor. \"Kızgın değilim,\" diyor Aeris. \"Korkmuş insanlar senden bir şey istedi; benim de evde oturmam gerekirdi. Sonra sen kalk dedin, ben de kalktım. Dört yıl yaşadım, {you}. Her gece bana üşüyor musun diye sordun. Saçıma ak bile düştü.\"", c: [
    ["Bırak gitsin", "Hava kararana kadar bahçe kapısında bekliyorsun. Artık öğleden sonra ikide kararıyor. Lavtayı da almış. Ağaçların orada bir kere döndü ve gemideki birine el sallar gibi bütün koluyla el salladı."],
    ["Yolunu görsün diye bir kor ver", "Kor, onu tanıyan bir kuş gibi avucuna yerleşiyor. \"Bu da benim gibi,\" diyor. \"Bak.\" Koru bileğine dayıyor; korun nerede bitip teninin nerede başladığı belli değil. Onunla ormana giriyor, ışığını uzun süre görüyorsun."]] },
  aerisFinds: { title: "Gidip görmüş", text: "Aeris mutfakta yok. Paltosu da askısında değil. Masada bir tabağın altında yemeğin duruyor, yanında yarı erimiş bir parça kar. Karın üstüne bir harf basılmış: A.\n\n\"Beni takip etmiş,\" diyor Kirel. Yüzü kireç gibi. \"Arkama bakarım. Hep bakarım. Bugün bakmadım, aklım sendeydi.\" Masaya bir şey koyuyor: Aeris'in yüzüğü. \"Taşın üstündeydi. Ona seslendim. 'O biliyor mu?' dedi. Evet, dedim. 'Ne zamandır?' dedi. Söyledim, {you}. Başka ne diyeceğimi bilemedim. 'Her gece bana üşüyor musun diye soruyordu,' dedi.\"", c: [
    ["Kapıya çık, onu çağır", "Onu kendi sesinle çağırıyorsun, öteki sesinle değil. Öteki sesle de çağırabilirdin. O zaman gelmek zorunda kalırdı. Herkes nasıl bağırırsa öyle bağırıyorsun, boğazın acıyor, gelen olmuyor."],
    ["Bıraktığı yemeği ye", "Aklına gelen, onun istediği tek şey bu. Güveç. Çok güzel olmuş. O gece evdeki herkes ellerinde karanlığı hissediyor."]] },
  bringHerHome: { title: "Onu eve getir", text: "Çamın dibine oturuyor, kucağında kar, bugünlük bu kadar yeter der gibi. \"Bana gerçek olmadığımı anlatıp durdular,\" diyor Aeris. \"İyi de anlatıyorlardı. Bütün tarihleri biliyorlardı. Peki, dedim, sana güveç yapmayı kim öğretti? Onun çizmelerinin bağını kim çözüyor, dedim.\" Üşüyebilse dişleri birbirine vururdu.\n\nÜst düğmesini ilikliyorsun.", c: [
    ["\"Kalk\" de, ama kendi sesinle", "\"Belki kalkmam,\" diyor Aeris. \"Şurada oturur kalırım. O zaman ne yaparsın?\" Sonra senin yenine yapışıyor ve epey söverek kendi kendine kalkıyor."],
    ["Yanına otur", "Sırtlarınız ağaca dayalı, sağlam bacağını hissetmez olana kadar oturuyorsunuz. Kimse akıllıca bir şey söylemiyor. Bir süre sonra Aeris mırıldanmaya başlıyor. Ezginin sonu bu sefer inmiyor, çıkıyor. Birlikte eve dönüyorsunuz."]] },
  sheWalksHome: { title: "Kendi başına", text: "Sabah Aeris basamakta duruyor, dizine kadar kara batmış, sırtında lavta. Onu kimse getirmemiş. \"O şey hâlâ orada,\" diyor. \"Yüzümü takmış, benim yattığım yerde oturuyor. Beş gecedir bana gerçek olmadığımı anlatıyor.\" Üşüyebilse dişleri birbirine vururdu. \"İyi de anlatıyor. Bütün tarihleri biliyor.\"\n\n\"Sen ne dedin?\" diyor Kirel.\n\n\"Eve dönmem lazım dedim,\" diyor Aeris, \"yoksa onun çizmelerini kim çözecek.\"", c: [
    ["Diz çök, onun bağlarını çöz", "Bağlar donup taş kesmiş, çözmek uzun sürüyor. Aeris elini başının üstüne koyup öyle bırakıyor. \"Elin acemileşmiş,\" diyor."],
    ["\"Gidip işini bitireceğiz.\"", "\"Gidin,\" diyor Aeris. \"Ama sen onu dinleme. O yalnızca gözünü kapatınca gördüğün şey.\" Sonra mutfağını ne hâle getirdiklerine bakmaya başlıyor."]] },
  herCoat: { title: "Paltosunu giymiş", text: "Aeris paltosunu askıdan indirmiş. \"Bir yıldır bu insanları doyuruyorum,\" diyor. \"Yaralarını diktim, eve girerlerken tek tek saydım. Neyin karşısına çıktıklarını ise bir kere bile görmedim.\" Ekmek bıçağını kemerine sokmuş. \"Beni de götür. Bir kere olsun. Ne diyeceğini biliyorum. Bana ne olabilir ki?\"\n\nOdadakilerin aklına verecek bir cevap gelmiyor. Kirel yere bakıyor.", c: [
    ["\"Yanlarından ayrılma.\"", "\"Tabii,\" diyor Aeris. Öğlene tahtada, onun el yazısıyla bir ilan var. Başka ilanlarda ödülün yazdığı yere şunu yazmış: hava izin verirse."],
    ["\"Sen olmaz.\"", "Paltoyu yerine asıyor, hiç de darılmadan. Akşam yemeğinde güzel kâseyi sana veriyor. \"Herkesle birlikte ben de dışarıda olmak istemiştim, o kadar,\" diyor."]] },
  sheGotUp: { title: "Kimse bir şey dememişti", text: "Hepsi gördü. Aeris karda yatıyordu, paltosu açılmıştı; insanın bir daha kalkabileceği bir hâl değildi. Sonra kalktı. Yenlerini silkeledi, hepsine tek tek baktı, ekmek bıçağının kimde olduğunu sordu. Kimse ona bir şey dememişti.\n\nEve dönerken kimse bunun lafını etmiyor. {hero} onun çantasını taşıyor, biraz geriden yürüyor.", c: [
    ["Yanında yürü", "\"Ne kadar kibarlar,\" diyor Aeris. Uzun süre başka bir şey demiyor. \"Acımıyor. Bilmek istersin diye düşündüm.\" Kar ikinizin de üstüne yağıyor, ama yalnız birinizin üstünde eriyor. \"Acısın isterdim,\" diyor."],
    ["Aeris'in ne olduğunu onlara söyle", "Yolun ortasında, altı kelimeyle söylüyorsun. {hero} bir mil boyunca düşünüyor, sonra adımlarını açıp ona yetişiyor. \"O türkü nasıldı?\" diyor {hero}. Aeris öğretiyor. Bahçe kapısına vardıklarında neredeyse doğru söylüyorlar."]] },
  outWithThem: { title: "Dışarıda", text: "Aeris giderken yol boyu şarkı söyledi. Dönüşte söylemiyor. Yürürken hepsine tek tek bakıyor.\n\n\"Bunu her gün mü yapıyorlar?\" diyor Aeris. Çoğu gün, diyorsun. \"Sonra eve giriyorlar, ben de ayağınızı silin diyorum.\" Biraz yürüyor. \"Hepsine diyorum.\"", c: [
    ["\"Hoşlarına gidiyor.\"", "\"Artık biliyorum,\" diyor Aeris. Benzi atmış. \"Kibarlıktan öyle yapıyorlar sanıyordum.\""],
    ["Bir şey deme, koluna gir", "O akşam onlar eve girerken kapıda duruyor. Ayağınızı silin demiyor. Her biri paspasın üstünde durup bekliyor. Sonunda söylemek zorunda kalıyor."]] },
  twelfth: { title: "On ikinci", text: "Bu sefer avluda kimse yok. Herkes içeride duydu. Sönen yıldızın sesi olmaz, ama duyuyorsun, duran bir saati duyar gibi. Harl'ın üstündeki son yıldız sararıyor, kızarıyor, sonra bütün gök bomboş kalıyor.\n\n\"Hepsi gitti,\" diyor Kirel. Sonra sana bakıyor. Basamakta oturuyorsun, lamba sönük, ama Kirel senden vuran ışıkta yazı okuyabiliyor. Elini kaldırıp duvara düşen gölgesine bakıyor. \"Yok,\" diyor. \"Hepsi değil. Sen varsın.\" Sonra ev işlerini sayar gibi devam ediyor: \"Yani sen ateşi canlı tutarsın, biz de kapıyı tutarız. O sönerse yakacak başka bir şey kalmaz.\"\n\nYanına oturuyor. \"Dört gece kaldı,\" diyor Kirel. \"Yaşlanınca yerim diye bir kenara para koymuştum. Bütün gün buna güldüm.\"", c: [
    ["\"Harca.\"", "Akşama avlu arabalarla dolu. Çevrede ne kadar sağlam çizme varsa hepsini almış. Yanında içinde ne olduğu belirsiz bir fıçı, bir de şapka var."],
    ["\"Herkesi avluya topla. Talim yapacağız.\"", "Senin ışığında talim yapıyorlar. Bundan söz eden olmuyor. Sonlara doğru gülüyorlar, çünkü Oswald mızrağı ters tutuyor, öyle de çok iyi kullanıyor."],
    ["Uyumadan önce hepsine elini değdir", "Kepenkleri yoklar gibi yatak yatak dolaşıyorsun. Karanlık içlerinden çıkıp koluna tırmanıyor, sana hiç zor gelmiyor. Hatırlamayacaklar. Sabah, çocukken uyuduğumuz gibi uyuduk diyecekler."]] },
  fears: { title: "Sen neyden korkuyorsun?", text: "Lafı {hero} açıyor. Odun içeride, sürgü yerinde, uyuyor numarası yapmaya bile daha saatler var. \"Bari söyleyelim,\" diyor {hero}. \"Gelen şey nasılsa bilecek. Benden duyun isterim.\" Sonra gözlerini yere dikip tek, kısa bir cümle söylüyor.\n\nKimse gülmüyor. Söz ateşin çevresinde dolaşıyor. Bazılarınınki çok küçük bir şey. Kirel, bir kere sırtımı döndüm, diyor. Braneth, ya bunca zaman kendime dua ettiysem, diyor. Mavren yüksek sesle yoksulluktan korktuğunu söylüyor, bir süre sonra da, ya beni bir tek atlar özlerse, diyor. Sıra sana geliyor, bekliyorlar.", c: [
    ["\"Hoşuma gideceğinden.\"", "Düşünüyorlar. \"Peki,\" diyor Kirel. \"Hoşuna gitmeye başladığı gün sana söyleriz.\" Biri ekmeği uzatıyor. İnsanın yükü tuhaf şekilde hafifliyor. Sanki tek koca bir şey, bir sürü küçük şeye bölünmüş."],
    ["Artık konuşamayanların korkularını sen söyle", "Hepsini biliyorsun. Hep biliyordun. Bu ateşin başında olması gerekenleri ad ad sayıp neyden korktuklarını söylüyorsun. Bitirdiğinde odada onlardan yalnız iyi yanları kalıyor."]] },
  lastEvening: { title: "Son akşam", text: "Bugün güneş doğru dürüst doğmadı. Bir saat kadar gri bir ışık vardı. İnsanlar yüzlerini güneşin doğacağı yana dönüp bekledi, sonra o ışık da gitti. Kimse yatmadı. Sıraları ocağın çevresine çekmişler, ateşin başında herkese yer var. Böyle bir şey hiç olmazdı.\n\nAeris gelip yere, sırtını sakat bacağına dayayarak oturmuş. \"Sıcakmış,\" diyor. Kucağında bir tabak var. Tabağa bakıyor, ekmeği alıp yiyor. Hepsini. Senin kadar o da şaşırıyor. Herkes birer birer sana dönüyor, galiba bir şey söylemen gerekiyor.", c: [
    ["\"Adlarınızı söyleyin. Hepsini. Ağır ağır.\"", "Gecenin yarısı böyle geçiyor. Kiminin üç dört adı var, birininse yalnız kız kardeşinin kullandığı bir adı. Hepsini aklında tutabildiğini görüyorsun. Ateş tavandan yüksek yanıyor, ama tavanı yakmıyor."],
    ["\"Hâlâ gidebilirsiniz.\"", "Uzun bir sessizlik. Biri kalkıyor, kapıya gidiyor, sürgüyü yokluyor, gelip yerine oturuyor."],
    ["Bir şey söyleme. İyi şişeyi çıkar", "Şişe iki tur dönüyor. İkinci turda herkes birbirine yaslanmış. Oldukları yerde uyuyorlar, hem de güzel uyuyorlar. Sen uyumuyorsun. Artık uykuya ihtiyacın yok gibi."]] },

  // ---- What you say, and what comes of it ----
  wishQuiet: { title: "Yalnızca söyledin", text: "Yollarda kötü bir hafta geçti. Tezgâhta bir yığın ilan var; her biri birinin ineği ya da birinin kardeşi için. Onlarla baş başasın. Vakit geç. Bacağın sıcak.\n\nSövebilirsin. Ya da boş odada, kendi kendine, ne istediğini söyleyebilirsin. Şimdi, boğazında bekleyen o sesle söylesen, çok sessiz, küçük bir şey yapmış olacakmışsın gibi geliyor.", c: [
    ["\"Tek bir yol sakin olsun istiyorum. Yalnız bir tane.\"", "Sabah bir arabacı gelip en kötü yolun kilise gibi sessiz olduğunu söylüyor. Kuş bile yokmuş. Kenarda, patilerini bitiştirmiş oturan bir kurt görmüş. Sen yalnızca söylemiştin. Yüksek sesle bile söylememiştin."],
    ["Söv, git yat", "Sağlam bacağınla ocağın demirine bir tekme atıp yukarı çıkıyorsun. Dönüp baktığında ocakta fazladan bir kor var."]] },
  wishRaise: { title: "Dört harf", text: "{hero'i} uzun masaya yatırmışlar, çünkü toprak kazılamayacak kadar sert. Sonra hepsi yatmaya gitmiş. Ben beklerim dedin. Üstünde temiz bir çarşaf var, çenesini Braneth bağlamış. İyi bir yüz. Tam bir şey söyleyecekmiş gibi duruyor.\n\nNe diyebileceğini biliyorsun. Nereden bildiğini bilmiyorsun. Tek bir kelime. Daha önce bir kere söylemiştin. Diz çökmüştün, onu hatırlıyorsun, bir de sesinin ne kadar yüksek çıktığını.", c: [
    ["\"Kalk.\"", "Lambalar sönüyor. Damdaki bütün kar bir anda yere iniyor. Sonra karanlıkta bir ses, burası buz gibi, bu çarşaf kimin fikriydi, diye soruyor. Sabah {hero} tezgâhın başında, hep anlattığı fıkrayı anlatıyor. Önündeki bardak dolu. Dolu kalıyor."],
    ["Ölünün ellerini göğsünde kavuştur, sabahı bekle", "Biri dışında, hatırladığın en uzun gece. Herkes aşağı indiğinde hâlâ oradasın. Kimse bir şey demiyor, ama biri omzuna bir palto atmış. O akşam birbirlerine her zamankinden daha iyi davranıyorlar."]] },
  gotUp: { title: "Eve dönerken", text: "Kimse bunun lafını etmiyor. Sesini hepsi duydu, ama hangi dilde konuştuğunu söyleyebilen yok. Braneth {hero'in} bileğini parmaklarının arasına almış, gereğinden çok daha uzun tutuyor. \"Çok yavaş atıyor,\" diyor sonunda. \"Soğuktandır.\"\n\nSiz daha bahçe kapısına varmadan Aeris evin kapısını açıyor. {hero'e} bakıyor, o da Aeris'e. Birbirlerine başlarıyla selam veriyorlar, aynı küçük kasabadan gelen iki kişi gibi.", c: [
    ["{hero'in} önüne çorba koy", "{hero} teşekkür ediyor, hep anlattığı fıkrayı anlatıyor. Fıkranın hak ettiğinden çok gülüyorlar. Kâseler toplanırken biri hâlâ dolu. En son o kaldırılıyor, çünkü herkes onu başka biri için bırakılmış sanmış."],
    ["{hero'e} orasının nasıl olduğunu sor", "\"Karanlıktı,\" diyor {hero}. \"O kadar kötü değildi. Sonra biri bağırdı.\" Bir çocuğun sorusunu düşünür gibi, nezaketle düşünüyor. \"Sesin çok yüksek çıktı,\" diyor {hero}."]] },
  gotUpFire: { title: "Ateşe söyledin", text: "O kelimeyi söylediğinde han boştu. Arkanı döndüğünde Aeris elinde bir bezle kapının eşiğinde duruyordu. Kiminle konuştuğunu sormadı. \"Çorbayı koyayım öyleyse,\" dedi. \"Hepsine yetsin.\"\n\nHava aydınlanmadan dönüyorlar, kimse bunun lafını etmiyor. Sesini orada hepsi duymuş, sen arkalarında duruyormuşsun gibi. Hangi dilde konuştuğunu söyleyebilen yok. Braneth {hero'in} bileğini parmaklarının arasına almış, gereğinden çok daha uzun tutuyor. \"Çok yavaş atıyor,\" diyor sonunda. \"Soğuktandır.\" {hero} Aeris'e bakıyor, o da {hero'e}. Birbirlerine başlarıyla selam veriyorlar, aynı küçük kasabadan gelen iki kişi gibi. Orada olanı nereden bildiğini kimse sormuyor.", c: [
    ["{hero'in} önüne çorba koy", "{hero} teşekkür ediyor, hep anlattığı fıkrayı anlatıyor. Fıkranın hak ettiğinden çok gülüyorlar. Kâseler toplanırken biri hâlâ dolu. En son o kaldırılıyor, çünkü herkes onu başka biri için bırakılmış sanmış."],
    ["{hero'e} orasının nasıl olduğunu sor", "\"Karanlıktı,\" diyor {hero}. \"O kadar kötü değildi. Sonra biri bağırdı.\" Bir çocuğun sorusunu düşünür gibi, nezaketle düşünüyor. \"Orası buradan çok uzak,\" diyor {hero}. \"Sesin çok yüksek çıktı.\""]] },
  wishLighten: { title: "Bana ver", text: "Döşemenin altından evdekilerin korkularını duyuyorsun. Hep duyardın: biri mahzenden korkuyor, biri foyasının meydana çıkmasından, biri de sayıp duruyor. Bu gece daha kötü. {hero} bir eliyle öbürünü sıkmış, bir aşağı bir yukarı yürüyor. Artık hepsinde az çok karanlık var, karanlık da kalabalığı seviyor.\n\nO karanlık senin, tabii. Kendi paltonu başkasının üstünde görsen nasıl tanırsan öyle tanıyorsun. Geri istemen yeter.", c: [
    ["\"Bana verin. Hepsini.\"", "Karanlık merdivenden yukarı, tersine akan su gibi çıkıyor. Sabah herkes aç, sersem ve iyi yürekli uyanıyor, evde tek kara tırnak yok. Sen kahvaltıya inmiyorsun. Bacağındaki kara bir karış daha yukarı çıkmış. Duvardaki gölgen de senden biraz geriden geliyor."],
    ["Aşağı in, {hero'le} otur", "Kâğıt oynuyorsunuz. {hero} hile yapıyor. Sabahın dördüne doğru iki eline birden bakıyor, avuçlarını masaya koyup öyle bırakıyor. \"Odada biri olunca geçiyor,\" diyor {hero}."]] },
  answerRight: { title: "Yazdın", text: "Kısa bir kelime. Ondan önce yazdıklarını o kadar çok karalamışsın ki sayfa delinmiş. Kalemi kaldırdığında mürekkep kurumuyor. Kenarları altın rengine dönüyor, sonra sönüyor; kelime arka kapağa kadar yakıp geçmiş.\n\nOcaktaki ateş ayağa kalkmış. Evdeki bütün lambaların alevi dönmüş, sana bakıyor. Kalabalıkta birine adıyla seslenmişsin de seslendiğin sen çıkmışsın gibi.", c: [
    ["Defteri kapat, elini üstüne koy", "Defter taze ekmek gibi sıcak. Vadi'deki çiftliği, bunun parasını ödemek için satılan ineği düşünüyorsun. Geldiğine ne kadar sevinmişlerdi. Sen de bu işte ne kadar iyiydin."],
    ["Kirel'i uyandır, deliği göster", "Deliğe bakıyor, sana bakıyor, sana daha uzun bakıyor. \"Bir şeyler ye,\" diyor Kirel. Sana yumurta pişiriyor. Ömründe yediğin en kötü yumurta. Sen bitirene kadar yanından kalkmıyor."]] },
  answerWrong: { title: "Tutmuyor", text: "Yazıyorsun, sonra bakıyorsun. İyi bir cevap. Neredeyse her şeyi açıklıyor, kimsenin de içini pek sızlatmıyor. Sonra sayfayı çeviriyorsun. Arka yüzde, mürekkebi çoktan kurumuş, bu cevabın açıklamadığı şeyler yazılı. Epey de çoklar.\n\nKalemi aldığından beri bacağın ağrıyordu. Ağrı şimdi kesildi. Sanki dinleyen biri varmış da ilgisini yitirmiş.", c: [
    ["Üstünü çiz", "Her zaman başka bir şey yazabilirsin. Uyuyan da yok zaten."],
    ["Bırak, ipuçlarına dön", "Bir ipucunu her seferinde okuyup geçiyorsun. Onu başkası bulmuş olsa hemen anlardın."]] },

  // ---- The landlord before you ----
  oldCaptain: { title: "Senden önceki hancı", text: "Tezgâhın altına bir ad kazınmış: {hero}. Eski müşterilere sorunca gözlerini bardaklarına indiriyorlar. {hero} bu hanı yirmi yıl işletmiş. Sonra Vadi'deki şeyin kapı kapı gezdiği kış gelmiş. Bir gece kapı çalınmış, {hero} kim o diye kapıdaki delikten bakmış. Gelenin kim olduğunu başka gören olmamış. {hero} gayet olağan bir sesle, \"Ha, sen misin,\" demiş, sağlam çizmelerini giyip çıkmış gitmiş.\n\nDün gece bir çoban {hero'i} Diken Ormanı'nın üstündeki sırtta yürürken görmüş. \"Seslendim,\" diyor çoban. \"Dönüp baktı. Pek de kibardı. Mırıldanıyordu. Ama insanın yüzü ne işe yarar, onu düşünmesi gerekiyor gibiydi.\"", c: [
    ["Tahtaya as", "Çivi yamuk giriyor. Demek çıkıp gidenlere böyle oluyor. Adları, kılıçları, yürüyüşleri kalıyor, içlerinde kimse kalmıyor. İnsanlar onlara Sönmüş diyor."],
    ["Bunun ne demek olduğunu handakilere anlat", "\"Öyleyse o kapıyı kimse tek başına açmasın,\" diyor sonunda biri. Masanın bir ucundan öbürüne herkes bunun üstüne el sıkışıyor.", "Kimse konuşmuyor. Birkaçı, sırtı kapıya gelmesin diye sandalyesini çeviriyor."]] },
  captainYours: { title: "Bildiğin bir ad", text: "Tezgâhın altına bir ad kazınmış: {guild'den} {hero}. Eski müşterilere sormana gerek yok. O yüzü de, hangi sandalyede oturduğunu da, o evin sonunun nasıl geldiğini de biliyorsun. Dün gece bir çoban {hero'i} Diken Ormanı'nın üstündeki sırtta görmüş. Tek başına, düzgün adımlarla yürüyormuş, nöbet hiç bitmemiş gibi. \"Bağırdım,\" diyor çoban. \"Bana sizin eve sağ salim varıp varmadığınızı sordu. Bir şey mırıldanıyordu.\"", c: [
    ["Tahtaya as", "Çivi yamuk giriyor. {hero} o sırtta dolaşmaktan iyisini hak ediyor. O zaman da hak ediyordu."],
    ["{hero'in} kim olduğunu handakilere anlat", "Bir saat konuşuyorsun. Sonunda biri bir bardak doldurup boş yerin önüne koyuyor, ondan kimse içmiyor.", "Anlatmak istediğin gibi çıkmıyor. Yerine oturuyorsun. Anladıkları tek şey, bunu daha önce de yaşadığın."]] },

  // ---- At your own door ----
  raid: { title: "Yolun sonunu buldular", text: "Gün ortası, ama ışık çekiliyor. Biri bahçe kapısını yokluyor. Cevap veren olmayınca kepenkleri. Senin yollarında başıboş ne varsa, yolun sonuna, kapına dayanmış. {hero} çoktan merdivende, bir elinde çizmesi, öbüründe silahı. \"Kaç kişiyiz?\" diyor {hero}. \"Evde kim var?\"", c: [
    ["Ayakta duran herkes kapıya", "Biri uzun masayı sürüklüyor. Biri evdeki bütün lambaları yakıyor. Sonra sürgü kancalarından indiriliyor, çünkü içeride beklemektense dövüşmeyi yeğliyorlar. Son kişi de çıkınca sürgüyü yerine sen takıyorsun."],
    ["Para sandığını dışarı at, nefesini tut", "Altınları saydıklarını duyuyorsun. Çekip gittiklerini duyuyorsun. Günlerce, yoldan geçenler bacana eskisinden biraz uzun bakıyor."],
    ["Ateşi gürleyene kadar besle", "Ateşe iki kor atıyorsun, han bembeyaz kesiliyor. Gölgesi olan hiçbir şey bunun karşısında duramaz. Her şey bittiğinde avluda dışarı doğru uzanan yanık izleri var."]] },
  raidAgain: { title: "Sürgü yerinde değil", text: "Bu sefer bahçe kapısını yoklayan olmuyor. Sürgü düzgünce duvara dayanmış, kapı açık, içeri kar doluyor. Bunu yapanı gören olmamış. Kapıya en yakın {hero} duruyor, boş olduklarını göstermek için iki elini uzatıyor. \"Uyuyordum,\" diyor {hero}. \"Rüyamda birini içeri almam gerekiyordu.\" Sonra avludaki lambalar, bahçe kapısından başlayıp içeri doğru birer birer sönüyor.", c: [
    ["Ayakta duran herkes kapıya", "Kim yaptı diye soran yok. O sonraya kalır. Açık kapıdan sırayla dışarı çıkıyorlar, sonuncusu kapıyı arkasından çekiyor. Sen içeride kalıyorsun."],
    ["Para sandığını at, arkasından sürgüle", "Yere düşünce yarılıyor. Altınları tek tek topladıklarını duyuyorsun. Sonra sürgü kancalarına dönüyor. O gece iki kişi sürgüyü bekliyor, bir üçüncü de o ikisini."],
    ["Ateşi gürleyene kadar besle", "Işık bir anda avlunun öbür ucuna kadar uzanıyor. Sabah, ışığın yetiştiği yerde ayak izleri var. Basamağa iyice yaklaşmışlar."]] },
  emptyPlace: { title: "Boş yer", text: "{other} o günden beri hiç oturmadı. Tahta sırada artık bir kişilik boş yer var, kimse bundan söz etmiyor.", c: [
    ["Silahını da yanına göm", "Bu evde yalnız onun olan tek şey o silahtı. Kaç para ederdi diye soran yok."],
    ["Silahı {other'e} ver", "{other} ağırlığını tartıyor, bir şey demiyor. Sabaha bilenmiş."],
    ["Yatağını kapıyı ilk çalana ver", "Kirel bunu kapıya yazıyor. Bir sonraki gelen için para ödemeyeceksin. Ötekiler önce battaniyeye bakıyor, sonra sana."]] },
  firstGrave: { title: "Ters çevrilmiş bir bardak", text: "Mezarı Kirel kazmış. Kimseyi yardıma yanaştırmamış. Derin, köşeleri dümdüz. Tahtaya bıçakla {hero'in} adını oymuş, bunu daha önce yapmış biri gibi, çabucak. Aeris elleri yenlerinde, mezarın başında duruyor. \"Ne küçük bir yer,\" diyor. Kirel bıçağı düşürüyor.\n\nİçeride biri {hero'in} bardağını yıkayıp ters çevirmiş. \"Bir şeyler söylesen iyi olur,\" diyor Kirel. \"Ne dediğin pek önemli değil. Sonradan, bir şeyler söylendi diyebilmek isterler.\"", c: [
    ["{hero'in} adını söyle, burada ne yaptığını anlat", "Açık açık anlatıyorsun. Biri senin bilmediğin bir şey ekliyor. Bir başkası bir kere gülüyor, sonra utanıyor, sonra iş güç başlıyor."],
    ["\"Bunu daha önce de yapmışsın.\"", "\"İnsan gömmüşlüğüm var,\" diyor Kirel. \"Kimin yok?\" Ellerini yıkamaya gidiyor. Uzun uzun, dirseklerine kadar yıkıyor, sağlam kolunu da öbürünü de."]] },
  /** {hero} asks, {other} died on "It has to be done". The text stops before the question: story.knew, or cast.<id>.knew, comes after it. */
  didYouKnow: { title: "Ötekiler yatınca", text: "Ötekiler yatmaya çıktı. {hero} çıkmadı. Uzun masanın ucunda, soğumuş bir bardakla oturuyor, yukarıda son kapı da kapanana kadar bekliyor. {other} artık toprağın altında. {hero} o günden beri {other'in} adını ağzına almadı. {hero} kalkıp gelip senin sandalyenin yanında duruyor.", c: [
    ["\"Evet.\"", "{hero} bir kere başını sallıyor, bir hesap doğru çıkmış gibi. \"Beni nereye gönderirsen giderim,\" diyor {hero}. \"O sözle değil.\" Sabah herkes sana yine eskisi kadar nazik. Yine de hanın içi biraz daha soğuk, kimse de kalkıp bir şey yapmıyor."],
    ["\"Kimse bilemezdi.\"", "{hero} sana uzun uzun bakıyor. Sonra derin bir nefes verip oturuyor. \"Hayır,\" diyor {hero}. \"Hayır. Kimse bilemezdi.\" Mum bitene kadar {other'den} konuşuyorsunuz. Sabah kuyunun başında {hero'in} birine senin ne dediğini anlattığını duyuyorsun."]] },
  /** The same, when {other} did not stay down. */
  didYouKnowUp: { title: "Yola bakan pencere", text: "Ötekiler yatmaya çıktı. {hero} çıkmadı. Hanın ucundaki pencerenin önünde, yolun göründüğü yerde duruyor, akşam yemeğinden beri de orada. {other} toprağın altında kalmadı. Bu gece dışarıda, yolda, kendi yüzüyle yürüyor ve mırıldanıyor. {hero} bunu biliyor. Yukarıda son kapı da kapanınca {hero} gelip senin sandalyenin yanında duruyor.", c: [
    ["\"Evet.\"", "{hero} yeniden pencereye dönüyor. \"O zaman o sözle yola çıkmam,\" diyor {hero}. \"{other'in} yanında yürümek için çıkmam.\" Ortalık ağarırken hâlâ orada. O günden sonra handa kimsenin bulamadığı bir cereyan var."],
    ["\"Kimse bilemezdi.\"", "\"Hayır,\" diyor {hero}. \"Hayır, herhalde bilemezdi.\" Yola bakan perdeyi çekiyor, mum bitene kadar seninle oturuyor. Ertesi gün uzun masada, dinleyen herkese anlatıyor: kimse bilemezdi."]] },
  carriedHome: { title: "Ölmüş olman gerekirdi", text: "İçlerinden biri herkesi atlatıp kapıdan girdi. Kapının arkasında sen duruyordun. Kirel onu topuklarından tutup üstünden çekti. Braneth gömleğini kesti, sonra durdu. Birine, \"Lambayı yaklaştır,\" diyor. Delik orada, önden girmiş, arkadan çıkmış. İçine başparmağın sığar. Kan yok denecek kadar az, olanın da üstünden duman tütüyor.\n\nO bakarken delik kapanıyor. Braneth kovanın üstüne çöküyor. \"Bu, yüreğinin içinden geçmiş,\" diyor. \"Yakınından demiyorum. Çok yüreğe elim değdi benim.\"", c: [
    ["\"Yaram hep çabuk kapanır.\"", "\"Hayır,\" diyor Braneth. \"Kapanmaz. Low Sallow'da nezle oldun, bir ay sürdü.\" Bacağın bütün gece sıcak. Sabah çarşafta senin biçiminde yanık bir iz var."],
    ["Eline bir kor al, durana kadar tut", "Kor avucunda sönüyor, belki de avucunun içine giriyor. Delik pembe bir ize dönüyor, sonra iz de kayboluyor. Braneth un çuvallarının arkasındaki duvara, tarihlerin altına bir şey yazıyor, ne yazdığını söylemiyor."]] },

  // ---- The end of the night ----
  reckoning: { title: "Geriye kalan", text: "O şey karda diz çökmüş, senin biçiminde, iri de değil. Artık bir şeye benzemeye çalışmıyor. Çevrende insanlar yerden kalkıyor. Sevinen yok. Sana bakıyorlar, bakabilmek için ellerini gözlerine siper ediyorlar.\n\nDünyanın bütün korkusu avluda sahipsiz yatıyor. Gökte tam senin boyunda bir boşluk var. Sandalyeden kalkar gibi doğrulup oraya geçebilirsin, ama bir daha inemezsin. Karşındaki biçimin altında bir yerde de öldürdüğün tanrı var; bütün bu korkuları eskiden o tutardı. \"{you},\" diyor Aeris. Yanına yaklaşan bir tek o. Yenini tutmuş, sendeki ışık onun parmaklarına da geçmiş. \"Ne yapacaksan,\" diyor, \"kendi yüzünle yap.\"", c: [
    ["Boş yeri al", "Eğilip bütün korkuları topluyorsun: mahzeni, kapının çalınışını, ertesi sabahı. Ağır, ama taşıyabiliyorsun. Sonra ayağa kalkıyorsun. Yükseldikçe yükseliyorsun. Bu dünyada duyduğun son şey, yenini çeken küçük bir el."],
    ["\"Bu tek kişilik iş değildi. Sıradaki nöbet kimin?\"", "Bu yük bir tanrıya ağır gelmemişti. Uzun gelmişti. Bunca zaman bir kişi bile gelip, sen git yat, nöbet bende, dememişti. Kimse soluk almıyor. Sonra {hand} avluyu geçip çıplak elini uzatıyor. \"Gece yarısına kadar,\" diyor. \"Gece yarısına kadar her şeye dayanırım.\" Arkasında bir sıra oluşuyor, ucu bahçe kapısının dışına taşıyor. Kirel lonca defterini açmış, adları yazıyor."],
    ["\"Kalk.\" Bunu öldürdüğün tanrıya söyle", "Daha önce bir kere yaptığın gibi diz çöküp o kelimeyi son kez söylüyorsun, bu sefer seninkilerden birine değil. Kardaki şey senin biçimini bırakıyor. Ayağa dokuz yaşlarında, yalınayak bir kız kalkıyor. Ama tepelerden de yaşlı. Alevi, kıymık çıkarır gibi bacağından çekip alıyor. \"Çok geciktin,\" diyor on üçüncü tanrı. Bacağın acıyor. İncecik, pembe bir bacak, acıyor, sen de kahkahayla gülüyorsun. Sonra yenini artık kimsenin tutmadığını fark ediyorsun."]] },
};

export const story = {
  /** Title, what it says under it, and the name of the act where one begins. The first is over the opening. */
  chapter: [
    ["On Üçüncü Alev", ""],
    ["Eşik ayı", "Kapıların tanrısı. Bu gece kimse kapısını sürgülemez, nedenini de söylemez.", "Bir. Lonca"],
    ["Don ayı", "Kar artık dinmeliydi. Herkes öyle diyor."],
    ["Tohum ayı", "Tohumu yine de ektiler. Toprağı kazmayla kırmak gerekti."],
    ["Su ayı", "Kuyularda su kıpırdamıyor, üstü buz bağlamış."],
    ["Yol ayı", "Ormana giden izler var, yemek de sofrada.", "İki. Alev"],
    ["Başak ayı", "Ekin bembeyaz çıktı, bir karış."],
    ["Öğle ayı", "Yılın ortası. Lambalar üçte yakılıyor."],
    ["Terazi ayı", "Taht'ta biri seni tartıyor."],
    ["Türkü ayı", "Türküyü artık her handa söylüyorlar, hepsi de aynı yerde susuyor."],
    ["Duman ayı", "Hiç rüzgâr yok. Geceleri herkes avlusunda duruyor, ne beklediğini söyleyen yok.", "Üç. Sönüş"],
    ["Bıçak ayı", "Gökte birkaç ışık kaldı. Herkes saymayı öğrendi."],
    ["Mezar ayı", "Bahar ne zaman diye soran yok."],
    ["Adı olmayan ay", "Bir adı vardı. Birinin söylemesi gerekecek."],
  ],
  /** Asked after didYouKnow and didYouKnowUp, by {who}, about {other}, who died on "It has to be done". cast.<id>.knew takes its place for some. */
  knew: "\"Kapıda {other'e}, bu iş yapılacak, dedin,\" diyor {who}. \"Biliyor muydun?\"",
  begin: "Ateşi yak", next: "Devam et", enter: "İçeri gir", dark: "Karanlığa düşen diyarlar: {names}.",

  goal: {
    light: "Bütün paran bu hana gitti. Seni Vadi'den indirdiklerinde avucunda bir kor vardı; teneke bir kutuda hâlâ yanıyor. Onu ocağa koy.",
    hire: "Bunu tek başına yapamazsın, Kirel de yapamaz. Tezgâhtaki yabancılarla konuş. İlk tuttuğun bedava.",
    send: "Bataklıkta iş var. Tahtayı oku, elinde kim varsa yolla.",
    end: "Yola çıktılar. Günü bitir, gece olduğunda burada ol.",
    coming: {
      grukthak: "Bazı geceler bataklıktan davul sesi geliyor. {n} gün içinde oradan bir şey çıkacak.", redLedger: "Kral Yolu'nda perdeleri kapalı arabalar görülmüş. Kimin olduklarını {n} gün sonra öğreneceğiz.", barrowKing: "Höyüklerin altında bir çan çalıyor, sesi gittikçe yükseliyor. Bu gidişle {n} gün kaldı.",
      digger: "Diken Ormanı'nda geceleri bir şey kazıyor. Kirel bundan söz etmek istemiyor. {n} gün kaldı.", lampwright: "İçinde karanlık olanlar şifa için Aziz Orrin'e çıkıyor, geri inen yok. {n} gün kaldı.", daykeeper: "Akademi geçitteki kulesinden haber alamaz oldu. {n} gün kaldı.",
      chosen: "Taht seni tartmak için birini yolluyor. {n} gün kaldı.", oldBearer: "Vadi'nin dibinde bir ateş yanıyor. {n} gün kaldı.", lucan: "Lucan artık turnuvaya gelmiyor. {n} gün kaldı.",
      fourFaces: "Hayvanlar yine kapının önünden geçiyor. {n} gün kaldı.", choir: "Rüzgâr uygun esince Vadi'den türkü sesi geliyor. {n} gün kaldı.", her: "Aeris Diken Ormanı'na gitti. {n} gün kaldı.",
    },
    party: "Dört kişilik ekip daha sık sağ döner. Tezgâhta hâlâ adam var.",
    boss: {
      grukthak: "Gruk'thak bataklıkta etrafına duvar örmüş, Vadi'yi gözlüyor. Bataklık düşmeden onun işini bitir, neden Vadi'yi gözlediğini de öğren.", redLedger: "Kızıl Defter Kral Yolu'nu tutmuş, insan satın alıyor.", barrowKing: "Tepenin altında çan çalıyor. Höyük Kralı uyuyamıyor.",
      digger: "Diken Ormanı'nda dirseklerine kadar toprağa bulanmış bir şey kazıyor. Kirel acele etmeni istiyor.", lampwright: "Fenerci, Aziz Orrin'in mahzeninde bir lambayı besliyor. Aşağı in, onu durdur.", daykeeper: "Gün Sayan geçitte günleri kısaltıyor.",
      chosen: "Taht'ın Adayı Kral Yolu'nda, seni adınla soruyor.", oldBearer: "Vadi'nin dibinde çok yaşlı biri oturuyor. Oraya herkesten önce o gelmiş.", lucan: "Lucan Kral Yolu'nda bekliyor, elinde kılıç, eldiveni yok.",
      fourFaces: "Diken Ormanı'nda dördünüz bekliyorsunuz. Oysa hepiniz evdesiniz.", choir: "Koro Vadi'de. Son kıta onlarda.", her: "Aeris'i eve getir.",
    },
    captain: "Senden önceki hancı hâlâ Diken Ormanı'nda yürüyor. Buna bir son ver.",
    beacons: "Yıldızlar sönüyor. On iki tepe var, her diyarda iki tane. Her tepedeki ateş yanana kadar başında duracak birilerini gönder.",
    main: "Ayakta durabilecek bir lonca kur. Neyi öldürdüğünüzü de öğren.",
    main2: "Aeris Diken Ormanı'nda gömülü. Aeris mutfakta. Sen ne yaptın, onu öğren.",
    paid: "Aeris Diken Ormanı'nda gömülü. Aeris mutfakta. Sen ne yaptın, parayı kim verdi, onu öğren.",
    main3: "On üçüncünün tuttuğu ne varsa başıboş dolaşıyor. Yılın son gecesi hepsi bu kapıya gelecek. Hazır ol.",
    last: "Adamlarını dinlendir, iyileştir. Artık yola çıkan kimse vaktinde dönemez.",
  },
  /** The page at the back of the book. */
  question: {
    fled: "Gruk'thak da iki yüz kişiyle ondan kaçmış. Duvarını ona karşı örmüş.",
    title: "Neyi öldürdük?", empty: "Henüz bir şey yazılmadı.", answer: "Bir cevap yaz", yours: "Yazdığın:", ask: "Türkü ona canavar diyor. Yanlış cevap verirsen ertesi gün yeniden yazabilirsin. Doğru cevap son gece işine yarar.", wait: "Mürekkep hâlâ ıslak. Yarın yeniden yazabilirsin.", paid: "Parayı kim verdi?", left: "Öğrenilecek {n} şey daha var.", early: "Henüz bir şey yazacak kadar bilmiyorsun. Önce {n} şey daha öğren.",
    options: { beast: "Bir hayvan", sorcerer: "Bir büyücü", dead: "Ölmüş bir şey", faces: "Kendi korkularımız", alive: "Hiçbir şeyi. Kaçtı", god: "Bir tanrı" },
    clue: {
      flee: "Hayvanlar hâlâ ondan kaçıp Vadi'den iniyor. Oysa öleli dört yıl oldu.",
      faces: "Belli bir biçimi yoktu. Bizimkini aldı. Her birimiz en çok neyden korkuyorsa onu gördü.",
      fire: "Gözcü o gece yoldan ikinci bir ışığın indiğini görmüş. Kimsenin elinde lamba yokmuş. Benim ocağımda da odun yok.",
      home: "Bu evden hiç çıkmayanların içinde de karanlık var.",
      song: "Türkünün bir son kıtası var. Kimse hatırlamıyor, ama Sönmüşler onu mırıldanıyor.",
      kept: "Eskiden ölüler korkularını kapıda birine verir, öyle uyurmuş. Dört kış önce kapıda onları alacak kimse kalmamış.",
      captain: "Biz öldürmeden önce o şey kapı kapı geziyordu. Kapıyı açan herkes, ha, sen misin, demiş.",
      grave: "Aeris Diken Ormanı'nda gömülü. Tek kesik varmış.",
      lamp: "Aziz Orrin'in mahzeninde on üç lamba var. On üçüncüsü dört yıldır yağ istiyor.",
      days: "O geceden beri bütün günler kısalıyor. \"On üç ışık vardı.\"",
      list: "Sıralama en iyilerin listesi değil. Bir alev boş kalınca sırada kim var, onun listesi.",
      word: "Çok yaşlı biri önümde diz çöküp bana yalnız dualarda geçen bir kelimeyle seslendi. Bizim adımız da o kelimenin içinde.",
      fee: "O gece için bize doksan altın verildi. Çiftlik bir inek satmıştı. Bir inek on bir altın eder.",
      noon: "Gün Sayan'ın duvarında bir öğle eksik, biz yukarı çıkmadan dokuz gün önce. Kendi kulemizdeki gözcü bunu buluttan sanmış.",
      boys: "Taht, bir alev boş kalmadan dokuz yıl önce, onu taşısın diye çocuk yetiştirmeye başlamış.",
      name: "Biri çiftliktekilere adlarımızı söylemiş. Hiç oturmamış. O gidene kadar da hava hiç kararmamış.",
      lamps: "Handa toplananların hiçbiri bizi çağırmamış. Yıldızlar sönüyor, ama on iki lambanın on ikisi de yanıyor. Tanrılar ölmüyor, saklanıyorlar. Neyden saklandıklarını söyleyen yok.",
      carried: "Beş kişi girdik. Beş kişi çıktı, biri hâlâ içerideydi. Aeris'e kalk dedim, bütün lambalar söndü.",
    },
  },
  /** The night when it is said. A wrong answer costs nothing but one more look at what is on the table. */
  table: {
    ask: "Bulduğunuz ne varsa uzun masanın üstünde. Solira parçaları birbirine değene kadar itip duruyor. Bilmek onun işi. Ağzını açıyor, sonra kapatıyor.\n\n\"Yok,\" diyor. \"Sen söylesen daha iyi. Biz neyi öldürdük?\"",
    written: "Bulduğunuz ne varsa uzun masanın üstünde. Solira ağzını açarken Kirel lonca defterini önüne koyuyor. Son sayfa açık; senin el yazın. Solira iki kere okuyor. Okuyacak pek bir şey de yok.\n\n\"Yüksek sesle söyle,\" diyor.",
    wrong: {
      beast: "\"Bir hayvan ölünce dünyadan bir hayvan eksilir,\" diyor Solira. Üstü küçük çizgilerle dolu bir kâğıdı önüne sürüyor. \"Bu ölünce öğle vakti kısaldı.\"",
      sorcerer: "\"Büyücülerin çoğunu tanırdım,\" diyor Solira. \"Yoklukları hiç aranmadı.\" Önüne boş bir yağ küpü koyuyor. \"Kimse fark etmesin diye biri dört yıldır on üçüncü lambayı besliyor.\"",
      dead: "Braneth başını sallıyor. \"Onun yokluğunu en çok ölüler çekiyor,\" diyor. \"Korkularını ıslak palto gibi kapıda ona verirlerdi. İnsan bunu kendi gibi birine yapmaz.\"",
      faces: "\"Korkular onun taşıdığı şeydi,\" diyor Solira. \"Sana sepette ne vardı diye sormadım. Sepeti kim taşıyordu, onu sordum.\"",
      alive: "\"O zaman kimse sıradakini aramazdı,\" diyor Kirel. Eski deriyi sağlam eliyle önüne itiyor. Üstünde yazıyor: Bir alev boş kaldığında en yukarıda duran.",
    },
    dark: "Masanın ucundaki mum sönüyor. Sonra yanındaki. Sonra hepsi sırayla sönüyor, kimse elini sürmeden.\n\nAma ortalık kararmıyor. Masadaki her yüzü görebiliyorsun. Onları neyin ışığında gördüğünü anlaman biraz sürüyor.",
    told: "Kapıda Aeris elindeki ekmeği bırakıyor.",
    untold: "Mutfak kapısının ardında Aeris türkü söylüyor. Hep takıldığı yerde duruyor.",
  },
  /** After the fight on the grave. Nothing here says how to tell them apart, except the cold. */
  two: {
    look: "Seninkilerin kestiği şey mezarın üstünde yatıyor, ıslak kâğıt gibi dağılıyor. Yüzü Aeris'in yüzü. Taşın iki yanında iki Aeris daha duruyor, ikisinin de üstünde aynı mavi elbise.\n\n\"Hangimizin gerçek olduğunu bilemeyeceksin, o şey öyle söyledi,\" diyor biri. \"Hayır, bana söyledi,\" diyor öbürü.",
    ask: "\"Üşüyor musun?\"",
    asked: "\"Her gece,\" diyor ikisi birden. \"Her gece bunu soruyorsun.\" Aynı kelimede susup birbirlerine bakıyorlar.\n\nHava çok soğuk. Öyle soğuk ki insanın ağzından çıkan söz buhar olup görünüyor.",
    left: "Soldakinin elini tut", right: "Sağdakinin elini tut",
    knew: "Arkanda öbürü adını söylüyor. Gittikçe alçalan bir sesle tekrar edip duruyor, sonunda karda yalnızca bir palto kalıyor.\n\n\"Nasıl bildin?\" diyor Aeris.\n\n\"Öbürü nefes alıyordu,\" diyorsun.",
    wrong: "Eli sıcak, senin elini kavrıyor. Nefes veriyor. Öyle memnun ki. Derken o şeyin boynuna bir bıçak saplanıyor. Bıçağın sapını tutan Aeris.\n\n\"Nefes alan oydu,\" diyor Aeris. Bıçağı silerken yüzüne bakmıyor.",
    evening: { knew: "\"Öbürü nefes alıyordu,\" diyor Aeris bir süre sonra, kimseye bakmadan. Sonra başını tabağına eğip gülüyor.", wrong: "\"Onun elini tuttun,\" diyor Aeris bir süre sonra. \"Kızgın değilim. Gördüğümü bil istedim.\"" },
  },
  supper: { ate: "\"Bu sefer midemde kalıyor,\" diyor Aeris, yalnız senin duyacağın kadar alçak sesle. Demek o gece uyanık olduğunu biliyormuş.", leftIt: "\"Bundan sonra yemeğini kendin alırsın,\" diyor Aeris, ekmeğin son parçasıyla tabağı sıyırıyor." },
  /** What a scene says at the end of itself, to somebody who has done a certain thing (or, with no:, has not). Read by `echoes` in screens/say.ts. */
  echo: {
    firstGrave: { "cast:torga": "Torga mezarın köşelerine bakmış. \"Bunu eli alışık biri kazmış kuzum,\" diyor, sesini pek yükseltmeden." },
    aerisSong: { "cast:ithil": "Sıranın ucunda Ithil iki eliyle atkısını bastırıyor. Atkının altında bir şey mırıldanıyor, ezgiyi de tam tutturuyor." },
    ledgerBook: { "cast:vola": "Vola parmağını sütunda gezdirip bir yerde duruyor. \"Bunu ona ben götürmüştüm,\" diyor. Adın yanında hangi kelimenin yazılı olduğunu söylemiyor." },
    kingsCrown: { "cast:orsik seen:orsikEnd": "\"Ön sırada hâlâ boş bir yer var mıydı?\" diyor Orsik. Bakmak kimsenin aklına gelmemiş." },
    gotUp: { "cast:nimue": "Nimue başını masadan kaldırmıyor. \"Bugün ölecekti,\" diyor. \"Ben bugün diye görmüştüm.\"" },
    gotUpFire: { "cast:nimue": "Nimue başını masadan kaldırmıyor. \"Bugün ölecekti,\" diyor. \"Ben bugün diye görmüştüm.\"" },
    shamanFire: { "cast:krusk": "Krusk duvarın hangi yana baktığını soruyor, söylüyorlar. \"O hiçbir şeyden kaçmazdı,\" diyor Krusk. \"Ben ondan kaçtım.\"" },
    given: { "dead": "Çitin oradakiler gitmiş. Bahçe kapısını da arkalarından kapatmışlar." },
    risen: { "lampKept": "Aziz Orrin'in mahzeninde yaşlı bir adam yağ küplerini kaldırmış. Nedenini kimseye söylememiş.", "lampTold": "Aziz Orrin'in mahzenine artık isteyen inip bakabiliyor. On üçüncünün altında yağ yok." },
    oneTable: { "told": "Aeris sana, ben yanında olmadan öğrenmeyeceksin, demişti. Kuyudan kovanın sesi geliyor. Yerinden kıpırdamıyorsun." },
    aerisWindow: { "told": "\"Sana, Vadi'de adımı söyledin, demiştim,\" diyor Aeris. \"Galiba o benim adım değildi.\"" },
    supperForTwo: { "told": "\"Hep acıkmayı bekliyorum,\" diyor Aeris. \"Açlığım geri gelir sanmıştım.\"", "no:told": "Söylemenin tam sırası. Ormandan beri dilinin ucunda. \"Yemek soğumuş,\" diyorsun." },
    greatTable: { "did:ledgerBook.1": "Arkada duranların bir kısmı Kral Yolu'ndan yürüyüp gelmiş. Birinin elinde hâlâ erkek kardeşinin adının yazılı olduğu sayfa var.", "did:ledgerBook.2": "Mareşal, Kızıl Defter'in parasına ne oldu diye soruyor. Sana değil, masaya soruyor.", "lampKept": "Verdiğin kor başrahipte; bir kavanozda, paltosunun altında duruyor.", "sentBack": "Mareşalin sandalyesinin arkasında yeni bir beyaz zırh duruyor, siperliği inik. Elleri çok küçük.", "orrin": "Çorbayı Orrin dağıtıyor. Mareşal ona teşekkür ediyor, hangi Orrin olduğunu bilmiyor.", "spared": "En son, ayaklarında sağlam çizmelerle dört adam giriyor. Surda nöbet tutar gibi kapının iki yanında duruyorlar. Oswald onları görüp sayfayı çeviriyor." },
    household: { "cast:ulric": "Ulric herkesten önce elini sürgüye atmış. \"Uyanığım,\" diyor.", "cast:sabine": "Sabine onları pencereden sayıyor, sonra ellerini, orada dursunlar diye, yenlerine sokuyor.", "cast:corin": "Corin kapıya paltosuz gelmiş. \"Bunlar bir aşağıdaki çiftlik,\" diyor. \"Kendilerini son kalan çiftlik sanıyorlardı. Biz de kendimizi öyle sanıyorduk.\"", "cast:elowen.2": "Arkalarında, yolda bir çizmenin gevşek çivisi taşta tıkırdıyor. \"O değil,\" diyor Elowen. \"O benimle.\"" },
    fears: { "cast:norri": "Norri, benimki katır, diyor. Kimse sormuyor.", "cast:kelda": "\"Gece kapı çalınır,\" diyor Kelda, \"yol uzundur, sonunda varırım, içeriden ses gelmez.\" İpi eline iki kat dolamış.", "child": "Odun yığınındaki çocuk senden önce davranıyor. \"Hepiniz çıkıp gidersiniz diye,\" diyor. \"Çorba da ocakta kalır.\"" },
    corinEnd: { "seen:peddler": "Pervazda dizili kuşların arasında bir boşluk var. Oraya uyan kuşu görmüştün. Bir çerçi en güzel masana örtüsünü sermişti; o kuş örtünün bir köşesini bastırıyordu, satılık da değildi." },
    kirelRoof: { "raised": "\"Biri de hiç ses çıkarmıyor,\" diyor Kirel. \"Damda bir saat bekledim. Emin olayım dedim.\"" },
    twelfth: { "cast:joss": "Joss takvimin son yaprağını açıp tezgâhın yanına iğnelemiş.", "cast:shautha": "\"Benim ömrüm daha önce tükenir sanırdım,\" diyor Shautha.", "did:kingsCrown.1": "Tepenin altındaki ölüler bahçe kapısına kadar gelmiş. İçeri girmiyorlar. Köpekli adam şapkasını çıkarmış.", "did:kingsCrown.2": "Tepenin altından yine kapı çalar gibi bir ses geliyor. Yavaş, pek de kibar.", "seen:prophet": "Basamakta, yanı başında dört çakıl duruyor. Sen otururken yoktular.", "cast:vaelis.1": "Vaelis feneri alıp yine bahçe kapısına inmiş. Ona nöbetin bittiğini söylemiştin. Sana, sonra karın üstündeki ışığa bakıyor ve feneri söndürüyor.", "cast:vaelis.2": "Bahçe kapısındaki Vaelis yüzünü eve çevirmiş. Uzun uzun sana bakıyor, sonra fenerini söndürüyor." },
    starsOut: { "cast:halla": "Halla bahçe kapısına bakmaya gitmiş. Dönüp kapalı olduğunu söylüyor. Biraz sonra yine bakmaya gidiyor.", "cast:leof": "\"Onu satardım ben dostum,\" diyor Leof, başı yukarıda. \"Şişeyle. Yıldız ışığı diye. Tuzlu suydu.\" Kimse gülmüyor, en başta da Leof.", "cast:yorick.1": "\"Biri inip köye haber versin. Çöp çekelim,\" diyor biri. \"Olmaz,\" diyor Yorick ve nedenini anlatıyor. Artık iki cümleye sığıyor.", "cast:yorick.2": "\"Biri inip köye haber versin. Çöp çekelim,\" diyor biri. Yorick çizmelerini giymiş bile." },
    lastEvening: { "cast:edmund.1": "\"Piers,\" diyor Edmund, kendisinden yalnız tuz isteyen birine. \"Aslında adım Piers. Söylemem gerekirdi.\"", "cast:tamsin.1": "Tamsin dipteki pencereyi kapatmış, sırtını ona verip oturmuş.", "cast:tamsin.2": "Dipteki pencere bir karış açık. Tamsin'e kapat diyen yok.", "cast:holga": "Holga elini önlüğüne silip Aeris'e uzatıyor. İlk defa. Aeris tutuyor. İkisi de hemen bırakmıyor.", "cast:sylvar.1": "Sylvar yanına kabuğu tek parça soyulmuş bir elma koymuş. Yanında kâğıt yok.", "cast:sylvar.2": "Sylvar yanına katlı bir kâğıt koyuyor, üstüne de bıçağını. \"Vadesi yarın doluyor, hancı,\" diyor. \"Ben gecikeceğim.\"" },
    candidate: { "cast:vola": "\"On üç yıl önce kapalı bir araba sürdüm,\" diyor Vola. \"İçinde ne var diye sordum. Kızıl Defter, 'hesabın kalanı,' dedi.\"" },
    lastVerse: { "cast:ithil": "\"Aeris öğrendi işte,\" diyor Ithil'in ağzından konuşan ses. \"Benim saklamam gerekmiyor artık.\" O gece Ithil atkıyı bağlamadan yatıyor." },
    thirteenthLamp: { "cast:maud": "\"Çancımız sizdeymiş,\" diyor yaşlı keşiş. \"Ona söyleyin, çanının yerine yenisini asmadık.\"" },
    shauthaAsk: { "cast:krusk": "\"Oghul değirmen için de kemik atmıştı,\" diyor Krusk, odanın öbür ucundan. \"Kemikler, yak dedi.\"" },
    tamsinConfide: { "cast:hodur": "Aşağıda, kuzey kapısında Hodur konuşuyor. \"Hayır hanımefendi,\" diyor. \"Kız kardeşi olmaz.\"" },
    yorickConfide: { "cast:vaelis": "Kapının yanında Vaelis başını kaldırıyor. \"O çocuk bana yolda, uzak mı, diye sordu,\" diyor." },
    ulricAsk: { "cast:corin": "\"Oradaki hancının karısı böreğin kenarını bize ayırırdı,\" diyor Corin. Oysa söze hiç ilk o girmez. \"Mutfak kapısından verirdi.\" Ulric, laf olsun diye sorar gibi, kadının neye benzediğini soruyor." },
  } as Record<string, Record<string, string>>,
  /** What the house is afraid of, said into the dark while the day turns. */
  murmur: {
    any: ["Benim suçumdu, onlar da biliyor.", "Mahzen. Bu yaşta, hâlâ.", "Gittiğimi kimse fark etmeyecek.", "Ya bahçe kapısını açık bıraktıysam.", "Adımı duyacağım, dönüp bakacağım.", "Ya bunu kibarlıktan yapıyorlarsa.", "Ya en güzel günler bunlarsa.", "Biri soracak, ben de söyleyeceğim."],
    dead: ["{dead} seslendi, duymazdan geldim.", "{dead'in} yatağında yatıyorum.", "{dead'in} sesini unutmaya başladım."],
    unpaid: ["Cuma günü de para olmayacak.", "Ya türküsü yakılanlar bizsek, hem de gülünç bir türküyse."],
    corrupt: ["Artık acımıyor. {hero} asıl bundan korkuyor.", "{hero} bunun hoşuna gitmesinden korkuyor."],
    wounded: ["{hero} sargının kokusundan korkuyor.", "Yara kapanacak ama kaskatı kalacak, {hero} işe yaramayacak."],
    away: ["Bu gece yoldakilerin hepsi aynı ağaçtan korkuyor.", "Dışarıdakilerden biri uyanık. Bir mektup yüzünden."],
    late: ["Sabah hiç olmayacak.", "Olacak.", "Ne yapacağını biliyorsun. Bilmiyorsun.", "Bu gece hepsi aynı şeyden korkuyor."],
    flame: ["Sende bir tuhaflık var.", "Gölgenin senden önce kımıldadığını gördüler.", "Bir gün bir şey söyleyeceksin, hem de ciddi ciddi."],
    known: ["Senden korkuyorlar. Sana çay getiriyorlar.", "Biz kapıyı tutarken arkamızda ateş sönecek.", "Aeris, onun için kalmandan korkuyor."],
  },
  /** Who they are, and what they say when you meet. */
  boss: {
    grukthak: ["Kemikyiyen Gruk'thak", "Duvarını yanlış tarafa ördü", "\"Arkanızda! Ben değil! Arkanızda!\""],
    redLedger: ["Kızıl Defter", "Karış hesabıyla ödüyor", "\"Ellerini göster. Hah. Bu, para eder.\""],
    barrowKing: ["Höyük Kralı", "O da uyuyamıyor", "\"Sesinizi alçaltın. Daha yeni yatıştılar.\""],
    digger: ["Kazıcı", "Dirseklerine kadar toprak", "\"Orayı değil. Orası olmaz. Size başka bir yer kazarım.\""],
    lampwright: ["Fenerci", "Lambayı dört yıldır o yakıyor", "\"Biraz daha istiyor. Hep biraz daha istiyor.\""],
    daykeeper: ["Gün Sayan", "Bitsin istiyor", "\"Her şey yarım saat önce bitti. Geç kaldınız.\""],
    chosen: ["Aday", "On üçüncü olsun diye büyütüldü", "\"Benden iyi misiniz, ona bakacağım. Buyurun, başlayın.\""],
    oldBearer: ["Bir Önceki", "Bir alev tuttu, yere bıraktı", "\"Sabah mı oldu? Öyleyse kim tutuyor onu?\""],
    lucan: ["Lucan Verros", "İkinci", "\"Kalkan yok. Seyirci yok. Öğrenelim bakalım.\""],
    fourFaces: ["Kendi yüzleriniz", "Alıştırma yapmışlar", "\"Kalk,\" diyor seninki."],
    choir: ["Koro", "Kırk kişi, tek ses", "\"Alevi söndüren... alevi söndüren...\""],
    her: ["Gözünü kapatınca gördüğün", "Onun mavi elbisesini giymiş", "\"Yüzüme bakmadın bile.\""],
    fear: ["Dünyanın Korkusu", "Onu tutan yok", "Bir şey söylemiyor. Herkes duyuyor."],
    you: ["{you}", "Olabileceğin hâl", "\"Kalkın,\" diyor, kalkıyorlar."],
  },
  /** Said once, as they begin on the thing they do to everybody. Each says where it will not reach. */
  great: {
    barrowKing: "\"Yatın,\" diyor hepinize, şefkatle. Sesi, içeri girdiğiniz yere kadar ulaşmıyor.",
    digger: "Sizi tek tek gözüyle ölçüyor. Toprak her yerde yumuşuyor, yalnız kenarlar sert.",
    lampwright: "Fenerin kapağını açıyor. \"Biraz daha, o kadar. Her birinizden.\" Kendi fenerinizin yanındayken sizi çekemiyor.",
    daykeeper: "Saymayı bırakmış, yukarı bakıyor. İçeri girdiğiniz yerde gün ışığından biraz kalmış.",
    chosen: "\"Şimdi son soruyu soracağım. Yanımda durmanız daha iyi olur.\"",
    oldBearer: "Elindekini yere bırakmak üzere. Orada birinin durduğunu görmüyor. Kendi fenerinin yanından ayrılma.",
    lucan: "\"Öyleyse hepiniz birden. Ortada kim kalacak, görelim.\"",
    choir: "Hepsi birden nefes alıyor. Yakınlarında durunca bunun yalnızca insan nefesi olduğu duyuluyor.",
    her: "\"Yüzüme bak.\" Hepiniz bakmaya başlıyorsunuz. Fenerin yanındayken bakmamak daha kolay.",
  },
  /** One line for each time a boss changes the fight. */
  phase: {
    grukthak: ["\"Daha! Uyanın, daha!\"", "\"ARKANIZDA DİYORUM.\""],
    redLedger: ["\"O zaman faizini de ekleyelim.\"", "\"Defterdesiniz. Herkes defterde.\""],
    barrowKing: ["\"Kalkın. Misafir var.\"", "\"Bırakın uyusunlar. BIRAKIN UYUSUNLAR.\""],
    digger: ["\"O kadar hafifti ki. O kadar hafifti ki.\"", "\"O BUNU GÖRMEYECEK.\""],
    lampwright: ["\"Kapıyı kapatın, söndüreceksiniz!\"", "\"Bu da yanar. Bunların hepsi yanar.\""],
    daykeeper: ["\"Salı. Hayır. Artık salı yok.\"", "\"Öğle,\" diyor Gün Sayan, hava kararıyor."],
    chosen: ["\"Çok iyiydi bu. Şimdi şunu yapmam gerekiyor.\"", "\"Doğru mu yapıyorum? DOĞRU MU YAPIYORUM?\""],
    oldBearer: ["\"O kadar ağırdı ki. Göreceksin.\"", "\"Ver onu. Bir tutayım. BİR KERE TUTAYIM YETER.\""],
    lucan: ["\"Daha iyisini yap. Sen bundan iyisin!\"", "\"İkinci olmayacağım. OLMAYACAĞIM.\""],
    choir: ["İnceden iki ses daha katılıyor.", "\"...alev olur, alev olur, alev olur...\""],
    her: ["\"İki gün yürüdüm.\"", "\"Söyle öyleyse. Kalk de. Bak bakalım hangimiz kalkıyor.\""],
    fear: ["Avludaki herkesin burnuna altı yaşındayken bildiği bir koku geliyor.", "Aeris sırtını kapalı kapıya vermiş, oradan ayrılmıyor. Kirel odunluğun yanından dolanıp geliyor, dönüp arkasına bakmıyor.", "O şey yere yatıyor. Her şey susuyor."],
    you: ["\"Üşüyor musun?\" diye soruyor o şey Aeris'e. Ses tıpatıp senin sesin.", "\"ÖYLEYSE ONU KİM TUTACAK?\""],
    hollow: ["\"...sen misin?\""],
  },
  /** When it gets up again, once a round, until there is only one thing left to try. */
  despair: [
    "Kalkıyor. Üstünde tek iz yok. Şimdi senin yüzünü takmış.",
    "\"Başını kestik,\" diyor Kirel. \"Kestiğimizi gözümle gördüm.\" O şey yine kalkıyor. \"Bunu nasıl öldüreceğiz?\"",
    "Braneth dua ediyor. Sonra susuyor, çünkü dua ettiği yerde artık kimse yok. O şey yine kalkıyor.",
  ],
  /** Before it is said, and after. */
  awaken: ["Açık kapıda duruyorsun. Işık yanından geçip karın üstüne yayılıyor. Avludaki herkes dönmüş sana bakıyor, kimse bir şey demiyor.\n\nDilinin ucunda tek bir kelime var. Bu sefer ne olduğunu biliyorsun.", "Evdeki bütün lambalar sönüyor, ama kimsenin lambaya ihtiyacı yok. Avlunun öbür ucunda o şey, bu gece ilk defa bir adım geri atıyor."],
  /** The last night, once the Fear has got up twice: the hall, the hand, and the door. */
  hall: {
    empty: "Han boş. Kapının öbür yanından onları duyuyorsun.",
    hand: "Elin kılıcın üstüne kapanıyor.",
    skip: "Dışarı çık",
    label: "Boş han. Ateşin üstündeki kılıcı al, sonra kapıya git.",
  },
  /** After the one blow. despair[0] says that nothing had left one before. */
  mark: "Üstünde bir iz var.",
  /** When he goes out early: whatever is loose goes into the Fear. Said before despair[0]. */
  into: "Avluda ve arkadaki yolda başıboş ne varsa kendi kılığını bırakıp onun içine giriyor. O şey hemen ayağa kalkıyor.",
  /** One a round after the blow: [nothing at all, faint, steady, full]. The move it brings is shown with it. */
  gift: {
    hills: [
      "Tepelerde kimse yok. Yine de ince bir ışık yoldan kendiliğinden inip seni buluyor.",
      "Tepede, ateşin başında: {names}. İnce bir ışık ta buraya kadar iniyor.",
      "Tepelerdeki ateşlerin başında seninkilerden {n} kişi var. Aralarında: {names}. Işık yoldan sana kadar kesilmeden iniyor.",
      "Tepeler boyunca {names} ve ötekiler, {n} kişi, ateşlerinin başında ayağa kalkıyor. Işık bir anda iniyor.",
    ],
    told: [
      "Kimseye akşamını vermedin. Ama bu evde herkes korktu, sen de döşemenin altından duydun.",
      "Birkaç akşam, {n} tane. {hero} bir kere sana korkmanın nasıl bir şey olduğunu anlattı, sen de sakladın.",
      "Ateşin başında {n} akşam. {hero'in} anlattığını da ötekilerin anlattığını da biliyorsun. Bilinen yük daha hafiftir.",
      "{n} akşam. Hepsinin korkusunu adıyla biliyorsun, en başta da {hero'in} korkusunu. Adı konan şeyi taşımak kolaydır.",
    ],
    word: [
      "Kapıda onlara hiçbir söz vermedin. Yine de gittiler. Sesini tanıyorlar.",
      "Kapıda söylediklerin hep doğru çıkmadı. Bunu hatırlıyorlar, yavaş kalkıyorlar.",
      "Kapıda söylediklerin çoğu zaman doğru çıktı. Şimdi konuşunca dinliyorlar.",
      "Kapıda söylediklerin defalarca doğru çıktı. Şimdi bir şey söylediğinde, o şey zaten olmuş oluyor.",
    ],
    leg: [
      "Bacaktakine pek dokunmadın. Yine de senindi, şimdi yavaş yavaş yukarı çıkıyor.",
      "Kara dizden kalçaya kadar çıkıyor, orada duruyor. Çok değil. Ama senin.",
      "Bacak topuktan yukarı yanıyor. Bu yıl ondan ne aldıysan geri geliyor, hem de epey.",
      "Hiçbir zaman yara değildi. Bir anda bütün bedenine yayılıyor, ayaklarının dibinde kar suya dönüyor.",
    ],
  },
  /** Whoever you lost, or nobody. */
  lost: ["Kalkıyorlar. Hepsi. Oysa sen yalnız avludakilere seslenmiştin.", "Çitin orada kimse yok. Hepsini hayatta tutmuşsun."],
  /** The first time that one of yours goes down in front of you, once you have begun to know what you could say. */
  fallen: ["{hero} yerde", "Ortalık birden sessizleşiyor. {hero} yüzükoyun yatıyor. Kalkacak olan nasıl yatar, bilirsin. Bu öyle değil.\n\nDilinin ucunda bir şey var. Dört yıldır orada. Tek bir kelime. Daha önce bir kere söylemiştin.", "Meydandaki bütün ateşler sönüyor. {hero} kalkıyor."],
  /** The same, when you are at home and see it in the fire. */
  fallenFire: "Han boş, ocaktaki ateş birden sessizleşiyor. Ateşin içinde {hero'i} görüyorsun, boyu parmağın kadar, yüzükoyun yatıyor. Kalkacak olan nasıl yatar, bilirsin. Bu öyle değil.\n\nDilinin ucunda bir şey var. Dört yıldır orada. Tek bir kelime. Daha önce bir kere söylemiştin.", getUp: "Kalk", hush: "Bir şey söyleme",
  given: "Kılıcı bırakıyorsun. İhtiyacın olmayacak. Gece uyanmış bir çocuğa gider gibi kollarını açıp o şeye doğru yürüyorsun. O kadar şaşırıyor ki karşı koymuyor.",
  faces: "Yoldan dört kişi geliyor. Hepsini yürüyüşünden tanıyorsun.",
  herself: "Aeris kalkıyor. Kimse ona bir şey dememişti.",
  rally: "Evde kalan herkes odunluğun yanından dolanıp geliyor. Kapı kapalı kalıyor.", rallyOld: "Önde Alev Taşıyıcıları, arkalarında evde kalan herkes, odunluğun yanından dolanıp geliyor. Kapı kapalı kalıyor.",
  end: {
    given: ["Sabah", "Sabah oluyor. İnce, sarı bir sabah; kimse ömründe bu kadar güzel bir şey görmedi. Karda ev kadar geniş, kara bir halka var, ortasında hiçbir şey yok.\n\nHava kararınca on iki yıldız hep birden çıkıyor, bir şey geçip gittikten sonra kapıya çıkan insanlar gibi. İnsanların korkusunu tutan kimse yok artık. Herkeste yalnız kendi korkusu var. O gece Aeris üşüyor, ona üşüyor musun diye soran yok. Türküyü baştan söylüyor, son kıtada bir sözü değiştiriyor: bir adı olur. Diken Ormanı'nda biri taşı çevirmiş, temiz yüzüne o adı kazımış: {you}."],
    risen: ["Ayın bir adı var", "On üç yıldızın on üçü de yine gökte. On ikisi eskisinden biraz daha yakın duruyor birbirine. Harl'da son ayın adı neydi diye tartışıyorlar, meğer herkes biliyormuş. Çocuklar uyuyor. Eski askerler uyuyor. Ölüler korkularını ıslak palto gibi kapıda bırakıyor, biri de ellerinden alıyor.\n\nOn üçüncünün bir zamanlar insan olduğunu hatırlayan yok. Eski hanı hep bir kadın işletmiş sanıyorlar. O kadın her yılın son gecesi pencereye bir lamba koyuyor, sofraya iki tabak. Sabah tabaklardan biri boş."],
    shared: ["Nöbet", "On üçüncü alev yine yanıyor, içinde tanrı yok. Yukarıda bir sandalye, bir battaniye, bir de Kirel'in yazısıyla bir ad listesi var. Her gece loncadan biri çıkıp orada oturuyor, dünyanın korkusunu tutuyor. Sabah bir başkası gelip, sen git yat, nöbet bende, diyor. Artık evde herkesin saçında bir tel beyaz var. Deliren olmadı. Korku da bir daha yürümedi.\n\nBaharda tepelerden yalınayak, yaşlı bir adam iniyor, elinde bir ışık. Altı bin yıldır oturmamış. Bahçe kapısında, \"Ben Öğle,\" diyor. \"Size verilen parayı ben ödemiştim, ineğin parası hariç. Sizinle ben de yukarı çıkmalıydım.\" Sonra, \"Bu evde nöbet devralınıyormuş, öyle duydum,\" diyor. Aeris önüne bir tabak koyuyor. Sen adamın arkasına, yola bakıyorsun. On bir kişi daha var, sıraya girmiş iniyorlar."],
    loosed: ["Öteki On İki", "Kız basamakta oturuyor, ayakları karda, sırtında senin palton. Alevi karda bulduğunda dokuz yaşındaymış. Biri alevi oraya bırakıp gitmiş. Kız, hiç ağır gelmediğini söylüyor. İnsanlar o kadar da çok korkmazmış. \"Ama tanrılar korkar,\" diyor. Öteki on iki tanrı, kendi korkularını altı bin yıl boyunca ona doldurmuş. Sonunda kız kalkıp kapı kapı yürümüş. O zaman içlerinden biri bir çiftliğe inip senin adını söylemiş, ineğin parasının üstünü de o tamamlamış, o gün hiç öğle olmamış. \"Bir tanrı neyden korkar ki?\" diyor Kirel. Kız sana bakıyor. \"Bir tanrıyı öldürmüş birinden.\"\n\n\"Yukarıda kimse sönmedi,\" diyor kız. \"Senden saklanıyorlardı.\" Sonra Aeris'in elinden tutup yukarı çıkıyor; sen gelene kadar ona göz kulak olacak. Sana incecik bir bacak, bir de eski kılıcın kaldı. Tepelerin üstünde on iki yıldız sırayla yanıyor, her biri dönüp sana bakıyor. \"Kaç etti?\" diyor Kirel. Çizmelerini bağlamaya başlamış bile."],
  },
  /** One line for every morning that you have not seen. */
  unseen: { given: "Kılıcı bırakabilirdin.", risen: "Gökte tam senin boyunda bir boşluk vardı.", shared: "Evdekiler seni seviyorsa, Aeris'e de gerçeği söylediysen, biri elini uzatır.", loosed: "Kendisine yat denmiş biri daha vardı." },
  epilogue: "Sonra ne oldu", again: "Son geceye yeniden gir",
  fate: {
    you: {
      given: "Diken Ormanı'nda, büyük çamın altında bir taşı var. Taşın önü hep süpürülmüş.",
      risen: "Karanlıkta, oradadır. Gece yeterince uzun uyanık yatan onu fark eder. Neyden korktuğunu söylemesi yeter.",
      shared: "Artık çoğu gece uyuyor. En uzun gecenin nöbetini her yıl kendisi tutuyor, kimseye bırakmıyor.",
      loosed: "Baharda tepelere çıktı; incecik bir bacak, eski bir kılıç, bir de kimsenin yenemediği o dört kişiyle.",
      lost: "Sonunda elinde kılıçla dışarı çıktı, avludaki herkes gördü. Kapı hâlâ açık. Kapatan olmadı.",
      ruin: "Anahtarları çiviye astı, kapıyı çekti, evine, Aeris'in yanına döndü. Ateş bahçe kapısına kadar peşinden geldi.",
    },
    lived: "O kış kaldı, ertesi kış da. Nereli olduğunu öğrenen olmadı.",
    orrin: "O adda kırk kişi vardı. Taht'a mektup yazıp ötekileri sormuş. Yemeğini sofrada yiyor.",
    died: "Yol kenarında bir taşı, üstünde de bir lamba var. Lambayı yakmak birinin işi.",
    left: [
      "Ötekilerden bir gece fazla kaldı, yerleri süpürdü.",
      "Hiçbir şey almadı. Bardağını yıkayıp tezgâha ters bıraktı.",
      "Güneye gitti. Bir kere yazıp ateş hâlâ yanıyor mu diye sordu.",
      "Yolun dönemecinde durup duman gözden kaybolana kadar baktı.",
      "Dokuz gecelik ücreti içeride kaldı, kimseye sözünü etmedi.",
      "En uzun gecede görülmüş, elinde lamba, ters yöne gidiyormuş.",
    ],
    walks: "Bir kere daha görülmüş, çok uzakta, ötekilerle kuzeye yürüyormuş.",
  },
};
