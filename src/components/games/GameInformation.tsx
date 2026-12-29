
interface GameInformationProps {
  game: {
    title: string;
    slug: string;
    rawgId: number | null;
    releaseDate: Date | null;
    rating: number | null;
    createdAt: Date;
    updatedAt: Date;
  };
}

export default function GameInformation({ game }: GameInformationProps) {
  const information = [
    { label: "Release date", value: game.releaseDate ? new Date(game.releaseDate).toLocaleDateString("es-ES") : "Unknown", },
    { label: "GameSphere rating", value: game.rating !== null ? `${game.rating}/10` : "Not rated" },
    { label: "RAWG ID", value: game.rawgId?.toString() ?? "Not available", },
    { label: "Slug", value: game.slug }
  ];

  return (
    <section className="w-full bg-slate-600 py-12">
      <div className="mx-auto max-w-5xl px-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Game information</h2>
          <p className="mt-2 text-sm text-slate-400 font-bold">Technical information:</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {information.map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-sky-500/50">
              <p className="text-sm text-slate-400"> {item.label} </p>
              <p className="mt-2 wrap-break-word text-lg font-semibold text-white"> {item.value} </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
