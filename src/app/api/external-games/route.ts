
import { NextResponse } from "next/server";
import { searchGames } from "@/lib/rawg";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    if (!search || !search.trim())
      return NextResponse.json({ error: "Search term is required" }, { status: 400 });
    const games = await searchGames(search.trim());
    return NextResponse.json(games, { status: 200 });
  } catch (error) {
    console.error("Error searching games:", error);
    return NextResponse.json({ error: "Error searching external games" }, { status: 500 });
  }
}
