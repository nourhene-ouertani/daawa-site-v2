"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { categories } from "@/content/catalog";

export default function LeadForm() {
  const [f, setF] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "mariage",
    eventDate: "",
    guests: "",
    budget: "",
    message: "",
  });
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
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

  const input =
    "w-full rounded-xl border border-gold/20 bg-ivory/80 px-4 py-3.5 text-sm text-jasmine outline-none transition placeholder:text-jasmine/30 focus:border-gold/60";
  const label = "mb-2 block text-[10px] uppercase tracking-[0.24em] text-jasmine/45";

  if (state === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[24px] border border-gold/40 bg-gold/[0.08] p-12 text-center"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-deep text-white">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-thin-serif text-4xl">Message bien reçu</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-jasmine/60">
          Merci {f.name.split(" ")[0]}. Un créateur DAAWA vous répond sous 24 h ouvrées,
          par e-mail ou sur WhatsApp au numéro indiqué.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[24px] border border-gold/15 bg-ivory/70 p-8 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={label}>Nom complet *</label>
          <input className={input} value={f.name} onChange={set("name")} placeholder="Yasmine Ben Salah" />
        </div>
        <div>
          <label className={label}>E-mail *</label>
          <input type="email" className={input} value={f.email} onChange={set("email")} placeholder="vous@exemple.tn" />
        </div>
        <div>
          <label className={label}>Téléphone / WhatsApp</label>
          <input className={input} value={f.phone} onChange={set("phone")} placeholder="+216 __ ___ ___" />
        </div>
        <div>
          <label className={label}>Type d&apos;événement</label>
          <select className={input} value={f.eventType} onChange={set("eventType")}>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug} className="bg-ivory text-text-dark">
                {c.name}
              </option>
            ))}
            <option value="autre" className="bg-ivory text-text-dark">
              Autre idée
            </option>
          </select>
        </div>
        <div>
          <label className={label}>Date prévue</label>
          <input type="date" className={input} value={f.eventDate} onChange={set("eventDate")} />
        </div>
        <div>
          <label className={label}>Nombre d&apos;invités</label>
          <input className={input} value={f.guests} onChange={set("guests")} placeholder="250" />
        </div>
      </div>

      <div className="mt-6">
        <label className={label}>Budget envisagé</label>
        <div className="flex flex-wrap gap-2">
          {["< 100 DT", "100 – 200 DT", "200 – 400 DT", "> 400 DT"].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setF((p) => ({ ...p, budget: b }))}
              className={`rounded-full border px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] transition ${
                f.budget === b
                  ? "border-gold bg-gold-deep text-white"
                  : "border-gold/20 text-jasmine/60 hover:border-gold/50"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label className={label}>Parlez-nous de votre projet</label>
        <textarea
          rows={5}
          className={input}
          value={f.message}
          onChange={set("message")}
          placeholder="Ambiance souhaitée, couleurs, traditions à respecter, délais…"
        />
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={state === "loading"}
        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-white transition hover:bg-bronze disabled:opacity-60 sm:w-auto"
      >
        {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Envoyer ma demande
      </button>
    </form>
  );
}
