import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ConditionalChrome from "@/components/ConditionalChrome";

export const metadata: Metadata = {
  title: {
    default: "DAAWA — Invitations digitales animées | Tunisie",
    template: "%s · DAAWA",
  },
  description:
    "DAAWA crée vos cartes d'invitation digitales animées en Tunisie : mariage, henné, bride to be, baby shower, événements pro, soirées et cartes d'amour. Modèles élégants, démo live, RSVP en temps réel.",
  keywords: [
    "invitation digitale Tunisie",
    "faire-part mariage tunisien",
    "carte invitation en ligne",
    "henné",
    "baby shower",
    "bride to be",
    "RSVP",
  ],
  openGraph: {
    title: "DAAWA — Invitations digitales animées",
    description:
      "Modèles élégants, vidéo de démonstration, personnalisation photo/vidéo et RSVP en temps réel. Fabriqué en Tunisie.",
    locale: "fr_TN",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Marcellus&family=Italiana&family=Great+Vibes&family=Manrope:wght@200..800&family=Amiri:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230b0b10'/%3E%3Cpath d='M32 12 L52 32 L32 52 L12 32 Z' fill='none' stroke='%23c9a227' stroke-width='3'/%3E%3Ccircle cx='32' cy='32' r='6' fill='%23e8cf90'/%3E%3C/svg%3E"
        />
      </head>
      <body className="min-h-screen bg-cloud text-text-dark antialiased">
        <SiteHeader />
        <main>{children}</main>
        <ConditionalChrome>
          <SiteFooter />
        </ConditionalChrome>
      </body>
    </html>
  );
}
