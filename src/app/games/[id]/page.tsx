
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface GameDetailPageProps {
  params: Promise<{ id: string; }>;
}

export default async function GameDetailPage({ params }: GameDetailPageProps) {
  const { id } = await params;
  const gameId = Number(id);

  if (!Number.isInteger(gameId) || gameId <= 0)
    notFound();

  const game = await prisma.game.findUnique({
    where: { id: gameId }
  });

  if (!game)
    notFound();

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-6 py-12">
        <Link
          href="/games"
          className="text-sm font-medium text-sky-400 hover:text-sky-300">
          ← Back to games
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[320px_1fr]">
          {/* Game cover */}
          <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-slate-800">
            {game.cover ? (
              <Image src={game.cover} alt={game.title} fill priority sizes="(max-width: 768px) 100vw, 320px" className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-400">
                No cover available
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <h1 className="text-4xl font-extrabold text-white">
              {game.title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
              <span>
                {game.releaseDate
                  ? new Date(game.releaseDate).toLocaleDateString("en-GB")
                  : "Release date TBA"}
              </span>

              <span>
                {game.rating !== null
                  ? `★ ${game.rating}/10`
                  : "Not rated"}
              </span>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-white">
                About this game
              </h2>

              <p className="mt-4 whitespace-pre-line leading-7 text-slate-400">
                {game.description || "No description available."}
              </p>
            </div>
            
          </div>
        </div>
      </section>
    </main>
  );
}
