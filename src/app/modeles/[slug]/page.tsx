import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Eye, Play, Wand2 } from "lucide-react";
import InvitationCanvas from "@/components/InvitationCanvas";
import LikeButton from "@/components/LikeButton";
import Reveal from "@/components/Reveal";
import ShareButton from "@/components/ShareButton";
import TemplateCard from "@/components/TemplateCard";
import { getCategory, getTemplate, templates, templatesByCategory } from "@/content/catalog";
import { bumpView, getStats } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return { title: "Modèle introuvable" };
  return { title: `${t.name} — modèle ${t.style}`, description: t.description };
}

const included = [
  "Personnalisation complète des textes",
  "Ligne en calligraphie arabe (optionnelle)",
  "Compte à rebours animé jusqu'au jour J",
  "Formulaire RSVP + tableau de bord invités",
  "Lien court prêt pour WhatsApp",
  "Optimisé mobile, tablette et desktop",
];

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();

  const category = getCategory(template.category);
  await bumpView(slug);
  const stats = await getStats(slug);
  const related = templatesByCategory(template.category)
    .filter((t) => t.slug !== slug)
    .slice(0, 3);
  const index = templates.findIndex((t) => t.slug === slug);
  const next = templates[(index + 1) % templates.length];

  return (
    <div className="pt-28">
      <div className="mx-auto max-w-7xl px-5 py-8">
        <Link
          href={`/modeles?univers=${template.category}`}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-jasmine/45 transition hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Retour à la collection
        </Link>
      </div>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal className="lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-[28px] shadow-[0_40px_120px_-55px_rgba(60,41,23,0.6)]">
            <InvitationCanvas
              design={template.design}
              data={template.demo}
              animate
              detailed
              mediaUrl={template.mediaUrl}
              mediaType={template.mediaType}
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <LikeButton slug={slug} initialLikes={stats.likes} />
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/15 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-jasmine/45">
              <Eye className="h-4 w-4 text-gold/70" /> {stats.views} vues
            </span>
          </div>
          <div className="mt-3">
            <ShareButton title={`Découvre le modèle ${template.name} ✨`} path={`/modeles/${slug}`} />
          </div>
        </Reveal>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            {category && (
              <Link
                href={`/univers/${category.slug}`}
                className="rounded-full border px-4 py-1.5 text-[10px] uppercase tracking-[0.24em]"
                style={{ borderColor: `${category.accent}66`, color: category.accent }}
              >
                {category.name}
              </Link>
            )}
            <span className="rounded-full border border-gold/20 px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-jasmine/50">
              Style {template.style}
            </span>
            {template.popular && (
              <span className="rounded-full bg-gold px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-ink">
                Coup de cœur
              </span>
            )}
          </div>

          <h1 className="mt-7 font-thin-serif text-6xl leading-[1] sm:text-7xl">
            {template.name}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-jasmine/60">
            {template.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={`/creer/${template.slug}`}
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-[12px] uppercase tracking-[0.22em] text-white transition hover:bg-bronze"
            >
              <Wand2 className="h-4 w-4" />
              Personnaliser — {template.price} DT
            </Link>
            <Link
              href={`/demo/${template.slug}`}
              className="inline-flex items-center gap-3 rounded-full border border-gold/30 px-7 py-4 text-[12px] uppercase tracking-[0.22em] text-jasmine transition hover:border-gold hover:text-gold-deep"
            >
              <Play className="h-3.5 w-3.5" /> Démo plein écran
            </Link>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-gold/15 bg-gold/15 sm:grid-cols-2">
            {included.map((f) => (
              <div key={f} className="flex gap-3 bg-ivory p-5 text-sm text-text">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {f}
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-[22px] border border-gold/15 bg-ivory/70 p-8">
            <h2 className="font-display text-2xl text-jasmine">Palette du modèle</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {[
                { c: template.design.accent, l: "Accent" },
                { c: template.design.ink, l: "Texte" },
                { c: template.design.dark ? "#101014" : "#f7f4ee", l: "Fond" },
              ].map((p) => (
                <div key={p.l} className="flex items-center gap-3 rounded-full border border-gold/15 py-2 pl-2 pr-5">
                  <span
                    className="h-8 w-8 rounded-full border border-gold/30"
                    style={{ background: p.c }}
                  />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-jasmine/55">
                    {p.l}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-3 rounded-full border border-gold/15 px-5 py-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-jasmine/55">
                  Motif · {template.design.motif}
                </span>
              </div>
            </div>
          </div>

          <Link
            href={`/modeles/${next.slug}`}
            className="group mt-10 flex items-center justify-between rounded-[22px] border border-gold/15 p-6 transition hover:border-gold/40"
          >
            <span className="text-[10px] uppercase tracking-[0.26em] text-jasmine/40">
              Modèle suivant
            </span>
            <span className="flex items-center gap-3 font-display text-2xl text-jasmine">
              {next.name}
              <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-gold/15 bg-champagne/40 py-24">
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="font-thin-serif text-4xl sm:text-5xl">
              Dans le même{" "}
              <span className="font-script text-[1.15em] text-gold-gradient">univers</span>
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t, i) => (
                <TemplateCard key={t.slug} template={t} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
