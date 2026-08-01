"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function LikeButton({
  slug,
  initialLikes,
}: {
  slug: string;
  initialLikes: number;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  const like = async () => {
    if (liked || busy) return;
    setBusy(true);
    setLiked(true);
    setLikes((n) => n + 1);
    try {
      const res = await fetch("/api/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = (await res.json()) as { likes?: number };
      if (typeof data.likes === "number") setLikes(data.likes);
    } catch {
      /* silencieux */
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      type="button"
      onClick={like}
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[11px] uppercase tracking-[0.2em] transition ${
        liked
          ? "border-rose/60 bg-rose/15 text-rose"
          : "border-gold/25 text-jasmine/70 hover:border-rose/50 hover:text-rose"
      }`}
      aria-label="Ajouter aux coups de cœur"
    >
      <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
      {likes} coup{likes > 1 ? "s" : ""} de cœur
    </motion.button>
  );
}
