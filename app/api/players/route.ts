import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { addWinRate, type PlayerRow } from "@/lib/players";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/players?search=cyber&game=Counter-CS-2
// Читает только существующую таблицу Players. Схема БД не изменяется.
export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search")?.trim();
  const game = request.nextUrl.searchParams.get("game")?.trim();
  const conditions: string[] = [];
  const values: string[] = [];

  if (search) {
    values.push(`%${search}%`);
    conditions.push(`("Nickname" ILIKE $${values.length} OR "Game" ILIKE $${values.length} OR "TeamName" ILIKE $${values.length})`);
  }
  if (game) {
    values.push(game);
    conditions.push(`"Game" = $${values.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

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
       ${where}
       ORDER BY "Rating" DESC, "Nickname" ASC`,
      values,
    );

    return NextResponse.json(result.rows.map(addWinRate), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("GET /api/players database error:", error);
    return NextResponse.json(
      { error: "Не удалось получить данные из PostgreSQL. Проверьте DATABASE_URL и доступность таблицы Players." },
      { status: 503 },
    );
  }
}
