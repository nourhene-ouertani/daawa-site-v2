import { NextResponse } from "next/server";
import { db } from "@/db";
import { invitations } from "@/db/schema";
import { getTemplate } from "@/content/catalog";
import { capitalize, formatDateFr, formatTimeFr, isEmail, makeCode, str } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const templateSlug = str(body.templateSlug, 80);
  const template = getTemplate(templateSlug);
  if (!template) {
    return NextResponse.json({ error: "Modèle introuvable." }, { status: 400 });
  }

  const hostName = str(body.hostName, 120);
  const hostEmail = str(body.hostEmail, 160);
  const titleTop = str(body.titleTop, 60);
  const eventDate = str(body.eventDate, 40);

  if (hostName.length < 2) {
    return NextResponse.json({ error: "Merci d'indiquer votre nom." }, { status: 400 });
  }
  if (!isEmail(hostEmail)) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }
  if (titleTop.length < 1) {
    return NextResponse.json({ error: "Le titre principal est requis." }, { status: 400 });
  }
  if (!eventDate || Number.isNaN(new Date(eventDate).getTime())) {
    return NextResponse.json({ error: "Date de l'événement invalide." }, { status: 400 });
  }

  const iso = new Date(eventDate).toISOString();

  const payload = {
    code: makeCode(6),
    templateSlug,
    category: template.category,
    hostName,
    hostEmail,
    hostPhone: str(body.hostPhone, 40),
    eyebrow: str(body.eyebrow, 120) || template.demo.eyebrow,
    titleTop,
    amp: str(body.amp, 24),
    titleBottom: str(body.titleBottom, 60),
    arabic: str(body.arabic, 160),
    eventDate: iso,
    dateText: str(body.dateText, 80) || capitalize(formatDateFr(iso)),
    timeText: str(body.timeText, 40) || formatTimeFr(iso),
    venue: str(body.venue, 140),
    address: str(body.address, 200),
    city: str(body.city, 80),
    mapUrl: str(body.mapUrl, 400),
    message: str(body.message, 900),
    note: str(body.note, 200),
    cta: str(body.cta, 60) || template.demo.cta,
    plan: str(body.plan, 40) || "essentiel",
  };

  try {
    let inserted = await db.insert(invitations).values(payload).returning();
    if (!inserted[0]) {
      inserted = await db
        .insert(invitations)
        .values({ ...payload, code: makeCode(7) })
        .returning();
    }
    const row = inserted[0];
    return NextResponse.json({ code: row.code, id: row.id }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue";
    if (message.includes("duplicate key")) {
      const retry = await db
        .insert(invitations)
        .values({ ...payload, code: makeCode(8) })
        .returning();
      return NextResponse.json({ code: retry[0].code, id: retry[0].id }, { status: 201 });
    }
    return NextResponse.json(
      { error: "Impossible d'enregistrer l'invitation.", detail: message },
      { status: 500 },
    );
  }
}
