import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { KeyRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Suivi des invités",
  description:
    "Entrez le code de votre invitation DAAWA pour suivre les confirmations de vos invités en temps réel.",
};

async function open(formData: FormData) {
  "use server";
  const raw = String(formData.get("code") ?? "").trim().toUpperCase();
  const code = raw.replace(/[^A-Z0-9]/g, "").slice(0, 14);
  if (code.length >= 4) redirect(`/tableau-de-bord/${code}`);
  redirect("/tableau-de-bord?erreur=1");
}

export default async function DashboardEntry({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>;
}) {
  const { erreur } = await searchParams;

  return (
    <div className="pt-32">
      <section className="relative border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(201,162,39,0.14),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl px-5 py-24 text-center">
          <p className="text-[10px] uppercase tracking-[0.36em] text-gold">Espace organisateur</p>
          <h1 className="mt-6 font-thin-serif text-5xl leading-[1.05] sm:text-6xl">
            Qui vient <span className="font-script text-[1.2em] text-gold-gradient">au juste ?</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-jasmine/60">
            Saisissez le code de votre invitation (les 6 caractères de votre lien
            daawa.tn/invitation/<span className="text-gold-deep">XXXXXX</span>) pour voir les
            réponses en temps réel.
          </p>

          <form action={open} className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-full border border-gold/25 px-5 py-3.5">
              <KeyRound className="h-4 w-4 text-gold/70" />
              <input
                name="code"
                placeholder="Ex : ZF7K2M"
                maxLength={14}
                className="w-full bg-transparent text-sm uppercase tracking-[0.2em] text-jasmine outline-none placeholder:tracking-normal placeholder:text-jasmine/30"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-gold px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-bronze"
            >
              Ouvrir
            </button>
          </form>

          {erreur && (
            <p className="mt-4 text-sm text-red-400">Code invalide, réessayez.</p>
          )}

          <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-jasmine/35">
            Pas encore de code ?{" "}
            <Link href="/tableau-de-bord/ZF7K2M" className="text-gold-deep underline-offset-4 hover:underline">
              Explorer un tableau de bord de démonstration
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
