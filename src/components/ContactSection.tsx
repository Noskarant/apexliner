"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import { businessInfo, localAreaLabel, mapAddress, mapSearchUrl, mapEmbedUrl } from "@/lib/local-seo";

export function ContactSection() {
  const [showMap, setShowMap] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    const subject = encodeURIComponent(`Demande de devis APEX LINER - ${cleanName || "nouveau projet"}`);
    const body = encodeURIComponent(
      [
        `Nom : ${cleanName}`,
        `Email : ${cleanEmail}`,
        "",
        "Message :",
        cleanMessage,
      ].join("\n"),
    );
    window.location.href = `mailto:${businessInfo.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section-shell scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="reveal">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 font-display text-[2.35rem] font-extrabold leading-[1] tracking-[-0.055em] text-white sm:mt-4 sm:text-5xl sm:leading-tight">
            Parlons de votre projet
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/60 sm:mt-6 sm:text-lg sm:leading-8">
            Retrouvez-nous à Échallens, dans le canton de Vaud. Contactez-nous pour votre projet de covering, finition carbone, films solaires ou marquage.
          </p>
          <div className="mt-5 space-y-2 text-sm leading-6 text-white/50">
            <p className="text-base font-semibold text-white/85">{mapAddress}</p>
            <p>Zones proches : {localAreaLabel}.</p>
          </div>
          <a href={`mailto:${businessInfo.email}`} className="mt-6 inline-flex break-all text-lg font-bold text-white underline decoration-white/20 underline-offset-8 transition hover:decoration-white sm:mt-8 sm:text-xl">
            {businessInfo.email}
          </a>
          <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div className="relative aspect-[2/1] overflow-hidden"><Image src={assetPath("/images/realisations/equipe-atelier.webp")} alt="L’équipe APEX LINER dans l’atelier" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-[center_45%]"/></div>
            <div className="flex flex-wrap gap-2 p-4">
              <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Itinéraire Google Maps ↗</a>
              {!showMap && <button type="button" onClick={()=>setShowMap(true)} className="btn-secondary">Afficher la carte</button>}
            </div>
            {showMap && <iframe title="Localisation APEX LINER à Échallens" src={mapEmbedUrl} referrerPolicy="no-referrer-when-downgrade" loading="lazy" className="h-64 w-full border-0" />}
          </div>
        </div>

        <form onSubmit={prepareEmail} className="reveal rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-4 shadow-2xl shadow-black/30 sm:rounded-[2rem] sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-semibold text-white/70">
              Nom
              <input name="name" value={name} onChange={(event) => setName(event.target.value)} className="field" placeholder="Votre nom" required />
            </label>
            <label className="space-y-2 text-sm font-semibold text-white/70">
              Email
              <input name="email" value={email} onChange={(event) => setEmail(event.target.value)} className="field" placeholder="votre@email.ch" type="email" required />
            </label>
          </div>
          <label className="mt-4 block space-y-2 text-sm font-semibold text-white/70">
            Message
            <textarea name="message" value={message} onChange={(event) => setMessage(event.target.value)} className="field min-h-40 resize-none" placeholder="Décrivez le projet, le lieu, le type de surface ou le besoin." required />
          </label>
          <button type="submit" className="btn-primary mt-5 w-full justify-center">
            Préparer l’email
          </button>
          <p className="mt-3 text-center text-xs leading-relaxed text-white/38">
            Le bouton ouvre votre application mail avec le message prérempli.
          </p>
        </form>
      </div>
    </section>
  );
}
