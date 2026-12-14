"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export default function WatchPlayer({ anime }) {
  const episodes = anime.episodeList || [
    { number: 1, title: "Episode 1" },
    { number: 2, title: "Episode 2" },
  ];

  const [currentEp, setCurrentEp] = useState(episodes[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const stopVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.removeAttribute("src");
        videoRef.current.load();
      }
    };
  }, []);

  const handlePlayClick = () => {
    if (videoRef.current && anime.video) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleEpisodeChange = (ep) => {
    stopVideo();
    setCurrentEp(ep);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <Link
          href="/"
          onClick={stopVideo}
          className="text-xs text-zinc-400 hover:text-pink-500 transition-colors"
        >
          ← Back to Catalog
        </Link>
        <span className="text-xs text-zinc-400">
          Now Watching: <strong className="text-white">{anime.title}</strong> — EP {currentEp.number}
        </span>
      </div>

      <div className="relative w-full aspect-video bg-black border border-zinc-800 rounded-xl overflow-hidden mb-6">
        {anime.video ? (
          <>
            <video
              ref={videoRef}
              key={`${anime.id}-${currentEp.number}`}
              src={anime.video}
              poster={anime.image}
              controls
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-contain bg-black"
            >
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <button
                type="button"
                onClick={handlePlayClick}
                aria-label="Play video"
                className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/30 transition-colors group"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-pink-600 group-hover:bg-pink-500 group-hover:scale-110 transition-all flex items-center justify-center shadow-lg">
                  <svg
                    className="w-8 h-8 text-white ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 p-6 text-center">
            <p className="text-sm font-semibold text-white mb-1">
              Video coming soon for {anime.title}
            </p>
            <p className="text-xs text-zinc-500">
              Add a video path in animeData.js to play this title.
            </p>
          </div>
        )}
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
                onClick={() => handleEpisodeChange(ep)}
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