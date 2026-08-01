import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { templateStats } from "@/db/schema";
import { getTemplate } from "@/content/catalog";
import { str } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const slug = str(body.slug, 80);
  if (!getTemplate(slug)) {
    return NextResponse.json({ error: "Modèle introuvable." }, { status: 404 });
  }

  const rows = await db
    .insert(templateStats)
    .values({ slug, likes: 1 })
    .onConflictDoUpdate({
      target: templateStats.slug,
      set: { likes: sql`${templateStats.likes} + 1`, updatedAt: new Date() },
    })
    .returning();

  return NextResponse.json({ likes: rows[0]?.likes ?? 1 });
}
