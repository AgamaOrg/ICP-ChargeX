"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CloseIcon } from "./icons";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  /** "bottom" slides up on phones, "right" slides in from the side. */
  side?: "bottom" | "right";
};

// `starting:` is where it slides in from; `transition-discrete` keeps it on screen while it slides out.
const MOTION =
  "transition-[translate,opacity,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-transparent backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:backdrop:bg-overlay starting:open:backdrop:bg-transparent";

const SIDE = {
  bottom:
    "m-0 mt-auto max-h-[90dvh] w-full max-w-none rounded-t-xl translate-y-full open:translate-y-0 starting:open:translate-y-full sm:m-auto sm:max-w-md sm:rounded-xl sm:translate-y-4 sm:opacity-0 sm:open:translate-y-0 sm:open:opacity-100 sm:starting:open:translate-y-4 sm:starting:open:opacity-0",
  right:
    "m-0 ml-auto h-dvh max-h-none w-[min(20rem,85vw)] max-w-none rounded-l-xl translate-x-full open:translate-x-0 starting:open:translate-x-full",
};

export function Sheet({ open, onClose, title, children, footer, side = "bottom" }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // Keep the content until the close animation ends.
  const [shown, setShown] = useState(open);
  if (open && !shown) setShown(true);
  // Callers often clear their content on close, so keep showing the last one while it slides out.
  const [last, setLast] = useState({ title, children, footer });
  if (open && (last.title !== title || last.children !== children || last.footer !== footer)) {
    setLast({ title, children, footer });
  }
  const view = open ? { title, children, footer } : last;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Lock background scroll while the sheet is open.
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
        if (dialog.open) dialog.close();
      };
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Let React state drive closing so open/closed never drift apart.
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && !open) setShown(false);
      }}
      className={`bg-surface p-0 text-ink shadow-sheet ${MOTION} ${SIDE[side]}`}
    >
      {shown && (
        <div className={`flex flex-col ${side === "right" ? "h-full" : "max-h-[90dvh]"}`}>
          <div className="flex items-center justify-between gap-4 px-5 pt-4 pb-2">
            <h2 id={titleId} className="text-lg font-bold tracking-tight">
              {view.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex size-11 items-center justify-center rounded-full text-ink-muted hover:bg-surface-muted"
            >
              <CloseIcon />
            </button>
          </div>
          <div className={`overflow-y-auto px-5 py-4 ${side === "right" ? "flex-1" : ""}`}>{view.children}</div>
          {view.footer && (
            <div className="flex flex-col gap-2 border-t border-line px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              {view.footer}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
