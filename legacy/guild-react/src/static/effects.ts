import { Effect } from "../types/item";

export const effectLibrary = {
  basicStr: {
    name: "+10 Strength",
    onWear: ({ adventurer }) => {
      adventurer.stats.Strength += 10;
    },
    onRemove: ({ adventurer }) => {
      adventurer.stats.Strength -= 10;
    },
  },
  basicInt: {
    name: "+10 Intelligence",
    onWear: ({ adventurer }) => {
      adventurer.stats.Intelligence += 10;
    },

    onRemove: ({ adventurer }) => {
      adventurer.stats.Intelligence -= 10;
    },
  },
  soloBoost: {
    name: "+10 All Stats",
    onWear: ({ adventurer }) => {
      for (const key in adventurer.stats) {
        adventurer.stats[key as keyof typeof adventurer.stats] += 10;
      }
    },
    onRemove: ({ adventurer }) => {
      for (const key in adventurer.stats) {
        adventurer.stats[key as keyof typeof adventurer.stats] -= 10;
      }
    },
  },
} as const satisfies Record<string, Effect>;

export const bannerEffectLibrary = {
  // doubleFaithIfTwoClerics: {
  //   name: "İnanç Gücü",
  //   condition: ({ quest }) =>
  //     quest.adventurers.filter((a) => a.class === "Cleric").length >= 2,
  //   onWear: ({ quest }) => {
  //     quest.adventurers
  //       .filter((a) => a.class === "Cleric")
  //       .forEach((a) => {
  //         a.stats.Faith *= 2;
  //       });
  //   },
  // },
} as const satisfies Record<string, Effect>;
