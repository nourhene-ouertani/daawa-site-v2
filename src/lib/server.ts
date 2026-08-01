import { sql } from "drizzle-orm";
import { db } from "@/db";
import { templateStats } from "@/db/schema";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeCode(length = 6): string {
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return out;
}

export function str(value: unknown, max = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

/** Incrémente le compteur de vues d'un modèle (best-effort). */
export async function bumpView(slug: string): Promise<void> {
  try {
    await db
      .insert(templateStats)
      .values({ slug, views: 1 })
      .onConflictDoUpdate({
        target: templateStats.slug,
        set: { views: sql`${templateStats.views} + 1`, updatedAt: new Date() },
      });
  } catch {
    /* la vitrine ne doit jamais tomber à cause d'un compteur */
  }
}

export async function getStats(slug: string): Promise<{ views: number; likes: number }> {
  try {
    const rows = await db
      .select()
      .from(templateStats)
      .where(sql`${templateStats.slug} = ${slug}`)
      .limit(1);
    if (rows[0]) return { views: rows[0].views, likes: rows[0].likes };
  } catch {
    /* ignore */
  }
  return { views: 0, likes: 0 };
}

export function formatDateFr(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Tunis",
  }).format(d);
}

export function formatTimeFr(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Tunis",
  })
    .format(d)
    .replace(":", "h");
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
