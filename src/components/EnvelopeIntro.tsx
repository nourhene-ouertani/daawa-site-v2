"use client";

import { motion } from "framer-motion";
import type { TemplateDemo, TemplateDesign } from "@/content/catalog";

/**
 * Écran d'ouverture : enveloppe scellée à la cire, cachet doré,
 * carte qui se soulève, poussière dorée et monogramme animé.
 */
export default function EnvelopeIntro({
  design,
  data,
  onOpen,
}: {
  design: TemplateDesign;
  data: TemplateDemo;
  onOpen: () => void;
}) {
  const a = design.accent;
  const paper = design.dark ? "#20180f" : "#fffdf8";
  const paperDeep = design.dark ? "#2c2115" : "#f7ecda";
  const flap = design.dark ? "#2a2015" : "#fbf3e6";
  const seal = design.dark ? "#111" : "#fff";

  const initials = `${(data.titleTop || "D").trim().charAt(0)}${(
    data.titleBottom || data.titleTop || "A"
  )
    .trim()
    .charAt(0)}`.toUpperCase();

  return (
    <motion.div
      key="envelope"
      exit={{ opacity: 0, scale: 1.12, filter: "blur(18px)" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: design.bg }}
    >
      {/* Halo lumineux */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${a}26 0%, transparent 62%)`,
        }}
      />

      {/* Poussière dorée */}
      <div className="pointer-events-none absolute inset-0">
        {[8, 17, 26, 34, 43, 52, 61, 70, 79, 88, 94, 13, 38, 66].map((left, i) => (
          <span
            key={left}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: "-6%",
              width: i % 3 === 0 ? 4 : 2.5,
              height: i % 3 === 0 ? 4 : 2.5,
              background: a,
              opacity: 0.5,
              animation: `fall ${13 + (i % 6) * 2.5}s linear ${i * 1.1}s infinite`,
            }}
          />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.25 }}
        className="relative text-center text-[10px] uppercase tracking-[0.44em]"
        style={{ color: a }}
      >
        {data.eyebrow}
      </motion.p>

      {/* ── Enveloppe ─────────────────────────────────── */}
      <motion.button
        type="button"
        onClick={onOpen}
        initial={{ opacity: 0, y: 54, rotateX: 22 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1.25, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        whileHover="hover"
        whileTap={{ scale: 0.975 }}
        className="group relative mt-10 cursor-pointer"
        style={{ perspective: 1400 }}
        aria-label="Ouvrir l'invitation"
      >
        <div className="relative h-[250px] w-[330px] sm:h-[280px] sm:w-[380px]">
          {/* Carte qui se soulève */}
          <motion.div
            className="absolute left-1/2 top-[16%] w-[80%] -translate-x-1/2 rounded-[10px] px-5 py-7 text-center"
            style={{
              background: paper,
              border: `1px solid ${a}55`,
              boxShadow: `0 24px 60px -30px ${design.dark ? "rgba(0,0,0,0.9)" : "rgba(90,62,30,0.45)"}`,
            }}
            variants={{ hover: { y: -46, rotate: -1.2 } }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="text-[8px] uppercase tracking-[0.34em]"
              style={{ color: a }}
            >
              Save the date
            </p>
            <p
              className="mt-2 font-script text-3xl leading-none"
              style={{ color: design.ink }}
            >
              {data.titleTop}
            </p>
            <p className="font-display text-sm italic" style={{ color: a }}>
              {data.amp}
            </p>
            <p
              className="font-script text-3xl leading-none"
              style={{ color: design.ink }}
            >
              {data.titleBottom}
            </p>
            <div
              className="mx-auto mt-3 h-px w-14"
              style={{ background: `${a}88` }}
            />
            <p
              className="mt-3 text-[9px] uppercase tracking-[0.26em]"
              style={{ color: design.muted }}
            >
              {data.dateText}
            </p>
          </motion.div>

          {/* Corps de l'enveloppe */}
          <svg
            viewBox="0 0 380 280"
            className="absolute inset-0 h-full w-full"
            style={{
              filter: `drop-shadow(0 30px 55px ${
                design.dark ? "rgba(0,0,0,0.75)" : "rgba(90,62,30,0.3)"
              })`,
            }}
          >
            <defs>
              <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={paper} />
                <stop offset="100%" stopColor={paperDeep} />
              </linearGradient>
              <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={flap} />
                <stop offset="100%" stopColor={paperDeep} />
              </linearGradient>
              <linearGradient id="sealGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={a} stopOpacity="1" />
                <stop offset="100%" stopColor={a} stopOpacity="0.72" />
              </linearGradient>
            </defs>

            {/* Poche avant */}
            <path
              d="M14 96 L14 258 Q14 268 24 268 L356 268 Q366 268 366 258 L366 96 L190 214 Z"
              fill="url(#envBody)"
              stroke={a}
              strokeWidth="1.4"
            />
            {/* Rabats latéraux */}
            <path d="M14 96 L150 190 L14 258 Z" fill={paperDeep} opacity="0.55" />
            <path d="M366 96 L230 190 L366 258 Z" fill={paperDeep} opacity="0.55" />
            {/* Filets dorés décoratifs */}
            <path
              d="M32 246 L348 246"
              stroke={a}
              strokeWidth="0.7"
              opacity="0.4"
            />
            <path
              d="M32 252 L348 252"
              stroke={a}
              strokeWidth="0.4"
              opacity="0.25"
            />
          </svg>

          {/* Rabat supérieur animé */}
          <motion.svg
            viewBox="0 0 380 280"
            className="absolute inset-0 h-full w-full"
            style={{ transformOrigin: "190px 96px", transformStyle: "preserve-3d" }}
            variants={{ hover: { rotateX: 172 } }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M14 96 L190 -4 L366 96 L190 214 Z"
              fill="url(#envFlap)"
              stroke={a}
              strokeWidth="1.4"
            />
            <path
              d="M40 96 L190 12 L340 96"
              fill="none"
              stroke={a}
              strokeWidth="0.6"
              opacity="0.45"
            />
          </motion.svg>

          {/* Cachet de cire */}
          <motion.div
            className="absolute left-1/2 top-[64%] -translate-x-1/2 -translate-y-1/2"
            variants={{ hover: { scale: 0.82, opacity: 0, rotate: -22 } }}
            transition={{ duration: 0.5 }}
          >
            <svg width="76" height="76" viewBox="0 0 76 76">
              <circle cx="38" cy="38" r="27" fill="url(#sealGrad)" />
              <circle
                cx="38"
                cy="38"
                r="27"
                fill="none"
                stroke={seal}
                strokeWidth="0.8"
                opacity="0.5"
              />
              <circle
                cx="38"
                cy="38"
                r="22"
                fill="none"
                stroke={seal}
                strokeWidth="0.6"
                strokeDasharray="2 3"
                opacity="0.6"
              />
              <text
                x="38"
                y="45"
                textAnchor="middle"
                fontSize="18"
                fontFamily="Italiana, serif"
                letterSpacing="1"
                fill={seal}
              >
                {initials}
              </text>
            </svg>
          </motion.div>
        </div>

        {/* Indice au survol */}
        <motion.span
          className="mt-5 block text-center text-[9px] uppercase tracking-[0.34em]"
          style={{ color: design.muted }}
          animate={{ opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        >
          Touchez l&apos;enveloppe
        </motion.span>
      </motion.button>

      {/* Monogramme + noms */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="relative mt-8 text-center font-script text-5xl sm:text-6xl"
        style={{ color: design.ink }}
      >
        {data.titleTop} {data.amp} {data.titleBottom}
      </motion.h1>

      <motion.button
        type="button"
        onClick={onOpen}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="relative mt-8 rounded-full px-9 py-4 text-[11px] uppercase tracking-[0.3em] text-white shadow-lg"
        style={{ background: a }}
      >
        Ouvrir l&apos;invitation
      </motion.button>
    </motion.div>
  );
}
