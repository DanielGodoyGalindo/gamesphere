
import { NextResponse } from "next/server";
import { getGameDetails } from "@/lib/rawg";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const gameId = Number(id);
    if (!Number.isInteger(gameId) || gameId <= 0)
      return NextResponse.json({ error: "Invalid game ID" }, { status: 400 });
    const game = await getGameDetails(gameId);
    return NextResponse.json(game, { status: 200 });
  } catch (error) {
    console.error("Error getting external game details:", error);
    return NextResponse.json({ error: "Error getting external game details" }, { status: 500 });
  }
}
