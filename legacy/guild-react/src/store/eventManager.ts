import { makeAutoObservable } from "mobx";
import { EventsLibrary } from "../static/events";
import { Dialog } from "./dialog";
import { Event } from "./event";

export type TEvent = Dialog | Event;

export class EventManager {
  events: TEvent[] = [EventsLibrary.Goblin1, EventsLibrary.Warrior1];

  constructor() {
    makeAutoObservable(this);
  }

  addEvent(event: TEvent) {
    this.events.push(event);
  }

  removeEvent(eventName: string) {
    console.log("Removing event:", eventName);
    this.events = this.events.filter((event) => event.name !== eventName);
  }

  get currentEventType() {
    if (this.events.length === 0) {
      console.warn("No current event available.");
      return null;
    }
    const currentEvent = this.events[0];
    if (currentEvent instanceof Dialog) {
      return "Dialogue";
    } else if (currentEvent instanceof Event) {
      return "Event";
    } else {
      console.warn("Unknown event type:", currentEvent);
      return null;
    }
  }

  get currentEvent() {
    return this.events[0];
  }
  

  get eventCount() {
    return this.events.length;
  }

  addConnectedEvent(event: TEvent) {
    this.events.splice(1, 0, event);
  }
}
