import Link from "next/link";
import PlayerCard from "@/app/components/PlayerCard";
import type { Player } from "@/lib/players";

export const dynamic = "force-dynamic";

async function getPlayers(): Promise<Player[]> {
  const baseUrl = (process.env.APP_URL || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000").replace(/\/$/, "");
  const response = await fetch(`${baseUrl}/api/players`, { cache: "no-store" });
  if (!response.ok) throw new Error(`API вернул статус ${response.status}`);
  return response.json() as Promise<Player[]>;
}

export default async function PlayersPage() {
  let players: Player[] = [];
  let errorMessage = "";

  try {
    players = await getPlayers();
  } catch (error) {
    console.error("Не удалось загрузить игроков через API:", error);
    errorMessage = "Не удалось получить игроков. Проверьте DATABASE_URL, PGSSL и APP_URL в настройках приложения.";
  }

  return (
    <div className="page-content">
      <div className="page-heading-row">
        <div>
          <div className="eyebrow">POSTGRESQL · WT_LAB7</div>
          <h1 className="page-title">Игроки</h1>
          <p className="lead compact-lead">Профили загружаются сервером через маршрут <code>/api/players</code>.</p>
        </div>
        <div className="count-pill"><strong>{players.length}</strong><span>записей</span></div>
      </div>

      {errorMessage ? (
        <div className="notice notice-error" role="alert">
          <strong>Нет связи с базой данных</strong>
          <p>{errorMessage}</p>
          <Link className="text-link" href="/api/db-test">Открыть проверку подключения ↗</Link>
        </div>
      ) : players.length === 0 ? (
        <div className="notice"><strong>Записей пока нет</strong><p>Таблица Players доступна, но не содержит строк.</p></div>
      ) : (
        <div className="players-grid">
          {players.map((player) => <PlayerCard key={player.id} player={player} />)}
        </div>
      )}

      <p className="data-note">Источник данных: таблица <code>Players</code>. Страница обновляет данные при каждом запросе.</p>
    </div>
  );
}
