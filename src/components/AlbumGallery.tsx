"use client";
import { FullPhoto } from "@/components/FullPhoto";
import type { GalleryImage } from "@/lib/gallery";
import { useEffect, useRef, useState } from "react";

export function AlbumGallery({ images }: {images: GalleryImage[]}) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const element = dialog.current;
    if (selected === null || !element) return;
    if (!element.open) element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [selected]);
  function close() { dialog.current?.close(); setSelected(null); opener.current?.focus(); }
  function move(direction: number) { setSelected(i => i === null ? null : (i + direction + images.length) % images.length); }

  return <>
    <div className="grid grid-cols-2 items-start gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {images.map((image, index) => <button key={image.src} type="button" onClick={e => {opener.current = e.currentTarget; setSelected(index);}} aria-label={`Agrandir : ${image.alt}`} className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:rounded-2xl">
        <FullPhoto src={image.src} alt={image.alt} sizes="(max-width: 640px) 48vw, (max-width: 1024px) 33vw, 25vw" />
      </button>)}
    </div>
    <dialog ref={dialog} onCancel={e => {e.preventDefault(); close();}} onClick={e => {if (e.target === e.currentTarget) close();}} onKeyDown={e => {if(e.key==="ArrowLeft") move(-1); if(e.key==="ArrowRight") move(1);}} aria-label="Photo agrandie" className="gallery-dialog fixed inset-0 m-auto max-h-none max-w-none overflow-hidden border-0 bg-transparent text-white">
      {selected !== null && <div className="flex h-[100dvh] w-screen flex-col items-center justify-center gap-3 bg-black/95 p-4 sm:p-8">
        <div className="flex w-full max-w-5xl items-center justify-between gap-4"><span className="text-sm text-white/70">{selected + 1} / {images.length}</span><button autoFocus type="button" onClick={close} className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold">Fermer ×</button></div>
        <div className="flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center"><FullPhoto src={images[selected].src} alt={images[selected].alt} sizes="95vw" enlarged /></div>
        <div className="grid w-full max-w-5xl grid-cols-2 items-center gap-3 sm:grid-cols-[auto_1fr_auto]"><button type="button" aria-label="Photo précédente" onClick={() => move(-1)} className="rounded-full border border-white/30 px-4 py-2 text-sm">Précédente</button><p className="col-span-2 row-start-1 text-center text-xs text-white/70 sm:col-span-1 sm:row-start-auto sm:text-sm">{images[selected].alt}</p><button type="button" aria-label="Photo suivante" onClick={() => move(1)} className="rounded-full border border-white/30 px-4 py-2 text-sm">Suivante</button></div>
      </div>}
    </dialog>
  </>;
}
