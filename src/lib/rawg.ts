
const RAWG_BASE_URL = "https://api.rawg.io/api";

const RAWG_API_KEY = process.env.RAWG_API_KEY;

if (!RAWG_API_KEY) {
  throw new Error("RAWG_API_KEY is not defined");
}

// Search games
export async function searchGames(search: string) {

  if (!search.trim()) {
    throw new Error("Search term is required");
  }
  const params = new URLSearchParams({
    key: RAWG_API_KEY!,
    search,
  });
  const response = await fetch(
    `${RAWG_BASE_URL}/games?${params.toString()}`
  );
  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  return response.json();
}

// Get game details
export async function getGameDetails(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid game ID");
  }
  const params = new URLSearchParams({
    key: RAWG_API_KEY!,
  });
  const response = await fetch(
    `${RAWG_BASE_URL}/games/${id}?${params.toString()}`
  );
  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  return response.json();
}
