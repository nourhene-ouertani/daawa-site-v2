import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="daawaSea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a8db8" />
          <stop offset="50%" stopColor="#2c5f7c" />
          <stop offset="100%" stopColor="#1a3a52" />
        </linearGradient>
      </defs>
      <path
        d="M32 3 L61 32 L32 61 L3 32 Z"
        fill="none"
        stroke="url(#daawaSea)"
        strokeWidth="2"
      />
      <path
        d="M32 12 L52 32 L32 52 L12 32 Z"
        fill="none"
        stroke="url(#daawaSea)"
        strokeWidth="1"
        opacity="0.7"
      />
      {/* Enveloppe stylisée */}
      <path
        d="M18 27 L32 38 L46 27"
        fill="none"
        stroke="url(#daawaSea)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="21" r="3" fill="url(#daawaSea)" />
    </svg>
  );
}

export default function Logo({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="DAAWA — accueil"
    >
      <span className="transition-transform duration-500 group-hover:rotate-90">
        <LogoMark className={compact ? "h-8 w-8" : "h-10 w-10"} />
      </span>
      <span className="leading-none">
        <span className="block font-thin-serif text-xl tracking-[0.34em] text-sea-gradient">
          DAAWA
        </span>
        {!compact && (
          <span className="mt-1 block text-[9px] uppercase tracking-[0.34em] text-text-light">
            invitations · tunisie
          </span>
        )}
      </span>
    </Link>
  );
}
