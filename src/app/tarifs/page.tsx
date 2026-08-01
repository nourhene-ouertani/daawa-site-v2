import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { plans } from "@/content/site";

export const metadata: Metadata = {
  title: "Tarifs des invitations digitales",
  description:
    "Trois formules claires en dinars tunisiens : Essentiel 79 DT, Prestige 149 DT et Signature sur mesure dès 390 DT.",
};

const options = [
  { l: "Livraison express 12 h", p: "60 DT" },
  { l: "Version anglaise supplémentaire", p: "40 DT" },
  { l: "Galerie photo étendue (30 visuels)", p: "50 DT" },
  { l: "Musique originale composée", p: "150 DT" },
  { l: "Gestion complète de la liste d'invités", p: "120 DT" },
  { l: "Faire-part imprimé assorti (100 ex.)", p: "sur devis" },
];

export default function TarifsPage() {
  return (
    <div className="pt-32">
      <section className="relative border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(201,162,39,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center">
          <p className="text-[10px] uppercase tracking-[0.36em] text-gold">Tarifs</p>
          <h1 className="mt-6 font-thin-serif text-6xl leading-[1] sm:text-7xl">
            Le beau, <span className="font-script text-[1.2em] text-gold-gradient">accessible</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-jasmine/60">
            Paiement unique, sans abonnement ni frais cachés. Tarifs en dinars tunisiens,
            TVA incluse. Facture fournie pour les entreprises.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-[26px] border p-10 ${
                  p.popular
                    ? "border-gold/50 bg-gradient-to-b from-gold/10 to-transparent"
                    : "border-gold/15 bg-ivory/70"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-10 rounded-full bg-gold px-4 py-1 text-[9px] uppercase tracking-[0.24em] text-ink">
                    Le plus choisi
                  </span>
                )}
                <h2 className="font-display text-4xl">{p.name}</h2>
                <p className="mt-2 text-[13px] text-jasmine/50">{p.tagline}</p>
                <p className="mt-8 font-thin-serif text-6xl text-gold-gradient">
                  {p.price}
                  <span className="ml-2 text-xl text-jasmine/50">DT</span>
                </p>
                <ul className="mt-9 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm text-jasmine/65">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={p.slug === "signature" ? "/contact" : "/modeles"}
                  className={`mt-10 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[11px] uppercase tracking-[0.24em] transition ${
                    p.popular
                      ? "bg-gold-deep text-white hover:bg-bronze"
                      : "border border-gold/30 text-jasmine hover:border-gold hover:text-gold-deep"
                  }`}
                >
                  {p.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="font-thin-serif text-4xl">
            Options <span className="font-script text-[1.15em] text-gold-gradient">à la carte</span>
          </h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[22px] border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:grid-cols-3">
            {options.map((o) => (
              <div key={o.l} className="flex items-center justify-between gap-4 bg-ivory p-6">
                <span className="text-sm text-jasmine/70">{o.l}</span>
                <span className="shrink-0 font-display text-lg text-gold-deep">{o.p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold/15 bg-champagne/40 py-24">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="mb-12 text-center font-thin-serif text-4xl sm:text-5xl">
            Questions <span className="font-script text-[1.15em] text-gold-gradient">fréquentes</span>
          </h2>
          <Faq />
        </div>
      </section>
    </div>
  );
}
