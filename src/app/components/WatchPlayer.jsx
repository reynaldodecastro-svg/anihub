"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function WatchPlayer({ anime }) {
  const router = useRouter();
  const [currentEp, setCurrentEp] = useState(1);

  if (!anime) {
    return (
      <div className="text-center py-16">
        <h1 className="text-xl font-bold mb-4">Anime not found</h1>
        <button
          onClick={() => router.push("/")}
          className="bg-pink-600 text-white text-sm font-semibold px-5 py-2 rounded-full"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const activeEpisode =
    anime.episodeList.find((ep) => ep.number === currentEp) ||
    anime.episodeList[0];

  return (
    <div>
      <button
        onClick={() => router.back()}
        className="text-xs text-zinc-400 hover:text-white mb-4 inline-block"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden aspect-video flex flex-col items-center justify-center p-6 text-center">
            <img
              src={anime.image}
              alt={anime.title}
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative z-10">
              <span className="bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                Episode {activeEpisode.number}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-3">
                {activeEpisode.title}
              </h2>
              <p className="text-xs text-zinc-400 mt-2">
                Now Playing • {anime.title} (SUB / DUB)
              </p>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-4 flex flex-col sm:flex-row gap-4">
            <img
              src={anime.image}
              alt={anime.title}
              className="w-24 h-36 object-cover rounded-lg bg-zinc-800 flex-shrink-0"
            />
            <div>
              <div className="flex items-center gap-3 text-xs text-zinc-400 mb-1">
                <span className="text-pink-500 font-semibold">{anime.genre}</span>
                <span className="text-yellow-400 font-semibold">★ {anime.rating}</span>
                <span>{anime.episodes} Total Episodes</span>
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">
                {anime.title}
              </h1>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {anime.synopsis}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 self-start">
          <h3 className="text-sm font-bold text-white mb-3">
            Episodes ({anime.episodeList.length} Available)
          </h3>
          <div className="flex flex-col gap-2">
            {anime.episodeList.map((ep) => (
              <button
                key={ep.number}
                onClick={() => setCurrentEp(ep.number)}
                className={`text-left p-3 rounded-lg text-xs transition-colors flex items-center gap-3 ${
                  currentEp === ep.number
                    ? "bg-pink-600 text-white font-semibold"
                    : "bg-zinc-950 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
                }`}
              >
                <span className="font-bold">EP {ep.number}</span>
                <span className="line-clamp-1">{ep.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}