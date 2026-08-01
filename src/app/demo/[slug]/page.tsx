import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InvitationExperience from "@/components/InvitationExperience";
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
  if (!t) return { title: "Démo introuvable" };
  return {
    title: `Démo live — ${t.name}`,
    description: `Découvrez la démo animée du modèle ${t.name} (${t.style}) de DAAWA.`,
  };
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();

  return (
    <InvitationExperience
      design={template.design}
      data={template.demo}
      code={template.slug}
      templateName={template.name}
      demo
      mediaUrl={template.mediaUrl}
      mediaType={template.mediaType}
      mapUrl={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${template.demo.venue} ${template.demo.city}`,
      )}`}
    />
  );
}
