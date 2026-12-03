import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { albums } from "@/lib/gallery";

export function GallerySection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="realisations" className="relative scroll-mt-20 py-10 sm:py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <Heading className="mt-3 font-display text-4xl font-extrabold tracking-[-0.05em] sm:text-6xl">Nos réalisations</Heading>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/65 sm:text-base">Découvrez nos projets par catégorie. Sélectionnez un album pour voir toutes les photos.</p>
          </div>
          {!standalone && <Link href="/realisations" className="hidden text-sm font-semibold text-white/75 underline underline-offset-4 sm:inline-flex">Toutes les réalisations →</Link>}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-6 sm:gap-4">
          {albums.map((album, index) => (
            <Link key={album.slug} href={`/realisations/${album.slug}`} className={`album-card group relative isolate flex min-h-0 flex-col overflow-hidden rounded-xl border border-white/15 bg-neutral-950 transition hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:rounded-2xl ${index < 3 ? "sm:col-span-2" : "sm:col-span-3"} ${index === 0 ? "max-[360px]:col-span-2" : ""}`}>
              <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/3]">
                <Image src={assetPath(album.images[0].src)} alt={album.images[0].alt} fill sizes="(max-width: 640px) 48vw, 35vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white sm:bottom-4 sm:left-4 sm:text-xs">{album.images.length} photos</span>
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-5">
                <div><h3 className="font-display text-sm font-bold leading-tight text-white sm:text-xl">{album.title}</h3><span className="mt-1 block text-[11px] font-medium text-white/55 sm:text-sm">Voir l’album</span></div>
                <span aria-hidden="true" className="shrink-0 rounded-full border border-white/20 p-1.5 text-white sm:p-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
