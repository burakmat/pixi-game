/** What the notice says, and what they tell you when they come home, in Turkish. In the order of the titles in tr.world.ts. */
type Job = [string, string];
export const jobs: Record<string, Job[]> = {
  marsh: [
    ["Goblinler çaldıklarını artık yemiyor. Her akşam hepsini kampın arkasındaki bir çukura taşıyıp eli boş dönüyorlar.", "Kampın arkasındaki çukur ekmek doluydu, hiçbirine dokunulmamıştı. Goblinlere, gelecek biri için sofra kurup bırakmaları söylenmiş."],
    ["Low Sallow'da arpa biçilmemiş, karın altında kararmış. Ambara goblinler yerleşmiş. Evde kimse yok.", "Goblinleri ambardan çıkardılar. Evin kapısında süt arabacısına bir not bırakılmıştı: \"Pazartesiden sonra süt bırakma.\""],
    ["İnsanlar buzun altında, sıra hâlinde kuzeye giden ışıklar görmüş. Goblinler de bu ışıkların peşine takılmaya başlamış.", "Bataklık gazıydı, diyorlar. Sen daha sormadan hepsi sırayla aynı şeyi söylüyor."],
    ["Salcı geçen kış çekip gitti, sal o günden beri bağlı. Ama bu kıyıdaki çanı çalınca karşıdan hâlâ bir çan karşılık veriyor.", "Karşı kıyıdaki çanın ipini goblinler çekiyormuş. Çanın çoğu gece neden çaldığı böylece anlaşıldı."],
    ["Değirmenci gitti, çark bir aydır buz tutmuş, dönmüyor. Yine de geceleri taşların döndüğü duyuluyor.", "Goblinler kemik öğütüyormuş. Ama çarkın buzunu onlar çözmemiş. Kimsenin çözmediğine yemin ettiler."],
    ["Çamurun altında biri pes sesle hep aynı şarkıyı söylüyor. Goblinler oranın çevresine çit çekmiş.", "Çamurda içinden ılık hava gelen bir delik vardı. Deliği doldurdular. Bütün gün sürdü."],
  ],
  wood: [
    ["Geceleri bir kurt köyün sokağında dolaşıp her kapıda duruyor. Hiçbirini zorlamamış. Dün gece evlerden birinin ışığı yanmıyordu, kurt orada daha uzun bekledi.", "Yaşlı, bir deri bir kemik bir kurttu, ayağına tel dolanmıştı. Yattığı yeri buldular. Oradan senin bacan görünüyor."],
    ["Ashing'deki dul kadın bir haftadır odun yığınına yaklaşmıyor. Yığının içinde bir şey soluk alıyormuş, kadın soluğunu tutunca o da tutuyormuş.", "Bir şey ısınmak için odunların arasına yuva yapmış. Dul kadın odunun birazına dokunulmamasını istedi."],
    ["Kömürcülerin açıklığında yan yana beş çift çizme bulundu, burunları ağaçlara dönük. Ocaklar hâlâ yanıyordu, kömürcüler ise yoktu. O günden beri hayvanlar iyice sokuldu.", "Hayvanları kovdular, sonra çıplak ayak izlerini dereye kadar sürdüler. Karşı kıyıda hiç iz yoktu."],
    ["Patika boyunca her ağaçta, el hizasında kan var. Sanki biri ağaçlara tutuna tutuna evini bulmaya çalışmış.", "O kişiyi ısıran hayvan öldü. Ağaçlara tutuna tutuna evini arayan ise ancak son ağaca kadar gelebilmiş."],
    ["Harl'da bir inek ormana girmiş. Onu dam yüksekliğinde, ağa sarılmış, asılı buldular. Şimdi kuyuya giden yol baştan başa bembeyaz ağla örtülü.", "Ağları kuyuya kadar yakıp temizlediler. En kalını kuzey taraftaydı, oysa orada yakalanacak bir şey yoktu."],
    ["Avcı otuz tuzak kurmuş, biri dışında hepsine bakıp dönmüş. Sonuncusuna başkası baksın diye para veriyor.", "Son tuzak bir çizmenin üstüne kapanmıştı. Gerisini hayvanlar yemiş. Avcı parayı çizmeye bakmadan saydı."],
  ],
  road: [
    ["Geçiş kulübesi iki kıştır boş. Şimdi üst pencerede ışık var, birileri de geçiş parası topluyor.", "Haydutlarmış. Geldiklerinde lambayı yanar bulduklarına, bir kez bile yağ koymadıklarına yemin ettiler."],
    ["Yolda demirine kadar yanmış altı araba duruyor. Kapıları iple içeriden bağlanmış. Birtakım adamlar arabalarda kalanları yağmalıyor.", "Arabaları yağmalayanları kovdular. Arabacıların neyi dışarıda tutmaya çalıştığını bilen yok."],
    ["Marrow Cross'ta altmış davetli bir düğün için şapele girmiş, paltoları hâlâ orada. Avluda birtakım adamlar davetlilerin atlarını satıyor.", "Atlar ahırlarına döndü. Şapelde biri pastayı kesmişti. Her tabakta bir dilim vardı, kimse kendininkine dokunmamıştı."],
    ["Bir soyguncu parasını aldığı yolcuyu düzgünce yatırıp gözlerini kapatıyor. Sağ kalan bir yolcuya bunu, korktuğu şeyi görmesin diye yaptığını söylemiş.", "Soyguncu yol boyunca konuştu. Yalnız zaten yerde yatar bulduklarını soyduğunu söyledi. Böyle bulduğu çok kişi varmış."],
    ["On bir tuz arabası geçit yolundan arabacısız indi, sırasını bozmadan, hep mola verilen yerde durdu. Başlarında kimse olmadığını başkaları da fark etmiş.", "Tuz sağlam. Ama kim ne yaparsa yapsın, katırlar kuzeye dönmüyor."],
    ["Yargıç dört yol ağzında dokuz kişiyi astırmış, dokuz ip kullanmış. Şimdi ağacın altında bir çete var, ipleri sayabilecek kadar kimseyi yaklaştırmıyorlar.", "Çete, insanları uzak tutmak için para almış, ama parayı kimin verdiğini bilmiyor. Onuncu ip yeniydi, üstünde bir ad vardı. Seninkiler sen daha sormadan ipi yaktı."],
  ],
  barrows: [
    ["Höyüklerin eski kapılarından biri açık, önündeki kar çiğnenip düzleşmiş. İzlerin hepsi içeriden dışarı çıkıyor.", "Bulabildikleri ölüleri yerine koyup kapıyı kapattılar. Sonra içeriden kapıyı zorlayan olacak mı diye biraz beklediler."],
    ["Mezarcı pazartesi mezar kazmaya çıktı, küreksiz döndü. Anlattığına göre biri kazmaya çoktan başlamış, hem de mezarın içinden.", "Kürek tertemiz, çimene saplı duruyordu. Alıp mezarcıya götürdüler. Mezarcı, \"Sizde kalsın,\" dedi."],
    ["Her sabah yolda uç uca dizilmiş kemikler var. Dizi her sabah köye doğru biraz daha iniyor.", "Kıpırdamayan kemikleri topladılar, gerisini kırdılar. Kemik dizisi senin kapını gösteriyormuş."],
    ["Höyükleri soyan adam aldığı her şeyi yerine koymuş: yüzükleri, kupaları, tarakları. İşe yaramamış, ölüler hâlâ evine geliyor.", "Ölüler yüzüklerin peşinde değilmiş. Adama bir şey sormak istemişler, o da evde yokmuş gibi yapmış. Öyle anlatıyor."],
    ["En eski mezarın üstündeki taş kapağın altından biri büyük bir sabırla vuruyor. Çobanlar artık oraya çıkmıyor.", "Artık ses gelmiyor. Bunun için kapağı kaldırmaları gerekti. Kapağın alt yüzüne biri çentik atıp gün saymıştı."],
    ["Büyük höyükte toprak kaydı. Koyunların hepsi aynı yöne dönüp yatıyor, ölüler de vaktinden erken kalkmaya başladı.", "Ölüleri yeniden yatırdılar. Höyüğün çok derinlerinden biri teşekkür etti."],
  ],
  pass: [
    ["Köpekler kızağı sürücüsüz eve getirdi. Kızaktaki kürkler hâlâ sıcaktı. Dizginler kesilmemiş, sürücü bırakmış.", "Kızağın peşindeki yaratığı öldürdüler. Yaratık, sürücüyü kovalamıyormuş. Onu hep aynı uzaklıktan izliyormuş."],
    ["Yüksek barınaktan duman tütüyor, oysa orada ateş yakacak kimse yok. Barınağın çevresinde bir şeyler halka olmuş oturuyor.", "Barınağın çevresinde halka olup oturanları dağıttılar. İçerideki ateşte hiç odun yokmuş. Birbirlerine baktılar, sonra bunu sana söylemeye karar verdiler."],
    ["Geçidin yamacından çığ koptu, ağaçları da götürdü. Karın altından bir yol, bir de sıra sıra kapılar çıktı.", "Kapılara yaslanıp uyuyan yaratıklar öldü. Kapıların arkasında yalnız kar vardı. Her kapının iç yüzünde, el hizasında iki çivi deliği var."],
    ["Ak kurtlar bütün gün köyün üstündeki sırtta oturuyor, akşama doğru sayıları azalıyor. Köyde dört gecelik lamba yağı kaldı.", "Köyün üstündeki sırtta kurt kalmadı. Köylüler lambaları söndürdü, sonra yine yaktı. Nedenini kimse söylemek istemiyor."],
    ["On bir kişi kar yüzünden yüksek barınakta mahsur kaldı. Sobaları iyi, kapıları çürük. Dışarıdaki bir şey kapının çürük olduğunu öğrenmiş.", "On bir kişinin hepsi aşağı indi. İçlerinden biri dönüp dönüp en arkada kim var diye bakıyor."],
    ["Buzulun altındaki handa camlar her gece bir insanın ağzı hizasında buğulanıyor. Buğu dışarıdan.", "Uyumayıp beklediler, camlara soluyan şey de geldi. Sabah silinecek bir cam daha vardı, ikinci kattaydı."],
  ],
  deep: [
    ["Kayanın altında bir koro dört sesle şarkı söylüyor, salıdan beri bir kez bile soluklanmadı.", "Susturdular. Kendilerinin de mırıldandığını eve yaklaşınca fark ettiler."],
    ["Köydeki bütün aynalar duvara çevrilmiş. \"Biz çok iyiyiz,\" diyor köylüler. \"İçeri buyurmaz mısınız?\"", "İçeri girmediler. Sonunda kapıların arkasında duranlar dışarı çıkıp üstlerine geldi."],
    ["Son köyden yukarı giden yolda pek çok çıplak ayak izi var. Hiçbiri geri dönmemiş.", "İzler nereye kadar gittiyse oraya kadar çıktılar. Tepedeki herkes yüzünü senin bacana dönmüştü."],
    ["İnsanlar her gece bir kuyunun başında diz çöküyor, korktukları şeyi geri alsın diye kuyuya yalvarıyor. Dün gece kuyudan cevap geldi.", "Kuyunun üstü kapatıldı. Diz çökenlerden bazıları adlarını hâlâ hatırlıyordu. Kalkıp evin yolunu sordular."],
    ["Karanlığın kıyısında bir lamba, bir de onu doldurmakla görevli bir adam vardı. Lamba pazar günü söndü.", "Lambayı yeniden yaktılar. Lambayı dolduran adam altında oturuyordu, yağ kabı kucağındaydı. Teni soğuk değildi."],
    ["Yolda bir şey üç yolcuyu durdurup seni sormuş: uyuyor muymuşsun, ateş geceleri yanık mı kalıyormuş. Pek nazikmiş.", "Bir daha sormayacak. Seninkilerin adlarını da biliyordu, sonuna kadar onlara adlarıyla seslendi."],
  ],
  delve: [
    ["Değirmenin mahzenini su basmış. Su hamam gibi sıcak, altında bir merdiven var.", "Yukarı çıktıklarında su çekilmişti. Suyun izi tavandaydı."],
    ["Kimsenin kazmadığı bir maden. Ne sahibi var, ne moloz yığını, orada çalışan birini hatırlayan da yok. Direklerin hepsi yeni tahta.", "Taşıyabildiklerini çıkardılar. Aşağıdaki bütün kazmalar solaklar için yapılmıştı."],
    ["Aziz Orrin Tarikatı'nın kütüphanesi yüz yıl önce tepenin altında kaldı. Bu hafta kuyudan bir sayfa çıktı, mürekkebi hâlâ ele bulaşıyor.", "Okuma masaları boştu, iskemlelerden biri sıcaktı. Masada duran yazıyı okumadılar."],
    ["Marrow Cross'taki yanık hanın altında kırk basamaklı bir merdiven var. Çıkarken de basamakları sayın.", "İnerken kırk saydılar, çıkarken kırk bir. Bunu konuşmamaya karar verdiler."],
    ["Bir koleksiyoncu, sahipleri ölmüş evlerden eşya alır, her birine etiket bağlardı. Bir odayı kilitleyip anahtarını bir daha görmeyeceği birine vermiş.", "Odadaki etiketlerin hepsi sıralıydı. Sonuncusu boştu, boş bir sandalyeye bağlanmıştı."],
    ["Kuyunun yarı derinliğinde bir kapı var, önünde de süpürülmüş bir eşik.", "İçeride kimse yoktu. Masada iki bardak duruyordu. Çıkarken kapıyı örtmeyi unutmadılar."],
  ],
};

/** [ilanda, tahtada adı, başına gelmemesi gereken] */
export const aim: Record<string, string[]> = {
  "marsh:1": ["Biri ahır kapısını kalkan yapmış, arkasından emir veriyor. O düşerse ötekiler kaçar.", "Kapı taşıyan goblin"],
  "marsh:3": ["Sal ip boyunca kendi kendine geliyor. O yanaşana kadar kıyıyı tutun."],
  "wood:0": ["Asıl hedefiniz yaşlı kurt. Ötekiler yalnızca onun peşinden gidiyor.", "Yaşlı kurt"],
  "wood:1": ["Dul kadın evde durmadı, dışarı çıktı. Sağ kalmalı.", "Dul kadın", "Dul kadın yaşamalı"],
  "road:3": ["Soyguncu artık yalnız değil. O olmazsa yanındakiler sıradan birkaç adam.", "Göz kapatan soyguncu"],
  "road:4": ["Katırlar ağır yürüyor, düşmanlar ise arabalara çoktan ulaştı.", "Tuz", "Tuz arabası ayakta kalmalı"],
  "barrows:3": ["Adam kendini evine kilitlemiş. Kapısı kendi başına dayanmaz.", "Adamın kapısı", "Kapısı dayanmalı"],
  "barrows:4": ["Taş kapağı kaldırmak zaman alır. Kaldıranlara kimseyi yaklaştırmayın."],
  "pass:0": ["Biri ötekilerin gerisinde, hep aynı mesafede yürüyor. Aradığınız o.", "Kızağın peşindeki"],
  "pass:4": ["On bir kişi iple aşağı inecek. Onlara zaman kazandırın."],
  "deep:3": ["Kuyudan cevap veren yalnızca biri. Ötekiler diz çökmüş insanlar.", "Kuyudan cevap veren"],
  "deep:4": ["Birinin lambayı doldurup yakması gerekiyor. Bu da zaman alır."],
  owed: ["{name'in} öcü bundan alınacak. O düşerse ötekiler kaçar.", "{name'i} öldüren"],
  hill: ["Ateş tutuşana kadar başında kalın."],
  reclaim: ["Tepede bir ateş yakın, tutuşana kadar başında kalın."],
  "tale:halla": ["Başlarında Çavuş Pell var. O düşerse ötekiler silah bırakır.", "Çavuş Pell"],
  "tale:yorick": ["Ötekiler iri olan ne yaparsa onu yapar. Hep böyle olmuştur.", "İri olan"],
  "tale:shautha": ["Shautha'nın derdi Oghul ile. Ötekiler yalnızca Oghul'un hatırına orada.", "Oghul"],
  "tale:sylvar": ["Biri parayı almış, ötekilere o ödüyor.", "Parayı alan"],
  "tale:vola": ["Defter Perrin'de. Ötekiler yalnızca parayı taşıyor.", "Perrin"],
  "tale:edmund": ["Edmund bir zamanlar kaçtığı yerde bu kez duracak. Yanında durun."],
  "tale:vaelis": ["Kapı kapanmalı, menteşeler eski. Kapanana kadar dayanın."],
  "tale:elowen": ["Ayak sesleri az ileride kesildi. Elowen oraya varana kadar kurtları ondan uzak tutun."],
  "tale:krusk": ["Tavan arasında on dokuz kişi uyuyor. Kapı yanmamalı.", "Değirmenin kapısı", "Değirmenin kapısı dayanmalı"],
  "tale:torga": ["Bir mezarın üstünde yalnız tahta var. Kimseyi yaklaştırmayın.", "Duvar dibindeki mezar", "Tahtalar dayanmalı"],
  "tale:leof": ["Kızı iple bağlı hâlde getirmişler. Sağ kalmalı.", "Kız", "Kız yaşamalı"],
  "tale:norri": ["Osk, Dree ve Bettan yerlerinden kıpırdayamıyor.", "Osk, Dree ve Bettan", "Üçüne kimse dokunmamalı"],
};

/** Two hills to a country. What they are called, who is asking, and what came of it. */
export const hills: Record<string, [name: string, ask: string, lit: string][]> = {
  marsh: [
    ["Sal iskelesinin üstündeki tepe", "Millerce yerde tek kuru toprak burası. Sal iskelesindeki insanlar tepeye beş kapı, bir de beşik taşımış, ama bir türlü tutuşturamıyorlar.", "Sudan bakınca aydınlık bir pencereye benziyor. Biri salın çanını yerine asmış."],
    ["Kara arpanın yanındaki tepe", "Arpadan kalanı biçip yığmışlar. Goblinler yığına yaklaşmıyor. Tepenin eteğinde durup karanlığın çökmesini bekliyorlar.", "Yığın çok duman çıkardı, ekmek gibi koktu. İnsanlar kokuyu alınca kapıya çıktı."],
  ],
  wood: [
    ["Kömürcülerin tepesi", "Kömürcüler çizmelerini almaya döndü. Bir hafta yanacak ateşi kurmayı bilirler. Ağaçlardan gelecek olana karşı nöbet tutacak birilerini istiyorlar.", "Ateşin üstü çimle örtülü, kimse dokunmasa bir hafta yanar. Yine de başından ayrılmadılar."],
    ["Taşın arkasındaki tepe", "Diken Ormanı'nda bir mezar var, insanlar oraya gitmeye başladı. Dönüş yolunu bulmak için arkasındaki tepede ateş istiyorlar. Mezarın kimin olduğunu onlara söyleyen yok.", "Sonunda tepede on dört kişi vardı. Mezar taşının kimin olduğunu biri bile sormadı."],
  ],
  road: [
    ["Taş ocağının yanındaki tepe", "Taş ocağının işçileri kendi arabalarını yığmış. Geceleri biri gelip ateşi yakmasınlar diye para öneriyor.", "Arabalar sabaha kadar yandı. Parayı alanlar onu sıradaki tepenin ateşi için verdi."],
    ["Darağacı tepesi", "Burada dokuz adam asıldı, on ip vardı. Darağacının kirişini indirdiler, yoldaki en kuru odun o.", "Orada bir şeyin yanmasına ilk kez sevinen oldu."],
  ],
  barrows: [
    ["Mezarcının tepesi", "Cenaze teskeresini, çanın askısını, bir de oturduğu sırayı tepeye taşımış. \"Mezardakiler ışıktan rahatsız olmaz,\" diyor. \"Rahatsız olan başka bir şey.\"", "Ölüler kendi yerlerinde kaldı. Mezarcı hepsine adlarıyla iyi geceler diledi."],
    ["Kapısı olan tepe", "Bu bir kralın höyüğü, kral da evde. Ateşi damına kuracaklar. Önce kapıdan izin istemişler.", "Kapıyı vuran olmadı. Ateş tutuşunca içeride birinin sandalyesini yaklaştırdığı duyuldu."],
  ],
  pass: [
    ["Yüksek barınağın üstündeki tepe", "Bir zamanlar on bir kişi oradan iple inmişti. Dördü o ipi yakmak için tepeye geri çıktı.", "Ateş geçidin iki yanından da görünüyor. Gün doğmadan öte yanda biri karşılık olarak bir ateş yaktı."],
    ["Kurtların oturduğu tepe", "Kurtlar her gece tepede halka olup oturuyor, eskiden yıldızların olduğu yere bakıyorlar. Tepeyi vermek istemeyecekler.", "Kurtlar biraz öteye gidip yine oturdu. Şimdi ateşe bakıyorlar."],
  ],
  deep: [
    ["Çiftliğin üstündeki tepe", "Çiftliğin mutfağında bir gece uyumuştun. Oradaki masadan ne kaldıysa sandalyelerle birlikte tepeye taşınmış. Kimin taşıdığını bilen yok.", "Ateş bütün Vadi'yi aydınlatıyor. Vadi'de kırk ev var. Birinde biri perdeyi çekti."],
    ["En uzaktaki tepe", "Tepeden dördünüzün durduğu yer görünüyor. Orada hâlâ ot bitmiyor. Birinin sabaha kadar sırtı oraya dönük oturması gerekiyor.", "Sabaha kadar, dördünüzün durduğu yere sırtları dönük oturdular. Bir daha oraya gönderilmemek istiyorlar."],
  ],
};
