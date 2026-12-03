import { RawgGame } from "@/types/rawg";

export function mapRawgGameToGame(game: RawgGame) {
  return {
    rawgId: game.id,
    title: game.name,
    slug: game.slug,
    description: game.description_raw || null,
    cover: game.background_image,
    releaseDate: game.released ? new Date(game.released) : null,
    rating: game.rating * 2, // gamesphere (0-10) --> rawg (0-5)
  };
}