"use client";

import { useRef, type CSSProperties } from "react";

const accounts: { name: string; url?: string; image: string; crop: boolean; cropStyle?: CSSProperties; accountId?: string }[] = [
  { name: "YouTube", url: "https://www.youtube.com/@FutureCivilization-z1c", image: "/images/community/youtube-qr.png", crop: false },
  { name: "Instagram", url: "https://www.instagram.com/future_civilization_network/", image: "/images/community/instagram-qr.jpg", crop: false },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/future-civilization-network/", image: "/images/community/linkedin-qr.jpg", crop: true },
  { name: "rednote", image: "/images/community/rednote-qr.jpg", crop: true, cropStyle: { width: "352.5%", left: "-232.14%", top: "-362.5%" }, accountId: "49810251590" },
  { name: "Douyin", image: "/images/community/douyin-qr.jpg", crop: true, cropStyle: { width: "145.89%", left: "-23.33%", top: "-28.33%" }, accountId: "21208781552" },
];

export default function CommunityButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => {
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className="inline-flex min-h-12 items-center justify-center rounded-md border border-[var(--amber)] bg-[var(--amber)] px-6 py-4 font-mono text-sm font-medium text-[var(--bg)] transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--amber)]">
        JOIN OUR COMMUNITY
      </button>
      <dialog ref={dialog} aria-labelledby="community-title" onClose={() => { document.body.style.overflow = ""; }} onClick={e => { if (e.target === e.currentTarget) close(); }} className="community-dialog m-auto max-h-[90svh] w-[calc(100%_-_2rem)] max-w-[980px] overflow-y-auto rounded-2xl border border-[var(--line-2)] bg-[#14110c] p-0 text-[var(--fg)] shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm">
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="code">FUTURE CIVILIZATION</p>
              <h2 id="community-title" className="mt-3 font-display text-2xl font-semibold sm:text-3xl">Join Our Community</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">Scan to follow our official accounts, or open an account directly. Tap a QR code to view the full image.</p>
            </div>
            <button type="button" autoFocus onClick={close} aria-label="Close community dialog" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line-2)] text-2xl hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--amber)]">×</button>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {accounts.map(account => (
              <figure key={account.name} className="min-w-0 rounded-xl border border-[var(--line)] p-4">
                <figcaption className="mb-4 text-center font-display text-lg font-semibold text-[var(--amber)]">{account.name}</figcaption>
                <a href={account.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${account.name} QR code full size`} className="relative mx-auto block aspect-square w-full max-w-[300px] overflow-hidden rounded-lg bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--amber)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={account.image} alt={`Scan to follow Future Civilization on ${account.name}`} className={account.crop ? "absolute h-auto w-[180%] max-w-none" : "h-full w-full object-contain"} style={account.cropStyle ?? (account.crop ? { left: "-40%", top: "-78%" } : undefined)} />
                </a>
                <p className="mt-3 text-center text-xs text-[var(--muted)]">Future Civilization · Official Account</p>
                {account.accountId && <p className="mt-2 text-center font-mono text-xs text-[var(--muted)]">ID: {account.accountId}</p>}
                {account.url ? <a href={account.url} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-md border border-[var(--line-2)] px-3 py-2 text-center text-sm text-[var(--amber)] transition-colors hover:bg-white/5">Open {account.name}</a> : <p className="mt-3 text-center text-sm text-[var(--amber)]">Scan with {account.name}</p>}
              </figure>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
