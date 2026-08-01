import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { invitations } from "@/db/schema";
import InvitationExperience from "@/components/InvitationExperience";
import { getTemplate } from "@/content/catalog";
import type { TemplateDemo } from "@/content/catalog";

export const dynamic = "force-dynamic";

async function load(code: string) {
  const rows = await db
    .select()
    .from(invitations)
    .where(eq(invitations.code, code.toUpperCase()))
    .limit(1);
  return rows[0] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const row = await load(code).catch(() => null);
  if (!row) return { title: "Invitation introuvable" };
  return {
    title: `${row.titleTop} ${row.amp} ${row.titleBottom}`.trim(),
    description: row.message || "Vous êtes invité(e).",
  };
}

export default async function InvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ nouveau?: string }>;
}) {
  const { code } = await params;
  const { nouveau } = await searchParams;
  const row = await load(code).catch(() => null);
  if (!row) notFound();

  const template = getTemplate(row.templateSlug) ?? getTemplate("carthage-or");
  if (!template) notFound();

  const data: TemplateDemo = {
    ...template.demo,
    eyebrow: row.eyebrow || template.demo.eyebrow,
    titleTop: row.titleTop,
    amp: row.amp,
    titleBottom: row.titleBottom,
    arabic: row.arabic,
    dateISO: row.eventDate,
    dateText: row.dateText,
    timeText: row.timeText,
    venue: row.venue,
    address: row.address,
    city: row.city,
    message: row.message,
    note: row.note,
    cta: row.cta,
  };

  const mapUrl =
    row.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${row.venue} ${row.city}`,
    )}`;

  return (
    <InvitationExperience
      design={template.design}
      data={data}
      code={row.code}
      templateName={template.name}
      mapUrl={mapUrl}
      mediaUrl={template.mediaUrl}
      mediaType={template.mediaType}
      justCreated={nouveau === "1"}
    />
  );
}
