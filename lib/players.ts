export type Player = {
  id: number;
  nickname: string;
  game: string;
  rating: number;
  wins: number;
  losses: number;
  createdAt: string;
  teamName: string;
  description: string;
  winRate: number;
};

export type PlayerRow = Omit<Player, "winRate"> & { createdAt: Date | string };

export function addWinRate(row: PlayerRow): Player {
  const totalGames = Number(row.wins) + Number(row.losses);
  const winRate = totalGames === 0 ? 0 : Math.round((Number(row.wins) * 10000) / totalGames) / 100;

  return {
    ...row,
    id: Number(row.id),
    rating: Number(row.rating),
    wins: Number(row.wins),
    losses: Number(row.losses),
    createdAt: new Date(row.createdAt).toISOString(),
    winRate,
  };
}
