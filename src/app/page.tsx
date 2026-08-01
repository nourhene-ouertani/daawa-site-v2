import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Languages,
  Map,
  Music,
  Smartphone,
  Sparkles,
  Users,
  Quote,
} from "lucide-react";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/Marquee";
import Reveal, { RevealText } from "@/components/Reveal";
import TemplateCard from "@/components/TemplateCard";
import Faq from "@/components/Faq";
import { categories, popularTemplates } from "@/content/catalog";
import { features, plans, stats, steps, testimonials } from "@/content/site";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  languages: Languages,
  users: Users,
  map: Map,
  music: Music,
  smartphone: Smartphone,
};

const STORY_VIDEO =
  "https://videos.pexels.com/video-files/20203962/20203962-hd_1920_1080_30fps.mp4";

export default function HomePage() {
  const featured = popularTemplates();

  return (
    <>
      <Hero />

      <Marquee
        items={[
          "Mariage",
          "Henné & Fiançailles",
          "Bride to be",
          "Baby shower",
          "Événements pro",
          "Soirées",
          "Cartes d'amour",
        ]}
        className="bg-champagne/40"
      />

      {/* ── UNIVERS ─────────────────────────────────────────── */}
      <section id="univers" className="relative mx-auto max-w-7xl px-5 py-28">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.36em] text-gold">
              01 — Nos univers
            </p>
            <h2 className="mt-5 max-w-2xl font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
              <RevealText text="Sept univers," />
              <br />
              <span className="font-script text-[1.15em] text-gold-gradient">
                des histoires élégantes
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-jasmine/55">
            Chaque univers possède ses codes, ses couleurs et ses motifs. Cinq modèles
            signature par catégorie, tous animés et personnalisables jusqu&apos;au dernier
            détail.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal
              key={c.slug}
              delay={(i % 4) * 0.08}
              className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}
            >
              <Link
                href={`/univers/${c.slug}`}
                className="group relative block h-full overflow-hidden rounded-[24px] border border-gold/20 bg-white shadow-[0_26px_80px_-55px_rgba(91,65,39,0.65)]"
              >
                <div className={`relative ${i === 0 ? "h-[380px] md:h-full md:min-h-[520px]" : "h-[260px]"}`}>
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/70 to-transparent" />
                  <div
                    className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(to top, ${c.accent}22, transparent 62%)`,
                    }}
                  />
                </div>

                <div className="text-on-media absolute inset-x-0 bottom-0 p-7">
                  <span
                    className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm"
                    style={{ borderColor: `${c.accent}80`, color: c.accent }}
                  >
                    {c.glyph}
                  </span>
                  <p className="font-arabic text-lg text-text-light">{c.nameAr}</p>
                  <h3 className={`font-display ${i === 0 ? "text-4xl" : "text-3xl"} text-text-dark`}>
                    {c.name}
                  </h3>
                  <p className="mt-2 max-w-md text-[13px] font-medium leading-relaxed text-text">
                    {i === 0 ? c.description : c.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-deep">
                    Découvrir
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── MODELES SIGNATURE ───────────────────────────────── */}
      <section className="relative border-y border-gold/15 bg-champagne/40 py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.36em] text-gold">
                02 — Coups de cœur
              </p>
              <h2 className="mt-5 font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
                Les modèles <span className="font-script text-[1.15em] text-gold-gradient">signature</span>
              </h2>
            </div>
            <Link
              href="/modeles"
              className="group inline-flex items-center gap-3 self-start rounded-full border border-gold/25 px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-jasmine/80 transition hover:border-gold hover:text-gold-deep"
            >
              Voir tous les modèles
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t, i) => (
              <TemplateCard key={t.slug} template={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMENT ÇA MARCHE ───────────────────────────────── */}
      <section className="relative overflow-hidden py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-gold/15">
              <video
                className="h-[420px] w-full object-cover lg:h-[560px]"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src={STORY_VIDEO} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/25 to-transparent" />
              <div className="text-on-media absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                <p className="font-display text-2xl italic text-text-dark">
                  « Une invitation qu&apos;on garde<br />dans son téléphone »
                </p>
                <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                  DAAWA Studio
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <p className="text-[10px] uppercase tracking-[0.36em] text-gold">
              03 — Le déroulé
            </p>
            <h2 className="mt-5 font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
              Quatre étapes,<br />
              <span className="font-script text-[1.15em] text-gold-gradient">zéro papier</span>
            </h2>

            <div className="mt-12 space-y-8">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.08}>
                  <div className="group flex gap-6 border-b border-gold/15 pb-8">
                    <span className="font-thin-serif text-3xl text-gold/50 transition group-hover:text-gold">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-jasmine">{s.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-jasmine/55">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────── */}
      <section className="border-y border-gold/15 bg-champagne/40 py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] uppercase tracking-[0.36em] text-gold">
              04 — Ce qui change tout
            </p>
            <h2 className="mt-5 font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
              Une carte qui <span className="font-script text-[1.15em] text-gold-gradient">vit</span>
            </h2>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-[24px] border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = icons[f.icon] ?? Sparkles;
              return (
                <Reveal key={f.title} delay={(i % 3) * 0.07}>
                  <div className="group h-full bg-champagne/40 p-9 transition hover:bg-ivory">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold transition duration-500 group-hover:rotate-[18deg] group-hover:border-gold/60">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl text-jasmine">{f.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-jasmine/55">{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 grid gap-8 rounded-[24px] border border-gold/15 bg-ivory/70 p-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 0.06} className="text-center">
                <p className="font-thin-serif text-5xl text-gold-gradient">{s.v}</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.26em] text-jasmine/45">
                  {s.l}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEMOIGNAGES ─────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-28">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.36em] text-gold">
              05 — Ils nous ont fait confiance
            </p>
            <h2 className="mt-5 font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
              Des mots qui<br />
              <span className="font-script text-[1.15em] text-gold-gradient">nous touchent</span>
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.08}>
              <figure className="h-full rounded-[24px] border border-gold/15 bg-ivory/70 p-9 transition hover:border-gold/30">
                <Quote className="h-6 w-6 text-gold/50" />
                <blockquote className="mt-5 font-display text-xl italic leading-relaxed text-jasmine/80">
                  {t.text}
                </blockquote>
                <figcaption className="mt-7 border-t border-gold/15 pt-5">
                  <p className="text-sm text-jasmine">{t.name}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-jasmine/40">
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── TARIFS ──────────────────────────────────────────── */}
      <section className="border-y border-gold/15 bg-champagne/40 py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] uppercase tracking-[0.36em] text-gold">
              06 — Formules
            </p>
            <h2 className="mt-5 font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
              Des prix <span className="font-script text-[1.15em] text-gold-gradient">clairs</span>
            </h2>
            <p className="mt-5 text-sm text-jasmine/55">
              Paiement unique, sans abonnement. Tarifs en dinars tunisiens, TVA incluse.
            </p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {plans.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <div
                  className={`relative flex h-full flex-col rounded-[24px] border p-9 transition ${
                    p.popular
                      ? "border-gold/50 bg-gradient-to-b from-gold/10 to-transparent"
                      : "border-gold/15 bg-ivory/70 hover:border-gold/40"
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3 left-9 rounded-full bg-gold-deep px-4 py-1 text-[9px] uppercase tracking-[0.24em] text-white">
                      Le plus choisi
                    </span>
                  )}
                  <h3 className="font-display text-3xl text-jasmine">{p.name}</h3>
                  <p className="mt-2 text-[13px] text-jasmine/50">{p.tagline}</p>
                  <p className="mt-7 font-thin-serif text-5xl text-gold-gradient">
                    {p.price}
                    <span className="ml-2 text-lg text-jasmine/50">DT</span>
                  </p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-jasmine/65">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={p.slug === "signature" ? "/contact" : "/modeles"}
                    className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[11px] uppercase tracking-[0.24em] transition ${
                      p.popular
                        ? "bg-gold-deep text-white hover:bg-bronze"
                        : "border border-gold/30 text-jasmine hover:border-gold hover:text-gold-deep"
                    }`}
                  >
                    {p.cta}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-5 py-28">
        <div className="mb-12 text-center">
          <p className="text-[10px] uppercase tracking-[0.36em] text-gold">
            07 — Questions fréquentes
          </p>
          <h2 className="mt-5 font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
            Tout savoir <span className="font-script text-[1.15em] text-gold-gradient">avant</span>
          </h2>
        </div>
        <Faq />
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-gold/15 py-32">
        <div className="absolute inset-0 bg-[radial-gradient(90%_120%_at_50%_100%,rgba(201,162,39,0.18),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <p className="font-arabic text-2xl text-gold/70">دعوتكم تستاهل الأحلى</p>
          <h2 className="mt-6 font-thin-serif text-5xl leading-[1.05] sm:text-7xl">
            Prêt à faire<br />
            <span className="font-script text-[1.2em] text-gold-gradient">rêver vos invités ?</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-jasmine/60">
            Choisissez un modèle, remplissez le formulaire, recevez votre lien en 24 h.
            Notre équipe à Tunis relit chaque carte avant publication.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/modeles"
              className="group inline-flex items-center gap-3 rounded-full bg-gold-deep px-8 py-4 text-[12px] uppercase tracking-[0.24em] text-white transition hover:bg-bronze"
            >
              Créer mon invitation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-gold/30 px-8 py-4 text-[12px] uppercase tracking-[0.24em] text-jasmine transition hover:border-gold hover:text-gold-deep"
            >
              Parler à un créateur
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
