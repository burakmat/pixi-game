import { clerics } from "./cast/tr/clerics";
import { mages } from "./cast/tr/mages";
import { rogues } from "./cast/tr/rogues";
import { after } from "./cast/tr/after";
import { talk } from "./cast/tr/talk";
import { warriors } from "./cast/tr/warriors";
import type { CastText } from "./cast/types";
import { events } from "./tr.events";
import { area, coach, does, ends, entry, fightUi, ground, guide, mod, move, status, turn, why } from "./tr.fight";
import { chat, face, opening, origin, originLines } from "./tr.keeper";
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
    newGuild: "Yeni bir lonca kur", continue: "Devam et: {guild}", continueSub: "{day}. gün", nameLabel: "Loncanın adı", start: "Kapıyı aç",
    defaultGuild: "Fener Bölüğü", back: "Geri", close: "Kapat", settings: "Ayarlar", music: "Müzik", language: "Dil", sounds: "Sesler",
    quit: "Kaydet, ana ekrana dön", abandon: "Loncayı bırak", abandonSure: "Gerçekten bırakıyor musun? Kayıt silinir.", take: "Kaydı dosyaya al", takeText: "Loncan bir dosyaya yazılır. Dosyayı başka bir tarayıcıda açarsan oyun oradan devam eder.", open: "Dosyadan aç", openOver: "Bunu açarsan {guild} silinir.", openYes: "Aç", unreadable: "Bu dosyada okunabilen bir lonca yok.", unread: "Burada kayıtlı lonca okunamadı. Kaydı bir kenara ayrıldı.", unsafe: "Bu tarayıcı loncanı saklamıyor. Ayarlardan kaydı bir dosyaya alabilirsin.", elsewhere: "Bu ev başka bir pencerede açık.", elsewhereGo: "Buradan devam et", overwrite: "Yeni lonca kurarsan {guild} silinir.",
    day: "{day}. gün", nights: "{n} gece kaldı", tonight: "Uzun Gece geldi",
    wages: "Bu geceki ücret", embers: "Korlar", guildLevel: "Lonca seviyesi {n}", nextLevel: "Sonraki seviyeye {n} ün", topLevel: "Lonca en üst seviyede",
    endDay: "Günü bitir", board: "İşler", bar: "İşe al", book: "Lonca defteri", hall: "Han", world: "Dünya",
    cantPay: "Bu geceki ücretler için {n} altın eksik. {left} gün daha ödenmezse lonca dağılır.",
    idle: "{n} kişi boşta, bir işe gidebilir.", tithe: "{n} gün sonra vergi gelir",
    speed: "Hız", continueBtn: "Devam",
    difficulty: "Ne kadar karanlık olsun?", past: "Bundan önceki loncalar", pastWin: "sabahı gördü, {d}", pastLoss: "{day}. güne kadar dayandı", or: "ya da", itemName: "{affix} {tier} {item}", itemKind: "{rarity} {slot}", itemFor: "{rarity} {slot}, {cls} için", wearing: "Şu an üstündeki", beaten: "yenildi",
    mishap: "Mum söndü",
    mishapText: "Bu ekranda bir şey bozuldu. Loncan kayıtlı.", mishapLost: "Bu ekranda bir şey bozuldu, bu tarayıcı da loncanı saklamıyor.",
    mishapGo: "Yeniden yak", mishapAside: "Loncayı bir dosyaya kaydet",
    turnPhone: "Telefonunu yan çevir. Han ancak yan ekrana sığıyor.",
    something: "{day}. gün bir şey geliyor", longNight: "Uzun Gece, {day}. gün", wagesTip: "Günün sonunda {n} altın ücret ödersin.", emberTip: "Bir kor dövüşte birini iyileştirir ya da ona bir hamle daha verir. Evde birinin içindeki karanlığı yakar. Ocak yenilerini kendisi yapar, neyden yaptığını bilen yok.",
    choose: "Kapıda duracakları seç", endAnyway: "Yine de bitir", lent: "Ücretleri Mavren kendi cebinden ödedi. Yalnız bu seferlik, diyor.", unpaid: "Kimseye ödeme yapılmadı. {left} gün daha ödenmezse lonca dağılır.", paid: "{n} altın ücret ödendi.", tithed: "Güvendeki diyarlardan {n} altın vergi geldi.", healed: "Yeniden yürüyebiliyor: {names}.", prize: "Taht'ın listesi: {place}. sıra, {n} altın.", agentCaught: "{rival}: adamımızı yakalamışlar, bunu herkese de anlatmışlar.", agentSpoiled: "{rival}: bir işleri ters gitmiş.", agentLooked: "{rival}: kimin nerede durduğunu biliyoruz.", joined: "Kimse gitmedi. {Foe} büyük düşmana katıldı: {boss}.", waits: "Kimse gitmedi. {Foe} sıradaki büyük düşmanı bekliyor.", coldCame: "Kar çoktan erimeliydi. Erimedi. Yol, yola çıkan herkesi yıpratıyor, her ay biraz daha fazla.", wontGo: "Senin için dışarı çıkmaz. Sadakati {n'in} altında: akşam yanına otur, tezgâhı geliştir.", ringSoon: "Harl turnuvası açık. Birkaç gün tahtada duracak.",
    boardTitle: "Kara tahta", partyLabel: "Ekip", posted: "Bekleyen işler", asking: [
      "İlanları arabacı getiriyor, on dört köyden. Okuması yok, ne yazdıklarını Kirel'e soruyor.",
      "Bu ay on üç köy. Arabacı on dördüncü köyde de kapı çalmış, beklemiş.",
      "Eskiden kurtları kovalayın diye yazarlardı. Şimdi bir gece kalır mısınız diye yazıyorlar.",
      "On bir köy. Bir kâğıdı köydeki herkes imzalamış. Kısacık bir kâğıt.",
      "Arabacı artık saat üçten sonra yola çıkmıyor. Bazı ilanlar bir gün geç geliyor.",
      "Sekiz köy. İkisi bir araya taşınmış, tek kâğıt yollamış.",
      "Bazı ilanlar çocuk yazısıyla. Kirel bunu arabacıya söylemiyor.",
      "Beş köy. Ne vereceklerini yazmıyorlar artık. Ellerinde ne kaldıysa onu yazıyorlar.",
      "Dört köy. Arabacı, geceleri atını burada bıraksa olur mu diye sordu.",
      "Kurtları soran kalmadı. En yakın ateş nerede, onu soruyorlar.",
      "Arabacı yürüyerek geldi. Araba tepelerden birinde, yakılmayı bekliyor.",
      "İlanların altına artık köylerinin değil, bir tepenin adını yazıyorlar.",
      "Artık yazan yok. Gelip avluda duruyorlar, Kirel yanlarına çıkıyor.",
    ], boardEmpty: "Bugün ilan yok. Ya yol sakin, ya da yolda iş verecek kimse kalmadı.", drawn: {
      goes: "Kimse gitmezse {foe} büyük düşmana katılır: {boss}.", goesOn: "Kimse gitmezse {foe} sıradaki büyük düşmana katılır.", full: "Kimse gitmezse {region} tarafında tehdit {n} artar.",
      here: "Şimdiden yanında olanlar: {foes}.", next: "Yenmezsen {n} gece sonra yanına biri daha katılır: {foe}.", hill: "Tepe karanlık kalırsa {n} gece sonra {foe} buradan geçip büyük düşmana katılır.",
      cold: "Soğuk. Giden herkes yolda canının %{n} kadarını kaybeder. İş tertemiz biterse kaybetmez.", slow: "Yaralar da artık daha yavaş iyileşir.", hand: "{n} altın ver, işi {rival} yapsın", handWhy: "Aynı ay içinde her seferinde daha çok isterler. İş de onların adına yazılır: onlara +{rep} ün.",
    }, threatHint: "Her diyarın altındaki çubuk, kaybedilmesine ne kadar kaldığını gösterir. Orada iş yaptıkça çubuk geriler.", onRoad: "Yolda", questLine: "Seviye {level}, {days} günlük yol", questNear: "Seviye {level}, bu gece", expires: "ilan {n} gün sonra kalkar", expiresNow: "yarın kalkar",
    allQuests: "Bütün işler", arrives: "{n} gün sonra varır", arrivesNow: "Bu gece varır", awayTag: "Yolda", fireTag: "Ateş başında", point: ",", hpLine: "Can {n}/{of}", taintLine: "Karanlığı {n}. Daha güçlü, ama ona güvenmek daha zor.", friendsWith: "Dostu: {name}",
    lostText: "Kaybedildi. Vergi gelmiyor, Uzun Gece de güçleniyor. Geri al.", deepText: "Burada kimse yaşamıyor, tehdit de yok.", threatText: "Tehdit {n}, günde {d} artıyor. 100'e varınca kaybedilir. Güvendeyken {gold} altına kadar vergi verir.", threatLabel: "Tehdit: 100 üzerinden {n}",
    siegeText: "En çok altı kişi çıkar, kimse geri çağrılamaz. İçeride kalanlar ateşi besler: her iki kişiye bir kor daha.", muster: {
      hills: "Tepelerde {n} ateş yanıyor. Gelen her neyse, hepsinin yanından geçmek zorunda kaldı.", sat: "{names} kapıda değil, tepelerde ateşin başında.", crown: "Taht'ın mızraklıları köprüde.", temple: "Aziz Orrin'in çanları öğleden beri susmadı.", college: "Kış Akademisi kapılarını açmış, üstelik kar da yağmıyor.",
      wolf: "Lucan kapıda, elleri çıplak.", word: "Gelenin ne olduğunu biliyorsun. Kendin yazdın.", wall: "Bataklık köylüleri Gruk'thak'ın duvarının arkasında. Duvar meğer doğru yöne bakıyormuş.", dark: "{n} diyar karanlığa gömüldü. Oralarda ne varsa şimdi yolda.", faces: "Dışarıdaki yüzlerden {n} tanesini tanıyorsun.",
    },
    taglineKnown: "Neyi öldürdüğünü biliyorsun.", taglineLoosed: "Bu biriydi. On iki tane daha var.",
    asDeep: "derine indikçe artar", oneOfThree: "Üç ödülden birini sen seçersin", namedBy: "{boss} bununla öldü. O gün {who'in} elindeydi.", lootOf: "{r} eşya", pickParty: "Haritanın altındaki sıradan en çok {n} kişi seç.", pickForMe: "Benim yerime seç", starGone: "{region}: tepede ateş yanmıyor. Oraya adam istiyorlar.", paidOnce: "Bu işin parasını bir kez almıştın. Dert yeniden başlamış.", pct: "%{n}", grew: "Bu iş onlara yaradı: {who}.", badlyHurt: "Ağır yaralı: {who}.", cameBack: "Döndüler, anlatacak bir şey yok.", cameWell: "Neredeyse çizik bile almadan döndüler.", owned: ["Sensiz hallederler. Haberi sabah gelir.", "Dövüş başlayınca ekibi sen yönetirsin."], own: ["Dövüşü sen yönet", "Dövüş sende"], risky: "Kazanırlar. Ama hepsi eve dönemeyebilir.", withAeris: "Aeris de onlarla geliyor.", noStarHill: "Burada yıldız yok. Işıkta kalın.", noStar: "Buranın üstünde yıldız yok. Turu ışığın dışında bitiren can kaybeder.", spent: "{name} ayakta zor duruyor.", delveBest: "Güçlü yanları:", tooLate: "{day}. gündeki Uzun Gece'ye kadar dönemezler.", stand: "Kapıyı sürgüle", sendThem: "Yola çıkar",
    stranger: ["Nereli olduğunu söylemiyor. Önüne ne konduysa yedi.", "Karın içinden geldi, paltosunu hâlâ çıkarmadı.", "Silah tutmayı biliyor. Kimden öğrendiği sorulsun istemiyor.", "Işığı yanan her evde kalabileceğini söylüyor."],
    barTitle: "İş arayanlar", beds: "{of} yataktan {n} tanesi dolu", whoIs: "{Race} {cls}, seviye {n}", whoWas: "{Race} {was}", levelClass: "Seviye {n} {cls}", fightLine: "{hp} can, {atk} hasar, turda {move} adım", fightLine2: "yakın dövüşte %{armor}, ok ve büyüde %{dodge} az hasar alır, iki yandan vururken %{flank} fazla hasar verir",
    hireFor: "İşe al, {n}", aNight: "Gecelik {n} altın", barEmpty: "Bu gece tezgâhta kimse yok.", full: "Bütün yataklar dolu. Yer açmak için ününü artır.", newFaces: "{n} gün sonra yeni adaylar gelir.",
    bookTitle: "{guild}", tab: { people: "Kişiler", stash: "Sandık", fallen: "Gidenler", chronicle: "Günlük", question: "Soru", rooms: "Odalar", smith: "Demirci", banners: "Sancaklar", company: "Eski yoldaşlar", tree: "Lonca" },
    ...guildUi,
    hpTip: "Evde günde yaklaşık %{n} iyileşir.", xpTip: "Sonraki seviyeye {n} kaldı.", xpTop: "Öğrenecek bir şeyi kalmadı.",
    health: "Can", experience: "Tecrübe", loyalty: "Sadakat", corruption: "Karanlık", lv: "Seviye {n}", abilities: "Yetenekler", points: "{n} puan", raise: "Artır: {stat}", oneMore: "Bir puan daha: {what}.", oneHp: "{a} yerine {b} can", oneAtk: "{a} yerine {b} hasar", oneDodge: "ok ve büyüden %{a} yerine %{b} az hasar", oneFlank: "iki yandan vururken %{a} yerine %{b} fazla hasar", oneMove: "turda {a} yerine {b} adım", gear: "Donanım", emptySlot: "Boş: {slot}", sitWith: "Yanına otur", takeOff: "Çıkar", nothingFits: "Sandıkta uyan bir şey yok.",
    skills: "Beceriler", pickPath: "Mesleği burada iki yola ayrılıyor. Seçtiğin yolda 10. seviyeye kadar kalır.", otherWay: { hint: "Artık her gece evde tek bir seçim değiştirilebilir: seçilmemiş olana bas.", done: "{name} bu gece seçimini değiştirdi. Yarın başkası değiştirebilir.", tip: "Diğerinin yerine bunu seçsin, bedelsiz. Bütün evde gecede tek değişiklik. Sonra geri alınabilir." }, master: "{n}. seviyede: {what}", daysLeft: "{n} gün", knackAt: "Donanımsız {n} puanda", knackNow: "Donanımsız: {n}", suits: { more: "Oradaki düşmanlara %{n} fazla hasar", owed: "Bu işi bekliyordu", way: "Başka bir giriş: {way}" }, lastForm: ["{move} artık seninkilerin hepsine, canlarının %10'u kadar kalkan da verir.", "{move} %{n} güçlenir ama {who} canının %10'unu da kaybeder.", "{move} {who'i} bir de Yüreklenmiş yapar, karşılığında canının %10'u gider."], canDo: "{who}, {why}. {cost}", cost: { wound: "Canının %{n} kadarını kaybeder.", corruption: "Karanlığı {n} artar.", loyalty: "Sadakati {n} azalır.", days: "Bir gün sürer.", rep: "Ünün {n} azalır." }, pickDeep: "Bu hamleyi bin kere yaptı. Neye dönüşeceğini sen seç. 10. seviyeden sonra değiştirilebilir.", pickSkill: "Birini seç. Diğeri 10. seviyeye kadar bekler.", friends: "Dostlar", noFriends: "Henüz dostu yok. Onu başkalarıyla birlikte işe yolla.", noneNear: "Henüz sana yakın kimse yok. Akşamları biriyle otur.", sworn: "Can yoldaşı", friend: "Dost", sideBySide: "{a} ile {b} yan yana", beside: "{a} ile {b} dün gece ateşin aynı yanına oturdu. Kimse yer göstermemişti.", swornTip: "İkisi aynı dövüşteyse %8 fazla hasar verir, %4 az hasar alır. Dövüşte bir kez, en çok üç adım uzaktaysa, biri diğerine gelen öldürücü darbeyi üstlenir. Bir kez de, birinin vurduğu düşman diğerine en çok iki adım uzaktaysa ve bir darbe daha onu bitirecekse, diğeri de vurur. Biri düşerse diğeri iki tur %30 fazla hasar verir.", friendTip: "Biri öldürülürse, diğeri katille karşılaştığı dövüşe Yüreklenmiş başlar.",
    cleanse: "Yakıp çıkar", cleanseTip: "Bir kor harca, karanlığı {n} azalt.", dismiss: "Yol ver", dismissSure: "Vedalaşacak mısın?",
    stashText: "Donanımı kişinin kendi sayfasından verirsin.", stashEmpty: "Boş. Donanım işlerden, inişlerden ve demirciden gelir.", sellFor: "Sat, {n}", noFallen: "Henüz kimse. Böyle kalsın.", isHollow: "Sönmüş olarak dışarıda geziyor", didLeave: "{day}. gün gitti", atRest: "Huzura kavuştu", didFall: "{region}, {day}. gün",
    hallTitle: "Han", ofThree: "3 üzerinden {n}", next: "Sonraki:", forThem: "Şu an: {what}. Bunu alırsan %{n}.", improve: "Geliştir, {n}", turnRound: "Diğerine geç, {n}", turnFree: "Buna geç", build: "Yap, {n}", noSmith: "Demircinin örsü var, koyacak yeri yok. Odalar sekmesinden demirhaneyi yap.", forSale: "Satılık", buyFor: "Satın al, {n}", shopEmpty: "Hepsi satıldı.", shopNext: "{n} gün sonra yeni mal.",
    temper: "Döv", temperFor: "{tier}, {n}", temperMax: "Bu demirhanede daha fazla dövülemez", nothingToTemper: "Dövülecek bir parça getir.", bannerText: "{of} yerden {n} tanesi dolu. Ünün arttıkça yeni yer açılır.", noBanners: "Henüz sancak yok. Büyük zaferlerden ve tuhaf akşamlardan sonra gelir.", hang: "As", takeDown: "İndir",
    checkLine: "{who} dener, {stat} +{bonus}, zorluk {dc}", needsCls: "{cls} gerekir", against: "puan, zorluk", leaveWith: "{n} altınla yukarı çık", carryOut: "{n} altınla onları dışarı taşı", xpEach: "kişi başı tecrübe",
    siegeOpen: "Ateş ışığının bittiği yerde duruyorlar. Onlar durunca mırıltı da kesiliyor.", arrived: "Vardılar: {region}.", late: "Buraya kadar iyi gidiyordu.", fight: "Dövüş",
    where: { home: "Onları ateşin başından izleyeceksin.", behind: "İş bittiğinde sen de orada olacaksın.", taken: "Bu gece öbür ekibin arkasından yürüyorsun. Bu iş beklemek zorunda.", siege: "Sen içeride, ateşin başında olacaksın." },
    leg: ["Sol bacağın dizine kadar kara. Dokununca sıcak.", "Sol bacağındaki karalık dizini geçti.", "Sol bacağın kalçana kadar kara. Durduğun yerde kar eriyor."],
    taleTheirs: "Bu {name'in} kendi meselesi. Yanında kim giderse gitsin, mutlaka gider.", you: "Sen", taleNeeds: "Bu işe {name} olmadan gidilmez.",
    who: "Kimdir", kit: "Dövüş tarzı",
    raidOpen: "Avludalar. Çekilecek yer yok.",
    fullscreen: "Tam ekran", still: "Daha az hareket: sarsıntı yok, yakınlaşma yok", keys: "Tuşlar", keyList: ["W A S D: handa dolaş", "E: yakınındakiyle konuş", "Boşluk: günü bitir, turu bitir, devam et", "Q: işler", "H: işe al", "B: lonca defteri", "R: han", "G: dünya", "1'den 8'e: seçenekler, dövüşte hamleler", "Tab: ekipte sıradaki kişi", "Q W E: İyileştir, Bir hamle daha, bir de şişe", "Z: bir adım geri al", "A: Onlara bırak, kendileri dövüşsün", "F: dövüş hızı", "H: dövüşteki renkler ne demek", "Esc: kapat, ya da ayarlar"],
  },
  lead: {
    hunt: ["Aralarında bir elebaşı var. O kime saldırırsa hepsi ona saldırıyor.", "Elebaşı {name}. Hepsi aynı kişiye saldırır"],
    close: ["Aralarında bir elebaşı var, onları omuz omuza diziyor. Aralarını aç.", "Elebaşı {name}. Yan yana duranlar daha az hasar alır"],
    blood: ["Aralarında bir elebaşı var. Biri düştükçe kalanlar daha sert vuruyor.", "Elebaşı {name}. Her ölümde diğerleri daha sert vurur"],
    fell: "Artık onlara ne yapacaklarını söyleyen yok.",
  },
  fight: { heldBack: "Durdurdu", taken: "Bulundu", sunk: "Kar örttü", paid: "Ödendi", own: "Kendi adamları vurdu", laststand: "Son direniş", notyet: "Henüz değil", together: "Birlikte", sworn: "Darbeyi {name} aldı", dead: "{name}: bunu alamazsın", deadYou: "{name} darbeyi de, taşıdığın her şeyi de alıp götürüyor.", wave: "Daha geliyorlar", recall: "Geri çekilin", broken: "Kesildi", late: "Bekliyor", rise: "Bu gece değil", bones: "Yine kalktı", crash: "Çarptı", fall: "Düştü", warded: "Savuşturdu", up: "Kalkıyor", stand: "Kalk" },
  move, turn, ends, entry, status, ground, does, area, fightUi: { ...fightUi, drink }, coach, guide, why, mod,
  difficulty: { gentle: "Yumuşak", true: "Dengeli", grim: "Amansız" },
  difficultyText: { gentle: "Düşman zayıf, kazanç bol. Dövüşte düşen çoğu zaman sonradan kalkar.", true: "Oyunun düşünüldüğü hâli. Kaybedilen dövüşte düşenlerin üçte biri bir daha kalkmaz.", grim: "Düşman güçlü, düşenlerinin yarısı bir daha kalkmaz." },
  stat: { str: "Güç", dex: "Çeviklik", con: "Dayanıklılık", int: "Akıl", fai: "İnanç", cha: "Karizma" },
  cls: { warrior: "Savaşçı", mage: "Büyücü", cleric: "Rahip", rogue: "Düzenbaz" },
  race: { human: "insan", elf: "elf", dwarf: "cüce", halforc: "yarı ork" },
  skill: {
    shieldbreak: "Kalkan Kıran", bulwark: "Siper",
    rage: "Öfke", waiting: "Karşılık",
    laststand: "Son Direniş", cleave: "Savuruş",
    kindle: "Tutuşturma", frost: "Kırağı", focus: "Odak",
    glass: "Camdan Yürek", conflagrate: "Yangın", emberheart: "Kor Yürek",
    mending: "Şifa", censure: "Aforoz", aegis: "Kalkan Duası",
    hymn: "İlahi", notyet: "Henüz Değil", purity: "Arınma",
    backstab: "Sırttan Vuruş", venom: "Zehir", evasion: "Kaçınma",
    sticky: "Eli Uzun", executioner: "Cellat", smoke: "Duman",
  },
  item: {
    sword: "Kılıç", axe: "Balta", hammer: "Çekiç", dagger: "Hançer", staff: "Asa", tome: "Kitap", censer: "Buhurdan", plate: "Levha zırh", mail: "Zincir zırh", leather: "Deri zırh", robe: "Cüppe", cloak: "Pelerin",
    ring: "Yüzük", amulet: "Kolye", charm: "Nazarlık", cap: "Takke", greathelm: "Miğfer", hood: "Kukuleta", circlet: "Alınlık", boots: "Çizme", greaves: "Baldırlık", gourdhead: "Balkabağı", gourdplate: "Kabağın Zırhı", lonesoul: "Yalnızın Gerdanlığı", gravetooth: "Mezar Dişi", lastcandle: "Son Mum", oathplate: "Yemin Zırhı",
    wolfmantle: "Boz Ananın Postu", paidcoin: "Ödeyen Sikke", goblincrown: "Gruk'thak'ın Tacı",
  },
  tier: ["", "Paslı", "Sağlam", "İyi işlenmiş", "Usta işi", "İki kez dövülmüş"],
  affix: { keen: "isabetli", brutal: "acımasız", burning: "yakıcı", venomous: "zehirli", thirsty: "kan emen", swift: "hızlı", stout: "dayanıklı", spiked: "dikenli", warded: "koruyucu", blessed: "ocakta okunmuş", gravebane: "ölü kıran", slayers: "dev deviren" },
  rarity: { common: "Sıradan", uncommon: "Az bulunur", rare: "Nadir", legendary: "Efsanevi" },
  slot: { weapon: "Silah", armor: "Zırh", helm: "Başlık", boots: "Çizme", trinket: "Takı", trinket2: "Takı" },
  region: { marsh: "Grubfang Bataklığı", wood: "Diken Ormanı", road: "Kral Yolu", barrows: "Kral Höyükleri", pass: "Ayaz Geçidi", deep: "Sönük Vadi" },
  enemy: {
    lantern: "Fener", goblin: "Goblin", goblinShield: "Kalkanlı goblin", slinger: "Sapancı goblin", shaman: "Bataklık şamanı", wolf: "Kurt", boar: "Yaban domuzu", spider: "Diken örümceği", skeleton: "İskelet", boneArcher: "Kemik okçu", ghoul: "Gulyabani", wraith: "Hortlak",
    bandit: "Haydut", crossbow: "Arbaletçi", brute: "İriyarı haydut", iceWolf: "Buz kurdu", raider: "Yağmacı", yeti: "Yeti", frostWitch: "Ayaz cadısı", cultist: "Mırıldanan", hollow: "Sönmüş şövalye", gazer: "Göz Kırpmayan",
    grukthak: "Kemikyiyen Gruk'thak", barrowKing: "Höyük Kralı", redLedger: "Kızıl Defter", door: "Kapı",
    digger: "Kazıcı", lampwright: "Fenerci", daykeeper: "Gün Sayan", chosen: "Aday", oldBearer: "Bir Önceki", lucan: "Lucan Verros", fourFaces: "Dördünüzün yüzünü takan", choir: "Koro", her: "Aeris'in yüzünü takan", fear: "Dünyanın Korkusu", you: "Olabileceğin hâl",
  },
  danger: { sure: "Hakkından gelirler", good: "Şansları iyi", even: "Yarı yarıya", bad: "Şansları az", doom: "Umutsuz", unknown: "Dönüp de anlatan olmadı" },
  goal: { evening: "{name} ocağın başında, sana henüz güvenmiyor. Bu akşam vaktin var. Birinin yanına otur.", hands: "Dövüşecek hâlde pek kimse kalmadı. Boş yatak var, tezgâhta da iş arayanlar bekliyor.", walk: "Yürümek için W A S D, ya da yere tıkla. E ile yakınındakiyle konuşursun.", learn: "{name} yeni bir şey öğrenebilir. Lonca defterini aç.", build: "Kasada altın var. Birazını hana harca." },
  change: {
    gold: "altın", pot: "altın, torbaya", embers: "kor", rep: "ün", days: "gün yolda", threat: "tehdit: {region}", loyalty: "sadakat, {who}", corruption: "karanlık, {who}", heal: "{who} iyileşti", wound: "{who} yaralandı",
    xp: "tecrübe, {who}", bond: "Birbirlerine yakınlaştılar", trait: "{who}: {trait}", item: "Bulundu: {item}", banner: "Yeni sancak: {banner}", recruit: "{who} loncaya katıldı", full: "Boş yatak yok. Yoluna gidiyor, gittiği yerde senin adını anlatacak", left: "{who} gitti", poached: "{who} artık kırmızı pelerin giyiyor", joins: "{who} artık burada kalıyor", favor: "itibar: {power}", word: "{who} son gece orada olacak", stat: "{stat}, {who}", level: "{who} seviye atladı", died: "{who} öldü", lost: "Gitti: {thing}", promise: "Söz verdin: {thing}", mood: "Bütün evde: {thing}",
    heed: "{who} bunu unutmayacak",
    abed: "bu akşam kalkmıyorsun", refuses: "{who} \"Bu iş yapılacak.\" sözüyle bir daha yola çıkmaz", unheard: "sözünün artık eskisi kadar ağırlığı yok",
    every: { warrior: "bütün savaşçılar", mage: "bütün büyücüler", cleric: "bütün rahipler", rogue: "bütün düzenbazlar" },
    turned: "{who} karanlığa yürüdü", returned: "{who} evde", nothing: "Değişen bir şey yok.", all: "herkes", party: "ekip", open: "Yeni: {door}", clue: "Defterin arkasına, sorunun altına yazıldı", quiet: "{region}: tehdit bir hafta artmayacak", lightened: "Karanlık herkesin içinden çıktı. Uzağa gitmedi", flame: "Ateş sana biraz daha eğiliyor", raised: "{who} kalktı",
  },
  path, vow, mood,
  aim, hills, jobs, staff, companyTalk, companyFate, outside, ring,
  tree, trophy, agent, beacons, way, led, plea, became,
  outcome: {
    deed: "{name} artık bununla anılacak: {trait}.", scar: "{name} kalıcı bir izle döndü: {trait}.",
    named: "{name'in} silahının artık bir adı var: {thing}.", fee: "Bedeli ödendi: {n} altın.", left: { chest: "Sandıktan {n} altın çıktı.", bottle: "Şişe sağlam çıktı. Braneth'in rafında duruyor.", ember: "Lamba büsbütün sönmemiş. İçindeki kor artık senin ocağında." }, out: "Fener eve sönük döndü. Bir kor da onunla gitti.", takeOne: "Birini al. Öteki ikisi Mavren'e gider.", ...outcome,
    win: "Başardılar", price: "Bedeli ağır oldu", taken: "{n} altın aldılar, kırabildiklerini de kırdılar", loss: "Kötü gitti", recalled: "Eve çağrıldılar", delveWin: "Çıktılar, cepleri dolu", delveLoss: "Taşınarak çıktılar", died: "Öldü", down: "Ağır yaralı", hurt: "%{n} yaralı", fine: "Yarasız", stayed: "Geride kaldı",
    level: "Seviye {n}", levelPick: "Seviye {n}. Seçecek bir şey var.", levelTurn: "Seviye {n}. Eski seçimleri artık değiştirilebilir.", dealt: "{n} hasar", healed: "{n} iyileştirme", corrupt: "+{n} karanlık",
  },
  delve: { depth: "Oda {n}/5", pot: "Torbada", deeper: "Daha derine in", hurt: "Biri yürüyemiyor. Çıkmak zorundasın. Altının yarısı ve bulduğun bütün eşya burada kalacak.", hint: "Sıradaki oda daha zor, kazancı daha çok.", end: "En dipteki oda bu." },
  roll: { need: "{who'e} {n} ya da üstü gerek", odds: "%{n}", success: "Başardı", fail: "Olmadı" },
  /** Named when the story opens them, with where to find them. */
  door: {
    left: ["Geride kalanlar", "Senden önce çıkanların hepsi dönmedi. Dövüşte karşı tarafta yerde duranlara bak."],
    bar: ["Tezgâh", "İş arayanları görmek için tıkla, ya da H'ye bas."], board: ["Kara tahta", "İşi ve gidecekleri seçmek için tıkla, ya da Q'ya bas."], book: ["Lonca defteri", "Herkesin becerisi, donanımı, ücreti, dostları. B'ye bas."], question: ["Soru", "Lonca defterinin arkasında. Öğrendiklerin orada durur."],
    hall: ["Han", "Eve altın harca. R'ye bas."], "room-beds": ["Yataklar", "Yaralılar daha çabuk iyileşir."], "room-hearth": ["Ocak", "Ocak daha çok kor tutar."], "room-bar": ["Daha iyi bir tezgâh", "Daha iyi adaylar gelir."], "room-forge": ["Demirhane", "Donanım al, demirciye dövdür."], "room-yard": ["Avlu", "Aynı anda üç kişi talim yapar, her biri tek bir şeye çalışır. Lonca defterinden seç."],
    "room-shrine": ["Sunak", "Karanlık daha çabuk azalır."], "room-tower": ["Gözcü kulesi", "Tehdit daha yavaş artar."], cleanse: ["Yakıp çıkarmak", "Lonca defterinde bir kor harca, birinin içinden karanlığı al."], again: ["Ateşi dışarı taşımak", "Dövüşte bir kor, birine ikinci bir hamle verebilir."],
    delve: ["Mahzendeki merdiven", "İnişler artık tahtada. Göze alabildiğin kadar derine in."], banners: ["Sancaklar", "Hana as. Her biri ekibin dövüşme biçimini değiştirir."],
    through: ["İşi onlarla gözden geçirmek", "Akşamını sabah yola çıkacak bir ekibe ver. Kara tahtada bir işin sayfasında, fenerin altında."],
    gate: ["Kapıda bir söz", "Ekibe eve dönmesini ya da bu işin yapılacağını söyle, ya da hiçbir şey söyleme. Kara tahtada bir işin sayfasında, fenerin altında."],
    hand: ["Elini ateşe sokmak", "Ocaktan bir koru kendin çıkar, bedelini de öde. Hanın ilk sayfasında: R'ye bas ya da ocağa tıkla."],
    tree: door, agents: ["Kirel'in adamları", "Başka bir loncayı senin için gözetlerler ya da ona zarar verirler. G'ye bas."], lantern: ["Fener", "Artık ekiple gidiyor. Ekipten kimseye ulaşamayan düşman fenere saldırır."], company: ["Eski yoldaşlar", "Handa, R'ye bas. Altın verirsen zaten iyi yaptıkları işi daha da iyi yaparlar."], world: ["Kapının ötesi", "İşleri kim veriyor, hangi lonca senden önde. Dünya düğmesine ya da G'ye bas."],
  },
  ...world,
  story,
  cast,
  talk, after, opening, face, origin, chat, heard, passed,
  events: weave(cast, { ...events, ...storyEvents, ...companyEvents, ...houseEvents, ...guildEvents }, originLines),
};
