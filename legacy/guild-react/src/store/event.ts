type TEventChoices = {
  action?: () => void;
  text: string;
};

export class Event {
  name: string;
  image: string;
  text: string;
  choices: TEventChoices[];

  constructor(
    name: string,
    text: string,
    choices: TEventChoices[]
  ) {
    // this.type = type;
    this.name = name;
    this.image = name;

    this.text = text;

    this.choices = choices;
  }
}
