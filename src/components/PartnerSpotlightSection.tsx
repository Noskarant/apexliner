"use client";

import { FullPhoto } from "@/components/FullPhoto";
import { useState } from "react";

const partnerImages = [
  {
    src: "/images/partners/swiss-clean-detailing-polissage-01.jpeg",
    alt: "Polissage céramique automobile chez Swiss Clean Detailing",
  },
  {
    src: "/images/partners/swiss-clean-detailing-polissage-02.jpeg",
    alt: "Préparation de surface avant protection céramique",
  },
  {
    src: "/images/partners/swiss-clean-detailing-polissage-03.jpeg",
    alt: "Détail de polissage céramique sur carrosserie",
  },
  {
    src: "/images/partners/swiss-clean-detailing-polissage-04.jpeg",
    alt: "Polissage professionnel sur véhicule sportif",
  },
];

export function PartnerSpotlightSection() {
  const [selected, setSelected] = useState<(typeof partnerImages)[number] | null>(null);

  return (
    <section className="section-shell py-16 sm:py-28">
      <div className="grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12">
        <div className="reveal">
          <p className="eyebrow">Partenaire</p>
          <h2 className="mt-3 font-display text-[2.7rem] font-bold leading-[0.94] tracking-[-0.07em] text-white min-[390px]:text-5xl sm:text-6xl">
            Swiss Clean Detailing
          </h2>
          <p className="mt-5 text-base leading-7 text-white/62 sm:mt-6 sm:text-lg sm:leading-8">
            APEX LINER collabore avec Swiss Clean Detailing, spécialiste de la préparation automobile, du polissage et de la protection céramique. Les visuels ci-dessous présentent leur travail en atelier, avec un haut niveau d’exigence sur la finition.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2.5 text-xs font-semibold text-white/58 sm:mt-8 sm:gap-3 sm:text-sm">
            <span className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">Polissage céramique</span>
            <span className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">Préparation carrosserie</span>
            <span className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">Finition automobile</span>
            <span className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">Partenaire mentionné</span>
          </div>
        </div>

        <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-4 md:gap-4">
          {partnerImages.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setSelected(image)}
              className="group reveal overflow-hidden rounded-xl border border-white/10 bg-neutral-950 transition hover:border-white/50"
            >
              <FullPhoto src={image.src} alt={image.alt} sizes="(max-width: 768px) 50vw, 20vw" />
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-black/85 p-4 backdrop-blur-xl" onClick={() => setSelected(null)}>
          <button type="button" className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
            Fermer
          </button>
          <div className="flex h-[76dvh] w-full max-w-5xl items-center justify-center">
            <FullPhoto src={selected.src} alt={selected.alt} sizes="90vw" enlarged />
          </div>
        </div>
      )}
    </section>
  );
}
