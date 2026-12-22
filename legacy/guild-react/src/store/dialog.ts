export type DialogType = "Dialogue" | "Scenario";

export type TDialogChoices = {
  action?: () => void;
  text: string;
};

type TDialogBox = {
  text: string;
  isLeftTalking: boolean;
  // choices: TDialogChoices[];
};

type TDialogObject = {
  name: string;
  image: string;
}

export class Dialog {
  name: string;
  lines: TDialogBox[];
  left: TDialogObject;
  right: TDialogObject;
  onClose: () => void;

  constructor(
    name: string,
    left: TDialogObject,
    right: TDialogObject,
    onClose: () => void,
    lines: TDialogBox[]
  ) {
    this.name = name; 
    this.left = left;
    this.right = right;
    this.onClose = onClose;
    this.lines = lines.map((line) => ({
      text: line.text,
      isLeftTalking: line.isLeftTalking,
    }));
  }
}
