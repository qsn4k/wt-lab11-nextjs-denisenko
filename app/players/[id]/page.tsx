import Link from "next/link";
import { notFound } from "next/navigation";
import type { Player } from "@/lib/players";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function PlayerDetailsPage({ params }: PageProps) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const baseUrl = (process.env.APP_URL || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000").replace(/\/$/, "");
  const response = await fetch(`${baseUrl}/api/players/${id}`, { cache: "no-store" }).catch(() => null);
  if (!response || response.status === 404) notFound();
  if (!response.ok) {
    return <div className="page-content"><div className="notice notice-error">Не удалось загрузить профиль. Проверьте подключение к PostgreSQL.</div></div>;
  }

  const player = await response.json() as Player;

  return (
    <div className="page-content narrow-content">
      <Link className="back-link" href="/players">← Вернуться к списку игроков</Link>
      <div className="detail-card">
        <div className="player-avatar large-avatar" aria-hidden="true">{player.nickname.slice(0, 2).toUpperCase()}</div>
        <div className="eyebrow">ПРОФИЛЬ ИГРОКА · ID {player.id}</div>
        <h1 className="page-title">{player.nickname}</h1>
        <p className="lead">{player.game}</p>
        <div className="detail-stats">
          <div><span>Рейтинг</span><strong>{player.rating}</strong></div>
          <div><span>Победы</span><strong>{player.wins}</strong></div>
          <div><span>Поражения</span><strong>{player.losses}</strong></div>
          <div><span>Win rate</span><strong>{player.winRate}%</strong></div>
        </div>
        <div className="detail-row"><span>Команда</span><strong>{player.teamName || "Без команды"}</strong></div>
        <div className="detail-row"><span>Дата создания</span><strong>{new Date(player.createdAt).toLocaleDateString("ru-RU")}</strong></div>
        <div className="description-block"><span>Описание</span><p>{player.description || "Описание не указано."}</p></div>
      </div>
    </div>
  );
}
