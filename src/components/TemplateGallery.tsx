"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import type { Category, Template } from "@/content/catalog";
import TemplateCard from "./TemplateCard";

type SortKey = "popular" | "price-asc" | "price-desc" | "new";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "popular", label: "Les plus populaires" },
  { key: "new", label: "Nouveautés" },
  { key: "price-asc", label: "Prix croissant" },
  { key: "price-desc", label: "Prix décroissant" },
];

export default function TemplateGallery({
  templates,
  categories,
  initialCategory = "all",
}: {
  templates: Template[];
  categories: Category[];
  initialCategory?: string;
}) {
  const [active, setActive] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("popular");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = templates.filter((t) => {
      const okCat = active === "all" || t.category === active;
      const okQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.style.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return okCat && okQuery;
    });

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "new") sorted.reverse();
    else sorted.sort((a, b) => Number(!!b.popular) - Number(!!a.popular));
    return sorted;
  }, [templates, active, query, sort]);

  const pills = [{ slug: "all", name: "Tous les modèles" }, ...categories];

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-gold/15 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {pills.map((p) => {
            const on = active === p.slug;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => setActive(p.slug)}
                className={`rounded-full border px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition ${
                  on
                    ? "border-gold bg-gold-deep text-white"
                    : "border-gold/20 text-jasmine/60 hover:border-gold/50 hover:text-jasmine"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex items-center gap-3 rounded-full border border-gold/20 px-5 py-3 sm:w-64">
            <Search className="h-4 w-4 text-gold/70" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un style…"
              className="w-full bg-transparent text-sm text-jasmine placeholder:text-jasmine/35 focus:outline-none"
            />
          </label>

          <label className="relative flex items-center gap-3 rounded-full border border-gold/20 px-5 py-3 sm:w-60">
            <ChevronDown className="pointer-events-none absolute right-5 h-4 w-4 text-gold/60" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm text-jasmine focus:outline-none"
            >
              {sortOptions.map((o) => (
                <option key={o.key} value={o.key} className="text-jasmine">
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-[11px] uppercase tracking-[0.26em] text-jasmine/40">
        {filtered.length} modèle{filtered.length > 1 ? "s" : ""} disponible
        {filtered.length > 1 ? "s" : ""}
      </p>

      <motion.div layout className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((t, i) => (
            <motion.div
              key={t.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              <TemplateCard template={t} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-24 text-center font-display text-2xl italic text-jasmine/40">
          Aucun modèle ne correspond à votre recherche.
        </p>
      )}
    </div>
  );
}
