export default function Footer() {
  const members = [
    "Reynaldo De Castro III",
    "Jemuel Tayco",
    "Giann Limosnero",
    "Joel Amboy",
    "Clark Ariel Mancao",
  ];

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-8 px-6 text-center mt-12">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-pink-500 mb-3">
          Created By
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {members.map((name, index) => (
            <span
              key={index}
              className="bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs font-medium px-3 py-1.5 rounded-full"
            >
              {name}
            </span>
          ))}
        </div>
        <p className="text-xs text-zinc-500">
          ADV101 Final Project • Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}