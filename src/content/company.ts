import type { ClassId, RaceId } from "../rules/types";

/**
 * People who are not for hire: the party you led, and those who come to see what became of you.
 * They have a face, a post in the hall and something to say, but no wage and no page in the book.
 */
export interface CompanyDef {
  name: string;
  race: RaceId;
  cls: ClassId;
  /** Under the cast (-1 to -24) and Marra (-1000), over the keeper (-2000 and down). */
  look: number;
  face: { skin: string; hair: string; eyes: string; fem: boolean; hairStyle: number; beard: number; brow: number; mark: number };
}
export const COMPANY = {
  /** Scout. His left arm has been dead since the thirty-ninth. */
  kirel: { name: "Kirel", race: "human", cls: "rogue", look: -1001, face: { skin: "#d8b49a", hair: "#241c26", eyes: "#4c5460", fem: false, hairStyle: 0, beard: 0, brow: 2, mark: 0 } },
  /** The one you married. Runs the taproom, and you. */
  aeris: { name: "Aeris", race: "human", cls: "rogue", look: -1002, face: { skin: "#e8b890", hair: "#8a4426", eyes: "#4c7a4c", fem: true, hairStyle: 1, beard: 0, brow: 0, mark: 0 } },
  /** Cleric. Prays to the noon. */
  braneth: { name: "Braneth", race: "dwarf", cls: "cleric", look: -1003, face: { skin: "#d89470", hair: "#b04a22", eyes: "#6b4428", fem: false, hairStyle: 5, beard: 3, brow: 1, mark: 1 } },
  /** Mage. Seven hundred and fifty, and has started forgetting. */
  solira: { name: "Solira", race: "elf", cls: "mage", look: -1004, face: { skin: "#f0c8a4", hair: "#dcb45c", eyes: "#3a5c8c", fem: true, hairStyle: 1, beard: 0, brow: 0, mark: 0 } },
  /** Buys and sells. Carried the packs, once. */
  mavren: { name: "Mavren", race: "human", cls: "warrior", look: -1005, face: { skin: "#c88c64", hair: "#a8a29c", eyes: "#6b4428", fem: false, hairStyle: 5, beard: 2, brow: 0, mark: 2 } },
  /** The Crown's man. */
  oswald: { name: "Oswald", race: "human", cls: "cleric", look: -1006, face: { skin: "#e2ac84", hair: "#6b4a30", eyes: "#3a5c8c", fem: false, hairStyle: 0, beard: 0, brow: 0, mark: 0 } },
  /** Master of the Red Wolf. */
  lucan: { name: "Lucan Verros", race: "human", cls: "warrior", look: -1007, face: { skin: "#cc946c", hair: "#2a1e24", eyes: "#6b4428", fem: false, hairStyle: 0, beard: 0, brow: 1, mark: 1 } },
} satisfies Record<string, CompanyDef>;
export type CompanyId = keyof typeof COMPANY;
const IDS = Object.keys(COMPANY) as CompanyId[];
export const companyOf = (look: number): CompanyId | undefined => IDS.find((k) => COMPANY[k].look === look);
