"use client";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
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
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {images.map((image, index) => <button key={image.src} type="button" onClick={e => {opener.current = e.currentTarget; setSelected(index);}} aria-label={`Agrandir : ${image.alt}`} className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:rounded-2xl">
        <Image src={assetPath(image.src)} alt={image.alt} fill sizes="(max-width: 640px) 48vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2.5 py-1 text-white">+</span>
      </button>)}
    </div>
    <dialog ref={dialog} onCancel={e => {e.preventDefault(); close();}} onClick={e => {if (e.target === e.currentTarget) close();}} onKeyDown={e => {if(e.key==="ArrowLeft") move(-1); if(e.key==="ArrowRight") move(1);}} aria-label="Photo agrandie" className="gallery-dialog fixed inset-0 m-auto max-h-none max-w-none overflow-hidden border-0 bg-transparent text-white">
      {selected !== null && <div className="flex h-[100dvh] w-screen flex-col items-center justify-center gap-3 bg-black/95 p-4 sm:p-8">
        <div className="flex w-full max-w-5xl items-center justify-between gap-4"><span className="text-sm text-white/70">{selected + 1} / {images.length}</span><button autoFocus type="button" onClick={close} className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold">Fermer ×</button></div>
        <div className="relative min-h-0 w-full max-w-5xl flex-1"><Image src={assetPath(images[selected].src)} alt={images[selected].alt} fill sizes="95vw" className="object-contain"/></div>
        <div className="flex w-full max-w-5xl items-center justify-between gap-3"><button type="button" aria-label="Photo précédente" onClick={() => move(-1)} className="rounded-full border border-white/30 px-4 py-2">←</button><p className="text-center text-xs text-white/70 sm:text-sm">{images[selected].alt}</p><button type="button" aria-label="Photo suivante" onClick={() => move(1)} className="rounded-full border border-white/30 px-4 py-2">→</button></div>
      </div>}
    </dialog>
  </>;
}
