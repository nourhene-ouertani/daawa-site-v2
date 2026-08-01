"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import type { Template } from "@/content/catalog";
import InvitationCanvas from "./InvitationCanvas";

export default function TemplateCard({
  template,
  index = 0,
}: {
  template: Template;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      {/* Aperçu, sans encadré : la carte parle d'elle-même */}
      <div className="relative overflow-hidden rounded-[22px] shadow-[0_28px_70px_-45px_rgba(60,41,23,0.55)] transition duration-500 group-hover:shadow-[0_36px_90px_-45px_rgba(60,41,23,0.7)]">
        <div className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]">
          <InvitationCanvas
            design={template.design}
            data={template.demo}
            preview
            showCountdown={false}
            mediaUrl={template.mediaUrl}
            mediaType={template.mediaType}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ivory/95 via-ivory/15 to-transparent opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="pointer-events-auto mb-6 flex gap-2">
            <Link
              href={`/demo/${template.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-gold-deep px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-bronze"
            >
              <Play className="h-3 w-3" /> Démo
            </Link>
            <Link
              href={`/modeles/${template.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold-deep/40 bg-ivory/90 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-bronze backdrop-blur transition hover:bg-ivory"
            >
              Détails <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {template.popular && (
          <span className="absolute left-4 top-4 rounded-full bg-gold-deep px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-white">
            Coup de cœur
          </span>
        )}
      </div>

      {/* Légende posée directement, sans box */}
      <div className="flex items-end justify-between gap-4 px-1 pt-4">
        <div>
          <Link
            href={`/modeles/${template.slug}`}
            className="font-display text-2xl text-text-dark transition hover:text-gold-deep"
          >
            {template.name}
          </Link>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-text-light">
            {template.style}
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-xl text-gold-deep">{template.price} DT</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted">
            tout compris
          </p>
        </div>
      </div>
    </motion.article>
  );
}
