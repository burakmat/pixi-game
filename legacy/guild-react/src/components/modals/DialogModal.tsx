import { useEffect, useState } from "react";
import gameStore from "../../store/gameStore";
import ModalRoot from "./ModalRoot";

type TDialogBox = { text: string; isLeftTalking: boolean };
type TDialogObject = { name: string; image: string };

export type DialogModalData = {
  name: string;
  left: TDialogObject;
  right: TDialogObject;
  lines: TDialogBox[];
  onClose?: () => void;
};

type Props = {
  open: boolean;
  onClose?: () => void;
  dialog?: DialogModalData | null;
};

export default function DialogModal({ open, onClose, dialog }: Props) {
  const [index, setIndex] = useState(0);
  const line = dialog?.lines?.[index];
  const atEnd =
    (dialog?.lines?.length ?? 0) > 0 && index >= dialog!.lines.length - 1;

  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  if (!dialog) return null;

  const proceed = () => {
    if (atEnd) {
      dialog.onClose?.();
      onClose?.();
      gameStore.takeCurrentEvent();
    } else {
      setIndex((i) => i + 1);
    }
  };

  const speaker = line?.isLeftTalking ? dialog.left : dialog.right;
  const listener = line?.isLeftTalking ? dialog.right : dialog.left;

  return (
    <ModalRoot
      open={open}
      onClose={() => {
        dialog.onClose?.();
        onClose?.();
      }}
    >
      <div className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-semibold">{dialog.name}</h2>
          <button
            className="rounded-lg px-3 py-1.5 text-sm bg-zinc-800 hover:bg-zinc-700"
            onClick={() => {
              dialog.onClose?.();
              onClose?.();
            }}
          >
            Close
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 items-end">
          <Figure
            name={dialog.left.name}
            image={dialog.left.image}
            active={!!line?.isLeftTalking}
          />
          <Figure
            name={dialog.right.name}
            image={dialog.right.image}
            active={!line?.isLeftTalking}
          />
        </div>

        <div className="mt-6">
          <div
            className={`max-w-[80ch] rounded-2xl px-4 py-3 bg-zinc-800/80 ring-1 ring-white/10 ${
              line?.isLeftTalking ? "ml-0 mr-auto" : "ml-auto mr-0"
            }`}
          >
            <div className="text-xs uppercase tracking-wide text-zinc-400 mb-1">
              {speaker?.name}
            </div>
            <div className="leading-relaxed">{line?.text}</div>
          </div>
          <div
            className={`mt-2 text-xs text-zinc-500 ${
              line?.isLeftTalking ? "text-left" : "text-right"
            }`}
          >
            listening: {listener?.name}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            className="rounded-xl px-4 py-2 bg-zinc-800 hover:bg-zinc-700"
            onClick={() => {
              dialog.onClose?.();
              onClose?.();
              gameStore.takeCurrentEvent();
            }}
          >
            Skip
          </button>
          <button
            className="rounded-xl px-4 py-2 bg-blue-600 hover:bg-blue-700"
            onClick={proceed}
          >
            {atEnd ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </ModalRoot>
  );
}

function Figure({
  name,
  image,
  active,
}: {
  name: string;
  image: string;
  active: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <img
        src={image}
        alt={name}
        className={`h-40 w-40 object-cover rounded-xl border ${
          active ? "opacity-100" : "opacity-50"
        }`}
      />
      <div className="text-sm text-zinc-300">{name}</div>
    </div>
  );
}
