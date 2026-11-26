import Link from "next/link";
import type { Player } from "@/lib/players";

type PlayerCardProps = {
  player: Player;
};

export default function PlayerCard({ player }: PlayerCardProps) {
  return (
    <article className="player-card">
      <div className="player-card-top">
        <div className="player-avatar" aria-hidden="true">{player.nickname.slice(0, 2).toUpperCase()}</div>
        <div className="player-identity">
          <h2>{player.nickname}</h2>
          <span className="game-label">{player.game}</span>
        </div>
        <div className="rating-block">
          <span>РЕЙТИНГ</span>
          <strong>{player.rating.toLocaleString("ru-RU")}</strong>
        </div>
      </div>
      <div className="player-stats">
        <div><strong>{player.wins}</strong><span>Победы</span></div>
        <div><strong>{player.losses}</strong><span>Поражения</span></div>
        <div><strong>{player.winRate.toLocaleString("ru-RU")}%</strong><span>Win rate</span></div>
      </div>
      <div className="player-card-bottom">
        <span className="team-label">{player.teamName || "Без команды"}</span>
        <Link className="text-link" href={`/players/${player.id}`}>Профиль игрока ↗</Link>
      </div>
    </article>
  );
}
