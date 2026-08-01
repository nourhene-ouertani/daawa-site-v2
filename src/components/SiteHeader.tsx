"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import Logo from "./Logo";

const nav = [
  { href: "/modeles", label: "Modèles" },
  { href: "/univers", label: "Univers" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/tableau-de-bord", label: "Mes invités" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const hideChrome = pathname?.startsWith("/demo/") || pathname?.startsWith("/invitation/");
  if (hideChrome) return null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-gold/10 bg-gold/150 py-2 backdrop-blur-xl shadow-sm"
          : "border-b border-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <Logo compact={scrolled} />

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-[13px] uppercase tracking-[0.2em] text-text transition hover:text-gold-deep"
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-gold-deep transition-all duration-500 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/modeles"
            className="hidden items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-[12px] uppercase tracking-[0.2em] text-gold-deep transition hover:bg-gold-deep hover:text-white sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Créer ma carte
          </Link>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold-deep lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold/10 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-gold/5 py-3 font-display text-2xl text-text-dark"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/modeles"
                className="mt-4 rounded-full bg-gold-deep px-5 py-3 text-center text-[12px] uppercase tracking-[0.24em] text-white"
              >
                Créer ma carte
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
