import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { invitations, rsvps } from "@/db/schema";
import { str } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const code = str(body.code, 14).toUpperCase();
  const guestName = str(body.guestName, 120);
  const guestPhone = str(body.guestPhone, 40);
  const message = str(body.message, 600);
  const attending = body.attending !== false;
  const seatsRaw = Number(body.seats ?? 1);
  const seats = Number.isFinite(seatsRaw) ? Math.min(Math.max(Math.trunc(seatsRaw), 1), 20) : 1;

  if (guestName.length < 2) {
    return NextResponse.json({ error: "Merci d'indiquer votre nom." }, { status: 400 });
  }

  const found = await db
    .select({ id: invitations.id })
    .from(invitations)
    .where(eq(invitations.code, code))
    .limit(1);

  if (!found[0]) {
    return NextResponse.json({ error: "Invitation introuvable." }, { status: 404 });
  }

  await db.insert(rsvps).values({
    invitationId: found[0].id,
    guestName,
    guestPhone,
    attending,
    seats: attending ? seats : 0,
    message,
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
