"use client";

import { useState } from "react";
import Link from "next/link";

export default function WatchPlayer({ anime }) {
  const episodes = anime.episodeList || [
    { number: 1, title: "Episode 1" },
    { number: 2, title: "Episode 2" },
  ];

  const [currentEp, setCurrentEp] = useState(episodes[0]);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <Link
          href="/"
          className="text-xs text-zinc-400 hover:text-pink-500 transition-colors"
        >
          ← Back to Catalog
        </Link>
        <span className="text-xs text-zinc-400">
          Now Watching: <strong className="text-white">{anime.title}</strong> — EP {currentEp.number}
        </span>
      </div>

      <div className="w-full aspect-video bg-black border border-zinc-800 rounded-xl overflow-hidden mb-6">
        <video
          key={`${anime.id}-${currentEp.number}`}
          src="/images/anime-preview.mp4"
          poster={anime.image}
          controls
          autoPlay
          loop
          playsInline
          className="w-full h-full object-contain bg-black"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <span className="text-xs font-bold text-pink-500 uppercase">
              {anime.genre}
            </span>
            <h1 className="text-2xl font-bold text-white">{anime.title}</h1>
            <p className="text-sm text-zinc-400 mt-1">
              Episode {currentEp.number}: {currentEp.title}
            </p>
          </div>
          <span className="text-sm text-yellow-400 font-semibold">
            ★ {anime.rating} • {anime.episodes} Episodes
          </span>
        </div>

        <p className="text-zinc-300 text-sm leading-relaxed mb-6">
          {anime.synopsis}
        </p>

        <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
          Episodes
        </h2>
        <div className="flex flex-wrap gap-2">
          {episodes.map((ep) => {
            const isActive = ep.number === currentEp.number;
            return (
              <button
                key={ep.number}
                onClick={() => setCurrentEp(ep)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                  isActive
                    ? "bg-pink-600 text-white border-pink-500"
                    : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700"
                }`}
              >
                EP {ep.number}: {ep.title}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}