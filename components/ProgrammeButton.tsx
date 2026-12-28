"use client";

import { useRef } from "react";
import SymposiumProgramme from "./SymposiumProgramme";

export default function ProgrammeButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");
  const open = () => {
    previousOverflow.current = document.body.style.overflow;
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
    document.body.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();

  return <>
    <button type="button" onClick={open} aria-haspopup="dialog" className="inline-flex min-h-12 flex-col items-center justify-center gap-1.5 rounded-md border border-[var(--amber)] px-6 py-4 text-center font-mono text-sm font-medium text-[var(--amber)] transition-colors hover:bg-[var(--panel-2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--amber)]">
      <span>EXPLORE OUR 2027 PROGRAMS</span>
      <span className="text-[0.68rem] font-normal tracking-normal">at Imperial College London</span>
    </button>
    <dialog ref={dialog} aria-label="London Symposium Programme" onClose={() => { document.body.style.overflow = previousOverflow.current; }} onClick={event => { if (event.target === event.currentTarget) close(); }} className="community-dialog m-auto max-h-[94svh] w-[calc(100%_-_1rem)] max-w-[1200px] sm:max-h-[92svh] sm:w-[calc(100%_-_3rem)] overflow-y-auto rounded-2xl border border-[var(--line-2)] bg-[var(--bg)] p-0 text-[var(--fg)] shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--bg)] px-5 py-3 sm:px-7">
        <p className="font-mono text-xs tracking-[0.08em] text-[var(--amber)]">LONDON SYMPOSIUM · 2027</p>
        <button type="button" autoFocus onClick={close} aria-label="Close symposium programme" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line-2)] text-2xl hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--amber)]">×</button>
      </div>
      <SymposiumProgramme embedded />
    </dialog>
  </>;
}
