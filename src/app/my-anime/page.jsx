"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AnimeCard from "../components/AnimeCard";
import { ANIME_LIST } from "../data/animeData";

export default function MyAnimePage() {
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    const loadSaved = () => {
      const stored = JSON.parse(localStorage.getItem("myAnimeList") || "[]");
      setSavedIds(stored);
    };

    loadSaved();
    window.addEventListener("myListUpdated", loadSaved);
    return () => window.removeEventListener("myListUpdated", loadSaved);
  }, []);

  const savedAnime = ANIME_LIST.filter((anime) => savedIds.includes(anime.id));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Anime List</h1>
        <span className="text-xs text-zinc-400">
          {savedAnime.length} {savedAnime.length === 1 ? "Title" : "Titles"} Saved
        </span>
      </div>

      {savedAnime.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
          <p className="text-zinc-400 text-sm mb-4">
            Your watchlist is empty. Click "+ My List" on any anime to save it here.
          </p>
          <Link
            href="/"
            className="inline-block bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {savedAnime.map((anime) => (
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