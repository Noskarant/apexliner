"use client";

import { FullPhoto } from "@/components/FullPhoto";
import { useEffect, useRef, useState } from "react";

type VisualItem = { src: string; alt: string; label: string };
const visualItems: VisualItem[] = [
  { src: "/images/realisations/moto-fleurs-ensemble.webp", alt: "Covering moto personnalisé à fleurs", label: "Covering moto" },
  { src: "/images/realisations/auto-noire-atelier.webp", alt: "Voiture noire mate dans l’atelier", label: "Covering auto" },
  { src: "/images/realisations/console-carbone-01.webp", alt: "Console centrale personnalisée", label: "Finition carbone" },
  { src: "/images/realisations/moto-mate-exterieur.webp", alt: "Moto avec finition mate", label: "Covering moto" },
  { src: "/images/projects-web/IMG_0344.jpg", alt: "Pose de film solaire sur vitrages de bâtiment", label: "Films solaires" },
  { src: "/images/projects-web/IMG_0790.jpg", alt: "Covering moto violet sur Yamaha", label: "Covering moto" },
  { src: "/images/projects-web/IMG_0323.jpg", alt: "Marquage publicitaire sur vitrine commerciale", label: "Marquage publicitaire" },
  { src: "/images/projects-web/IMG_0410.jpg", alt: "Film d’intimité sur vitrages intérieurs", label: "Films solaires" },
  { src: "/images/realisations/retro-carbone.webp", alt: "Finition aspect carbone sur un rétroviseur", label: "Finition carbone" },
  { src: "/images/projects-web/IMG_0750.jpg", alt: "Covering automobile sur véhicule gris mat", label: "Covering auto" },
  { src: "/images/projects-web/IMG_0397.jpg", alt: "Pose de marquage grand format sur bâtiment", label: "Grand format" },
];

const descending = [visualItems[1], ...visualItems.filter((_, index) => index !== 1).reverse()];

function PhotoTrack({items, direction, onSelect}: {
  items: VisualItem[];
  direction: "up" | "down";
  onSelect: (item: VisualItem) => void;
}) {
  return (
    <div className={`hero-scroll-track hero-scroll-${direction} min-w-0`}>
      {[0, 1].map(copy => (
        <div key={copy} className="hero-scroll-group flex flex-col gap-3 pb-3 sm:gap-4 sm:pb-4">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              data-marquee-photo
              onClick={() => onSelect(item)}
              tabIndex={copy === 0 && index === 0 ? 0 : -1}
              aria-label={`Agrandir : ${item.alt}`}
              className="block w-full shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-neutral-950 text-left transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-white sm:rounded-2xl"
            >
              <FullPhoto src={item.src} alt={item.alt} sizes="(max-width: 640px) 45vw, 260px" priority={index === 0} />
              <span className="block px-2.5 py-2 text-[11px] font-semibold leading-tight text-white/85 sm:px-4 sm:py-3 sm:text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export function AnimatedImageColumns() {
  const [selected, setSelected] = useState<VisualItem | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    // Keep only visible photographs in the keyboard tab order, even after the
    // animation has looped into its identical second sequence.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const button = entry.target as HTMLButtonElement;
        button.tabIndex = entry.intersectionRatio >= 0.6 ? 0 : -1;
      });
    }, {root: element, threshold: [0, 0.6]});
    element.querySelectorAll("[data-marquee-photo]").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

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
      <div className="mx-auto w-full max-w-[560px]" aria-label="Diaporama des réalisations">
        <div
          ref={frame}
          className="hero-scroll-frame relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-3 shadow-2xl shadow-black/30 sm:rounded-[2rem] sm:p-4"
          data-paused={paused || selected !== null ? "true" : "false"}
        >
          <div className="hero-scroll-window grid grid-cols-2 items-start gap-3 sm:gap-4">
            <PhotoTrack items={visualItems} direction="up" onSelect={setSelected} />
            <PhotoTrack items={descending} direction="down" onSelect={setSelected} />
          </div>
        </div>
        {!reduceMotion && <div className="mt-2 flex justify-end"><button type="button" className="text-[11px] font-medium text-white/50 underline decoration-white/20 underline-offset-4 hover:text-white" onClick={() => setPaused(v => !v)}>{paused ? "Reprendre le défilement" : "Mettre en pause"}</button></div>}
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
