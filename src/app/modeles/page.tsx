import type { Metadata } from "next";
import TemplateGallery from "@/components/TemplateGallery";
import { categories, templates } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Les modèles d'invitation",
  description:
    "Découvrez les modèles d'invitation digitale DAAWA : mariage, henné, bride to be, baby shower, événements pro, soirées et cartes d'amour.",
};

export default async function ModelesPage({
  searchParams,
}: {
  searchParams: Promise<{ univers?: string }>;
}) {
  const { univers } = await searchParams;
  const initial = univers && categories.some((c) => c.slug === univers) ? univers : "all";

  return (
    <div className="pt-32">
      <section className="relative overflow-hidden border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(201,162,39,0.16),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 text-center">
          <p className="text-[10px] uppercase tracking-[0.36em] text-gold">Collection 2026</p>
          <h1 className="mt-6 font-thin-serif text-6xl leading-[1] sm:text-7xl">
            La <span className="font-script text-[1.2em] text-gold-gradient">collection</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-jasmine/60">
            Trente-cinq modèles dessinés à Tunis, animés à la main, prêts à porter vos
            prénoms. Survolez une carte pour lancer sa démo live.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <TemplateGallery
          templates={templates}
          categories={categories}
          initialCategory={initial}
        />
      </section>
    </div>
  );
}
