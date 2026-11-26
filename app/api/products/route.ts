// Совместимый API-маршрут из исходной методички WT-11.
// Возвращает данные игроков из той же таблицы Players, а не товары.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export { GET } from "../players/route";
