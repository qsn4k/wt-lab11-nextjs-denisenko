import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await getPool().query<{ databaseName: string; playersCount: number }>(
      `SELECT current_database() AS "databaseName",
              COUNT(*)::int AS "playersCount"
       FROM "Players"`,
    );

    return NextResponse.json({
      status: "ok",
      database: result.rows[0].databaseName,
      table: "Players",
      playersCount: result.rows[0].playersCount,
    });
  } catch (error) {
    console.error("GET /api/db-test database error:", error);
    return NextResponse.json(
      { status: "error", error: "Не удалось подключиться к базе или прочитать таблицу Players." },
      { status: 503 },
    );
  }
}
