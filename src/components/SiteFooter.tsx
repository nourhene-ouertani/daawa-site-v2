import Link from "next/link";
import { LogoMark } from "./Logo";
import { categories } from "@/content/catalog";
import { Phone, Mail, MapPin, Send, Camera } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-sea/10 bg-sand/30">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px hairline"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <span className="font-thin-serif text-2xl tracking-[0.3em] text-sea-gradient">
              DAAWA
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-light">
            Studio tunisien d&apos;invitations digitales animées. Nous transformons vos
            événements en expériences que l&apos;on garde dans son téléphone.
          </p>
          <p className="mt-5 font-arabic text-lg text-sea/70">دعوة · صنع في تونس</p>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-sea/80">Univers</h4>
          <ul className="mt-5 space-y-3 text-sm text-text">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/univers/${c.slug}`} className="transition hover:text-sea">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-sea/80">Studio</h4>
          <ul className="mt-5 space-y-3 text-sm text-text">
            <li><Link href="/modeles" className="hover:text-sea">Tous les modèles</Link></li>
            <li><Link href="/tarifs" className="hover:text-sea">Tarifs</Link></li>
            <li><Link href="/tableau-de-bord" className="hover:text-sea">Suivi des invités</Link></li>
            <li><Link href="/contact" className="hover:text-sea">Devis sur mesure</Link></li>
            <li><Link href="/modeles/carthage-or" className="hover:text-sea">Démo mariage</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.3em] text-sea/80">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-text">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-sea/70" /> +216 27 480 120
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-sea/70" /> bonjour@daawa.tn
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-sea/70" />
              <span>12 rue du Lac Turkana,<br />Les Berges du Lac 2, Tunis</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sea/20 text-sea/70 transition hover:border-sea hover:text-sea">
              <Camera className="h-4 w-4" />
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sea/20 text-sea/70 transition hover:border-sea hover:text-sea">
              <Send className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-sea/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-[11px] uppercase tracking-[0.22em] text-text-light md:flex-row">
          <span>© {new Date().getFullYear()} DAAWA Studio — Tunis</span>
          <span>Conçu avec ♡ entre Carthage et Sidi Bou Saïd</span>
        </div>
      </div>
    </footer>
  );
}
