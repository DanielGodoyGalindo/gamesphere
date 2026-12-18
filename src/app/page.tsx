import { prisma } from "@/lib/prisma";
import GameGrid from "@/components/games/GameGrid";
import Link from "next/link";

export default async function Home() {

  const games = await prisma.game.findMany({
    orderBy: { createdAt: "desc", },
    take: 10,
    select: {
      id: true,
      title: true,
      slug: true,
      cover: true,
      releaseDate: true,
      rating: true,
    },
  });



  return (
    <main className="flex-1">

      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-linear-to-br from-slate-900 via-slate-950 to-sky-950">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <div className="max-w-2xl">
            <span className="mb-4 inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-sm font-medium text-sky-400">
              YOUR GAMING WORLD
            </span>

            <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-7xl">
              Discover your next
              <span className="text-sky-400"> adventure.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Explore games, organize your personal library
              and share your gaming experiences with GameSphere.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/games"
                className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Explore games
              </Link>

              <Link
                href="/register"
                className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-sky-400 hover:text-sky-400"
              >
                Join GameSphere
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Featured games placeholder */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Featured games
            </h2>
            <p className="mt-2 text-slate-400">
              Discover games worth playing.
            </p>
          </div>

          <Link
            href="/games" className="text-sm font-medium text-sky-400 transition hover:text-sky-300">
            View all games →
          </Link>
        </div>

        <GameGrid games={games} />

      </section>

    </main>
  );
}
