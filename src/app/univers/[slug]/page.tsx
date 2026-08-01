import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import TemplateCard from "@/components/TemplateCard";
import { categories, getCategory, templatesByCategory } from "@/content/catalog";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return { title: "Univers introuvable" };
  return { title: `Invitations ${c.name}`, description: c.description };
}

export default async function UniversDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const list = templatesByCategory(slug);
  const others = categories.filter((c) => c.slug !== slug);

  return (
    <div className="pt-24">
      <section className="relative h-[62vh] min-h-[420px] overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ivory/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/20 to-ivory/55" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16">
          <Link
            href="/univers"
            className="mb-6 inline-flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-jasmine/50 transition hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Tous les univers
          </Link>
          <p className="font-arabic text-2xl" style={{ color: category.accent }}>
            {category.nameAr}
          </p>
          <h1 className="mt-3 font-thin-serif text-6xl leading-[1] sm:text-7xl">
            {category.name}
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-jasmine/65">
            {category.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex items-end justify-between border-b border-gold/15 pb-6">
          <h2 className="font-thin-serif text-4xl">
            {list.length} modèles{" "}
            <span className="font-script text-[1.15em] text-gold-gradient">signature</span>
          </h2>
          <Link
            href="/modeles"
            className="text-[11px] uppercase tracking-[0.24em] text-jasmine/50 transition hover:text-gold"
          >
            Voir toute la collection
          </Link>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <TemplateCard key={t.slug} template={t} index={i} />
          ))}
        </div>
      </section>

      <section className="border-t border-gold/15 bg-champagne/40 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Explorer aussi</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/univers/${c.slug}`}
                className="rounded-full border border-gold/20 px-6 py-3 text-sm text-jasmine/65 transition hover:border-gold/50 hover:text-gold-deep"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
