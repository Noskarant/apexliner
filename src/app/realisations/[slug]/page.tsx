import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AlbumGallery } from "@/components/AlbumGallery";
import { albums, getAlbum } from "@/lib/gallery";
import { siteUrl } from "@/lib/local-seo";

export function generateStaticParams() { return albums.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: {params: Promise<{slug:string}>}): Promise<Metadata> {
  const album = getAlbum((await params).slug);
  if (!album) return {};
  const title = `${album.title} à Échallens, Vaud – Photos | APEX LINER`;
  const url = `${siteUrl}/realisations/${album.slug}/`;
  return {title, description: album.description, alternates:{canonical:url}, openGraph:{title, description:album.description,url, images:[{url:album.images[0].src,alt:album.images[0].alt}]}};
}
export default async function AlbumPage({params}: {params: Promise<{slug:string}>}) {
  const album = getAlbum((await params).slug);
  if (!album) notFound();
  return <main className="min-h-screen bg-[#070708] pt-20 text-white">
    <Header/>
    <section className="section-shell py-8 sm:py-16">
      <Link href="/realisations" className="text-sm font-semibold text-white/65 hover:text-white">← Tous les albums</Link>
      <div className="my-7 flex flex-col gap-5 sm:my-10 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="eyebrow">Réalisations · {album.images.length} photos</p><h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.05em] sm:text-6xl">{album.title}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-white/65 sm:text-lg">{album.description}</p></div>
        <Link href={`/services/${album.service}`} className="btn-secondary">Découvrir la prestation →</Link>
      </div>
      <AlbumGallery images={album.images}/>
      <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-6 sm:mt-16">
        {albums.filter(item => item.slug !== album.slug).map(item=><Link key={item.slug} href={`/realisations/${item.slug}`} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 hover:text-white">{item.title} →</Link>)}
      </div>
      <div className="mt-10"><Link href="/contact" className="btn-primary">Parlons de votre projet</Link></div>
    </section>
    <Footer/>
  </main>;
}
