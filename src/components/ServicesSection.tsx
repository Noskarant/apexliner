import { FullPhoto } from "@/components/FullPhoto";
import Link from "next/link";

const services = [
  { title: "Covering auto & moto", text: "Habillage complet ou partiel, finitions mates, brillantes ou graphismes personnalisés.", image: "/images/realisations/auto-noire-atelier.webp", alt: "Voiture noire avec covering mat", links: [{ label: "Voiture", href: "/services/covering-automobile" }, { label: "Moto", href: "/services/covering-moto" }] },
  { title: "Films solaires", text: "Des films pour vitrages adaptés à votre bâtiment, pour limiter la chaleur et l’éblouissement.", image: "/images/projects-web/IMG_0344.jpg", alt: "Vitrages équipés de film solaire", links: [{ label: "Découvrir", href: "/services/film-solaire-batiment" }] },
  { title: "Finition carbone", text: "Personnalisation des détails intérieurs et extérieurs avec un film aspect carbone.", image: "/images/realisations/console-carbone-01.webp", alt: "Console centrale avec finition carbone", links: [{ label: "Découvrir", href: "/services/finition-carbone" }] },
  { title: "Marquage publicitaire", text: "Vitrines, véhicules et supports professionnels : des marquages propres et lisibles.", image: "/images/projects-web/marquage-publicitaire-van.jpg", alt: "Marquage publicitaire sur utilitaire", links: [{ label: "Découvrir", href: "/services/marquage-publicitaire-vehicules" }] },
];
export function ServicesSection() {
  return <section id="services" className="section-shell relative scroll-mt-20 py-10 sm:py-20">
    <div className="section-heading"><p className="eyebrow">Expertises</p><h2>Nos services</h2></div>
    <div className="mt-6 grid items-start gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {services.map(service => <article key={service.title} className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] sm:rounded-2xl">
        <FullPhoto src={service.image} alt={service.alt} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
        <div className="flex flex-1 flex-col p-4 sm:p-5"><h3 className="font-display text-xl font-bold tracking-tight">{service.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-white/65">{service.text}</p>
          <div className="mt-4 flex flex-wrap gap-2">{service.links.map(link=><Link className="rounded-full border border-white/20 px-3 py-2 text-sm font-semibold text-white/90 hover:border-white/70" href={link.href} key={link.href}>{link.label}</Link>)}</div>
        </div>
      </article>)}
    </div>
  </section>;
}
