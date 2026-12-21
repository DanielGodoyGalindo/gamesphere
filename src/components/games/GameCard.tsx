import Image from "next/image";
import Link from "next/link";

interface GameCardProps {
  game: {
    id: number;
    title: string;
    slug: string;
    cover: string | null;
    releaseDate: Date | null;
    rating: number | null;
  };
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <Link href={`/games/${game.id}`}>
      <article className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-sky-500/50">
        <div className="relative aspect-3/4 bg-slate-800">
          {game.cover ? (
            <Image src={game.cover} alt={game.title} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-500">No cover available</div>
          )}
        </div>

        <div className="p-4">
          <h3 className="truncate text-lg font-bold text-white">
            {game.title}
          </h3>

          <div className="mt-2 flex items-center justify-between text-sm text-slate-400">
            <span>
              {game.releaseDate ? new Date(game.releaseDate).getFullYear() : "Release date TBA"}
            </span>

            <span>
              {game.rating !== null ? `★ ${game.rating}/10` : "Not rated"}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}