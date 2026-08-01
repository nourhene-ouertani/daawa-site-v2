"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

/* Salon de mariage : détails dorés, bougies, fleurs — chaud et élégant */
const HERO_VIDEO =
  "https://videos.pexels.com/video-files/15921995/15921995-hd_1920_1080_25fps.mp4";
const HERO_POSTER =
  "https://images.pexels.com/videos/15921995/4k-decorations-event-high-quality-15921995.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600";

const line = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const word = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span variants={word} className="inline-block">
            {w}
            {"\u00A0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ivory">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={HERO_POSTER}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      {/* Voile minimal : la vidéo reste bien visible */}
      <div className="absolute inset-0 bg-ivory/22" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ivory via-ivory/55 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ivory/70 to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pb-24 pt-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-on-media mb-7 text-[11px] font-semibold uppercase tracking-[0.42em] text-bronze"
        >
          Invitations digitales animées
        </motion.p>

        <motion.h1 variants={line} initial="hidden" animate="show" className="text-on-media">
          <Words
            text="Vos moments"
            className="block font-thin-serif text-5xl leading-[0.95] text-text-dark sm:text-7xl lg:text-8xl"
          />
          <Words
            text="précieux"
            className="mt-1 block font-script text-6xl leading-[0.9] text-gold-gradient sm:text-8xl lg:text-9xl"
          />
          <Words
            text="méritent une invitation"
            className="mt-4 block font-thin-serif text-4xl leading-[0.95] text-bronze sm:text-6xl lg:text-7xl"
          />
          <Words
            text="d'exception"
            className="mt-1 block font-script text-5xl leading-[0.9] text-caramel sm:text-7xl lg:text-8xl"
          />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="text-on-media mx-auto mt-9 max-w-2xl text-base font-medium leading-relaxed text-text sm:text-lg"
        >
          Une carte animée avec vos photos, vos vidéos, votre programme complet, votre
          plan d&apos;accès et votre formulaire RSVP. Prête à partager en un lien.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05 }}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/modeles"
            className="group inline-flex items-center gap-3 rounded-full bg-gold-deep px-8 py-4 text-sm uppercase tracking-[0.2em] text-white shadow-xl shadow-bronze/25 transition hover:bg-bronze"
          >
            Découvrir les modèles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/demo/plage-doree"
            className="group inline-flex items-center gap-3 rounded-full border-2 border-gold-deep/50 bg-ivory/70 px-8 py-4 text-sm uppercase tracking-[0.2em] text-bronze backdrop-blur-sm transition hover:border-gold-deep hover:bg-ivory"
          >
            <Play className="h-4 w-4" />
            Voir une démo
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="text-on-media mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {[
            { v: "1 240+", l: "événements" },
            { v: "7", l: "univers" },
            { v: "24h", l: "livraison" },
            { v: "4.9/5", l: "clients" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <p className="font-display text-4xl text-gold-deep sm:text-5xl">{s.v}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-text-light">
                {s.l}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
