"use client";

import { FullPhoto } from "@/components/FullPhoto";
import { assetPath } from "@/lib/assetPath";
import { useEffect, useRef, useState } from "react";

type VisualItem = { src: string; alt: string; label: string };
const columns: VisualItem[][] = [
  [
    { src: "/images/realisations/moto-fleurs-ensemble.webp", alt: "Covering moto personnalisé à fleurs", label: "Covering moto" },
    { src: "/images/projects-web/IMG_0410.jpg", alt: "Film d’intimité sur vitrages intérieurs", label: "Films solaires" },
    { src: "/images/realisations/moto-mate-exterieur.webp", alt: "Moto avec finition mate", label: "Covering moto" },
    { src: "/images/realisations/retro-carbone.webp", alt: "Finition aspect carbone sur un rétroviseur", label: "Finition carbone" },
  ],
  [
    { src: "/images/realisations/auto-noire-atelier.webp", alt: "Voiture noire dans l’atelier", label: "Covering auto" },
    { src: "/images/realisations/console-carbone-01.webp", alt: "Console centrale personnalisée", label: "Finition carbone" },
    { src: "/images/projects-web/IMG_0323.jpg", alt: "Marquage publicitaire sur vitrine commerciale", label: "Marquage" },
    { src: "/images/realisations/moto-mate-atelier.webp", alt: "Moto de tourisme dans l’atelier APEX LINER", label: "Covering moto" },
  ],
  [
    { src: "/images/projects-web/IMG_0344.jpg", alt: "Pose de film solaire sur vitrages de bâtiment", label: "Films solaires" },
    { src: "/images/realisations/moto-fleurs-flanc.webp", alt: "Carénage de moto personnalisé", label: "Covering moto" },
    { src: "/images/projects-web/IMG_0322.jpg", alt: "Vitrine commerciale personnalisée", label: "Marquage" },
  ],
];

function RotatingPhoto({
  items,
  delay,
  direction,
  paused,
  onSelect,
  className = "",
}: {
  items: VisualItem[];
  delay: number;
  direction: "up" | "down";
  paused: boolean;
  onSelect: (item: VisualItem) => void;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [focused, setFocused] = useState(false);
  const moving = !paused && !focused;
  const item = items[index];

  useEffect(() => {
    if (!moving) return;
    const upcoming = new window.Image();
    upcoming.src = assetPath(items[(index + 1) % items.length].src);
    let swap: number | undefined;
    const advance = window.setTimeout(() => {
      setLeaving(true);
      swap = window.setTimeout(() => {
        setIndex(i => (i + 1) % items.length);
        setLeaving(false);
      }, 300);
    }, delay);
    return () => {
      window.clearTimeout(advance);
      window.clearTimeout(swap);
      setLeaving(false);
    };
  }, [moving, delay, index, items]);

  return (
    <div className={`hero-photo-slot min-w-0 ${className}`} data-direction={direction}>
      <button
        key={item.src}
        type="button"
        onClick={() => onSelect(item)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label={`Agrandir : ${item.alt}`}
        className={`hero-photo-card group block w-full overflow-hidden rounded-xl border border-white/15 bg-neutral-950 text-left hover:border-white/50 focus-visible:outline-2 focus-visible:outline-white sm:rounded-2xl ${leaving ? "hero-photo-leaving" : "hero-photo-entering"}`}
      >
        <FullPhoto src={item.src} alt={item.alt} sizes="(max-width: 1023px) 33vw, 260px" priority={index === 0}/>
        <span className="flex min-h-10 items-center px-2 py-2 text-[10px] font-semibold leading-tight text-white/85 sm:min-h-0 sm:px-4 sm:py-3 sm:text-sm">{item.label}</span>
      </button>
    </div>
  );
}

export function AnimatedImageColumns() {
  const [selected, setSelected] = useState<VisualItem | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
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
  const stopped = paused || reduceMotion || selected !== null;

  return (
    <>
      <div className="mx-auto w-full max-w-[650px] lg:max-w-[560px]" aria-label="Diaporama des réalisations">
        <div className="grid grid-cols-3 items-center gap-2 sm:gap-3 lg:grid-cols-2 lg:gap-4">
          <RotatingPhoto items={columns[0]} delay={3300} direction="up" paused={stopped} onSelect={setSelected} className="lg:mb-8"/>
          <RotatingPhoto items={columns[1]} delay={4600} direction="down" paused={stopped} onSelect={setSelected} className="lg:mt-8"/>
          <RotatingPhoto items={columns[2]} delay={3900} direction="up" paused={stopped} onSelect={setSelected} className="lg:hidden"/>
        </div>
        {!reduceMotion && <div className="flex justify-end"><button type="button" className="text-[11px] font-medium text-white/50 underline decoration-white/20 underline-offset-4 hover:text-white" onClick={() => setPaused(v => !v)}>{paused ? "Reprendre le défilement" : "Mettre en pause"}</button></div>}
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
