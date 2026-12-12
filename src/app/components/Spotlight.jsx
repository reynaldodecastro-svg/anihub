"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Spotlight({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === items.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [items.length]);

  const currentAnime = items[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden mb-8 min-h-[340px] flex items-center">
      <img
        src={currentAnime.image}
        alt={currentAnime.title}
        className="absolute right-0 top-0 w-full md:w-3/5 h-full object-cover opacity-35 transition-all duration-500"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/95 to-transparent" />

      <div className="relative z-10 p-8 max-w-2xl">
        <span className="text-xs font-bold uppercase text-pink-500">
          #{currentIndex + 1} Spotlight
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold mt-2 mb-3 text-white">
          {currentAnime.title}
        </h1>
        <p className="text-zinc-400 text-sm mb-6 line-clamp-3">
          {currentAnime.synopsis}
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => router.push("/browse")}
            className="bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
          >
            Explore Catalog
          </button>
          <button
            onClick={() => router.push("/schedule")}
            className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
          >
            View Schedule
          </button>
        </div>

        <div className="flex items-center gap-2 mt-6">
          {items.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                currentIndex === index
                  ? "w-6 bg-pink-500"
                  : "w-2 bg-zinc-700 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="hidden sm:flex flex-col gap-2 absolute right-4 bottom-4 z-10">
        <button
          onClick={handlePrev}
          className="w-9 h-9 rounded-lg bg-zinc-800/90 hover:bg-pink-600 text-white text-sm font-bold flex items-center justify-center border border-zinc-700"
        >
          ‹
        </button>
        <button
          onClick={handleNext}
          className="w-9 h-9 rounded-lg bg-zinc-800/90 hover:bg-pink-600 text-white text-sm font-bold flex items-center justify-center border border-zinc-700"
        >
          ›
        </button>
      </div>
    </section>
  );
}