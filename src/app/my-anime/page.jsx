"use client";

import { useRouter } from "next/navigation";

export default function MyAnimePage() {
  const router = useRouter();

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center max-w-lg mx-auto my-8">
      <h1 className="text-2xl font-bold mb-2">My Watchlist</h1>
      <p className="text-sm text-zinc-400 mb-6">
        Save shows from the Home or Browse pages to track your progress.
      </p>
      <button
        onClick={() => router.push("/browse")}
        className="bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full"
      >
        Browse Anime
      </button>
    </div>
  );
}