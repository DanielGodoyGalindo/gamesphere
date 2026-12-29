
import GameHero from "@/components/games/GameHero";
import GameInformation from "@/components/games/GameInformation";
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

  const game = await prisma.game.findUnique({ where: { id: gameId } });

  if (!game)
    notFound();

  return (
    <main className="flex-1">
      <GameHero game={game} />
      <GameInformation game={game} />
    </main>
  );
}
