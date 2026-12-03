"use client";

import { FullPhoto } from "@/components/FullPhoto";
import { useEffect, useRef, useState } from "react";

const visualItems = [
  { src: "/images/realisations/moto-fleurs-ensemble.webp", alt: "Covering moto personnalisé à fleurs", label: "Covering moto" },
  { src: "/images/realisations/auto-noire-atelier.webp", alt: "Voiture noire dans l’atelier", label: "Covering auto" },
  { src: "/images/projects-web/IMG_0344.jpg", alt: "Pose de film solaire sur vitrages de bâtiment", label: "Films solaires" },
  { src: "/images/realisations/console-carbone-01.webp", alt: "Console centrale personnalisée", label: "Finition carbone" },
  { src: "/images/realisations/moto-mate-exterieur.webp", alt: "Moto avec finition mate", label: "Covering moto" },
  { src: "/images/projects-web/IMG_0323.jpg", alt: "Marquage publicitaire sur vitrine commerciale", label: "Marquage" },
];

export function AnimatedImageColumns() {
  const [selected, setSelected] = useState<(typeof visualItems)[number] | null>(null);
  const [pair, setPair] = useState(0);
  const [paused, setPaused] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (paused || selected || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => setPair(i => (i + 1) % (visualItems.length / 2)), 6500);
    return () => window.clearInterval(interval);
  }, [paused, selected]);

  useEffect(() => {
    const element = dialog.current;
    if (!selected || !element) return;
    if (!element.open) element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [selected]);

  function close() { dialog.current?.close(); setSelected(null); }

  return (
    <>
      <div className="mx-auto grid max-w-[560px] grid-cols-2 items-start gap-4" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
        {visualItems.slice(pair * 2, pair * 2 + 2).map(item => (
          <button key={item.src} type="button" onClick={() => setSelected(item)} className="photo-fade group overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 text-left transition hover:border-white/50">
            <FullPhoto src={item.src} alt={item.alt} sizes="260px" priority={pair === 0} />
            <span className="block px-4 py-3 text-sm font-semibold text-white/85">{item.label}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} onCancel={e => {e.preventDefault(); close();}} aria-label="Photo agrandie" className="fixed inset-0 m-auto max-h-none max-w-none overflow-hidden border-0 bg-transparent text-white">
        {selected && <div className="flex h-[100dvh] w-screen flex-col items-center gap-3 bg-black/95 p-4 sm:p-8" onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <div className="flex w-full max-w-5xl justify-end"><button autoFocus type="button" onClick={close} className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold">Fermer</button></div>
          <div className="flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center"><FullPhoto src={selected.src} alt={selected.alt} sizes="95vw" enlarged /></div>
          <p className="text-center text-sm text-white/70">{selected.alt}</p>
        </div>}
      </dialog>
    </>
  );
}
