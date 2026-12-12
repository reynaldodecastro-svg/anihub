import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <Link href="/" className="text-2xl font-bold text-white tracking-tight">
        ani<span className="text-pink-500">hub</span>
      </Link>

      <div className="flex items-center gap-6 text-sm font-medium text-zinc-300">
        <Link href="/" className="hover:text-pink-500">
          Home
        </Link>
        <Link href="/browse" className="hover:text-pink-500">
          Browse
        </Link>
        <Link href="/schedule" className="hover:text-pink-500">
          Schedule
        </Link>
        <Link
          href="/my-anime"
          className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-1.5 rounded-full"
        >
          My Anime
        </Link>
      </div>
    </nav>
  );
}