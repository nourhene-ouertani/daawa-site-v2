"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Masque l'habillage du site sur les pages d'invitation plein écran. */
export default function ConditionalChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const immersive =
    pathname?.startsWith("/demo/") || pathname?.startsWith("/invitation/");
  if (immersive) return null;
  return <>{children}</>;
}
