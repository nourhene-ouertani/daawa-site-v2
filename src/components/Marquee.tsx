export default function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden border-y border-gold/15 py-5 ${className}`}>
      <div className="flex min-w-full shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-12 pr-12">
        {row.map((it, i) => (
          <span
            key={`${it}-${i}`}
            className="flex shrink-0 items-center gap-12 whitespace-nowrap font-display text-2xl italic text-jasmine/45 md:text-3xl"
          >
            {it}
            <span className="text-gold/70">✦</span>
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="flex min-w-full shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-12 pr-12"
      >
        {row.map((it, i) => (
          <span
            key={`b-${it}-${i}`}
            className="flex shrink-0 items-center gap-12 whitespace-nowrap font-display text-2xl italic text-jasmine/45 md:text-3xl"
          >
            {it}
            <span className="text-gold/70">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
