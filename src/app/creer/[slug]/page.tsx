import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CreateForm from "@/components/CreateForm";
import { getTemplate, templates } from "@/content/catalog";

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  return {
    title: t ? `Personnaliser « ${t.name} »` : "Personnaliser",
    description: "Composez votre invitation digitale en trois étapes.",
  };
}

export default async function CreerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();

  return (
    <div className="pt-32">
      <section className="mx-auto max-w-7xl px-5 py-10">
        <Link
          href={`/modeles/${template.slug}`}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-jasmine/45 transition hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Fiche du modèle
        </Link>
        <h1 className="mt-8 font-thin-serif text-5xl leading-[1.02] sm:text-6xl">
          Personnalisez votre{" "}
          <span className="font-script text-[1.2em] text-gold-gradient">invitation</span>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-jasmine/55">
          Écrivez, l&apos;aperçu se met à jour instantanément. Rien n&apos;est définitif :
          notre équipe relit et affine votre carte avant publication.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28">
        <CreateForm template={template} />
      </section>
    </div>
  );
}
