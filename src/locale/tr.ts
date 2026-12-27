import { clerics } from "./cast/tr/clerics";
import { mages } from "./cast/tr/mages";
import { rogues } from "./cast/tr/rogues";
import { after } from "./cast/tr/after";
import { talk } from "./cast/tr/talk";
import { warriors } from "./cast/tr/warriors";
import type { CastText } from "./cast/types";
import { events } from "./tr.events";
import { area, coach, does, ends, fightUi, ground, mod, move, status, turn, entry } from "./tr.fight";
import { chat, face, opening, origin, originLines, still } from "./tr.keeper";
import { aim, hills, jobs } from "./tr.quests";
import { story, storyEvents } from "./tr.story";
import { world } from "./tr.world";
import { weave } from "./weave";
import { companyEvents, companyFate, companyTalk, outside, ring, staff } from "./tr.company";
import { agent, beacons, door, drink, guildEvents, led, outcome, tree, trophy, ui as guildUi, way, heard, passed, plea, became } from "./tr.guild";
import { houseEvents, mood, path, vow } from "./tr.house";

const cast: Record<string, CastText> = { ...warriors, ...mages, ...clerics, ...rogues };

/** The same shape as en.ts. How it is written, and what things are called, is in docs/turkish.md. */
export const tr = {
  title: "On Üçüncü Alev",
  tagline: "Dört kış önce bir şey öldürdün. Ne olduğunu soran olmadı.",
  ui: {
    newGuild: "Yeni bir lonca kur", continue: "Geri dön: {guild}", continueSub: "{day}. gün", nameLabel: "Loncanın adı", start: "Kapıyı aç",
    defaultGuild: "Fener Bölüğü", back: "Geri", close: "Kapat", settings: "Ayarlar", music: "Müzik", language: "Dil", sounds: "Sesler",
    quit: "Kaydet ve başlığa dön", abandon: "Loncayı bırak", abandonSure: "Gerçekten mi? Kayıt silinecek.", take: "Defteri yanına al", takeText: "Loncan, bir dosya olarak. Başka bir tarayıcıda aç, oradan devam eder.", open: "Bir defter aç", openOver: "Bunu açarsan {guild} silinir.", openYes: "Aç", unreadable: "Bunda okunabilen bir şey yok.", unread: "Burada duran lonca okunamadı. Bir kenara kondu.", unsafe: "Bu tarayıcı loncanı saklamıyor. Ayarlardan defteri yanına alabilirsin.", elsewhere: "Bu ev başka bir pencerede açık.", elsewhereGo: "Buradan devam et", overwrite: "Yeni lonca kurarsan {guild} silinir.",
    day: "{day}. gün", nights: "{n} gece kaldı", tonight: "Uzun Gece geldi",
    wages: "Bu geceki yevmiye", embers: "Korlar", guildLevel: "Lonca seviyesi {n}", nextLevel: "Sonraki seviyeye {n} nam", topLevel: "Bundan büyük nam olmaz",
    endDay: "Günü bitir", board: "İşler", bar: "İşe al", book: "Lonca defteri", hall: "Konak", world: "Dünya",
    cantPay: "Bu geceki yevmiye için {n} altın eksik. {left} gün daha ödenmezse lonca dağılır.",
    idle: "{n} kişi boşta, bir işe gidebilir.", tithe: "{n} gün sonra aşar gelir",
    speed: "Hız", continueBtn: "Devam",
    difficulty: "Ne kadar karanlık olsun?", past: "Bundan önceki loncalar", pastWin: "sabahı gördü, {d}", pastLoss: "{day}. güne kadar dayandı", or: "ya da", itemName: "{affix} {tier} {item}", itemKind: "{rarity} {slot}", itemFor: "{rarity} {slot}, {cls} için", wearing: "Şimdi taktığı", beaten: "yenildi",
    mishap: "Mum söndü",
    mishapText: "Bu ekranda bir şey bozuldu. Loncan kayıtlı.", mishapLost: "Bu ekranda bir şey bozuldu, bu tarayıcı da loncanı saklamıyor.",
    mishapGo: "Yeniden yak", mishapAside: "Bu loncayı kenara koy, dosya olarak",
    turnPhone: "Telefonunu yan çevir. Konak boyundan geniştir.",
    something: "{day}. gün bir şey geliyor", longNight: "Uzun Gece, {day}. gün", wagesTip: "Günün sonunda {n} altın yevmiye ödersin.", emberTip: "Korla bir dövüşe karışır, ya da birinin içindeki karanlığı yakarsın. Ocak yenisini verir, neyden verdiğini bilen yok.",
    choose: "Kim duracak, seç", endAnyway: "Yine de bitir", lent: "Yevmiyeleri Mavren kendi cebinden ödedi. Bir kere, diyor.", unpaid: "Kimseye ödeme yapılmadı. {left} gün kaldı.", paid: "{n} altın yevmiye ödendi.", tithed: "Güvenli yollardan {n} altın aşar geldi.", healed: "Yeniden yürüyebiliyor: {names}.", prize: "Taht'ın listesi: {place}. sıra, {n} altın.", agentCaught: "{rival}: adamımızı yakalamışlar, herkese de anlatmışlar.", agentSpoiled: "{rival}: bir işleri ters gitmiş.", agentLooked: "{rival}: kim nerede durur, biliyoruz.", joined: "Kimse gitmedi. {Foe} artık {boss'in} yanında.", waits: "Kimse gitmedi. {Foe} sıradakini bekliyor.", coldCame: "Kar çoktan kalkmalıydı. Kalkmadı. Yol, çıkan herkesten bir şey alıyor, her ay biraz daha fazla.", wontGo: "Senin için dışarı çıkmaz. Sadakati {n} altında: iyi öde, yanında otur, ya da bir şey kazan.", mentorBy: "+%25 öğrenme", mentor: "Sen de gidiyorsun. Ötekiler dörtte bir fazla öğrenir.", ringSoon: "Harl meydanı açık. Birkaç gün tahtada duracak.", blackLeg: "Bacağındaki kara çıkmıyor. En fazla {n} kadar temizlenirsin. Braneth denedi.",
    boardTitle: "Kara tahta", partyLabel: "Ekip", posted: "Bekleyen işler", asking: [
      "Bunları arabacı getiriyor, on dört köyden. Okuması yok, ne yazdığını Kirel'e soruyor.",
      "Bu ay on üç köy. Arabacı öbürünün de kapısını çalmış, beklemiş.",
      "Eskiden kurtları kovalayın diye yazarlardı. Şimdi bir gece kalır mısınız diye yazıyorlar.",
      "On bir köy. Kâğıdın birini köyde kim varsa imzalamış. Kısa bir kâğıt.",
      "Arabacı üçten sonra yola çıkmıyor artık. Bazıları yazdığından bir gün eski.",
      "Sekiz köy. İkisi bir araya taşınmış, tek kâğıt yollamış.",
      "Bazıları çocuk yazısı. Kirel bunu arabacıya söylemiyor.",
      "Beş köy. Ne vereceklerini yazmıyorlar artık. Ellerinde ne kaldıysa onu yazıyorlar.",
      "Dört köy. Arabacı, geceleri at burada kalsa olur mu, diye sordu.",
      "Kurtları soran kalmadı. En yakın ateş nerede, onu soruyorlar.",
      "Arabacı yürüyerek geldi. Araba tepelerden birinde, yakılmayı bekliyor.",
      "Artık köyün adını değil, tepenin adını yazıyorlar.",
      "Artık yazan yok. Gelip avluda duruyorlar, Kirel yanlarına çıkıyor.",
    ], boardEmpty: "Bugün ilan yok. Ya yol sakin, ya da yolda iş verecek kimse kalmadı.", drawn: {
      goes: "Kimse gitmezse {foe}, {boss'in} yanına geçer.", goesOn: "Kimse gitmezse {foe} sıradaki düşmana katılır.", full: "Kimse gitmezse {region} kaybedilmeye {n} adım daha yaklaşır.",
      here: "Şimdiden yanına geçenler: {foes}.", next: "Bırakırsan {n} gece sonra yanına biri daha gelir: {foe}.", hill: "Tepe karanlık kalırsa {n} gece sonra buradan biri geçer: {foe}. Nereye gideceğini bilir.",
      cold: "Soğuk. Yola çıkan herkes canının %{n} kadarını yolda bırakır. İş tertemiz bittiyse bırakmaz.", slow: "Yaralar da eskisi gibi çabuk kapanmaz.", hand: "{n} altına {rival} gitsin", handWhy: "Aynı ay içinde her seferinde daha çok isterler. Sonra da onların adı anılır: onlara +{rep} nam.",
    }, threatHint: "Bir yerin altındaki çubuk, kaybedilmesine ne kadar kaldığını gösterir. Orada yapılan iş çubuğu geriletir.", onRoad: "Yolda", questLine: "Seviye {level}, {days} günlük yol", questNear: "Seviye {level}, bu gece", expires: "{n} gün sonra kalkar", expiresNow: "yarın kalkar",
    allQuests: "Bütün işler", arrives: "{n} gün sonra varır", arrivesNow: "Bu gece varır", awayTag: "Yolda", fireTag: "Ateşte", point: ",", hpLine: "{of} candan {n}", taintLine: "Karanlık {n}. Daha güçlü, güvenmesi daha zor.", friendsWith: "Dostu: {name}",
    lostText: "Kaybedildi. Aşar yok, Uzun Gece'yi besliyor. Geri al.", deepText: "Burada tehdit edilecek kimse yaşamıyor.", threatText: "Tehdit {n}, günde {d} artıyor. 100 olunca kaybedilir. Güvendeyse {gold} altına kadar aşar verir.", threatLabel: "Tehdit: 100 üzerinden {n}",
    siegeText: "En çok altı kişi, kimse eve çağrılmaz. İçeride kalanlar ateşi canlı tutar, her iki kişi için bir korun daha olur.", muster: {
      hills: "Tepelerde {n} ateş yanıyor. Her birinin yanından geçmek zorunda kaldı.", sat: "Kapıda değil, ateşlerin başında: {names}.", crown: "Taht'ın mızrakları köprüde.", temple: "Aziz Orrin'in çanları öğleden beri susmadı.", college: "Kış Akademisi kapılarını açmış, üstelik kar da yağmıyor.",
      wolf: "Lucan kapıda, elleri çıplak.", word: "Onun ne olduğunu biliyorsun. Kendin yazdın.", wall: "Bataklık köylüleri Gruk'thak'ın duvarının arkasında. Meğer duvar doğru yana bakıyormuş.", dark: "Vadi'nin {n} yeri karanlıkta kaldı. Oradakiler şimdi yolda.", faces: "Dışarıdaki yüzlerden {n} tanesini tanıyorsun.",
    },
    taglineKnown: "Ne olduğunu biliyorsun.", taglineLoosed: "Bir etti. On iki tane daha var.",
    asDeep: "ne kadar inersen", oneOfThree: "Üç şeyden biri, seçmek sana kalmış", namedBy: "{boss} onunla düştü. {who'in} elindeydi.", lootOf: "{r} buluntu", pickParty: "Haritanın altındaki sıradan en çok {n} kişi seç.", pickForMe: "Benim yerime seç", starGone: "{region}: tepede ateş yok. Adam istiyorlar.", paidOnce: "Bunun parasını bir kere almıştın. Yeniden başlamış.", pct: "%{n}", grew: "Bu iş onlara yaradı: {who}.", badlyHurt: "Ağır yaralı: {who}.", cameBack: "Döndüler, anlatacak bir şey yok.", cameWell: "Döndüler, çizik bile almadan.", owned: ["Sensiz hallederler. Haberi sabah gelir.", "Başladığında başlarında olacaksın."], own: ["Başında dur", "Başındasın"], risky: "Kazanırlar. Ama hepsi eve dönemeyebilir.", withAeris: "Aeris de onlarla geliyor.", noStarHill: "Burada yıldız yok. Işıkta kalın.", noStar: "Buranın üstünde yıldız yok. Turu ışığın dışında bitiren bundan zarar görür.", spent: "{name} ayakta zor duruyor.", delveBest: "En iyi oldukları:", tooLate: "{day}. gün, Uzun Gece'den önce dönemezler.", stand: "Kapıyı sürgüle", sendThem: "Yola çıkar",
    stranger: ["Nereli olduğunu söylemiyor. Önüne ne konduysa yedi.", "Kardan geldi, paltosunu hâlâ çıkarmadı.", "Silah tutmayı biliyor. Kimden öğrendiği sorulsun istemiyor.", "İçinde ışık olsun da, hangi ev olursa olsun, diyor."],
    barTitle: "İş arayanlar", beds: "{of} yataktan {n} tanesi dolu", whoIs: "{Race} {cls}, seviye {n}", levelClass: "Seviye {n} {cls}", fightLine: "{hp} can, {atk} hasar, turda {move} adım", fightLine2: "yakın darbelerden %{armor} az, ok ve büyüden %{dodge} az, yandan %{flank} fazla",
    hireFor: "İşe al, {n}", aNight: "gecelik {n} altın", barEmpty: "Bu gece tezgâhta kimse yok.", full: "Bütün yataklar dolu. Yer açmak için namını artır.", newFaces: "{n} gün sonra yeni yüzler.",
    bookTitle: "{guild}", tab: { people: "İnsanlar", stash: "Sandık", fallen: "Gidenler", chronicle: "Günlük", question: "Soru", rooms: "Odalar", smith: "Demirci", banners: "Sancaklar", company: "Eski yoldaşlar", tree: "Lonca" },
    ...guildUi,
    hpTip: "Evde günde yaklaşık %{n} iyileşir.", xpTip: "Sonraki seviyeye {n} kaldı.", xpTop: "Öğrenecek bir şeyi kalmadı.",
    health: "Can", experience: "Tecrübe", loyalty: "Sadakat", corruption: "Karanlık", lv: "Seviye {n}", abilities: "Yetenekler", points: "{n} puan", raise: "Artır: {stat}", oneMore: "Bir puan daha: {what}.", oneHp: "{a} yerine {b} can", oneAtk: "{a} yerine {b} hasar", oneDodge: "ok ve büyüden %{a} yerine %{b} az", oneFlank: "yandan %{a} yerine %{b} fazla", oneMove: "turda {a} yerine {b} adım", gear: "Donanım", emptySlot: "Boş: {slot}", sitWith: "Yanına otur", takeOff: "Çıkar", nothingFits: "Sandıkta uyan bir şey yok.",
    skills: "Beceriler", pickPath: "Mesleği burada ikiye ayrılıyor. Hangi yola girerse 10. seviyeye kadar orada kalır.", otherWay: { hint: "Artık evde her gece bir seçim değiştirilebilir: seçilmeyene bas.", done: "Bu gece başka yola giren: {name}. Yarın bir başkası girebilir.", tip: "Bunun yerine bu yola girsin, bedeli yok. Bütün evde, gecede tek seçim. Sonra geri de çevrilebilir." }, master: "{n}. seviyede: {what}", daysLeft: "{n} gün", knackAt: "Kendi puanı {n} olunca", knackNow: "Kendi puanı: {n}", suits: { more: "Oradakilere %{n} fazla hasar", owed: "Bunu bekliyordu", way: "Başka bir giriş: {way}" }, lastForm: ["{move} artık seninkilerin hepsine, canlarının %10'u kadar kalkan da verir.", "{move} %{n} güçlenir, üstüne {who'in} canının %10'u gider.", "{move} {who'i} bir de Bilenmiş yapar, karşılığında canının %10'u gider."], canDo: "{who}, {why}. {cost}", cost: { wound: "Canının %{n} kadarına mal olur.", corruption: "Karanlığı {n} artar.", loyalty: "Sadakati {n} azalır.", days: "Bir gün sürer.", rep: "{n} nam kaybettirir." }, pickStill: "Bu, türkün yakılmadan önce de sende vardı. Hangisiydi, sen söyle.", pickDeep: "Bunu bin kere yaptı. Neye dönüşeceğini sen söyle. 10. seviyeden sonra çevrilebilir.", pickSkill: "Birini seç. Öteki 10. seviyeye kadar bekler.", friends: "Dostlar", noFriends: "Henüz yakını yok. Birlikte işe gönder.", sworn: "Yanındaki", friend: "Dost", sideBySide: "{a} ile {b} yan yana", beside: "{a} ile {b} dün gece ateşin aynı yanına oturdu. Kimse yer göstermemişti.", swornTip: "İkisi de oradaysa %8 fazla hasar verir, yedikleri darbe %4 hafifler. Dövüşte bir kez, biri öldürücü darbeyi ötekinin yerine alır. Bir kez de, ötekinden en çok iki adım uzaktaki birini bitirecekse, birlikte vururlar. Biri düşerse öteki iki tur %30 daha çok hasar verir.", friendTip: "Birini bir şey öldürürse, öteki onun peşine Bilenmiş gider.",
    cleanse: "Yakıp çıkar", cleanseTip: "Bir kor harca, karanlığı {n} azalt.", dismiss: "Yol ver", dismissSure: "Vedalaşılsın mı?",
    stashText: "Donanımı herkese kendi sayfasında verirsin.", stashEmpty: "Boş. İşler, inişler ve demirci doldurur.", sellFor: "Sat, {n}", noFallen: "Henüz kimse. Böyle kalsın.", isHollow: "Dışarıda, kendi yüzüyle geziyor", didLeave: "{day}. gün gitti", atRest: "Huzura kavuştu", didFall: "{region}, {day}. gün",
    hallTitle: "Konak", ofThree: "3 üzerinden {n}", next: "Sonraki:", forThem: "Şimdi {what}. Bununla %{n}.", improve: "Geliştir, {n}", turnRound: "Öbürüne çevir, {n}", turnFree: "Böyle olsun", build: "Yap, {n}", noSmith: "Demircinin örsü var, koyacak yeri yok. Odalar'dan demirhaneyi yap.", forSale: "Satılık", buyFor: "Satın al, {n}", shopEmpty: "Hepsi satıldı.", shopNext: "{n} gün sonra yeni mal.",
    temper: "Döv", temperFor: "{tier}, {n}", temperMax: "Bu ocaktan daha iyisi çıkmaz", nothingToTemper: "Üstünde çalışacak bir şey getir.", bannerText: "{of} yerden {n} tanesi asılı. Namın arttıkça duvar açılır.", noBanners: "Henüz sancak yok. Büyük zaferler ve tuhaf akşamlar getirir.", hang: "As", takeDown: "İndir",
    checkLine: "{who} dener, {stat} +{bonus}, zorluk {dc}", needsCls: "{cls} gerekir", against: "zorluk", leaveWith: "Yukarı çık, {n} ile", carryOut: "Onları dışarı taşı, {n} ile", xpEach: "kişi başı tecrübe",
    siegeOpen: "Ateşin ışığı nerede bitiyorsa orada duruyorlar. Mırıltı da onlarla birlikte duruyor.", arrived: "Vardılar: {region}.", late: "Her şey yolunda gidiyordu.", fight: "Dövüş",
    taleTheirs: "Bu {name'in} kendi işi. Yanında kim olursa olsun gidiyor.", keeperStays: "Bu bacak seni evden bir geceden uzağa götürmez.", siegeYou: "Bu senin kapın. Önünde sen duracaksın.", you: "Sen", taleNeeds: "Bu iş {name'i} bekliyor. Başkası olmaz.",
    who: "Kim olduğu", kit: "Nasıl dövüştüğü",
    raidOpen: "Avludalar. Çekilecek yer yok.",
    fullscreen: "Tam ekran", still: "Daha az hareket: sarsıntı yok, yakınlaşma yok", keys: "Tuşlar", keyList: ["W A S D: konakta dolaş", "E: yakınındakiyle konuş", "Boşluk: günü bitir, turu bitir, devam et", "Q: işler", "H: işe al", "B: lonca defteri", "R: konak", "G: kapının ötesi", "1 - 7: seçenekler, dövüşte hamleler", "Tab: seninkilerden sıradaki", "Q W E: Onar, Bir daha, bir de şişe", "Z: bir adım geri al", "A: kendileri dövüşsün", "F: dövüş hızı", "Esc: kapat, ya da ayarlar"],
  },
  lead: {
    hunt: ["Birinin sözü geçiyor. O kime giderse ötekiler de ona gidiyor.", "{name} başı çekiyor. Hepsi tek kişiye"],
    close: ["Birinin sözü geçiyor, ötekileri omuz omuza dizmiş. Aralarını açın.", "{name} başı çekiyor. Omuz omuzayken daha zor yaralanıyorlar"],
    blood: ["Birinin sözü geçiyor. Biri düştükçe kalanlar daha sert vuruyor.", "{name} başı çekiyor. Biri düştükçe ötekiler sertleşiyor"],
    fell: "Artık onlara ne yapacaklarını söyleyen yok.",
  },
  fight: { heldBack: "Tuttu", taken: "Bulundu", sunk: "Kar örttü", paid: "Ödendi", own: "Kendilerinden biri", laststand: "Son direniş", notyet: "Daha değil", together: "Birlikte", sworn: "Darbeyi {name} aldı", dead: "{name}: bunu alamazsın", wave: "Daha geliyorlar", recall: "Geri çekilin", broken: "Kırıldı!", late: "Bekliyor", rise: "Bu gece değil", bones: "Yine kalktı", crash: "Çarptı", fall: "Düştü", warded: "Savuşturdu", up: "Kalkıyor", stand: "Kalk" },
  move, turn, ends, entry, status, ground, does, area, fightUi: { ...fightUi, drink }, coach, mod,
  difficulty: { gentle: "Yumuşak", true: "Gerçek", grim: "Amansız" },
  difficultyText: { gentle: "Düşman zayıf, kazanç bol. Düşen çoğu zaman yine kalkar.", true: "Hikâye nasıl anlatılmalıysa öyle. Kaybedilen dövüşte düşenlerin üçte biri kalkmaz.", grim: "Düşman güçlü, düşenlerin yarısı kalkmaz." },
  stat: { str: "Güç", dex: "Çeviklik", con: "Dayanıklılık", int: "Akıl", fai: "İnanç", cha: "Karizma" },
  cls: { warrior: "Savaşçı", mage: "Büyücü", cleric: "Rahip", rogue: "Düzenbaz" },
  race: { human: "insan", elf: "elf", dwarf: "cüce", halforc: "yarı ork" },
  skill: {
    shieldbreak: "Kalkan Kıran", bulwark: "Siper",
    rage: "Öfke", waiting: "Bekleyiş",
    laststand: "Son Direniş", cleave: "Biçme",
    kindle: "Tutuşturma", frost: "Kırağı", focus: "Odak",
    glass: "Camdan Yürek", conflagrate: "Yangın", emberheart: "Kor Yürek",
    mending: "Onarma", censure: "Kınama", aegis: "Kalkan Duası",
    hymn: "İlahi", notyet: "Daha Değil", purity: "Arınma",
    backstab: "Sırttan Vuruş", venom: "Zehir", evasion: "Kaçınma",
    sticky: "Eli Uzun", executioner: "Cellat", smoke: "Duman",
  },
  item: {
    sword: "Kılıç", axe: "Balta", hammer: "Çekiç", dagger: "Hançer", staff: "Asa", tome: "Kitap", censer: "Buhurdan", plate: "Levha zırh", mail: "Zincir zırh", leather: "Deri zırh", robe: "Cüppe", cloak: "Pelerin",
    ring: "Yüzük", amulet: "Kolye", charm: "Nazarlık", cap: "Takke", greathelm: "Miğfer", hood: "Kukuleta", circlet: "Alınlık", boots: "Çizme", greaves: "Baldırlık", gourdhead: "Balkabağı", gourdplate: "Kabağın Zırhı", lonesoul: "Yalnız Canın Gerdanlığı", gravetooth: "Mezar Dişi", lastcandle: "Son Mum", oathplate: "Yemin Zırhı",
    wolfmantle: "Boz Ananın Postu", paidcoin: "Ödeyen Sikke", goblincrown: "Gruk'thak'ın Tacı",
  },
  tier: ["", "Paslı", "Düzgün", "İyi işçilik", "Usta işi", "İki kez dövülmüş"],
  affix: { keen: "keskin gözlü", brutal: "acımasız", burning: "korlu", venomous: "engerekli", thirsty: "susamış", swift: "tez", stout: "öküz gücünde", spiked: "dikenli", warded: "muskalı", blessed: "ocaktan geçmiş", gravebane: "mezar susturan", slayers: "dev deviren" },
  rarity: { common: "Sıradan", uncommon: "Az bulunur", rare: "Nadir", legendary: "Efsanevi" },
  slot: { weapon: "Silah", armor: "Zırh", helm: "Başlık", boots: "Çizme", trinket: "Takı", trinket2: "Takı" },
  region: { marsh: "Grubfang Bataklığı", wood: "Diken Ormanı", road: "Kral Yolu", barrows: "Kral Höyükleri", pass: "Ayaz Geçidi", deep: "Sönük Vadi" },
  enemy: {
    lantern: "Fener", goblin: "Goblin", goblinShield: "Kalkanlı goblin", slinger: "Sapancı goblin", shaman: "Bataklık şamanı", wolf: "Kurt", boar: "Azılı domuz", spider: "Diken örümceği", skeleton: "İskelet", boneArcher: "Kemik okçu", ghoul: "Gulyabani", wraith: "Tayf",
    bandit: "Haydut", crossbow: "Arbaletçi", brute: "İriyarı haydut", iceWolf: "Buz kurdu", raider: "Yağmacı", yeti: "Yeti", frostWitch: "Ayaz cadısı", cultist: "Mırıldanan", hollow: "Kovuk şövalye", gazer: "Gözünü kırpmayan",
    grukthak: "Kemikyiyen Gruk'thak", barrowKing: "Höyük Kralı", redLedger: "Kızıl Defter", door: "Kapı",
    digger: "Kazıcı", lampwright: "Fenerci", daykeeper: "Gün Sayan", chosen: "Aday", oldBearer: "Bir Önceki", lucan: "Lucan Verros", fourFaces: "Dört yüzünüzü takan", choir: "Koro", her: "Onun yüzünü takan", fear: "Dünyanın Korkusu", you: "Olabileceğin sen",
  },
  danger: { sure: "Hakkından gelirler", good: "Şansları iyi", even: "Yarı yarıya", bad: "Şansları az", doom: "Umutsuz", unknown: "Dönüp de anlatan olmadı" },
  goal: { evening: "{name} ocağın başında, sana daha güvenmiyor. Akşamın boş. Birinin yanına otur.", hands: "Ayakta duran kalmadı gibi. Boş yatak var, tezgâhta da iş arayanlar.", walk: "Yürümek için W A S D, ya da yere tıkla. E ile yakınındakiyle konuşursun.", learn: "{name} yeni bir şey öğrenebilir. Lonca defterini aç.", build: "Kasada altın var. Birazını konağa harca." },
  change: {
    gold: "altın", pot: "altın, torbaya", embers: "kor", rep: "nam", days: "gün yolda", threat: "tehdit: {region}", loyalty: "sadakat, {who}", corruption: "karanlık, {who}", heal: "{who} iyileşti", wound: "{who} yaralandı",
    xp: "tecrübe, {who}", bond: "Birbirlerine yakınlaştılar", trait: "{who}: {trait}", item: "Bulundu: {item}", banner: "Yeni sancak: {banner}", recruit: "{who} loncaya katıldı", full: "Boş yatak yok. Bunun yerine adını yol boyu taşıyacak", left: "{who} gitti", poached: "{who} artık kırmızı pelerin giyiyor", joins: "{who} artık burada kalıyor", favor: "itibar: {power}", word: "{who} son gece orada olacak", stat: "{stat}, {who}", level: "{who} seviye atladı", died: "{who} öldü", lost: "Gitti: {thing}", promise: "Söz verdin: {thing}", mood: "Bütün evde: {thing}",
    heed: "{who} bunu unutmayacak",
    every: { warrior: "bütün savaşçılar", mage: "bütün büyücüler", cleric: "bütün rahipler", rogue: "bütün düzenbazlar" },
    turned: "{who} karanlığa yürüdü", returned: "{who} evde", nothing: "Değişen bir şey yok.", all: "herkes", party: "ekip", open: "Yeni: {door}", clue: "Defterin arkasına, sorunun altına yazıldı", quiet: "{region} bir hafta kıpırdamayacak", lightened: "Hepsinin içinden çıktı. Uzağa gitmedi", flame: "Ateş sana biraz daha eğiliyor", raised: "{who} kalktı",
  },
  path, vow, mood,
  aim, hills, jobs, staff, companyTalk, companyFate, outside, ring,
  tree, trophy, agent, beacons, way, led, plea, became,
  outcome: {
    deed: "{name'i} artık bununla anacaklar: {trait}.", scar: "{name'in} üstünde kalacak bir şey var: {trait}.",
    named: "{name'in} silahının artık bir adı var: {thing}.", fee: "Bedeli ödendi: {n} altın.", left: { chest: "Sandıktan {n} altın çıktı.", bottle: "Şişe sağlam çıktı. Braneth'in rafında duruyor.", ember: "Lamba büsbütün sönmemiş. İçindeki artık senin ocağında." }, out: "Fener eve sönük döndü. Bir kor da onunla gitti.", takeOne: "Birini al. Öteki ikisi Mavren'e gider.", ...outcome,
    win: "Başardılar", price: "Bedeli oldu", taken: "{n} altın aldılar, kırabildiklerini de kırdılar", loss: "Kötü gitti", recalled: "Eve çağrıldılar", delveWin: "Çıktılar, cepleri dolu", delveLoss: "Taşınarak çıktılar", died: "Öldü", down: "Ağır yaralı", hurt: "%{n} yaralı", fine: "Yarasız", stayed: "Yolu tuttu",
    level: "Seviye {n}", levelPick: "Seviye {n}. Seçecek bir şey var.", levelTurn: "Seviye {n}. Seçtikleri artık öbür yola çevrilebilir.", dealt: "{n} hasar", healed: "{n} iyileştirme", corrupt: "+{n} karanlık",
  },
  delve: { depth: "Oda {n}, 5 odadan", pot: "Torbada", deeper: "Daha derine in", hurt: "Biri yürüyemiyor. Çıkman gerek, bunların yarısını da bırakman.", hint: "Sıradaki oda daha zor, kazancı daha çok.", end: "Burası dibi." },
  roll: { need: "{who'e} {n} ya da üstü gerek", odds: "%{n}", success: "Başardı", fail: "Olmadı" },
  /** Named when the story opens them, with where to find them. */
  door: {
    left: ["Geride kalanlar", "Senden önce çıkanların hepsi dönmedi. Dövüşte karşı tarafta ne yatıyor, bak."],
    bar: ["Tezgâh", "İş arayanları görmek için tıkla, ya da H'ye bas."], board: ["Kara tahta", "İşi ve gidecekleri seçmek için tıkla, ya da Q'ya bas."], book: ["Lonca defteri", "Herkesin becerisi, donanımı, yevmiyesi, dostları. B'ye bas."], question: ["Soru", "Lonca defterinin arkasında. Öğrendiklerin orada durur."],
    hall: ["Konak", "Eve altın harca. R'ye bas."], "room-beds": ["Yataklar", "Yaralılar daha çabuk iyileşir."], "room-hearth": ["Ocak", "Daha çok kor tut."], "room-bar": ["Daha iyi bir tezgâh", "Daha iyi yabancılar."], "room-forge": ["Demirhane", "Donanım al, döv."], "room-yard": ["Avlu", "Aynı anda üç kişi talim yapar, her biri tek bir şeye çalışır. Lonca defterinden seç."],
    "room-shrine": ["Sunak", "Karanlık daha çabuk azalır."], "room-tower": ["Gözcü kulesi", "Tehdit daha yavaş artar."], cleanse: ["Yakıp çıkarmak", "Lonca defterinde bir kor harca, birinin içinden karanlığı al."], again: ["Ateşi dışarı taşımak", "Dövüşte bir kor, birine ikinci bir hamle verebilir."],
    delve: ["Mahzendeki merdiven", "İnişler artık tahtada. Nereye kadar göze alırsan."], banners: ["Sancaklar", "Konağa as. Her biri ekibin dövüşünü değiştirir."],
    tree: door, agents: ["Kirel'in adamları", "Senin için başka bir loncanın içine bakarlar, ya da ona zarar verirler. G'ye bas."], lantern: ["Fener", "Artık onlarla gidiyor. İçlerinden birine ulaşamayan, ışığa saldırır."], company: ["Eski yoldaşlar", "Konakta, R tuşu. Altın verdikçe işlerini daha iyi yaparlar, zaten iyiler."], world: ["Kapının ötesi", "İşi kim veriyor, hangi lonca önünde. G tuşu."],
  },
  ...world,
  story,
  cast,
  talk, after, opening, face, origin, chat, still, heard, passed,
  events: weave(cast, { ...events, ...storyEvents, ...companyEvents, ...houseEvents, ...guildEvents }, originLines),
};
