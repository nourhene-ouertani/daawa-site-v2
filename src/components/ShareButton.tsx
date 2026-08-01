"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Link2, MessageCircle } from "lucide-react";

export default function ShareButton({
  title,
  path,
}: {
  /** Texte affiché avant le lien, ex: "Découvre ce modèle" */
  title: string;
  /** Chemin relatif, ex: /modeles/carthage-or */
  path: string;
}) {
  const [copied, setCopied] = useState(false);

  const url = typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
  const message = `${title} ${url}`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* silencieux */
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <motion.a
        whileTap={{ scale: 0.94 }}
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-[#128C4A] transition hover:bg-[#25D366]/20"
        aria-label="Partager sur WhatsApp"
      >
        <MessageCircle className="h-4 w-4" />
        Partager sur WhatsApp
      </motion.a>

      <motion.button
        whileTap={{ scale: 0.94 }}
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-2 rounded-full border border-gold/25 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-jasmine/70 transition hover:border-gold/50 hover:text-gold-deep"
        aria-label="Copier le lien"
      >
        {copied ? <Check className="h-4 w-4 text-gold-deep" /> : <Link2 className="h-4 w-4" />}
        {copied ? "Lien copié" : "Copier le lien"}
      </motion.button>
    </div>
  );
}
