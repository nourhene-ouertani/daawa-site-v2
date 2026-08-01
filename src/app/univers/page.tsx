import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { categories, templatesByCategory } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Nos univers d'événements",
  description:
    "Mariage, henné, bride to be, baby shower, événements professionnels, soirées et cartes d'amour : découvrez les sept univers DAAWA.",
};

export default function UniversPage() {
  return (
    <div className="pt-32">
      <section className="relative border-b border-gold/15">
        <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(201,162,39,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center">
          <p className="text-[10px] uppercase tracking-[0.36em] text-gold">Univers</p>
          <h1 className="mt-6 font-thin-serif text-6xl leading-[1] sm:text-7xl">
            Chaque occasion,{" "}
            <span className="font-script text-[1.2em] text-gold-gradient">son écrin</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-jasmine/60">
            Nous dessinons pour la Tunisie : les codes du mariage traditionnel, la
            chaleur du henné, la modernité des soirées et la rigueur du corporate.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-5 py-20">
        {categories.map((c, i) => {
          const count = templatesByCategory(c.slug).length;
          return (
            <Reveal key={c.slug} delay={0.05 * (i % 3)}>
              <Link
                href={`/univers/${c.slug}`}
                className="group grid overflow-hidden rounded-[28px] border border-gold/15 transition hover:border-gold/40 md:grid-cols-[0.9fr_1.1fr]"
              >
                <div className={`relative h-64 md:h-[340px] ${i % 2 ? "md:order-2" : ""}`}>
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(max-width:768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-ivory/50 to-transparent" />
                </div>
                <div className="flex flex-col justify-center gap-4 p-9 md:p-14">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border"
                    style={{ borderColor: `${c.accent}66`, color: c.accent }}
                  >
                    {c.glyph}
                  </span>
                  <p className="font-arabic text-xl text-jasmine/45">{c.nameAr}</p>
                  <h2 className="font-thin-serif text-4xl sm:text-5xl">{c.name}</h2>
                  <p className="max-w-lg text-sm leading-relaxed text-jasmine/55">
                    {c.description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-gold-deep">
                    {count} modèles signature
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}
