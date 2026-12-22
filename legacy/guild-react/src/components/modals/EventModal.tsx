import gameStore from "../../store/gameStore";
import ModalRoot from "./ModalRoot";

export type TEventChoice = { text: string; action?: () => void };

export type EventModalData = {
  name: string;
  image: string;
  text: string;
  choices: TEventChoice[];
};

type Props = {
  open: boolean;
  onClose?: () => void;
  eventObj?: EventModalData | null;
};

export default function EventModal({ open, onClose, eventObj }: Props) {
  if (!eventObj) return null;

  const onChoice = (choice: TEventChoice) => {
    try {
      choice.action?.();
    } finally {
      onClose?.();
    }
  };

  return (
    <ModalRoot open={open} onClose={onClose}>
      <div className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-semibold">{eventObj.name}</h2>
          <button
            className="rounded-lg px-3 py-1.5 text-sm bg-zinc-800 hover:bg-zinc-700"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-5">
          <div className="sm:w-44 shrink-0">
            <img
              src={eventObj.image}
              alt={eventObj.name}
              className="w-full h-44 object-cover rounded-xl border"
            />
          </div>

          <div className="flex-1">
            <p className="leading-relaxed text-zinc-200">{eventObj.text}</p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {eventObj.choices?.map((c, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onChoice(c);
                    gameStore.takeCurrentEvent();
                  }}
                  className="rounded-xl px-4 py-2 text-left bg-zinc-800 hover:bg-zinc-700"
                >
                  {c.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ModalRoot>
  );
}
