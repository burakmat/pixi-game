import { askAgain, passOver } from "./passed";
import { buryWith, gave, keptBy, petition } from "./pleas";
import { pleaOf } from "../content/pleas";
import { CAST, FIRST_CLERIC, FIRST_WARRIOR } from "../content/cast";
import { EVENTS } from "../content/events";
import { CHAPTER_DAYS, GRAND_MONTHS, OLD_CAPTAIN_DAY, RAID_DAYS } from "../content/story";
import { BOSSES, LAST, LONG_NIGHT, REGIONS, REGION_IDS, ROOM_IDS } from "../content/world";
import { bandage, certain, finish, heroes, settled as decided, startBattle, startLate, type Battle } from "./battle";
import { castEvent, delveRoom, partyOf, rollEvent, worstRegion } from "./events";
import { canWear, emberMax, hollowsStir, log, refreshShop, robbed, turnHollow } from "./guild";
import { LANTERN } from "../content/lantern";
import { carrier, wayOf } from "./lantern";
import { anyKeeper, eveningLeft, mayGo, others, roadTaken, setKeeper, sit, spendEvening, walksBehind, type KeeperChoice } from "./keeper";
import { owe, theyAsk } from "./work";
import { LYING, PAST, WORD } from "../content/keeper";
import { ITEMS, NAMED, WORK } from "../content/items";
import { FAVOR, newFavor, newRivals, POWER_IDS, POWERS } from "../content/powers";
import { HEALER, SCOUT, TAPROOM, TEACHER } from "../content/staff";
import { here, rankOf, seeking, sheIsOut } from "./company";
import { isCold, please, powersCall, ringQuest, ringToday, rivalsWork, standsBy } from "./outside";
import { chilled, drawIn, freezes, lapse, tended } from "./drawn";
import { addBond, bondOf, BOND_FRIEND, BOND_SWORN, giveXp, levelOf, makeAdventurer, maxHp, newcomer, ownMods, paired, partyMods, taint, wageOf, warm } from "./people";
import { bossQuest, boxOf, owedQuest, canSend, DIFFICULTY, HEAVY, makeItem, newBanner, openRegions, paidKey, partyLimit, reclaimQuest, refillBoard, SCARCE, setupFor, shut, siegeQuest, titleKey, tolls } from "./quests";
import { FAME_PAY, monthOf, NODE, POTION, TROPHY, type TrophyId } from "../content/guild";
import { agentBack, atFire, bright, DOWN, drill, has, kindle, mount, trophies } from "./lodge";
import { settle, watched } from "./promises";
import { known, seenOf, type Seen } from "./deeds";
import { chance, int, next, pick, shuffle } from "./rng";
import { third } from "./rooms";
import { calledUp, hands, HANDS, isOpen, isRaised, tellStory } from "./story";
import { CLASSES, type Adventurer, type DayReport, type Difficulty, type Game, type Item, type Legacy, type Order, type Outcome, type Pending, type Quest, type RegionId, type RoomId } from "./types";

export const UNPAID_LIMIT = 3;
/** What the house teaches on top of what the road does. Whoever comes home to you is asked how it went, and told how it might have. */
const TAUGHT_AT_HOME = 1.25;
export const TITHE_EVERY = 6;

export function newGame(seed: number, guild: string, difficulty: Difficulty = "true", legacy?: Legacy, keeper: KeeperChoice = anyKeeper(seed)): Game {
  const g: Game = {
    v: 4, legacy, guild, difficulty, rng: seed | 0, nextId: 1, day: 1, gold: 240, rep: 0, embers: 3, unpaid: 0,
    roster: [], fallen: [], hollows: [], candidates: [], board: [], active: [],
    regions: Object.fromEntries(REGION_IDS.map((r) => [r, { threat: r === "marsh" ? 28 : r === "wood" ? 18 : 10, lost: false }])) as Game["regions"],
    stash: [], shop: [], rooms: Object.fromEntries(ROOM_IDS.map((r) => [r, 0])) as Record<RoomId, number>,
    staff: { kirel: 1, aeris: 1, braneth: 0, mavren: 0, solira: 0 }, favor: newFavor(), rivals: newRivals(),
    banners: [], hung: [], bonds: {}, bosses: [], flags: {}, seen: [], pending: [{ t: "opening" }], chronicle: [],
    totals: { quests: 0, lost: 0, gold: 0, kills: 0 },
  };
  // Two people came up the road behind you. The third is yours to choose.
  g.roster.push(newcomer(g, { among: FIRST_WARRIOR, quality: 1 }), newcomer(g, { among: FIRST_CLERIC, quality: 1 }));
  addBond(g, g.roster[0].id, g.roster[1].id, 20);
  setKeeper(g, keeper);
  // For the one who came up the road with an empty scabbard. Yours is not lent.
  g.stash.push(makeItem(g, "common", { base: "sword", tier: 1 }));
  for (const cls of ["mage", "rogue", "mage"] as const) g.candidates.push(newcomer(g, { cls }));
  refillBoard(g);
  log(g, "founded", { guild });
  return g;
}

function refreshCandidates(g: Game) {
  passOver(g);
  // Whoever has asked for a bed waits a few nights for the answer.
  g.candidates = g.candidates.filter((a) => a.from && g.day - a.joined < 4);
  const better = SCOUT.quality[rankOf(g, "kirel")] + (has(g, "word") ? NODE.word.quality : 0);
  // With the door on the latch, word goes round of who is sitting inside.
  const fifth = third(g, "bar", 0) ? others(g).map(levelOf).sort((x, y) => y - x)[4] ?? 1 : 1;
  const level = Math.max(1, Math.round(g.day / 8.5 + (g.rooms.bar + better) * 0.5));
  // One of each calling before any calling twice, so there is always a choice worth making.
  const kinds = shuffle(g, CLASSES);
  // Unless you asked him for somebody.
  const asked = seeking(g);
  if (asked) kinds.splice(0, 4, asked, asked, ...kinds.filter((c) => c !== asked).slice(0, 2));
  delete g.flags.seek;
  for (let i = 0; i < 3 + Math.min(1, g.rooms.bar) + SCOUT.strangers[rankOf(g, "kirel")] + (has(g, "word") ? NODE.word.strangers : 0); i++) g.candidates.push(newcomer(g, { cls: kinds[i % 4], level: Math.max(fifth, level - (chance(g, 40) ? 1 : 0)), quality: g.rooms.bar + better }));
}
/** Nobody by a fire on a hill asks to be paid. There is nothing up there to spend it on. */
export const payroll = (g: Game) => Math.round(others(g).reduce((sum, a) => sum + (atFire(a) ? 0 : wageOf(a)), 0) * (g.flags["origin:sellsword"] ? 1 - PAST.sellsword.wages / 100 : 1) * (has(g, "table") ? 1 - NODE.table / 100 : 1) * (1 + FAME_PAY * Math.max(0, monthOf(g.day) - 4)));

/** `say` is what it costs you: a word at the gate, and the evening before it. */
export function send(g: Game, questId: string, party: string[], own = false, lead?: string, say: { order?: Order; through?: boolean } = {}): boolean {
  const q = g.board.find((x) => x.id === questId);
  const people = party.map((id) => g.roster.find((a) => a.id === id));
  // On the last night it can be begun with nobody, if nobody is what there is.
  const crew = party.length || (q?.kind === "siege" && !others(g).some((a) => mayGo(a, q)));
  if (!q || !isOpen(g, "board") || !crew || party.length > partyLimit(g, q) || !canSend(g, q) || roadTaken(g, q) || people.some((a) => !a || !mayGo(a, q)) || (q.hero && !party.includes(q.hero))) return false;
  const going = people as Adventurer[];
  if ((say.order && !mayTell(g, q, going, say.order)) || (say.through && !mayGoThrough(g, q, going, own))) return false;
  if (say.order) q.order = say.order;
  if (say.through && spendEvening(g)) q.through = true;
  g.board = g.board.filter((x) => x !== q);
  q.party = [...party];
  q.own = own;
  q.lead = lead;
  q.started = g.day;
  q.arrives = g.day + q.days;
  for (const a of people) a!.questId = q.id;
  g.active.push(q);
  if (q.kind === "siege") g.pending = [{ t: "battle", questId: q.id }];
  return true;
}

export const canEndDay = (g: Game) => !g.over && isOpen(g, "board") && !g.pending.length && !g.board.some((q) => q.kind === "siege");

/** So many nights between one pair and the next. */
const BESIDE = 6;
/** Nobody is asked, and nobody chooses it: two of them who have been through enough begin to walk beside each other. */
function bind(g: Game): DayReport["beside"] {
  for (const a of g.roster) {
    const b = g.roster.find((x) => x.id === a.beside);
    // They wait for the dead. Whoever went out by the gate is not waited for.
    if (a.beside && (b ? b.beside !== a.id : g.fallen.some((f) => f.who.id === a.beside && f.cause === "left"))) {
      delete a.beside;
      if (!b) log(g, "unbeside", { name: a.name });
    }
  }
  if (g.day - (g.flags.bound ?? -99) < BESIDE) return undefined;
  const free = others(g).filter((a) => !a.beside);
  const [two] = free.flatMap((a) => free.filter((b) => a.id < b.id && a.questId === b.questId && bondOf(g, a.id, b.id) >= BOND_SWORN).map((b) => [a, b])).sort((x, y) => bondOf(g, y[0].id, y[1].id) - bondOf(g, x[0].id, x[1].id));
  if (!two) return undefined;
  const [a, b] = two;
  [a.beside, b.beside] = [b.id, a.id];
  g.flags.bound = g.day;
  log(g, "beside", { name: a.name, friend: b.name });
  return [a.name, b.name];
}
export function endDay(g: Game): boolean {
  if (!canEndDay(g)) return false;
  const guarded = watched(g);
  const report: DayReport = { day: g.day, wages: payroll(g), tithe: 0, unpaid: false, healed: [], lost: [] };

  if (g.gold >= report.wages) {
    g.gold -= report.wages;
    g.unpaid = 0;
  } else if (g.unpaid === UNPAID_LIMIT - 1 && g.staff.mavren && !g.flags.mavrenPaid) {
    // The one who is afraid of being poor. He does it once.
    g.flags.mavrenPaid = 1;
    g.unpaid = 0;
    report.lent = true;
  } else {
    // Pay what there is. It buys no goodwill.
    report.unpaid = true;
    report.wages = g.gold;
    g.gold = 0;
    g.unpaid++;
    for (const a of others(g)) if (!atFire(a)) a.loyalty = Math.max(0, a.loyalty - 12);
    please(g, "crown", -4);
    log(g, "unpaid", { left: UNPAID_LIMIT - g.unpaid });
    if (g.unpaid >= UNPAID_LIMIT) return end(g, false, "ruin");
    if (g.unpaid === 1 && !g.seen.includes("lender")) {
      g.seen.push("lender");
      g.pending.push({ t: "event", event: "lender" });
    }
  }
  g.day++;

  for (const a of others(g)) overnight(g, a, report);
  for (const a of g.roster) if (a.questId === DOWN) a.questId = undefined;
  for (const a of others(g)) if (a.loyalty <= 0 && !a.questId) walkOut(g, a);
  if (here(g).includes("aeris")) {
    g.gold += TAPROOM.gold[rankOf(g, "aeris")];
    g.rep += TAPROOM.rep[rankOf(g, "aeris")];
  }
  report.drilled = drill(g);
  if (rankOf(g, "braneth") && g.day % POTION.every === 0 && (g.potions ?? 0) < POTION.most) {
    g.potions = (g.potions ?? 0) + 1;
  }
  report.beside = bind(g);
  rivalsWork(g, report);
  g.embers = Math.min(emberMax(g), g.embers + (g.day % 2 === 0 || g.rooms.hearth >= 2 ? 1 : 0) + (third(g, "hearth", 0) ? 1 : 0));

  spreadThreat(g, report);
  if (g.day % TITHE_EVERY === 0) {
    for (const r of REGION_IDS) if (g.day >= REGIONS[r].from && !g.regions[r].lost) report.tithe += Math.round(REGIONS[r].tithe * (1 - g.regions[r].threat / 100));
    report.tithe = Math.round(report.tithe * (standsBy(g, "crown") ? 1.35 : isCold(g, "crown") ? 0.6 : 1));
    g.gold += report.tithe;
  }
  g.report = report;

  // The first month is said on the first night. There is nothing else in that dark.
  if (g.day === 2) report.month = 1;
  if (CHAPTER_DAYS.includes(g.day)) {
    report.month = monthOf(g.day);
    if (GRAND_MONTHS.includes(report.month)) g.pending.push({ t: "chapter", n: report.month });
  }
  drawIn(g, report);
  for (const id of Object.keys(BOSSES)) {
    if (BOSSES[id].day !== g.day) continue;
    g.board.unshift(bossQuest(g, id));
    // Whatever he promised you at the ring, he is on the other side of it now.
    if (id === "lucan") delete g.flags.wolfsWord;
    g.pending.push({ t: "omen", boss: id });
    log(g, "omen", { boss: id });
  }

  g.board = g.board.filter((q) => {
    if (q.hero && !g.roster.some((a) => a.id === q.hero)) return false;
    if (q.expires >= g.day) return true;
    if (q.hero || q.kind === "tourney") return false;
    if (q.sponsor) please(g, q.sponsor, FAVOR.late);
    lapse(g, q, report);
    return false;
  });
  const ring = ringToday(g);
  if (ring >= 0 && g.flags.lucan) g.board.unshift(ringQuest(g, ring));
  if (g.day === OLD_CAPTAIN_DAY) oldCaptain(g);
  hollowsStir(g);

  // One a night. More than that would be a list, not a loss.
  const called = others(g).find((a) => a.corruption >= 100 && !a.questId);
  if (called) g.pending.push({ t: "event", event: "turning", hero: called.id });

  if (g.day >= LONG_NIGHT) {
    // Everyone still out turns round and runs for home. Those by the fires stay where they are. It is what they stayed for.
    for (const a of g.roster) if (!atFire(a)) a.questId = undefined;
    g.active = [];
    g.board = [siegeQuest(g)];
    g.pending.push({ t: "omen", boss: LAST });
    return true;
  }

  if (g.mood && g.mood.until < g.day) delete g.mood;
  settle(g, guarded);
  // What the story has to say comes first, though it is told last: small things keep out of its way.
  const before = g.pending;
  g.pending = [];
  const raided = (RAID_DAYS.includes(g.day) || !!g.flags.raidWaits) && raid(g);
  // Everybody has a story of their own, and the house has some too. Left to themselves the people would talk every night.
  // When they get to the one the month was about, that is the evening, and nobody has anything to add to it.
  const big = g.day < LONG_NIGHT - 2 && g.active.some((q) => q.boss && g.day >= q.arrives!);
  // A stair takes the whole evening by itself. Small things wait for the next one.
  const full = big || g.active.some((q) => q.kind === "delve" && g.day >= q.arrives!);
  const due = g.active.filter((q) => g.day >= q.arrives!).length;
  const evening = () => g.day >= (g.flags.house ?? 0) + 4 && !g.pending.length && !before.length && house(g);
  const told = raided || (!big && (tellStory(g) || (!full && ((before.length + due < 3 && powersCall(g)) || evening() || (before.length < 2 && confide(g))))));
  const tale = g.pending;
  g.pending = before;
  travel(g, !told && !before.length && !full);
  for (const key of Object.keys(g.flags)) {
    if (!key.startsWith("follow:") || g.flags[key] !== g.day) continue;
    delete g.flags[key];
    const event = key.slice(7);
    const dead = event === "firstGrave" ? g.fallen.find((f) => f.cause === "battle")?.who.id : undefined;
    if (dead || event !== "firstGrave") g.pending.push({ t: "event", event, hero: dead });
  }
  if (!big) emptyPlace(g);
  if (!full) theyAsk(g, tale.length);
  g.pending.push(...tale);
  if (g.day > 2 && !full && !g.pending.length && chance(g, 42)) house(g);

  if (g.debt && g.debt.day <= g.day && ![...g.board, ...g.active].some((q) => q.owed) && !g.regions[g.debt.region].lost && g.day < LONG_NIGHT - 2) {
    g.board.unshift(owedQuest(g, g.debt));
    report.owed = g.debt.name;
    delete g.debt;
  }
  refillBoard(g);
  if (g.day % 4 === 0) refreshCandidates(g);
  // They can keep until a quieter morning.
  const back = full || g.pending.length > 2 ? undefined : agentBack(g);
  if (back) {
    if (back.event === "agentCaught") please(g, "crown", -4);
    // The first time he tells you how it was done. After that he only nods, or shakes his head.
    if (g.seen.includes(back.event)) report.spied = back;
    else {
      g.seen.push(back.event);
      g.pending.push({ t: "event", ...back });
    }
  }
  if (g.rooms.forge && (g.day % 4 === 0 || !g.shop.length)) refreshShop(g);
  return true;
}

/** The morning after. Whoever they were, it was written down when they came, and somebody in the house was fond of them. */
function emptyPlace(g: Game) {
  delete g.flags.theirs;
  delete g.flags.heir;
  if (g.pending.length > 1) return;
  const friend = (a: Adventurer) => others(g).filter((b) => !b.questId && bondOf(g, a.id, b.id) >= BOND_FRIEND).sort((x, y) => bondOf(g, a.id, y.id) - bondOf(g, a.id, x.id))[0];
  // One a night.
  const f = g.fallen.filter((x) => x.cause === "battle" && x.who.cast && g.day - x.day <= 2 && !g.flags[`told:${x.who.id}`] && !g.pending.some((p) => p.t === "event" && p.hero === x.who.id)).sort((x, y) => (friend(y.who) ? 1 : 0) - (friend(x.who) ? 1 : 0))[0];
  if (!f) return;
  g.flags[`told:${f.who.id}`] = 1;
  const other = friend(f.who);
  const weapon = g.stash.find((i) => i.uid === f.weapon);
  if (weapon) g.flags.theirs = 1;
  if (weapon && other && canWear(other, weapon) && !keptBy(other, "weapon")) g.flags.heir = 1;
  g.pending.push({ t: "event", event: "emptyPlace", hero: f.who.id, other: other?.id });
}
/** Something that happens to the house, and to nobody in particular. */
function house(g: Game): boolean {
  const e = g.day > 2 ? petition(g) ?? rollEvent(g, "tavern") : undefined;
  if (!e) return false;
  g.pending.push(e);
  g.flags.house = g.day;
  return true;
}
/** Nights that belong to something else. */
const SPOKEN_FOR = [23, 27, 36, 43, 52, 56, 62, 68, 74];
function raid(g: Game): boolean {
  const last = g.day >= RAID_DAYS.at(-1)!;
  delete g.flags.raidWaits;
  // Safe roads let nothing through, and that is worth knowing. The last time they have not come for the silver.
  if (!last && g.regions[worstRegion(g)].threat < 32) return false;
  // This morning you are on the road behind somebody, and there is no light in your window. It is your door they want, with you behind it.
  if (g.active.some((q) => walksBehind(q) && g.day >= q.arrives!)) {
    g.flags.raidWaits = 1;
    return false;
  }
  const e = castEvent(g, last ? "household" : g.seen.includes("raid") ? "raidAgain" : "raid", others(g).filter((a) => !a.questId));
  if (e) {
    g.seen.push(e.event);
    return !!g.pending.push(e);
  }
  if (last) return false;
  g.report!.robbed = robbed(g);
  return true;
}
/** Someone who trusts you tells you what happened to them, and later asks you to help them end it. One thing at a time. */
function confide(g: Game, back?: Adventurer[], sure = false): boolean {
  if (g.day < 4 || g.day > LONG_NIGHT - 3 || g.flags.talked === g.day || (!sure && (g.pending.length > 1 || SPOKEN_FOR.includes(g.day))) || (!sure && !chance(g, back ? 75 : 45))) return false;
  const busy = [...g.board, ...g.active].filter((q) => q.tale).length > 1 || g.day > LONG_NIGHT - 5;
  const ready: string[][] = (back ?? others(g)).flatMap((a) => {
    if (!g.roster.includes(a) || a.questId || !a.cast || isRaised(a) || a.corruption >= 100) return [];
    const said = g.seen.includes(`${a.cast}Confide`);
    const where = CAST[a.cast].tale.region;
    if (!said) return a.loyalty >= 52 && a.quests >= (sure ? 1 : 2) ? [[`${a.cast}Confide`, a.id]] : [];
    const can = !busy && a.loyalty >= 58 && levelOf(a) >= 3 && g.day >= (g.flags[`said:${a.cast}`] ?? 0) + 2 && !g.regions[where].lost && g.day >= REGIONS[where].from;
    return can && !g.seen.includes(`${a.cast}Ask`) ? [[`${a.cast}Ask`, a.id]] : [];
  });
  if (!ready.length) return false;
  // Whoever has already said the first half comes first. A story left hanging is worse than one not begun.
  const asks = ready.filter(([e]) => e.endsWith("Ask"));
  const [event, hero] = pick(g, asks.length ? asks : ready);
  g.seen.push(event);
  g.flags.talked = g.day;
  g.flags[`said:${event.replace(/(Confide|Ask)$/, "")}`] = g.day;
  g.pending.splice(back ? 1 : g.pending.length, 0, { t: "event", event, hero });
  return true;
}

/** An evening with one of them. If there is something they have been meaning to say, they say it. */
export function sitWith(g: Game, id: string): boolean {
  if (!sit(g, id)) return false;
  // The first evening is for finding out what to talk about.
  const n = g.flags[`sat:${id}`] ?? 0;
  if (!n || !confide(g, g.roster.filter((a) => a.id === id), true)) g.flags[`sat:${id}`] = n + 1;
  return true;
}

/** Every guild meets the Hollow at least once: whoever kept this hall before you is still out there. */
function oldCaptain(g: Game) {
  const old = g.legacy?.who;
  const who = makeAdventurer(g, { cls: old?.cls ?? "warrior", level: 4 });
  who.gear.weapon = makeItem(g, "rare", { base: "sword", tier: 2 });
  if (old) {
    // The face, the name and the weapon you remember, at a strength this guild can face.
    Object.assign(who, { name: old.name, race: old.race, look: old.look, cast: old.cast, traits: [...old.traits] });
    if (old.gear.weapon) who.gear.weapon = { ...old.gear.weapon, uid: `i${g.nextId++}`, tier: Math.min(2, old.gear.weapon.tier) };
  }
  who.corruption = 100;
  who.joined = 0;
  g.hollows.push(who);
  g.fallen.push({ who: { ...who, gear: {} }, day: 0, cause: "hollow", region: "wood" });
  g.flags.captain = 1;
  g.pending.push({ t: "event", event: old ? "captainYours" : "oldCaptain", hero: who.id });
}

/** The share of the warmth over fifty that goes again every night, and how long anybody sits by a fire before they ask what they were hired for. */
const COOLS = 0.1;
/** Once the stars go, nobody asks that any more. */
const RESTLESS = { after: 3, most: 5 };
/** How much of somebody a night in the house mends. */
export const mending = (g: Game) => 0.15 + (g.rooms.beds * 0.09 + HEALER.heal[rankOf(g, "braneth")] + (has(g, "rest") ? NODE.rest.heal : 0)) * tended(g);
function overnight(g: Game, a: Adventurer, report: DayReport) {
  const mods = ownMods(a);
  // Up by a fire nothing gets at them, and nothing mends.
  if (atFire(a)) return;
  const away = !!a.questId;
  warm(a, (mods.loyaltyDay ?? 0) + (away ? 0 : g.rooms.bar * 0.5) + (g.flags.cat && !away ? 0.25 : 0) + (g.flags["origin:fiddler"] ? PAST.fiddler.loyalty : 0) + (away ? 0 : TAPROOM.loyalty[rankOf(g, "aeris")])
    - (POWER_IDS.some((p) => POWERS[p].sends === a.cls && isCold(g, p)) ? 1 : 0));
  a.idle = away || a.train || a.wounds > 0 || g.flags.beacons ? 0 : (a.idle ?? 0) + 1;
  a.loyalty = clamp(a.loyalty - Math.max(0, a.loyalty - 50) * COOLS - Math.min(RESTLESS.most, Math.max(0, a.idle - RESTLESS.after)));
  // Once it is in, it grows by one a day. Somewhere to kneel is what turns it round.
  if (a.corruption > 0 && a.corruption < 100) taint(a, a.corruption + 1 - (away ? 0 : gave(a, "cold") ? Math.min(1, g.rooms.shrine) : g.rooms.shrine * 3));
  if (away) return;
  // It gets into people who never leave the house. The nearer they live to her, and the better she looks after them, the sooner.
  if (a.corruption < 100 && chance(g, TAPROOM.dark[rankOf(g, "aeris")] * 100)) {
    taint(a, a.corruption + 1);
    if (a.corruption === 6 && !a.quests) report.stained = a.name;
  }
  a.rested = !a.wounds && a.questId === undefined ? HEALER.rested[rankOf(g, "braneth")] || undefined : undefined;
  if (a.wounds > 0) {
    // You sat up with them. Somebody who is not alone with it mends twice.
    a.wounds = Math.max(0, a.wounds - Math.ceil(maxHp(a) * mending(g)) * (a.evening === g.day - 1 ? 2 : 1));
    if (!a.wounds) report.healed.push(a.name);
  }
  // The three in the yard get most of it. The rest watch.
  const lessons = Math.round((g.rooms.yard ? 4 + g.rooms.yard * 6 + Math.floor(Math.min(g.day, 40) / 4) : 0) * (a.train ? 1.6 : 0.6)) + TEACHER.xp[rankOf(g, "solira")];
  if (lessons) giveXp(a, lessons);
}

function walkOut(g: Game, a: Adventurer) {
  g.roster = g.roster.filter((x) => x !== a);
  g.fallen.push({ who: { ...a, gear: {} }, day: g.day, cause: "left" });
  for (const i of Object.values(a.gear)) if (i) g.stash.push(i);
  log(g, "left", { name: a.name });
}

export const threatPerDay = (g: Game, r: RegionId) =>
  bright(g, r) ? 0 : (3 + Math.min(g.day, 45) * 0.05 + (g.board.some((q) => q.boss && q.region === r) ? 1.8 : 0)) * (1 - g.rooms.tower * 0.14);

function spreadThreat(g: Game, report: DayReport) {
  for (const r of openRegions(g)) {
    const region = g.regions[r];
    if (r === "deep") continue;
    if ((g.flags[`quiet:${r}`] ?? 0) > g.day) continue;
    region.threat += threatPerDay(g, r);
    if (region.threat < 100) continue;
    region.threat = 100;
    region.lost = true;
    report.lost.push(r);
    g.board = g.board.filter((q) => q.region !== r || q.kind === "boss" || q.kind === "hollow" || q.kind === "owed");
    g.board.unshift(reclaimQuest(g, r));
    log(g, "lost", { region: r });
  }
}

function travel(g: Game, quiet: boolean) {
  // Small news first.
  for (const q of [...g.active].sort((a, b) => Number(!!a.boss) - Number(!!b.boss))) {
    const midway = q.days === 1 ? q.arrives! : q.started! + 1;
    if (!q.roadDone && g.day >= midway) {
      q.roadDone = true;
      // The first of them walk straight into their fight.
      // Nor does anybody hear about the road from somebody who is already home.
      if (quiet && g.day > 2 && !g.pending.some((p) => p.t === "event") && chance(g, q.days === 1 ? 30 : 65) && !(g.day >= q.arrives! && !q.own && plain(g, q, partyOf(g, q)))) {
        const e = rollEvent(g, "road", q);
        if (e) g.pending.push(e);
      }
    }
    if (g.day >= q.arrives!) arrive(g, q);
  }
}

function arrive(g: Game, q: Quest) {
  if (q.kind !== "delve") return void (settled(g, q) || g.pending.push({ t: "battle", questId: q.id }));
  const d: Extract<Pending, { t: "delve" }> = { t: "delve", questId: q.id, depth: 1, gold: 0, xp: 0, items: [], event: "", hero: "", seen: [] };
  delveRoom(g, d);
  g.pending.push(d);
}

/** Until they have done a few, and once in every new country, you see for yourself. */
const TAUGHT = 4;
/** They do not spend what is yours. */
const alone = (g: Game, q: Quest, party: Adventurer[]) => { const s = setupFor(g, q, party); return { ...s, lantern: undefined, left: undefined, guild: { ...s.guild, embers: 0, potions: 0 } }; };
/** Would they manage this without you, every time? The quest sheet says so, and whether they would all be back, and then nobody has to watch it. */
export const plain = (g: Game, q: Quest, party: Adventurer[]) => {
  const sure = (q.kind === "hunt" || q.kind === "hill") && !q.guest && g.totals.quests + g.totals.lost >= TAUGHT && !!g.flags[`been:${q.region}`] ? certain(alone(g, q, party), 8) : undefined;
  // Told to come home from a job that is won, they do, whoever goes down in it.
  return sure && q.order === "home" ? "home" : sure;
};
/** Whether there is anything to tell them at the gate: from the third month on, where not all of them may come home, whatever is said. A great one is always that. */
export const mayOrder = (g: Game, q: Quest, party: Adventurer[]) => isOpen(g, "gate") && tolls(g, q) && party.length > 0 && (!!q.boss || certain(alone(g, { ...q, order: undefined }, party), 8) !== "home");
/** Whoever has asked whether you knew, and been told, does not go out on that word again. */
export const mayTell = (g: Game, q: Quest, party: Adventurer[], order: Order, told = mayOrder(g, q, party)) => told && !(order === "done" && party.some((a) => a.refuses));
/** An evening with all of them, over the thing itself. Nobody goes through what will be news at breakfast. */
export const mayGoThrough = (g: Game, q: Quest, party: Adventurer[], own = false, sure: ReturnType<typeof plain> | false = plain(g, q, party)) => isOpen(g, "through") && eveningLeft(g) && !["siege", "raid", "delve"].includes(q.kind) && party.length > 0 && (own || !sure);
/** A plain job comes home as news. If somebody would not have come home from it, you get there while there is still something to be done. */
function settled(g: Game, q: Quest): boolean {
  const party = partyOf(g, q);
  const known = !q.own && !q.through && plain(g, q, party);
  g.flags[`been:${q.region}`] = 1;
  if (!known) return false;
  let b = finish(startBattle(alone(g, q, party)));
  if (b.over !== "win" || heroes(b).some((u) => u.hp <= 0)) {
    b = startLate(setupFor(g, q, party));
    // You being there was all that it took.
    if (decided(b) === undefined) { q.late = true; return false; }
    finish(b);
  }
  g.pending.unshift({ t: "battle", questId: q.id });
  finishBattle(g, q.id, b);
  const p = g.pending.shift();
  if (p?.t === "outcome") (g.report!.back ??= []).push(p.outcome);
  return true;
}

export function delveDeeper(g: Game): boolean {
  const d = g.pending[0];
  if (d?.t !== "delve" || d.event || d.depth >= 5 || g.flags.delveHurt) return false;
  d.depth++;
  delveRoom(g, d);
  return true;
}

export function delveLeave(g: Game): boolean {
  const d = g.pending[0];
  if (d?.t !== "delve" || d.event) return false;
  const q = g.active.find((x) => x.id === d.questId)!;
  const hurt = !!g.flags.delveHurt;
  delete g.flags.delveHurt;
  // Carrying someone out means leaving half of it behind.
  const gold = Math.round(d.gold * (hurt ? 0.5 : 1));
  const xp = Math.round(q.xp * (0.4 + d.depth * 0.25));
  conclude(g, q, { win: !hurt, recalled: hurt, gold, xp, items: hurt ? [] : d.items, people: partyOf(g, q).map((a) => ({ a, hp: 1 - a.wounds / maxHp(a), dealt: 0, healed: 0, kills: 0, down: false })) });
  return true;
}

interface Result {
  win: boolean;
  recalled: boolean;
  gold: number;
  xp: number;
  items: Item[];
  offer?: Item[];
  /** What it cost not to be killed. */
  fee?: number;
  /** You gave yourself for it. */
  given?: boolean;
  /** And whom you told to get up. */
  called?: string;
  /** Held the road, so that the rest could get away. */
  stays?: string;
  /** How long they were at it. */
  rounds?: number;
  /** She got up. They all saw it. */
  rose?: number;
  /** The lantern went out. And there was an ember at home to go with it. */
  dim?: true;
  out?: true;
  left?: Outcome["left"];
  people: { a: Adventurer; hp: number; /** So much of that is bandages, and does not come home. */ soft?: number; dealt: number; healed: number; kills: number; down: boolean; /** What put them down, if it is still on its feet. */ by?: string; seen?: Seen }[];
}

/** So much of their health left between them, with nobody down, and it was done beautifully. */
export const FINE = 0.72;
/** Called once, when the fight on screen (or skipped) is over. */
export function finishBattle(g: Game, questId: string, b: Battle): boolean {
  const q = g.active.find((x) => x.id === questId);
  const p = g.pending[0];
  if (!q || !b.over || p?.t !== "battle" || p.questId !== questId) return false;
  const win = b.over === "win";
  if (b.called) calledUp(g, b.called);
  // You are only asked once whether you will say it.
  else if (b.hushed) g.flags.calledUp = -1;
  const party = partyOf(g, q);
  const had = g.embers - b.spent;
  g.embers = Math.max(0, had - (b.out ? 1 : 0));
  g.potions = Math.max(0, (g.potions ?? 0) - b.drunk);
  g.gold -= Math.min(g.gold, b.fee ?? 0);
  let gold = 0;
  const items: Item[] = [];
  let offer: Item[] | undefined;
  if (win) {
    const bonus = party.reduce((sum, a) => sum + (ownMods(a).goldPct ?? 0), 0) + (g.flags["origin:poacher"] ? PAST.poacher.gold : 0) + (g.hung.includes("coin") ? 15 : 0) + trophies(g).reduce((n, t) => n + ((TROPHY[t].mods as { goldPct?: number }).goldPct ?? 0), 0) * (has(g, "glory") ? NODE.glory : 1);
    gold = Math.round(q.gold * DIFFICULTY[g.difficulty].gold * (1 + bonus / 100));
    if (q.boss) offer = threeThings(g, q.boss);
    else if (q.owed?.item) items.push(q.owed.item);
    else if (q.loot) items.push(makeItem(g, q.loot));
  }
  const what = win && b.left?.got ? b.left.what : undefined;
  if (what === "bottle") g.potions = Math.min(POTION.most, g.potions + 1);
  if (what === "ember") g.embers = Math.min(emberMax(g), g.embers + 1);
  const left = what && { what, n: what === "chest" ? boxOf(q) : 1 };
  conclude(g, q, {
    win, left, fee: b.fee, given: !!b.given, called: b.called, stays: b.stays, rounds: b.round, rose: b.rose, out: b.out && had > 0 ? b.out : undefined, dim: b.out, recalled: b.over === "recalled", gold, xp: win ? q.xp : Math.round(q.xp * 0.3), items, offer,
    people: party.map((a) => {
      const u = b.units.find((x) => x.who === a.id && x.side === 0)!;
      return { a, hp: Math.max(0, u.hp / u.maxHp), soft: bandage(u) / u.maxHp, seen: seenOf(b, a.id), dealt: Math.round(u.dealt), healed: Math.round(u.healed), kills: u.kills, down: u.hp <= 0 && (b.over === "loss" || u.bones === undefined), by: u.by && b.units.some((x) => x.enemy === u.by && x.hp > 0 && !x.boss) ? u.by : undefined };
    }),
  });
  if (g.over && !win && b.units.some((u) => u.divine && u.hp > 0) && b.units.some((u) => u.door && u.hp <= 0)) g.over.door = true;
  return true;
}

/** What was lying about when it was over. Three things for three different people, and at least one for somebody you have. */
function threeThings(g: Game, boss: string): Item[] {
  const own = BOSSES[boss].legendary;
  const out = own ? [makeItem(g, "legendary", { base: own })] : [];
  const tier = Math.min(4, 2 + Math.floor(g.day / 24));
  const worn = (k: string) => others(g).some((a) => !ITEMS[k].classes || ITEMS[k].classes!.includes(a.cls));
  const pool = Object.keys(ITEMS).filter((k) => !ITEMS[k].legendary);
  while (out.length < 3) {
    const left = pool.filter((k) => !out.some((i) => ITEMS[i.base].slot === ITEMS[k].slot));
    const fit = left.filter(worn);
    out.push(makeItem(g, "rare", { base: pick(g, fit.length && !out.some((i) => i.rarity === "rare") ? fit : left), tier }));
  }
  return out;
}

function conclude(g: Game, q: Quest, r: Result) {
  g.pending.shift();
  g.active = g.active.filter((x) => x !== q);
  const lead = carrier(q, r.people.map((p) => p.a));
  const way = lead && wayOf(lead);
  if (way) {
    r.gold = Math.round(r.gold * LANTERN[way].gold);
    if (r.win && !r.offer && !r.items.length && chance(g, LANTERN[way].find)) r.items.push(makeItem(g, g.day > SCARCE || chance(g, 40) ? "uncommon" : "common"));
    g.flags[`led:${lead.id}`] = 1;
  }
  // Nobody down and hardly a scratch is worth a good deal. Everybody down is talked about for as long.
  const fought = q.kind !== "delve" && q.kind !== "siege";
  const grade: Outcome["grade"] = !fought ? undefined : r.win ? (!r.dim && q.order !== "home" && r.people.every((p) => !p.down) && r.people.reduce((n, p) => n + p.hp, 0) / r.people.length >= FINE ? "great" : undefined) : r.people.every((p) => p.down) ? "ruin" : undefined;
  const rep = Math.round((r.win ? q.rep * (grade === "great" ? 1.4 : 1) * (q.order === "done" ? WORD.rep : 1) : grade === "ruin" ? -q.rep / 2 : 0) * (r.win && has(g, "crest") ? 1 + NODE.crest / 100 : 1));
  if (grade === "great") {
    r.gold = Math.round(r.gold * 1.15);
    if (!r.offer && !r.items.length && chance(g, g.day > SCARCE ? 15 : 30)) r.items.push(makeItem(g, g.day > SCARCE ? "uncommon" : "common"));
  }
  if (grade === "ruin") g.rep = Math.max(0, g.rep + rep);
  const region = g.regions[q.region];
  const out: Outcome = { questId: q.id, kind: q.kind, region: q.region, title: q.title, boss: q.boss, hollowId: q.hollowId, tale: q.tale, owed: q.owed, sponsor: q.sponsor, rival: q.rival, win: r.win, grade, recalled: r.recalled, gold: r.gold, xp: r.xp, rep, item: r.items[0], people: [] };
  if (r.offer) out.offer = r.offer;
  if (r.win) out.asks = askAgain(g, q);
  if (r.fee) out.fee = r.fee;
  if (r.out) out.out = true;
  if (r.left) out.left = r.left;
  // Whoever stayed to hold the road did not bring anybody home.
  if (lead && r.stays !== lead.id) out.led = { name: lead.name, way: way!, found: way === "alone" && !!r.items.length || undefined };
  const box = r.left?.what === "chest" ? r.left.n : 0;
  g.gold += r.gold + box;
  g.totals.gold += r.gold + box;
  g.stash.push(...r.items);
  const foul = q.kind === "siege" || q.kind === "raid" ? 0 : REGIONS[q.region].corrupt * (g.flags.answered ? 0.75 : 1) * (q.kind === "delve" ? 0.6 : 1) + (q.kind === "hollow" ? 8 : 0);

  let saved = false;
  const dead: Adventurer[] = [];
  const people = r.people.map((p) => p.a);
  // The first job is for learning on. They come home from it, whatever it did to them.
  const first = !g.totals.quests && !g.totals.lost;
  // In the ring the edges are blunt, and somebody is counting.
  const ring = q.kind === "tourney";
  const cold = freezes(q) ? chilled(g, g.day, q.region) : 0;
  // Whoever is hardly hurt does not lie down in the snow.
  const chill = grade === "great" ? 0 : cold;
  for (const p of r.people) {
    const a = p.a;
    a.questId = undefined;
    a.quests++;
    a.kills += p.kills;
    g.totals.kills += p.kills;
    const max = maxHp(a);
    const stayed = r.stays === a.id;
    let died = stayed || (p.down && q.kind !== "siege" && !first && !ring && chance(g, DIFFICULTY[g.difficulty].death * (r.win ? LYING[q.order ?? "nothing"] : 1) * (1 - HEALER.saves[rankOf(g, "braneth")])));
    // Whoever brings them home has two arms, and gets one of them there.
    if (died && !stayed && way === "home" && !saved && q.order !== "done") {
      saved = true;
      died = false;
    }
    a.wounds = Math.min(max - 1, Math.round((1 - Math.min(1, (p.down || ring ? p.hp : Math.max(0.05, p.hp - (p.soft ?? 0))) + (cold ? -chill : r.win && !p.down && q.kind !== "delve" ? 0.12 : 0) - (way ? LANTERN[way].spent : 0))) * max * (ring ? 0.4 : 1)));
    delete a.rested;
    const corruption = Math.round(foul * (third(g, "shrine", 1) ? 0.5 : 1) * (0.7 + next(g) * 0.6) * Math.max(0.1, 1 + (partyMods(a, people, g).corruptPct ?? 0) / 100) * (r.win ? 1 : 1.5)) + (r.rose ? SEEN_HER : 0);
    taint(a, a.corruption + corruption);
    warm(a, r.win ? 5 : grade === "ruin" ? -8 : -5);
    delete a.sat;
    // The order can see it on them, and does not like who is sending them out.
    if (r.win && a.corruption >= 50) please(g, "temple", -1);
    // What is over the fire, and what the house is in the mood for, teaches as well.
    const house = 1 + ((partyMods(a, people, g).xpPct ?? 0) - (ownMods(a).xpPct ?? 0)) / 100;
    const levels = died ? 0 : giveXp(a, Math.round(r.xp * house * TAUGHT_AT_HOME));
    if (died) dead.push(a);
    out.people.push({ id: a.id, name: a.name, dealt: p.dealt, healed: p.healed, wounds: Math.round((a.wounds / max) * 100), died, down: p.down, levels, corruption, ...(stayed && { stayed }) });
  }
  if (way !== "alone") for (const x of r.people) for (const y of r.people) if (x.a.id < y.a.id) addBond(g, x.a.id, y.a.id, r.win ? 5 : 7);
  // What somebody has carried through enough of it, and then through this, is not a sword any more.
  if (!ring && q.kind !== "delve") for (const p of r.people) { const w = p.a.gear.weapon; if (w && !w.named && w.rarity !== "legendary") w.work = (w.work ?? 0) + p.kills + (p.healed > 0 ? 1 : 0); }
  if (r.win && q.boss && NAMED[q.boss]) {
    const at = (a: Adventurer) => a.gear.weapon!.work!;
    const who = r.people.map((p) => p.a).filter((a) => a.gear.weapon?.work !== undefined && !a.gear.weapon.named && at(a) >= WORK).sort((x, y) => at(y) - at(x))[0];
    if (who) {
      const w = who.gear.weapon!;
      // Fire does not stay on an edge.
      const affix = [NAMED[q.boss], "brutal", "keen"].find((k) => k !== w.affix && !(k === "burning" && (who.cls === "warrior" || who.cls === "rogue")))!;
      w.named = { boss: q.boss, who: who.name, affix };
      delete w.work;
      out.named = { who: who.name, boss: q.boss };
      log(g, "named", { name: who.name, named: q.boss });
    }
  }
  if (fought && !ring && !first) { const mark = known(g, r.people.filter((p) => !dead.includes(p.a)), r.win); if (mark) out.mark = mark; for (const { a } of r.people) a.wounds = Math.min(a.wounds, maxHp(a) - 1); }
  if (q.order) {
    // Turning round as soon as it could be seen is nobody's word kept, and nobody's broken.
    const kept = q.order === "done" ? r.win : dead.length ? false : !r.recalled || r.people.some((p) => p.down) || (r.rounds ?? 0) >= WORD.held || undefined;
    out.word = { k: q.order, ...(kept !== undefined && { kept }) };
    if (kept !== undefined) g.flags.word = (g.flags.word ?? 0) + (!kept ? -WORD.untrue : q.through ? 2 : 1);
    if (q.order === "done" && dead.length) owe(g, dead);
  }
  // Whoever was to bring them home, and did not come home themselves, brought nobody.
  if (way === "home" && dead.includes(lead!)) delete out.led;
  const fled = q.order === "home" && r.recalled;
  for (const a of dead) mourn(g, a, q, r.stays === a.id ? 99 : foul);
  // Whatever did it took what was in their hand. In a few nights somebody will have seen it.
  const by = r.win || ["raid", "siege", "tourney"].includes(q.kind) || g.debt || g.board.some((x) => x.owed) ? undefined : r.people.find((p) => p.by && p.by !== q.owed?.enemy && g.fallen.some((f) => f.who.id === p.a.id && f.cause === "battle"));
  if (by) {
    const item = by.a.gear.weapon;
    if (item) g.stash = g.stash.filter((i) => i !== item);
    g.debt = { who: by.a.id, name: by.a.name, enemy: by.by!, region: q.region, item, day: g.day + int(g, 2, 4) };
  }

  if (q.sponsor) please(g, q.sponsor, r.win ? FAVOR.win : FAVOR.lose);
  if (r.win && q.owed) log(g, "avenged", { name: q.owed.name });
  if (r.win && q.boss) please(g, "crown", 8);
  if (ring) {
    delete g.flags[`eye:${q.rival}`];
    if (r.win) {
      g.rep += rep;
      g.rivals[q.rival!] = Math.max(0, g.rivals[q.rival!] - q.rep);
      if (mount(g, q.rival!)) out.trophy = q.rival!;
    } else g.rivals[q.rival!] += q.rep;
    log(g, r.win ? "ringWon" : "ringLost", { rival: q.rival! });
  } else if (r.win) {
    g.rep += rep;
    g.totals.quests++;
    region.threat = Math.max(0, region.threat - (q.kind === "delve" ? 9 : q.kind === "boss" ? 45 : q.kind === "hunt" && monthOf(g.day) >= HEAVY ? 30 : 22));
    if (q.kind === "hill") kindle(g, q.region);
    if (q.kind === "reclaim") {
      region.lost = false;
      region.threat = 45;
      log(g, "reclaimed", { region: q.region });
    }
  } else if (q.kind !== "delve") {
    g.totals.lost++;
    region.threat = Math.min(99, region.threat + LOST * (fled ? WORD.worse : 1));
    if (fled) shut(g, q);
    if (q.kind === "boss" || q.kind === "reclaim" || q.kind === "owed" || (q.kind === "tale" && g.roster.some((a) => a.id === q.hero))) g.board.unshift({ ...q, party: [], started: undefined, arrives: undefined, roadDone: false, order: undefined, through: undefined, expires: q.expires + (fled ? WORD.shut : 0), seed: q.seed + 1 });
  }
  if (q.kind === "hunt" || q.kind === "delve") log(g, r.win ? "quest" : "failed", { region: q.region, kind: q.kind, title: q.title, name: r.people[0].a.name });
  // After the last night nobody counts the takings.
  if (q.kind === "siege") {
    if (!r.win) return void end(g, false, "siege");
    if (r.given) {
      g.over = { win: true, reason: "siege", day: g.day, ending: "given" };
      return log(g, "won_given", { guild: g.guild });
    }
    if (g.flags.told && hands(g) >= HANDS) g.flags.hands = 1;
    return void g.pending.unshift({ t: "event", event: "reckoning" });
  }
  g.pending.unshift({ t: "outcome", outcome: out });
  if (ring && q.rival === "wolf") g.pending.splice(1, 0, { t: "event", event: r.win ? "lucanBeaten" : "lucanWins" });
  // The first time, one of them gets past everybody and through the door, and you were behind it. Once it is known what you are, it would be no question any more.
  if (q.kind === "raid" && g.day < KNOWN && !g.seen.includes("carriedHome")) {
    g.seen.push("carriedHome");
    g.pending.splice(1, 0, { t: "event", event: "carriedHome" });
  }

  if (r.win && q.boss) {
    const { after, banner } = BOSSES[q.boss];
    g.bosses.push(q.boss);
    if (q.boss in TROPHY && mount(g, q.boss as TrophyId)) out.trophy = q.boss as TrophyId;
    if (banner && !g.banners.includes(banner)) {
      g.banners.push(banner);
      out.banner = banner;
    } else if (banner) out.banner = newBanner(g);
    log(g, "boss", { boss: q.boss });
    // Unless the calendar has told it already, or she has not waited for you.
    if (!g.seen.includes(after) && !(q.boss === "her" && g.seen.includes("sheWalksHome"))) {
      g.seen.push(after);
      // It is she who sings it. If she is in the wood, it waits until she is home.
      if (after === "lastVerse" && sheIsOut(g)) g.flags["follow:lastVerse"] = LONG_NIGHT - 3;
      else g.pending.splice(1, 0, { t: "event", event: after });
    }
  }
  // Before anything else that is waiting to be told: they have all just heard you.
  const up = r.called && g.roster.find((a) => a.id === r.called);
  if (up) g.pending.splice(1, 0, { t: "event", event: walksBehind(q) ? "gotUp" : "gotUpFire", hero: up.id });
  if (r.win && q.hollowId) {
    const h = g.hollows.find((a) => a.id === q.hollowId);
    g.hollows = g.hollows.filter((a) => a.id !== q.hollowId);
    if (h) {
      const kept = buryWith(h);
      const f = g.fallen.findLast((x) => x.who.id === h.id);
      if (f) f.who.gear = kept;
      g.stash.push(...Object.values(h.gear).filter((i): i is Item => !!i));
      log(g, "freed", { name: h.name });
      g.pending.splice(1, 0, { t: "event", event: "laidToRest", hero: h.id });
    }
  }
  if (q.guest) {
    const by = others(g).filter((a) => q.party.includes(a.id));
    const e = r.rose && by.length ? "sheGotUp" : "outWithThem";
    g.seen.push(e);
    g.pending.splice(1, 0, { t: "event", event: e, hero: by[0]?.id });
  }
  if (r.win && q.tale && g.roster.some((a) => a.id === q.hero)) g.pending.splice(1, 0, { t: "event", event: `${q.tale}End`, hero: q.hero });
  if (!r.win && q.kind === "raid") {
    out.taken = Math.round(g.gold * 0.3);
    g.gold -= out.taken;
    const built = ROOM_IDS.filter((x) => g.rooms[x] > 0);
    if (built.length) g.rooms[pick(g, built)]--;
    log(g, "robbed");
  }
  if (q.kind === "hunt" || q.kind === "delve") {
    g.flags[titleKey(q.kind, q.region, q.title)] = g.day;
    if (r.win) g.flags[paidKey(q)] = 1;
  }
  const buried = dead.find((a) => g.fallen.some((f) => f.who.id === a.id && f.cause === "battle"));
  if (buried && !g.seen.includes("firstGrave")) {
    g.seen.push("firstGrave");
    // It is not told in the same breath as somebody else's news. He digs, and it waits for the morning.
    if (g.pending.some((p, i) => i > 0 && p.t === "event" && EVENTS[p.event].at === "story")) g.flags["follow:firstGrave"] = g.day + 1;
    else g.pending.push({ t: "event", event: "firstGrave", hero: buried.id });
  }
  // The road loosens tongues, and the good ones are never at home for long. The night they come back is the night they talk.
  if (r.win && !dead.length && ["hunt", "delve", "reclaim"].includes(q.kind)) confide(g, people);
  // One of those who lit it may stay up there with it.
  const who = r.win && q.kind === "hill" ? people.filter((a) => g.roster.includes(a) && a.corruption < 100 && a.id !== r.called).map((a) => a.id) : [];
  if (who.length) g.pending.splice(1, 0, { t: "fire", region: q.region, hill: q.title, who });
}

/** The night on which it is said what you are. */
const KNOWN = 52;
/** How much worse a country is for a job that was lost in it. */
export const LOST = 6;
/** What it does to people, to see her get up. */
const SEEN_HER = 4;
function mourn(g: Game, a: Adventurer, q: Quest, foul: number) {
  // Whatever they were going to ask of you, it is not asked now.
  g.pending = g.pending.filter((p) => !(p.t === "event" && pleaOf(p.event) && [p.hero, p.other].includes(a.id)));
  g.roster = g.roster.filter((x) => x !== a);
  // Where the dark is thick, the dead do not always stay down.
  if (foul >= 9 && !third(g, "shrine", 0) && !g.flags["origin:sexton"] && !gave(a, "road") && (foul === 99 || chance(g, 45 + a.corruption / 2))) turnHollow(g, a, q.region);
  else {
    const kept = buryWith(a);
    for (const i of Object.values(a.gear)) if (i) g.stash.push(i);
    g.fallen.push({ who: { ...a, gear: kept }, day: g.day, cause: "battle", region: q.region, weapon: a.gear.weapon?.uid });
    log(g, "fell", { name: a.name, region: q.region });
  }
  // Everybody has somebody. Hers was a mage.
  if (a.cls === "mage" && !g.seen.includes("grandmother") && g.day < LONG_NIGHT - 4) {
    g.seen.push("grandmother");
    g.flags["follow:grandmother"] = g.day + 2;
  }
  for (const b of others(g)) {
    const bond = bondOf(g, a.id, b.id);
    if (paired(a, b)) log(g, "unbeside", { name: b.name });
    if (bond < BOND_FRIEND) continue;
    b.loyalty = clamp(b.loyalty - Math.round(bond / 6));
    if (bond >= 60 && !b.traits.includes("vengeful")) {
      b.traits.push("vengeful");
      log(g, "vengeful", { name: b.name, friend: a.name });
    }
  }
}

function end(g: Game, win: boolean, reason: NonNullable<Game["over"]>["reason"]): true {
  g.over = { win, reason, day: g.day };
  log(g, win ? "won" : reason, { guild: g.guild });
  return true;
}
const clamp = (n: number) => Math.max(0, Math.min(100, n));
