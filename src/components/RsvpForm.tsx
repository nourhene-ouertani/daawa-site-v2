"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, PartyPopper } from "lucide-react";
import type { TemplateDesign } from "@/content/catalog";

export default function RsvpForm({
  code,
  design,
  demo = false,
  cta,
}: {
  code: string;
  design: TemplateDesign;
  demo?: boolean;
  cta: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [seats, setSeats] = useState(2);
  const [attending, setAttending] = useState(true);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Merci d'indiquer votre nom.");
      setState("error");
      return;
    }
    setState("loading");
    setError("");

    if (demo) {
      setTimeout(() => setState("done"), 900);
      return;
    }

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, guestName: name, guestPhone: phone, seats, attending, message }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Erreur");
      }
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
      setState("error");
    }
  };

  const fieldStyle = {
    borderColor: `${design.accent}44`,
    background: design.dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
    color: design.ink,
  };

  if (state === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[20px] border p-8 text-center"
        style={{ borderColor: `${design.accent}55`, background: `${design.accent}12` }}
      >
        <PartyPopper className="mx-auto h-7 w-7" style={{ color: design.accent }} />
        <p className="mt-4 font-display text-2xl" style={{ color: design.ink }}>
          {attending ? "Merci, votre présence est confirmée !" : "Merci pour votre réponse."}
        </p>
        <p className="mt-2 text-sm" style={{ color: design.muted }}>
          {demo
            ? "Ceci est une démonstration : aucune donnée n'a été enregistrée."
            : "Les hôtes viennent d'être prévenus. À très bientôt."}
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[20px] border p-7 text-left"
      style={{ borderColor: `${design.accent}33`, background: design.dark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.5)" }}
    >
      <p
        className="text-[10px] uppercase tracking-[0.3em]"
        style={{ color: design.accent }}
      >
        RSVP {demo && "· démonstration"}
      </p>
      <h3 className="mt-3 font-display text-3xl" style={{ color: design.ink }}>
        {cta}
      </h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom et prénom"
          className="rounded-xl border px-4 py-3 text-sm outline-none placeholder:opacity-50"
          style={fieldStyle}
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Téléphone (+216…)"
          className="rounded-xl border px-4 py-3 text-sm outline-none placeholder:opacity-50"
          style={fieldStyle}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex overflow-hidden rounded-xl border" style={{ borderColor: `${design.accent}44` }}>
          {[
            { v: true, l: "Je serai là" },
            { v: false, l: "Empêché(e)" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              onClick={() => setAttending(o.v)}
              className="flex-1 px-3 py-3 text-[11px] uppercase tracking-[0.16em] transition"
              style={{
                background: attending === o.v ? design.accent : "transparent",
                color: attending === o.v ? (design.dark ? "#111" : "#fff") : design.muted,
              }}
            >
              {o.l}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 rounded-xl border px-4 py-3" style={fieldStyle}>
          <span className="text-[11px] uppercase tracking-[0.16em]" style={{ color: design.muted }}>
            Places
          </span>
          <input
            type="number"
            min={1}
            max={20}
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            disabled={!attending}
            className="w-full bg-transparent text-sm outline-none disabled:opacity-40"
            style={{ color: design.ink }}
          />
        </label>
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        placeholder="Un petit mot pour les hôtes…"
        className="mt-4 w-full rounded-xl border px-4 py-3 text-sm outline-none placeholder:opacity-50"
        style={fieldStyle}
      />

      {error && (
        <p className="mt-3 text-sm" style={{ color: "#e06b6b" }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[11px] uppercase tracking-[0.24em] transition disabled:opacity-60"
        style={{ background: design.accent, color: design.dark ? "#111" : "#fff" }}
      >
        {state === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Check className="h-4 w-4" />
        )}
        Envoyer ma réponse
      </button>
    </form>
  );
}
