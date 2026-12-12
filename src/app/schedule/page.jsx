export default function SchedulePage() {
  const schedule = [
    { day: "Monday", title: "Overgeared", time: "18:00 JST" },
    { day: "Wednesday", title: "Medalist", time: "20:30 JST" },
    { day: "Saturday", title: "Case Closed", time: "18:00 JST" },
    { day: "Sunday", title: "ONE PIECE", time: "09:30 JST" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Airing Schedule</h1>
      <p className="text-sm text-zinc-400 mb-6">
        Weekly release times for ongoing series.
      </p>

      <div className="flex flex-col gap-3">
        {schedule.map((item, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex justify-between items-center"
          >
            <div>
              <span className="text-xs font-bold text-pink-500 uppercase">
                {item.day}
              </span>
              <h2 className="text-base font-bold text-white">{item.title}</h2>
            </div>
            <span className="text-xs bg-zinc-800 px-3 py-1 rounded-full text-zinc-300">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}