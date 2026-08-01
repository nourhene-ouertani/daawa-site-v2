import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="mt-8 font-arabic text-2xl text-gold/60">الصفحة غير موجودة</p>
      <h1 className="mt-4 font-thin-serif text-6xl leading-[1] sm:text-7xl">
        Page <span className="font-script text-[1.2em] text-gold-gradient">introuvable</span>
      </h1>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-jasmine/55">
        Cette invitation n&apos;existe pas ou a été retirée. Revenez à la collection pour
        composer la vôtre.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full border border-gold/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-jasmine transition hover:border-gold hover:text-gold-deep"
        >
          Accueil
        </Link>
        <Link
          href="/modeles"
          className="rounded-full bg-gold px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-bronze"
        >
          Voir les modèles
        </Link>
      </div>
    </div>
  );
}
