/** What the notice says, and what they tell you when they come home, in Turkish. In the order of the titles in tr.world.ts. */
type Job = [string, string];
export const jobs: Record<string, Job[]> = {
  marsh: [
    ["Goblinler çaldıklarını yemeyi bırakmış. Her akşam kampın arkasındaki çukura taşıyor, elleri boş dönüyorlar.", "Çukur ekmek doluydu, hiçbir şey dokunmamıştı. Goblinlere sofrada birine yer ayırmaları söylenmiş."],
    ["Low Sallow'da arpa hâlâ tarlada, karın altında, kapkara. Ambarda goblinler var. Evde kimse yok.", "Goblinler ambardan çıktı. Evin kapısında arabacıya bir not vardı, süt için. Pazartesiden sonra yok, yazıyordu."],
    ["Buzun altında ışıklar görmüşler, sıra sıra, kuzeye gidiyormuş. Goblinler peşlerine takılmaya başlamış.", "Bataklık gazıydı, diyorlar. Hepsi söylüyor, birbiri ardına, sen sormadan."],
    ["Salcı geçen kış çıkıp gittiğinden beri sal bağlı duruyor. Bu kıyıdaki çanı çal, karşıdan hâlâ biri cevap verir.", "İp goblinlerin elindeymiş. Çanı bu açıklıyor. Çoğu geceninkini."],
    ["Değirmenci gitti, çark bir aydır donuk. Karanlık çökünce taşların döndüğü duyuluyor.", "Goblinlermiş, kemik öğütüyorlarmış. Çarkı onlar onarmamış. Kimsenin onarmadığına yemin ettiler."],
    ["Pes bir sesi var, bir tek o şarkıyı biliyor. Goblinler yerin etrafına çit çekmiş.", "Çamurda bir delik vardı, içinden ılık hava geliyordu. Doldurdular. Bütün gün sürdü."],
  ],
  wood: [
    ["Geceleri sokak boyunca gidiyor, her kapıda duruyor. Hiçbirini zorlamamış. Dün gece bir ışık eksikti, orada daha uzun bekledi.", "Yaşlıydı, bir deri bir kemikti, ayağına tel dolanmıştı. Uyuduğu yeri buldular. Oradan senin bacan görünüyor."],
    ["Ashing'deki dul kadın bir haftadır oduna çıkmıyor. Kendisi durunca onun da durduğunu söylüyor.", "Bir şey ısınmak için oraya yuva yapmış. Kadın odunun birazı olduğu gibi kalsın istedi."],
    ["Açıklığın kenarında beş çift, yan yana, burunları ağaçlara dönük. Ocaklar hâlâ yanıyordu. O günden beri hayvanlar iyice sokuldu.", "Hayvanları kovaladılar, çıplak ayak izlerini dereye kadar sürdüler. Karşı kıyıda iz yoktu."],
    ["Patika boyunca her ağaçta, el hizasında. Biri eve yolunu yoklaya yoklaya bulmaya çalışmış gibi.", "Isıran şey öldü. Yolunu yoklayan da son ağaca kadar gelebilmiş."],
    ["Harl'da bir inek ağaçların arasına girdi. Dam yüksekliğinde, sarılmış, asılı buldular. Şimdi kuyuya giden yol bir uçtan bir uca beyaz.", "Kuyuya kadar yaktılar. En kalın yeri kuzey yanıydı. O yanda yakalanacak bir şey yoktu."],
    ["Avcı otuz tuzak kurmuş, biri dışında hepsinden dönmüş. Sonuncusuna başkası baksın diye para veriyor.", "Bir çizmenin üstüne kapanmıştı. Gerisini hayvanlar halletmiş. Avcı parayı çizmeye bakmadan saydı."],
  ],
  road: [
    ["Geçiş kulübesi iki kıştır boş. Üst pencerede ışık var, birileri de geçiş parası topluyor.", "Haydutlarmış. Lambayı geldiklerinde yanar bulduklarına, bir kez olsun yağ koymadıklarına yemin ettiler."],
    ["Altı araba, demirine kadar yanmış. Kapılar iple bağlanmış, düğümler iç taraftaymış. Kalanı eşeleyen adamlar görülmüş.", "Leşçiler gitti. Arabacıların neyi dışarıda tutmaya çalıştığını kimse bilmiyor."],
    ["Marrow Cross'taki şapele altmış davetli girdi, paltoları hâlâ orada. Avluda atları satan adamlar var.", "Atlar yuvasına döndü. Şapelde biri pastayı kesmişti, her tabakta bir dilim vardı, kimse kendininkine dokunmamıştı."],
    ["Paralarını alıyor, düzgünce yatırıyor, gözlerini kapatıyor. Sağ kalan birine, korktukları şeyi görmesinler diye yaptığını söylemiş.", "Yol boyu konuştu. Yalnız orada yatar bulduklarını soymuş, öyle dedi. Çok kişiymiş."],
    ["Geçit yolundan on bir araba tuz kendi başına indi, sırasını bozmadan, arabacıların hep durduğu yerde durdu. Başında kimse olmadığını başkaları da fark etti.", "Tuz sağlam. Katırları kuzeye döndürmek mümkün değil. Kim denerse denesin, ne verirse versin."],
    ["Muhtar dört yol ağzında dokuz kişi astırdı, dokuz ip bağlattı. Şimdi ağacın altında bir çete var, kimseyi sayacak kadar yaklaştırmıyorlar.", "İnsanları uzak tutsunlar diye para almışlar, parayı kimin verdiği söylenmemiş. Onuncu ip yeniydi, üstünde bir ad vardı. Sen sormadan yaktılar."],
  ],
  barrows: [
    ["Eski kapılardan biri açık duruyor, önündeki kar çiğnenmiş, dümdüz. İzlerin hepsi dışarı çıkıyor.", "Bulabildiklerini yerine koydular, kapıyı kapattılar. Sonra biri yoklayacak mı diye orada biraz beklediler."],
    ["Pazartesi kazmaya çıktı, küreksiz indi. Birinin çoktan başlamış olduğunu söylüyor, öbür taraftan.", "Kürek çimenin üstünde dikili duruyordu, tertemiz. Eve, sahibine getirdiler. Sizde kalsın, dedi."],
    ["Her sabah yolda kemikler var, uç uca dizilmiş. Her sabah biraz daha aşağıdalar.", "Kıpırdamadan duranları topladılar, gerisini kırdılar. Dizi senin kapını gösteriyordu."],
    ["Höyükleri soyan adam her şeyi yerine koydu: yüzükleri, kupaları, tarakları. İşe yaramadı. Hâlâ evine geliyorlar.", "Yüzüklerin peşinde değillermiş. Ona bir şey sormak istemişler, öyle diyor. O da evde yokmuş gibi yapmış."],
    ["En eski mezarın üstünde bir taş var, altında bir şey vuruyor, büyük bir sabırla. Çobanlar artık oraya çıkmıyor.", "Şimdi sessiz. Bunun için taşı kaldırmaları gerekti. Taşın alt yüzünde biri çetele tutmuştu."],
    ["Büyük tepede toprak kaydı. Koyunların hepsi aynı yöne dönüp yatıyor, ölüler de erken kalkmaya başladı.", "Onları yeniden yatırdılar. Tepenin içinden, çok derinden, biri teşekkür etti."],
  ],
  pass: [
    ["Köpekler kızağı kendi başlarına eve getirdi. Kürkler hâlâ sıcaktı. Dizginler kesilmemiş, bırakılmıştı.", "Kızağın peşindeki şeyi öldürdüler. Adamı kovalamıyormuş. Adamla arasını açık tutuyormuş."],
    ["Yüksek barınaktan duman tütüyor, orada onu yakacak kimse yok. Çevresinde bir şeyler oturuyor, halka olmuş.", "Halka dağıldı. Ateşte hiç odun yokmuş. Birbirlerine baktılar, sonra sana söylemeye karar verdiler."],
    ["Geçidin omzundan kar koptu, ağaçları da götürdü. Altından bir yol çıktı, bir de sıra sıra kapılar.", "Kapılara yaslanıp uyuyan şeyler öldü. Arkalarında yalnız kar vardı. Her birinin iç yanında, el hizasında, iki çivi deliği."],
    ["Bütün gün sırtta, göz önünde oturuyorlar. Alacakaranlıkta sayıları azalıyor. Köyün dört gecelik lamba yağı kaldı.", "Sırt boş. Köy lambaları söndürdü, sonra yine yaktı. Nedenini kimse söylemek istemiyor."],
    ["Yukarıda on bir kişi kara gömüldü. Sobaları iyi, kapıları kötü. Orada bir şey kapıyı öğrenmiş.", "On biri de indi. İçlerinden biri dönüp dönüp en arkada kim var diye bakıyor."],
    ["Buzulun altındaki handa camlar her gece buğulanıyor, bir ağız yüksekliğinde. Dıştan.", "Uyumayıp beklediler, geldi. Sabah silinecek bir cam daha vardı. İkinci katta."],
  ],
  deep: [
    ["Kayanın altında biri dört sesle şarkı söylüyor, salıdan beri nefes almak için durmadı.", "Susturdular. Kendilerinin de mırıldandığını ancak eve yaklaşınca fark ettiler."],
    ["Köydeki bütün aynalar duvara çevrilmiş. Çok iyiyiz, diyorlar, içeri buyurmaz mısınız.", "İçeri girmediler. Kapıların ardında duran şey sonunda onların yanına çıktı."],
    ["Son köyden çıkan yol, üstünde bir sürü çıplak ayak izi. Hiçbiri geri inmemiş.", "İzler nereye kadar çıktıysa oraya kadar çıktılar. Tepede herkes yüzünü senin bacana dönmüştü."],
    ["Her gece çevresine diz çöküp korktuklarını geri al diye yalvarıyorlar. Dün gece cevap verdi.", "Kuyunun üstü örtüldü. Diz çökenlerden bazılarının hâlâ bir adı vardı. Kalktılar, evin yolunu sordular."],
    ["Karanlığın kıyısında bir lamba vardı, bir de işi onu doldurmak olan bir adam. Pazar günü söndü.", "Yeniden yaktılar. Adam altında oturuyordu, yağ kucağındaydı, üşümüyordu."],
    ["Üç yolcuyu durdurup seni sormuş: uyuyor muymuşsun, ateş geceye saklanıyor muymuş. Pek nazikmiş.", "Bir daha sormayacak. Onların adlarını da biliyordu, sonuna kadar da adlarıyla konuştu."],
  ],
  delve: [
    ["Değirmenin mahzenini su basmış. Su hamam gibi sıcak, altında bir merdiven var.", "Çıktıklarında su çekilmişti. Suyun izi tavandaydı."],
    ["Ne bir şirket var, ne bir moloz yığını, işçileri hatırlayan da yok. Direklerin hepsi taze ağaç.", "Taşıyabildiklerini çıkardılar. Aşağıdaki her kazma solak bir el için yapılmıştı."],
    ["Aziz Orrin'in kütüphanesi yüz yıl önce tepenin altında kaldı. Bu hafta kuyudan bir sayfa çıktı, mürekkebi ellere bulaştı.", "Sıralar boştu, iskemlelerden biri sıcaktı. Sıranın üstündekini okumadılar."],
    ["Marrow Cross'taki yanık hanın altında kırk basamaklı bir merdiven var. Çıkarken de sayın.", "İnerken kırk saydılar, çıkarken kırk bir. Bunu konuşmamaya karar verdiler."],
    ["Ölü evlerden eşya satın alır, her birine etiket bağlardı. Bir odayı kilitledi, anahtarını bir daha görmeyeceği birine verdi.", "İçerideki etiketlerin hepsi sıralıydı. Sonuncusu boştu, boş bir sandalyeye bağlanmıştı."],
    ["Kuyunun yarısında bir kapı var, önünde bir eşik, eşik de süpürülmüş.", "Evde kimse yoktu. Masada iki bardak vardı. Çıkarken kapıyı çekmeye dikkat ettiler."],
  ],
};

/** [ilanda, tahtada adı, başına gelmemesi gereken] */
export const aim: Record<string, string[]> = {
  "marsh:1": ["Biri ahır kapısının arkasından emir veriyor. O düşerse ötekiler kaçar.", "Ahır kapılı olan"],
  "marsh:3": ["Sal ipin üstünde kendi kendine geliyor. Kıyıya varana kadar durun."],
  "wood:0": ["Size lazım olan yaşlısı. Ötekiler yalnız peşinden gider.", "Yaşlı kurt"],
  "wood:1": ["Dul kadın evde oturmadı. Yaşaması lazım.", "Dul kadın", "Dul kadın yaşamalı"],
  "road:3": ["Artık yalnız değil. O olmazsa ötekiler yolda duran birkaç adam.", "Göz kapatan"],
  "road:4": ["Katırlar acele etmiyor, ötekiler arabaların başına varmış bile.", "Tuz", "Tuz arabası ayakta kalmalı"],
  "barrows:3": ["Kendini içeri kilitlemiş. Kapısı tek başına dayanmaz.", "Adamın kapısı", "Kapısı dayanmalı"],
  "barrows:4": ["Taşı kaldırmak zaman alır. Kaldıranlara kimse yaklaşmasın."],
  "pass:0": ["Biri ötekilerin arkasından, mesafesini bozmadan yürüyor. İşte o.", "Kızağın peşindeki"],
  "pass:4": ["On bir kişi iple aşağı inecek. Onlara zaman kazandırın."],
  "deep:3": ["Cevap veren yalnız biri. Ötekiler diz çökmüş insanlar.", "Kuyudan cevap veren"],
  "deep:4": ["Birinin lambayı doldurup yakması lazım. Ne kadar sürerse o kadar."],
  owed: ["Bunun hesabı {name'e} verilecek. O düşerse ötekiler kaçar.", "{name'i} öldüren"],
  hill: ["Ateş tutuşana kadar başında durun."],
  reclaim: ["Tepede bir ateş yakın, tutuşana kadar başında durun."],
  "tale:halla": ["Başlarında Çavuş Pell var. O düşerse ötekiler silah bırakır.", "Çavuş Pell"],
  "tale:yorick": ["İri olan ne yaparsa ötekiler de onu yapar. Hep öyleydi.", "İri olan"],
  "tale:shautha": ["Konuşmak istediği Oghul. Ötekiler onun hatırına orada.", "Oghul"],
  "tale:sylvar": ["Parayı biri almış, ötekilere o ödüyor.", "Parayı alan"],
  "tale:vola": ["Defteri tutan Perrin. Ötekiler yalnız parayı taşıyor.", "Perrin"],
  "tale:edmund": ["Bir zamanlar durmadığı yerde duracak. Yanında durun."],
  "tale:vaelis": ["Kapı kapanacak, menteşeler eski. Kapanana kadar tutun."],
  "tale:elowen": ["Adımlar az ileride kesilmiş. Elowen oraya varana kadar kurtları uzak tutun."],
  "tale:krusk": ["Çatı arasında on dokuz kişi uyuyor. Kapı yanmamalı.", "Değirmenin kapısı", "Değirmenin kapısı dayanmalı"],
  "tale:torga": ["Bir mezarın üstünde yalnız tahta var. Ona yaklaşmasınlar.", "Duvar dibindeki mezar", "Tahtalar dayanmalı"],
  "tale:leof": ["Kızı ipiyle birlikte getirmişler. Yaşaması lazım.", "Kız", "Kız yaşamalı"],
  "tale:norri": ["Osk, Dree ve Bettan kenara çekilemez.", "Osk, Dree ve Bettan", "Üçüne hiçbir şey değmemeli"],
};

/** Two hills to a country. What they are called, who is asking, and what came of it. */
export const hills: Record<string, [name: string, ask: string, lit: string][]> = {
  marsh: [
    ["Salın yukarısındaki tepe", "Çevredeki tek kuru yer orası. Salın oradakiler yukarı beş kapı, bir de beşik çıkarmış. Bir türlü tutuşturamıyorlar.", "Sudan bakınca bir pencereye benziyor. Biri salın çanını yerine asmış."],
    ["Kara arpanın oradaki tepe", "Arpadan ne kaldıysa biçip yığmışlar. Goblinler yanına yaklaşmıyor. Tepenin eteğinde durmuş, karanlığı bekliyorlar.", "Çok duman çıkardı, ekmek gibi koktu. İnsanlar bunun için kapıya çıktı."],
  ],
  wood: [
    ["Kömürcülerin tepesi", "Çizmelerini almaya dönmüşler. Bir hafta yanan ateş nasıl kurulur, bilirler. Ağaçlarla aralarında duracak birilerini istiyorlar.", "Üstü çimle örtülü, kimse dokunmasa bir hafta yanar. Yine de başından ayrılmadılar."],
    ["Taşın arkasındaki tepe", "Diken Ormanı'nda bir mezar var, insanlar oraya yürümeye başladı. Arkasındaki tepede ateş istiyorlar, dönüş yolunu bulmak için. Kimin mezarı olduğunu onlara söyleyen yok.", "Sonunda on dört kişi olmuşlardı. Taşın kimin olduğunu biri bile sormadı."],
  ],
  road: [
    ["Taş ocağının yanındaki tepe", "Ocakçılar kendi arabalarını yığmış. Geceleri biri geliyor, karanlık kalsın diye para teklif ediyor.", "Arabalar sabaha kadar yandı. Parayı alanlar, aldıklarını sıradaki tepeye verdi."],
    ["Darağacı tepesi", "Burada dokuz adam vardı, bir de on ip. Kirişi indirdiler, çünkü yolun en kuru odunu o.", "Orada bir şeyin yanmasına ilk defa sevinen oldu."],
  ],
  barrows: [
    ["Mezarcının tepesi", "Sedyeyi, çanın iskelesini, üstünde oturduğu sırayı yukarı taşımış. Aşağıdakiler ışıktan rahatsız olmaz, diyor. Rahatsız olan başka bir şey.", "Ölüler kendi taraflarında kaldı. Mezarcı hepsine adıyla iyi geceler diledi."],
    ["İçinde kapı olan tepe", "Bir kralın tepesi, kral da evde. Ateşi damına kuracaklar. Önce kapıdan izin istemişler.", "Kapıya vuran olmadı. Ateş tutuşunca, içeride biri sandalyesini yaklaştırdı."],
  ],
  pass: [
    ["Yüksek barınağın üstündeki tepe", "Bir zamanlar on bir kişi oradan iple inmişti. Dördü ipi alıp geri çıktı, yakmak için.", "Geçidin iki yanından da görünüyor. Gün ışımadan, öte yanda biri karşılık olarak bir tane yaktı."],
    ["Kurtların oturduğu tepe", "Her gece tepede halka olup oturuyor, yıldızların olduğu yere bakıyorlar. Orayı vermek istemeyecekler.", "Kurtlar biraz öteye gidip yine oturdu. Şimdi ona bakıyorlar."],
  ],
  deep: [
    ["Çiftliğin üstündeki tepe", "O mutfakta bir gece uyumuştun. Masadan ne kaldıysa yukarı taşınmış, sandalyeler de. Kimin taşıdığını bilen yok.", "Bütün Vadi görünüyor. Kırk ev var. Birinde, biri perdeyi çekti."],
    ["En uzaktaki tepe", "Üstünden dördünüzün durduğu yer görünüyor. Hâlâ ot bitmiyor. Birinin sabaha kadar sırtını oraya verip oturması lazım.", "Sabaha kadar sırtları dönük oturdular. Bir daha oraya gönderilmemeyi istediler."],
  ],
};
