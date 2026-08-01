import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact & devis sur mesure",
  description:
    "Parlez de votre événement à l'équipe DAAWA à Tunis : devis sur mesure, création originale, accompagnement complet.",
};

const infos = [
  { icon: Phone, l: "Téléphone", v: "+216 27 480 120", s: "Lun – Sam, 9h – 19h" },
  { icon: MessageCircle, l: "WhatsApp", v: "+216 27 480 120", s: "Réponse en moins d'une heure" },
  { icon: Mail, l: "E-mail", v: "bonjour@daawa.tn", s: "Devis sous 24 h" },
  { icon: MapPin, l: "Studio", v: "Les Berges du Lac 2, Tunis", s: "Sur rendez-vous" },
];

export default function ContactPage() {
  return (
    <div className="pt-32">
      <section className="relative border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(201,162,39,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center">
          <p className="text-[10px] uppercase tracking-[0.36em] text-gold">Contact</p>
          <h1 className="mt-6 font-thin-serif text-6xl leading-[1] sm:text-7xl">
            Racontez-nous{" "}
            <span className="font-script text-[1.2em] text-gold-gradient">votre jour</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-jasmine/60">
            Une idée précise, une tradition à respecter, une charte à suivre ? Décrivez
            votre projet : nous revenons vers vous avec une proposition et un devis clair.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1fr_0.6fr] lg:items-start">
        <Reveal>
          <LeadForm />
        </Reveal>

        <div className="space-y-4">
          {infos.map((i, idx) => (
            <Reveal key={i.l} delay={idx * 0.06}>
              <div className="flex gap-5 rounded-[22px] border border-gold/15 bg-ivory/70 p-7 transition hover:border-gold/30">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold">
                  <i.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-jasmine/40">{i.l}</p>
                  <p className="mt-1 font-display text-xl text-jasmine">{i.v}</p>
                  <p className="mt-1 text-[12px] text-jasmine/45">{i.s}</p>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <div className="rounded-[22px] border border-gold/25 bg-gradient-to-b from-gold/10 to-transparent p-7">
              <Clock className="h-5 w-5 text-gold" />
              <h3 className="mt-4 font-display text-2xl">Urgence mariage ?</h3>
              <p className="mt-3 text-sm leading-relaxed text-jasmine/60">
                Votre événement est dans moins de 7 jours ? Mentionnez-le dans votre
                message : nous activons la livraison express en 12 h (supplément 60 DT).
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.36}>
            <div className="overflow-hidden rounded-[22px] border border-gold/15">
              <iframe
                title="Studio DAAWA — Les Berges du Lac, Tunis"
                src="https://www.openstreetmap.org/export/embed.html?bbox=10.24%2C36.83%2C10.30%2C36.86&layer=mapnik"
                className="h-64 w-full grayscale-[0.4]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
