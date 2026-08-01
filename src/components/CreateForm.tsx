"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import type { Template, TemplateDemo } from "@/content/catalog";
import InvitationCanvas from "./InvitationCanvas";
import { frDateFromInput, frTimeFromInput, isoToInput, toTunisIso } from "@/lib/date";
import { plans } from "@/content/site";

type Fields = {
  eyebrow: string;
  titleTop: string;
  amp: string;
  titleBottom: string;
  arabic: string;
  eventDate: string;
  venue: string;
  address: string;
  city: string;
  mapUrl: string;
  message: string;
  note: string;
  cta: string;
  hostName: string;
  hostEmail: string;
  hostPhone: string;
  plan: string;
};

const steps = ["L'événement", "Les textes", "Vos coordonnées"];

export default function CreateForm({ template }: { template: Template }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  const [f, setF] = useState<Fields>({
    eyebrow: template.demo.eyebrow,
    titleTop: template.demo.titleTop,
    amp: template.demo.amp,
    titleBottom: template.demo.titleBottom,
    arabic: template.demo.arabic,
    eventDate: isoToInput(template.demo.dateISO),
    venue: template.demo.venue,
    address: template.demo.address,
    city: template.demo.city,
    mapUrl: "",
    message: template.demo.message,
    note: template.demo.note,
    cta: template.demo.cta,
    hostName: "",
    hostEmail: "",
    hostPhone: "",
    plan: "prestige",
  });

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const preview: TemplateDemo = useMemo(
    () => ({
      ...template.demo,
      eyebrow: f.eyebrow,
      titleTop: f.titleTop || "Vos prénoms",
      amp: f.amp,
      titleBottom: f.titleBottom,
      arabic: f.arabic,
      dateISO: toTunisIso(f.eventDate),
      dateText: frDateFromInput(f.eventDate),
      timeText: frTimeFromInput(f.eventDate),
      venue: f.venue,
      address: f.address,
      city: f.city,
      message: f.message,
      note: f.note,
      cta: f.cta,
    }),
    [f, template.demo],
  );

  const submit = async () => {
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...f,
          templateSlug: template.slug,
          eventDate: toTunisIso(f.eventDate),
          dateText: frDateFromInput(f.eventDate),
          timeText: frTimeFromInput(f.eventDate),
        }),
      });
      const data = (await res.json()) as { code?: string; error?: string };
      if (!res.ok || !data.code) throw new Error(data.error ?? "Erreur d'enregistrement.");
      router.push(`/invitation/${data.code}?nouveau=1`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
      setState("error");
    }
  };

  const input =
    "w-full rounded-xl border border-gold/20 bg-ivory/80 px-4 py-3.5 text-sm text-jasmine outline-none transition placeholder:text-jasmine/30 focus:border-gold/60";
  const label = "mb-2 block text-[10px] uppercase tracking-[0.24em] text-jasmine/45";

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
      <div>
        {/* Stepper */}
        <div className="flex items-center gap-3">
          {steps.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(i)}
              className="flex flex-1 flex-col gap-2 text-left"
            >
              <span
                className={`h-px w-full transition-all ${
                  i <= step ? "bg-gold" : "bg-white/12"
                }`}
              />
              <span
                className={`text-[10px] uppercase tracking-[0.24em] transition ${
                  i <= step ? "text-gold-deep" : "text-jasmine/35"
                }`}
              >
                0{i + 1} · {s}
              </span>
            </button>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 space-y-6"
        >
          {step === 0 && (
            <>
              <div>
                <label className={label}>Sur-titre</label>
                <input className={input} value={f.eyebrow} onChange={set("eyebrow")} placeholder="Nous avons l'honneur de vous inviter" />
              </div>
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label className={label}>Titre principal</label>
                  <input className={input} value={f.titleTop} onChange={set("titleTop")} placeholder="Yasmine" />
                </div>
                <div>
                  <label className={label}>Liaison</label>
                  <input className={input} value={f.amp} onChange={set("amp")} placeholder="&" />
                </div>
                <div>
                  <label className={label}>Second titre</label>
                  <input className={input} value={f.titleBottom} onChange={set("titleBottom")} placeholder="Mehdi" />
                </div>
              </div>
              <div>
                <label className={label}>Ligne en arabe (optionnel)</label>
                <input className={`${input} font-arabic text-lg`} dir="rtl" value={f.arabic} onChange={set("arabic")} placeholder="بسم الله الرحمن الرحيم" />
              </div>
              <div>
                <label className={label}>Date et heure</label>
                <input type="datetime-local" className={input} value={f.eventDate} onChange={set("eventDate")} />
                <p className="mt-2 text-[11px] text-jasmine/35">
                  Affiché : {frDateFromInput(f.eventDate) || "—"} à {frTimeFromInput(f.eventDate) || "—"}
                </p>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={label}>Lieu</label>
                  <input className={input} value={f.venue} onChange={set("venue")} placeholder="Villa Didon" />
                </div>
                <div>
                  <label className={label}>Ville</label>
                  <input className={input} value={f.city} onChange={set("city")} placeholder="Tunis" />
                </div>
              </div>
              <div>
                <label className={label}>Adresse</label>
                <input className={input} value={f.address} onChange={set("address")} placeholder="Rue Mendès France, Carthage" />
              </div>
              <div>
                <label className={label}>Lien Google Maps (optionnel)</label>
                <input className={input} value={f.mapUrl} onChange={set("mapUrl")} placeholder="https://maps.google.com/…" />
              </div>
              <div>
                <label className={label}>Votre message</label>
                <textarea rows={4} className={input} value={f.message} onChange={set("message")} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={label}>Note / dress code</label>
                  <input className={input} value={f.note} onChange={set("note")} />
                </div>
                <div>
                  <label className={label}>Texte du bouton RSVP</label>
                  <input className={input} value={f.cta} onChange={set("cta")} />
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={label}>Votre nom *</label>
                  <input className={input} value={f.hostName} onChange={set("hostName")} placeholder="Yasmine Ben Salah" />
                </div>
                <div>
                  <label className={label}>Téléphone</label>
                  <input className={input} value={f.hostPhone} onChange={set("hostPhone")} placeholder="+216 __ ___ ___" />
                </div>
              </div>
              <div>
                <label className={label}>E-mail *</label>
                <input type="email" className={input} value={f.hostEmail} onChange={set("hostEmail")} placeholder="vous@exemple.tn" />
              </div>
              <div>
                <label className={label}>Formule</label>
                <div className="grid gap-3 sm:grid-cols-3">
                  {plans.map((p) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setF((prev) => ({ ...prev, plan: p.slug }))}
                      className={`rounded-2xl border p-5 text-left transition ${
                        f.plan === p.slug
                          ? "border-gold bg-gold/10"
                          : "border-gold/20 hover:border-gold/35"
                      }`}
                    >
                      <p className="font-display text-xl text-jasmine">{p.name}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold-deep">
                        {p.price} DT
                      </p>
                    </button>
                  ))}
                </div>
              </div>
              <p className="rounded-2xl border border-gold/15 bg-ivory/70 p-5 text-[13px] leading-relaxed text-jasmine/50">
                En validant, votre invitation est créée immédiatement et vous recevez son
                lien unique. Un créateur DAAWA vous contacte ensuite sous 24 h pour la
                relecture, les retouches et le règlement.
              </p>
              {error && <p className="text-sm text-red-400">{error}</p>}
            </>
          )}
        </motion.div>

        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full border border-gold/25 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-jasmine/70 transition disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Retour
          </button>

          {step < 2 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(2, s + 1))}
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-bronze"
            >
              Continuer
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={state === "loading"}
              className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-bronze disabled:opacity-60"
            >
              {state === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              Créer mon invitation
            </button>
          )}
        </div>
      </div>

      {/* Aperçu live */}
      <div className="lg:sticky lg:top-28">
        <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-gold">
          <Sparkles className="h-3.5 w-3.5" /> Aperçu en direct
        </div>
        <div className="overflow-hidden rounded-[26px] border border-gold/20 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)]">
          <InvitationCanvas
            design={template.design}
            data={preview}
            preview
            mediaUrl={template.mediaUrl}
            mediaType={template.mediaType}
          />
        </div>
        <p className="mt-4 text-center text-[11px] uppercase tracking-[0.2em] text-jasmine/35">
          Modèle « {template.name} » · {template.price} DT
        </p>
      </div>
    </div>
  );
}
