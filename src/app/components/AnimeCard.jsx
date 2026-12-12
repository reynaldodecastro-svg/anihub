"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AnimeCard({ id, title, genre, episodes, rating, image, synopsis }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("myAnimeList") || "[]");
    setSaved(stored.includes(id));
  }, [id]);

  const handleSave = () => {
    const stored = JSON.parse(localStorage.getItem("myAnimeList") || "[]");
    let updated;

    if (stored.includes(id)) {
      updated = stored.filter((item) => item !== id);
      setSaved(false);
    } else {
      updated = [...stored, id];
      setSaved(true);
    }

    localStorage.setItem("myAnimeList", JSON.stringify(updated));
    window.dispatchEvent(new Event("myListUpdated"));
  };

  return (
    <div className="group bg-zinc-900 border border-zinc-800 hover:border-pink-500 rounded-lg overflow-hidden flex flex-col justify-between transition-colors">
      <div className="relative w-full h-64 overflow-hidden bg-zinc-800">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute inset-0 bg-zinc-950/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-center">
          <span className="text-xs font-bold text-pink-500 uppercase mb-1">
            {genre}
          </span>
          <h4 className="text-white font-bold text-sm mb-2">{title}</h4>
          <p className="text-zinc-300 text-xs leading-relaxed line-clamp-4 mb-3">
            {synopsis}
          </p>
          <div className="flex items-center justify-between text-xs text-zinc-400 border-t border-zinc-800 pt-2">
            <span>{episodes} Episodes</span>
            <span className="text-yellow-400 font-semibold">★ {rating}</span>
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col justify-between flex-1">
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span>{genre}</span>
            <span className="text-yellow-400 font-semibold">★ {rating}</span>
          </div>
          <h3 className="text-white font-bold text-base line-clamp-1">{title}</h3>
          <p className="text-xs text-zinc-400">{episodes} Episodes</p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/watch/${id}`}
            className="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-2 px-3 rounded text-xs font-semibold text-center transition-colors"
          >
            Watch Now
          </Link>
          <button
            onClick={handleSave}
            className={`py-2 px-3 rounded text-xs font-semibold transition-colors border ${
              saved
                ? "bg-zinc-700 text-white border-zinc-600"
                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700"
            }`}
          >
            {saved ? "✓ Saved" : "+ My List"}
          </button>
        </div>
      </div>
    </div>
  );
}