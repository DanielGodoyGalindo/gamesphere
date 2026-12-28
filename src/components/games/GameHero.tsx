
import Image from "next/image";

interface GameHeroProps {
  game: {
    title: string;
    cover: string | null;
    description: string | null;
    releaseDate: Date | null;
    rating: number | null;
  };
}

export default function GameHero({ game }: GameHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950">
      {/* Background */}
      {game.cover && (
        <div className="absolute inset-0">
          <Image src={game.cover} alt="" fill priority sizes="100vw" className="object-cover opacity-20 blur-sm" />
          <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
        </div>
      )}

      {/* Content */}
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[280px_1fr] md:items-center">

        {/* Cover */}
        <div className="relative mx-auto aspect-3/4 w-full max-w-70 overflow-hidden rounded-xl border border-slate-700 shadow-2xl">
          {game.cover ? (
            <Image src={game.cover} alt={game.title} fill priority sizes="(max-width: 768px) 100vw, 280px" className="object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center bg-slate-800 text-slate-400">
              No cover available
            </div>
          )}
        </div>

        {/* Game information */}
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            {game.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-400">
            <span className="flex gap-1">
              <div>Release date:</div>
              <div>{game.releaseDate ? new Date(game.releaseDate).toLocaleDateString("es-ES") : "Release date TBA"}</div>
            </span>

            <span className="text-yellow-400">
              {game.rating !== null
                ? `★ ${game.rating}/10`
                : "Not rated"}
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <h2 className="text-lg font-semibold text-white">
              About this game
            </h2>

            <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-300">
              {game.description || "No description available."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
