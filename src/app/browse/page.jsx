"use client";

import { useState } from "react";
import AnimeCard from "../components/AnimeCard";
import { ANIME_LIST } from "../data/animeData";

const GENRES = ["All", "Action", "Adventure", "Mystery", "Sports"];

export default function BrowsePage() {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const visibleAnime =
    selectedGenre === "All"
      ? ANIME_LIST
      : ANIME_LIST.filter((item) => item.genre.includes(selectedGenre));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Browse by Genre</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        {GENRES.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
              selectedGenre === genre
                ? "bg-pink-600 text-white"
                : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {visibleAnime.map((anime) => (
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
    </div>
  );
}