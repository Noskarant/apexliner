import Image from "next/image";
import Link from "next/link";
import { AnimatedImageColumns } from "@/components/AnimatedImageColumns";
import { assetPath } from "@/lib/assetPath";

const highlights = [
  { src: "/images/realisations/moto-fleurs-ensemble.webp", alt: "Covering moto personnalisé", label: "Covering moto", href: "/realisations/covering-moto" },
  { src: "/images/realisations/audi-covering.webp", alt: "Audi personnalisée par covering", label: "Covering voiture", href: "/realisations/covering-voiture" },
  { src: "/images/projects-web/IMG_0344.jpg", alt: "Film solaire sur vitrages", label: "Films solaires", href: "/realisations/films-solaires" },
];

export function Hero() {
  return (
    <section id="accueil" className="relative pt-24 sm:pt-32 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute right-0 top-16 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl" />
      </div>
      <div className="section-shell relative grid items-center gap-6 pb-3 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-10">
        <div className="min-w-0 animate-fade-up">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.17em] text-white/55 sm:mb-5 sm:text-xs">Échallens · Canton de Vaud · Suisse</p>
          <h1 className="max-w-3xl text-balance font-display text-[2.1rem] font-extrabold leading-[1.07] tracking-[-0.05em] text-white min-[390px]:text-[2.4rem] sm:text-6xl lg:text-[4.3rem]">
            Covering <span className="text-white/60">&amp;</span> films solaires
          </h1>
          <p className="mt-4 max-w-xl text-[0.94rem] leading-6 text-white/72 sm:mt-6 sm:text-lg sm:leading-8">
            Personnalisez votre voiture ou votre moto, améliorez le confort de vos vitrages et donnez de la visibilité à votre entreprise avec nos solutions sur mesure.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:gap-3">
            <Link href="#realisations" className="btn-primary justify-center">Voir les photos <span aria-hidden="true">↓</span></Link>
            <Link href="/contact" className="btn-secondary justify-center">Demander un devis</Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-white/60 sm:mt-8 sm:gap-4 sm:text-sm">
            <Link href="/services/covering-automobile" className="hover:text-white underline decoration-white/20 underline-offset-4">Covering auto</Link><span aria-hidden="true">·</span>
            <Link href="/services/covering-moto" className="hover:text-white underline decoration-white/20 underline-offset-4">Covering moto</Link><span aria-hidden="true">·</span>
            <Link href="/services/film-solaire-batiment" className="hover:text-white underline decoration-white/20 underline-offset-4">Films solaires</Link>
          </div>
        </div>
        <div className="hidden animate-fade-up lg:block [animation-delay:160ms]"><AnimatedImageColumns /></div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:hidden">
          {highlights.map((item) => <Link key={item.src} href={item.href} className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/15 bg-white/5 sm:aspect-[4/3] sm:rounded-2xl">
            <Image src={assetPath(item.src)} alt={item.alt} fill sizes="33vw" priority className="object-cover transition group-hover:scale-105"/>
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-2 pb-2 pt-6 text-[10px] font-semibold leading-tight text-white sm:px-4 sm:pb-4 sm:text-sm">{item.label}</span>
          </Link>)}
        </div>
      </div>
    </section>
  );
}
