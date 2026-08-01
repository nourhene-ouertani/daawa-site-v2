import { NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { isEmail, str } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 160);

  if (name.length < 2) {
    return NextResponse.json({ error: "Merci d'indiquer votre nom." }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }

  await db.insert(leads).values({
    name,
    email,
    phone: str(body.phone, 40),
    eventType: str(body.eventType, 60) || "mariage",
    eventDate: str(body.eventDate, 40),
    guests: str(body.guests, 40),
    budget: str(body.budget, 40),
    message: str(body.message, 1500),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
