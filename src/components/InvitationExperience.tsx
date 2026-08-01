"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Copy, Share2, Sparkles, Volume2, VolumeX } from "lucide-react";
import type { TemplateDemo, TemplateDesign } from "@/content/catalog";
import InvitationCanvas from "./InvitationCanvas";
import RsvpForm from "./RsvpForm";
import MapEmbed from "./MapEmbed";
import EnvelopeIntro from "./EnvelopeIntro";

export default function InvitationExperience({
  design,
  data,
  code,
  demo = false,
  templateName,
  mapUrl = "",
  mediaUrl,
  mediaType = "image",
  justCreated = false,
}: {
  design: TemplateDesign;
  data: TemplateDemo;
  code: string;
  demo?: boolean;
  templateName: string;
  mapUrl?: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  justCreated?: boolean;
}) {
  const [opened, setOpened] = useState(false);
  const [sound, setSound] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore */
    }
  };

  const share = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `Vous êtes invité(e) : ${data.titleTop} ${data.titleBottom} — ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="relative min-h-screen" style={{ background: design.bg }}>
      <AnimatePresence>
        {!opened && (
          <EnvelopeIntro design={design} data={data} onOpen={() => setOpened(true)} />
        )}
      </AnimatePresence>

      {/* Barre flottante */}
      <div className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-8">
        <Link
          href={demo ? `/modeles/${code}` : "/"}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-2.5 text-[10px] uppercase tracking-[0.22em]"
          style={{ color: design.dark ? "#fff" : "#3c2917" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {demo ? "Fiche modèle" : "DAAWA"}
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSound((s) => !s)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full glass"
            style={{ color: design.accent }}
            aria-label="Musique d'ambiance"
          >
            {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full glass"
            style={{ color: design.accent }}
            aria-label="Copier le lien"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[10px] uppercase tracking-[0.22em] text-white"
            style={{ background: design.accent }}
          >
            <Share2 className="h-3.5 w-3.5" /> Partager
          </button>
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed left-1/2 top-20 z-40 -translate-x-1/2 rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.24em] text-white"
            style={{ background: design.accent }}
          >
            Lien copié
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-[560px] px-4 pb-24 pt-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[26px] shadow-2xl"
          style={{ border: `1px solid ${design.accent}33` }}
        >
          {opened && (
            <InvitationCanvas
              design={design}
              data={data}
              animate
              detailed
              mediaUrl={mediaUrl}
              mediaType={mediaType}
            />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 space-y-6"
        >
          {/* Carte du lieu */}
          <MapEmbed
            venue={data.venue}
            address={data.address}
            city={data.city}
          />

          <RsvpForm code={code} design={design} demo={demo} cta={data.cta} />

          <div
            className="flex flex-col items-center gap-3 rounded-[20px] border px-6 py-7 text-center"
            style={{ borderColor: `${design.accent}22`, background: design.dark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.5)" }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: design.muted }}>
              Modèle « {templateName} » par DAAWA
            </p>
            <Link
              href="/modeles"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[10px] uppercase tracking-[0.24em] text-white"
              style={{ background: design.accent }}
            >
              <Sparkles className="h-3.5 w-3.5" /> Créer mon invitation
            </Link>
          </div>
        </motion.div>
      </div>

      {justCreated && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="fixed inset-x-3 bottom-3 z-40 flex flex-col items-center gap-3 rounded-[20px] border glass px-6 py-5 text-center sm:inset-x-auto sm:left-1/2 sm:w-[520px] sm:-translate-x-1/2 sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em]" style={{ color: design.accent }}>
              Invitation créée · code {code}
            </p>
            <p className="mt-1 text-sm" style={{ color: design.ink }}>
              Partagez ce lien à vos invités.
            </p>
          </div>
          <Link
            href={`/tableau-de-bord/${code}`}
            className="shrink-0 rounded-full px-5 py-3 text-[10px] uppercase tracking-[0.22em] text-white"
            style={{ background: design.accent }}
          >
            Suivre mes invités
          </Link>
        </motion.div>
      )}
    </div>
  );
}
