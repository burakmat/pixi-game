import * as mainMenu from "./gameStore";
import * as guildStore from "./guildStore";

const BackToFront = {
  ...mainMenu,
  ...guildStore,
};

export default BackToFront;

