"use client";

import { useState } from "react";
import AnimeCard from "./components/AnimeCard";
import Spotlight from "./components/Spotlight";
import { ANIME_LIST } from "./data/animeData";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredAnime = ANIME_LIST.filter((anime) => {
    const matchesSearch = anime.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || anime.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Spotlight items={ANIME_LIST} />

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="flex gap-2">
          {["All", "Top 10", "Fresh"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                selectedCategory === cat
                  ? "bg-pink-600 text-white"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search anime title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-64 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-pink-500"
        />
      </div>

      {filteredAnime.length === 0 ? (
        <p className="text-zinc-400 text-sm py-10 text-center">
          No anime found matching "{search}".
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredAnime.map((anime) => (
            <AnimeCard
              key={anime.id}
              id={anime.id}
              title={anime.title}
              genre={anime.genre}
              episodes={anime.episodes}
              rating={anime.rating}
              image={anime.image}
              synopsis={anime.synopsis}
            />
          ))}
        </div>
      )}
    </div>
  );
}