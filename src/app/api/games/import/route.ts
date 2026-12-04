import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getGameDetails } from "@/lib/rawg";
import { mapRawgGameToGame } from "@/lib/game-mapper";
import { getCurrentUser } from "@/lib/session";

// Get details for a game and save them in db
export async function POST(request: Request) {
  try {
    // Admin user auth
    const currentUser = await getCurrentUser();
    if (!currentUser)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await prisma.user.findUnique({
      where: { id: Number(currentUser.id) },
      select: { role: true },
    });
    if (!user || user.role !== "ADMIN")
      return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
    // Request fields
    const body = await request.json();
    const rawgId = Number(body.rawgId);
    if (!Number.isInteger(rawgId) || rawgId <= 0)
      return NextResponse.json({ error: "Invalid RAWG game ID" }, { status: 400 });
    // Check if game already exists
    const existingGame = await prisma.game.findUnique({ where: { rawgId } });
    if (existingGame)
      return NextResponse.json({ error: "Game already imported" }, { status: 409 });
    // Get details, convert data and save game
    const rawgGame = await getGameDetails(rawgId);
    const gameData = mapRawgGameToGame(rawgGame);
    const game = await prisma.game.create({ data: gameData });
    return NextResponse.json(game, { status: 201 });

  } catch (error) {
    console.error("Error importing game:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}