import { FullPhoto } from "@/components/FullPhoto";
import Link from "next/link";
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
          {!standalone && <Link href="/realisations" className="hidden text-sm font-semibold text-white/75 underline underline-offset-4 sm:inline-flex">Toutes les réalisations</Link>}
        </div>
        <div className="mt-6 grid grid-cols-2 items-start gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
          {albums.map((album) => (
            <Link key={album.slug} href={`/realisations/${album.slug}`} className="album-card group overflow-hidden rounded-xl border border-white/15 bg-neutral-950 transition hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:rounded-2xl">
              <FullPhoto src={album.images[0].src} alt={album.images[0].alt} sizes="(max-width: 640px) 48vw, 33vw" />
              <div className="p-3 sm:p-5">
                <h3 className="font-display text-sm font-bold leading-tight text-white sm:text-xl">{album.title}</h3>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-[11px] font-medium text-white/60 sm:text-sm">
                  <span className="group-hover:underline">Voir l’album</span><span>{album.images.length} photos</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
