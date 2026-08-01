import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { ArrowLeft, CalendarDays, Check, MapPin, Users, X } from "lucide-react";
import { db } from "@/db";
import { invitations, rsvps } from "@/db/schema";
import { getTemplate } from "@/content/catalog";
import ShareButton from "@/components/ShareButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Tableau de bord des invités" };

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const upper = code.toUpperCase();

  const rows = await db
    .select()
    .from(invitations)
    .where(eq(invitations.code, upper))
    .limit(1);
  const inv = rows[0];

  if (!inv) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-5 pt-32 text-center">
        <p className="font-arabic text-3xl text-gold/60">لم نجد الدعوة</p>
        <h1 className="mt-6 font-thin-serif text-5xl">Aucune invitation « {upper} »</h1>
        <p className="mt-4 max-w-md text-sm text-jasmine/55">
          Vérifiez le code figurant dans votre lien, ou créez votre première invitation.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/tableau-de-bord"
            className="rounded-full border border-gold/30 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-jasmine"
          >
            Réessayer
          </Link>
          <Link
            href="/modeles"
            className="rounded-full bg-gold px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ink"
          >
            Créer une invitation
          </Link>
        </div>
      </div>
    );
  }

  const guests = await db
    .select()
    .from(rsvps)
    .where(eq(rsvps.invitationId, inv.id))
    .orderBy(desc(rsvps.createdAt));

  const yes = guests.filter((g) => g.attending);
  const no = guests.filter((g) => !g.attending);
  const seats = yes.reduce((acc, g) => acc + g.seats, 0);
  const template = getTemplate(inv.templateSlug);

  const cards = [
    { l: "Réponses reçues", v: guests.length, icon: Users },
    { l: "Confirmations", v: yes.length, icon: Check },
    { l: "Places réservées", v: seats, icon: CalendarDays },
    { l: "Excusés", v: no.length, icon: X },
  ];

  return (
    <div className="pt-32">
      <section className="mx-auto max-w-6xl px-5 py-10">
        <Link
          href="/tableau-de-bord"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-jasmine/45 transition hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Changer de code
        </Link>

        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-gold/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              Code {inv.code} · modèle {template?.name ?? inv.templateSlug}
            </p>
            <h1 className="mt-4 font-thin-serif text-5xl leading-[1.05] sm:text-6xl">
              {inv.titleTop} <span className="text-gold-deep">{inv.amp}</span> {inv.titleBottom}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-jasmine/55">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-gold/70" /> {inv.dateText} · {inv.timeText}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold/70" /> {inv.venue} — {inv.city}
              </span>
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link
              href={`/invitation/${inv.code}`}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-gold px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-bronze"
            >
              Voir l&apos;invitation
            </Link>
            <ShareButton
              title={`Vous êtes invité·e ! ${inv.titleTop} ${inv.amp} ${inv.titleBottom} —`}
              path={`/invitation/${inv.code}`}
            />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.l} className="rounded-[22px] border border-gold/15 bg-ivory/70 p-7">
              <c.icon className="h-5 w-5 text-gold/70" />
              <p className="mt-5 font-thin-serif text-5xl text-gold-gradient">{c.v}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-jasmine/45">{c.l}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="font-display text-3xl">Liste des réponses</h2>

          {guests.length === 0 ? (
            <div className="mt-8 rounded-[22px] border border-dashed border-gold/25 p-14 text-center">
              <p className="font-display text-2xl italic text-jasmine/50">
                Aucune réponse pour le moment.
              </p>
              <p className="mt-3 text-sm text-jasmine/40">
                Partagez le lien daawa.tn/invitation/{inv.code} sur WhatsApp : les réponses
                apparaîtront ici automatiquement.
              </p>
            </div>
          ) : (
            <div className="mt-8 overflow-hidden rounded-[22px] border border-gold/15">
              <table className="w-full text-left text-sm">
                <thead className="bg-champagne/60 text-[10px] uppercase tracking-[0.22em] text-jasmine/45">
                  <tr>
                    <th className="px-6 py-4">Invité</th>
                    <th className="px-6 py-4">Téléphone</th>
                    <th className="px-6 py-4">Réponse</th>
                    <th className="px-6 py-4">Places</th>
                    <th className="px-6 py-4">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/15">
                  {guests.map((g) => (
                    <tr key={g.id} className="transition hover:bg-ivory/80">
                      <td className="px-6 py-4 text-jasmine">{g.guestName}</td>
                      <td className="px-6 py-4 text-jasmine/55">{g.guestPhone || "—"}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] ${
                            g.attending
                              ? "bg-gold/15 text-gold-deep"
                              : "bg-gold/15 text-jasmine/45"
                          }`}
                        >
                          {g.attending ? "Présent" : "Excusé"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-jasmine/70">{g.seats}</td>
                      <td className="max-w-xs px-6 py-4 text-jasmine/50">{g.message || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
