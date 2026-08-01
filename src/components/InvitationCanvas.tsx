"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import type { TemplateDemo, TemplateDesign } from "@/content/catalog";
import MotifLayer from "./Motifs";
import Countdown from "./Countdown";

const fontClass: Record<TemplateDesign["heading"], string> = {
  display: "font-display",
  "serif-alt": "font-serif-alt",
  thin: "font-thin-serif",
  script: "font-script",
};

function Particles({ motif, accent }: { motif: string; accent: string }) {
  const seeds = [4, 13, 22, 31, 40, 49, 58, 67, 76, 85, 92, 12];
  const shape =
    motif === "heart"
      ? "♥"
      : motif === "moon" || motif === "luxe"
        ? "✦"
        : motif === "floral" || motif === "botanical"
          ? "❀"
          : "◆";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {seeds.map((s, i) => (
        <span
          key={s}
          className="absolute select-none"
          style={{
            left: `${s}%`,
            top: "-8%",
            color: accent,
            opacity: 0.34,
            fontSize: `${1.4 + (i % 4) * 0.6}cqw`,
            animation: `fall ${11 + (i % 5) * 3}s linear ${i * 1.4}s infinite`,
          }}
        >
          {shape}
        </span>
      ))}
    </div>
  );
}

function Ornament({ color, width = "50%" }: { color: string; width?: string }) {
  return (
    <svg viewBox="0 0 240 16" style={{ width, height: "auto" }} aria-hidden="true">
      <line x1="0" y1="8" x2="98" y2="8" stroke={color} strokeWidth="0.8" opacity="0.7" />
      <line x1="142" y1="8" x2="240" y2="8" stroke={color} strokeWidth="0.8" opacity="0.7" />
      <path d="M120 1 L127 8 L120 15 L113 8 Z" fill="none" stroke={color} strokeWidth="1" />
      <circle cx="120" cy="8" r="1.6" fill={color} />
      <circle cx="104" cy="8" r="1.2" fill={color} opacity="0.8" />
      <circle cx="136" cy="8" r="1.2" fill={color} opacity="0.8" />
    </svg>
  );
}

export type CanvasProps = {
  design: TemplateDesign;
  data: TemplateDemo;
  preview?: boolean;
  animate?: boolean;
  showCountdown?: boolean;
  /** Affiche toutes les sections détaillées (programme, infos, contacts…) */
  detailed?: boolean;
  footer?: ReactNode;
  className?: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
};

export default function InvitationCanvas({
  design,
  data,
  preview = false,
  animate = false,
  showCountdown = true,
  detailed = false,
  footer,
  className = "",
  mediaUrl,
  mediaType = "image",
}: CanvasProps) {
  const id = `${design.motif}-${design.accent.replace(/[^a-z0-9]/gi, "")}`;
  const H = fontClass[design.heading];
  const isScript = design.heading === "script";

  /* Encadré uniquement quand c'est nécessaire :
     texte posé sur une photo/vidéo, dans la vue complète (jamais dans les aperçus). */
  const needsPlate = Boolean(mediaUrl) && !preview;

  const plate: CSSProperties = needsPlate
    ? {
        borderRadius: "3cqw",
        border: `1px solid ${design.accentSoft}`,
        background: design.dark ? "rgba(0,0,0,0.34)" : "rgba(255,253,248,0.78)",
        backdropFilter: "blur(8px)",
        padding: "3.4cqw 4cqw",
      }
    : {};

  /* Ombre douce quand le texte est sur un média sans encadré (aperçus) */
  const mediaShadow: CSSProperties =
    mediaUrl && preview
      ? {
          textShadow: design.dark
            ? "0 2px 14px rgba(0,0,0,0.75)"
            : "0 1px 10px rgba(255,253,248,0.95), 0 2px 22px rgba(255,253,248,0.8)",
        }
      : {};

  const item = (child: ReactNode, i: number, key: string) =>
    animate ? (
      <motion.div
        key={key}
        initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.85,
          delay: Math.min(0.12 + i * 0.07, 0.9),
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex w-full justify-center"
      >
        {child}
      </motion.div>
    ) : (
      <div key={key} className="flex w-full justify-center">
        {child}
      </div>
    );

  const rows: { key: string; node: ReactNode }[] = [];
  const label = (text: string, mt = "0cqw") => (
    <p
      className="uppercase"
      style={{
        fontSize: "2cqw",
        letterSpacing: "0.32em",
        color: design.accent,
        marginTop: mt,
        ...mediaShadow,
      }}
    >
      {text}
    </p>
  );

  /* ── Sur-titre ─────────────────────────────────────── */
  rows.push({
    key: "eyebrow",
    node: (
      <p
        className="text-center uppercase"
        style={{
          fontSize: "2.2cqw",
          letterSpacing: "0.36em",
          color: design.accent,
          ...mediaShadow,
        }}
      >
        {data.eyebrow}
      </p>
    ),
  });

  /* ── Arabe ─────────────────────────────────────────── */
  if (data.arabic) {
    rows.push({
      key: "arabic",
      node: (
        <p
          className="font-arabic text-center"
          dir="rtl"
          style={{
            fontSize: "3.8cqw",
            color: design.muted,
            marginTop: "2.4cqw",
            ...mediaShadow,
          }}
        >
          {data.arabic}
        </p>
      ),
    });
  }

  /* ── Hôtes ─────────────────────────────────────────── */
  if (detailed && data.hosts) {
    rows.push({
      key: "hosts",
      node: (
        <p
          className="max-w-[86%] text-center"
          style={{
            fontSize: "2.5cqw",
            lineHeight: 1.6,
            color: design.muted,
            marginTop: "2.6cqw",
            ...mediaShadow,
          }}
        >
          {data.hosts}
        </p>
      ),
    });
  }

  /* ── Prénoms ───────────────────────────────────────── */
  rows.push({
    key: "names",
    node: (
      <div style={{ marginTop: "4cqw", ...mediaShadow }} className="text-center">
        <h2
          className={H}
          style={{
            fontSize: isScript ? "14cqw" : "11.5cqw",
            lineHeight: 0.98,
            color: design.ink,
            letterSpacing: isScript ? "0" : "0.02em",
          }}
        >
          {data.titleTop}
        </h2>
        {data.amp && (
          <div
            className="font-display italic"
            style={{ fontSize: "5cqw", color: design.accent, margin: "1.2cqw 0" }}
          >
            {data.amp}
          </div>
        )}
        {data.titleBottom && (
          <h2
            className={H}
            style={{
              fontSize: isScript ? "14cqw" : "11.5cqw",
              lineHeight: 0.98,
              color: design.ink,
              letterSpacing: isScript ? "0" : "0.02em",
            }}
          >
            {data.titleBottom}
          </h2>
        )}
      </div>
    ),
  });

  rows.push({
    key: "orn1",
    node: (
      <div className="flex justify-center" style={{ margin: "5cqw 0" }}>
        <Ornament color={design.accent} />
      </div>
    ),
  });

  /* ── Intro ─────────────────────────────────────────── */
  if (detailed && data.intro) {
    rows.push({
      key: "intro",
      node: (
        <p
          className="max-w-[88%] text-center"
          style={{
            fontSize: "2.9cqw",
            lineHeight: 1.75,
            color: design.muted,
            ...mediaShadow,
          }}
        >
          {data.intro}
        </p>
      ),
    });
  }

  /* ── Date & heure ──────────────────────────────────── */
  rows.push({
    key: "date",
    node: (
      <div
        className="flex items-stretch justify-center"
        style={{
          gap: "4cqw",
          color: design.ink,
          marginTop: detailed && data.intro ? "5cqw" : "0",
          ...plate,
          ...mediaShadow,
        }}
      >
        <div className="flex flex-col items-center justify-center">
          <span
            className="uppercase"
            style={{ fontSize: "2cqw", letterSpacing: "0.3em", color: design.muted }}
          >
            Date
          </span>
          <span className={H} style={{ fontSize: "4.2cqw", marginTop: "0.8cqw" }}>
            {data.dateText}
          </span>
        </div>
        <div style={{ width: 1, background: design.accentSoft }} />
        <div className="flex flex-col items-center justify-center">
          <span
            className="uppercase"
            style={{ fontSize: "2cqw", letterSpacing: "0.3em", color: design.muted }}
          >
            Heure
          </span>
          <span className={H} style={{ fontSize: "4.2cqw", marginTop: "0.8cqw" }}>
            {data.timeText}
          </span>
        </div>
      </div>
    ),
  });

  /* ── Compte à rebours ──────────────────────────────── */
  if (showCountdown) {
    rows.push({
      key: "cd",
      node: (
        <div style={{ marginTop: "5cqw", width: "100%" }}>
          <Countdown dateISO={data.dateISO} accent={design.accent} ink={design.ink} />
        </div>
      ),
    });
  }

  /* ── Lieu ──────────────────────────────────────────── */
  rows.push({
    key: "venue",
    node: (
      <div
        className="max-w-[90%] text-center"
        style={{ marginTop: "5.5cqw", ...plate, ...mediaShadow }}
      >
        <p
          className="uppercase"
          style={{ fontSize: "2cqw", letterSpacing: "0.3em", color: design.accent }}
        >
          Lieu
        </p>
        <p className={H} style={{ fontSize: "5cqw", color: design.ink, marginTop: "1.2cqw" }}>
          {data.venue}
        </p>
        <p style={{ fontSize: "2.6cqw", color: design.muted, marginTop: "0.8cqw" }}>
          {data.address}
          {data.city ? ` · ${data.city}` : ""}
        </p>
      </div>
    ),
  });

  /* ── Message ───────────────────────────────────────── */
  if (data.message) {
    rows.push({
      key: "msg",
      node: (
        <p
          className="max-w-[88%] text-center font-display italic"
          style={{
            fontSize: "3.2cqw",
            lineHeight: 1.7,
            color: design.muted,
            marginTop: "5.5cqw",
            ...plate,
            ...mediaShadow,
          }}
        >
          « {data.message} »
        </p>
      ),
    });
  }

  /* ── Programme ─────────────────────────────────────── */
  if (detailed && data.program?.length) {
    rows.push({
      key: "program",
      node: (
        <div className="w-full" style={{ marginTop: "7cqw" }}>
          {label("Déroulé de la journée")}
          <div
            className="mx-auto flex flex-col"
            style={{ marginTop: "3.4cqw", gap: "2.6cqw", maxWidth: "94%" }}
          >
            {data.program.map((p) => (
              <div
                key={`${p.time}-${p.label}`}
                className="flex items-start text-left"
                style={{ gap: "3cqw", ...mediaShadow }}
              >
                <span
                  className={H}
                  style={{
                    fontSize: "3.4cqw",
                    color: design.accent,
                    minWidth: "13cqw",
                    textAlign: "right",
                  }}
                >
                  {p.time}
                </span>
                <span
                  style={{
                    width: "1px",
                    alignSelf: "stretch",
                    background: design.accentSoft,
                  }}
                />
                <span className="flex-1">
                  <span
                    className="block"
                    style={{ fontSize: "3cqw", color: design.ink, lineHeight: 1.35 }}
                  >
                    {p.label}
                  </span>
                  {p.detail && (
                    <span
                      className="block"
                      style={{
                        fontSize: "2.4cqw",
                        color: design.muted,
                        marginTop: "0.5cqw",
                        lineHeight: 1.5,
                      }}
                    >
                      {p.detail}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    });
  }

  /* ── Dress code ────────────────────────────────────── */
  if (detailed && data.dressCode) {
    rows.push({
      key: "dress",
      node: (
        <div className="w-full text-center" style={{ marginTop: "7cqw" }}>
          {label("Code vestimentaire")}
          <p
            className="mx-auto"
            style={{
              fontSize: "2.8cqw",
              lineHeight: 1.7,
              color: design.muted,
              marginTop: "2.4cqw",
              maxWidth: "88%",
              ...mediaShadow,
            }}
          >
            {data.dressCode}
          </p>
          {data.dressColors?.length ? (
            <div
              className="flex justify-center"
              style={{ gap: "2.2cqw", marginTop: "3cqw" }}
            >
              {data.dressColors.map((c) => (
                <span
                  key={c}
                  style={{
                    width: "7cqw",
                    height: "7cqw",
                    borderRadius: "999px",
                    background: c,
                    border: `1px solid ${design.accentSoft}`,
                    display: "inline-block",
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>
      ),
    });
  }

  /* ── Infos pratiques ───────────────────────────────── */
  if (detailed && data.practical?.length) {
    rows.push({
      key: "practical",
      node: (
        <div className="w-full" style={{ marginTop: "7cqw" }}>
          {label("Informations pratiques")}
          <div
            className="mx-auto grid"
            style={{
              marginTop: "3.2cqw",
              gap: "2.4cqw",
              maxWidth: "94%",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            }}
          >
            {data.practical.map((p) => (
              <div
                key={p.label}
                className="text-left"
                style={{
                  border: `1px solid ${design.accentSoft}`,
                  borderRadius: "2.4cqw",
                  padding: "2.8cqw",
                  background: needsPlate
                    ? design.dark
                      ? "rgba(0,0,0,0.3)"
                      : "rgba(255,253,248,0.72)"
                    : "transparent",
                  ...mediaShadow,
                }}
              >
                <span
                  className="block uppercase"
                  style={{
                    fontSize: "1.9cqw",
                    letterSpacing: "0.22em",
                    color: design.accent,
                  }}
                >
                  {p.label}
                </span>
                <span
                  className="block"
                  style={{
                    fontSize: "2.4cqw",
                    color: design.muted,
                    marginTop: "1cqw",
                    lineHeight: 1.55,
                  }}
                >
                  {p.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    });
  }

  /* ── Cadeaux ───────────────────────────────────────── */
  if (detailed && data.gifts) {
    rows.push({
      key: "gifts",
      node: (
        <div className="w-full text-center" style={{ marginTop: "7cqw" }}>
          {label("Liste de mariage")}
          <p
            className="mx-auto font-display italic"
            style={{
              fontSize: "2.9cqw",
              lineHeight: 1.75,
              color: design.muted,
              marginTop: "2.4cqw",
              maxWidth: "88%",
              ...mediaShadow,
            }}
          >
            {data.gifts}
          </p>
        </div>
      ),
    });
  }

  /* ── Contacts ──────────────────────────────────────── */
  if (detailed && data.contacts?.length) {
    rows.push({
      key: "contacts",
      node: (
        <div className="w-full" style={{ marginTop: "7cqw" }}>
          {label("Vos contacts sur place")}
          <div
            className="flex flex-wrap justify-center"
            style={{ marginTop: "3cqw", gap: "3cqw" }}
          >
            {data.contacts.map((c) => (
              <div key={c.phone} className="text-center" style={mediaShadow}>
                <p className={H} style={{ fontSize: "3.4cqw", color: design.ink }}>
                  {c.name}
                </p>
                <p
                  className="uppercase"
                  style={{
                    fontSize: "1.8cqw",
                    letterSpacing: "0.2em",
                    color: design.accent,
                    marginTop: "0.6cqw",
                  }}
                >
                  {c.role}
                </p>
                <p style={{ fontSize: "2.4cqw", color: design.muted, marginTop: "0.8cqw" }}>
                  {c.phone}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    });
  }

  /* ── Verset / citation ─────────────────────────────── */
  if (detailed && data.verse) {
    rows.push({
      key: "verse",
      node: (
        <div className="w-full text-center" style={{ marginTop: "7cqw" }}>
          <div className="flex justify-center" style={{ marginBottom: "3cqw" }}>
            <Ornament color={design.accent} width="34%" />
          </div>
          <p
            className="mx-auto font-display italic"
            style={{
              fontSize: "2.9cqw",
              lineHeight: 1.85,
              color: design.muted,
              maxWidth: "86%",
              ...mediaShadow,
            }}
          >
            {data.verse}
          </p>
        </div>
      ),
    });
  }

  /* ── Note / dress code court ───────────────────────── */
  if (data.note) {
    rows.push({
      key: "note",
      node: (
        <p
          className="text-center uppercase"
          style={{
            fontSize: "2cqw",
            letterSpacing: "0.24em",
            color: design.accent,
            marginTop: "6cqw",
            ...(needsPlate
              ? {
                  borderRadius: "999px",
                  border: `1px solid ${design.accentSoft}`,
                  background: design.dark
                    ? "rgba(0,0,0,0.34)"
                    : "rgba(255,253,248,0.78)",
                  padding: "2.2cqw 4cqw",
                  backdropFilter: "blur(8px)",
                }
              : {}),
            ...mediaShadow,
          }}
        >
          {data.note}
        </p>
      ),
    });
  }

  /* ── Hashtag & RSVP avant ──────────────────────────── */
  if (detailed && (data.hashtag || data.rsvpBefore)) {
    rows.push({
      key: "meta",
      node: (
        <div className="w-full text-center" style={{ marginTop: "5cqw", ...mediaShadow }}>
          {data.hashtag && (
            <p
              className={H}
              style={{ fontSize: "4.4cqw", color: design.accent, letterSpacing: "0.04em" }}
            >
              {data.hashtag}
            </p>
          )}
          {data.rsvpBefore && (
            <p
              className="uppercase"
              style={{
                fontSize: "2cqw",
                letterSpacing: "0.24em",
                color: design.muted,
                marginTop: "2cqw",
              }}
            >
              {data.rsvpBefore}
            </p>
          )}
        </div>
      ),
    });
  }

  /* ── Clôture ───────────────────────────────────────── */
  if (detailed && data.closing) {
    rows.push({
      key: "closing",
      node: (
        <div className="w-full text-center" style={{ marginTop: "6cqw" }}>
          <div className="flex justify-center" style={{ marginBottom: "3cqw" }}>
            <Ornament color={design.accent} width="40%" />
          </div>
          <p
            className="font-script"
            style={{ fontSize: "6cqw", color: design.ink, lineHeight: 1.25, ...mediaShadow }}
          >
            {data.closing}
          </p>
        </div>
      ),
    });
  }

  if (footer) {
    rows.push({
      key: "footer",
      node: (
        <div className="flex w-full justify-center" style={{ marginTop: "5cqw" }}>
          {footer}
        </div>
      ),
    });
  }

  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        background: design.bg,
        containerType: "inline-size",
        aspectRatio: preview ? "400 / 640" : undefined,
        color: design.ink,
      }}
    >
      {mediaUrl && (
        <div className="absolute inset-0 z-0">
          {mediaType === "video" ? (
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              src={mediaUrl}
            />
          ) : (
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${mediaUrl})` }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: design.dark
                ? "rgba(0,0,0,0.3)"
                : "rgba(255,253,248,0.42)",
            }}
          />
        </div>
      )}

      <MotifLayer motif={design.motif} accent={design.accent} soft={design.accentSoft} id={id} />
      <Particles motif={design.motif} accent={design.accent} />
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: design.panel }}
        aria-hidden="true"
      />
      <div
        className="relative z-20 flex h-full w-full flex-col items-center text-center"
        style={{ padding: detailed ? "12cqw 8cqw 14cqw" : "10cqw 8cqw" }}
      >
        {rows.map((r, i) => item(r.node, i, r.key))}
      </div>
    </div>
  );
}
