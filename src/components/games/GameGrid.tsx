
import GameCard from "@/components/games/GameCard";

interface GameGridProps {
  games: {
    id: number;
    title: string;
    slug: string;
    cover: string | null;
    releaseDate: Date | null;
    rating: number | null;
  }[];
}

export default function GameGrid({ games }: GameGridProps) {
  if (games.length === 0) {
    return (
      <p className="py-12 text-center text-slate-400">No games available yet.</p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
