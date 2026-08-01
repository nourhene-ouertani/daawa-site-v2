"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Comment mes invités reçoivent-ils l'invitation ?",
    a: "Vous recevez un lien unique (par ex. daawa.tn/invitation/ZF7K2M). Vous le partagez sur WhatsApp, Messenger, SMS ou e-mail. À l'ouverture, l'invitation s'anime directement dans le navigateur, sans installation.",
  },
  {
    q: "Puis-je écrire en arabe et en français ?",
    a: "Oui. Chaque modèle accepte une ligne en arabe calligraphié (bismillah, noms, formule de bénédiction) en plus du français. Nous gérons aussi l'anglais pour vos invités étrangers.",
  },
  {
    q: "Comment fonctionne le RSVP ?",
    a: "Un formulaire est intégré en bas de l'invitation : nom, téléphone, nombre de places et message. Les réponses arrivent en temps réel dans votre tableau de bord, avec le total des confirmations et les places réservées.",
  },
  {
    q: "Combien de temps pour recevoir ma carte ?",
    a: "Les modèles standards sont livrés en 24 h ouvrées après validation des textes. Les créations sur mesure demandent 4 à 7 jours selon la complexité.",
  },
  {
    q: "Puis-je ajouter ma musique, mes photos et un plan d'accès ?",
    a: "Oui, à partir de la formule Prestige : galerie photo, musique d'ambiance, itinéraire Google Maps, programme heure par heure et compte à rebours personnalisé.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Virement bancaire, D17, paiement à la livraison à Tunis, et carte bancaire en ligne. Une facture est envoyée systématiquement.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-gold/15 border-y border-gold/15">
      {faqs.map((f, i) => {
        const active = open === i;
        return (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(active ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span
                className={`font-display text-xl transition sm:text-2xl ${
                  active ? "text-gold-deep" : "text-jasmine/85"
                }`}
              >
                {f.q}
              </span>
              <Plus
                className={`h-4 w-4 shrink-0 text-gold transition-transform duration-500 ${
                  active ? "rotate-45" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-7 text-sm leading-relaxed text-jasmine/55">
                    {f.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
