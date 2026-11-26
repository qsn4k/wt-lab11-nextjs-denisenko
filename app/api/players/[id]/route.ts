import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { addWinRate, type PlayerRow } from "@/lib/players";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return NextResponse.json({ error: "ID игрока должен быть целым положительным числом." }, { status: 400 });
  }

  try {
    const result = await getPool().query<PlayerRow>(
      `SELECT "Id" AS id,
              "Nickname" AS nickname,
              "Game" AS game,
              "Rating" AS rating,
              "Wins" AS wins,
              "Losses" AS losses,
              "CreatedAt" AS "createdAt",
              "TeamName" AS "teamName",
              "Description" AS description
       FROM "Players"
       WHERE "Id" = $1`,
      [Number(id)],
    );

    if (result.rowCount === 0) {
      return NextResponse.json({ error: "Игрок не найден." }, { status: 404 });
    }

    return NextResponse.json(addWinRate(result.rows[0]));
  } catch (error) {
    console.error("GET /api/players/[id] database error:", error);
    return NextResponse.json({ error: "Не удалось получить профиль игрока из PostgreSQL." }, { status: 503 });
  }
}
