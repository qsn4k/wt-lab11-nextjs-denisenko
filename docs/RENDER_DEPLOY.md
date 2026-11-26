# Деплой WT-11 на Render с базой из ЛР7

## До создания сервиса

- Проект должен быть загружен в отдельный GitHub-репозиторий.
- У существующей PostgreSQL из ЛР7 должна быть доступна запись `Players`.
- Не создавайте новую БД и не запускайте миграции.

## Создание Web Service

1. Render Dashboard → New → Web Service.
2. Подключите GitHub и выберите репозиторий.
3. Runtime: Node; Branch: main; Root Directory: пустая строка.
4. Build Command: `npm install && npm run build`.
5. Start Command: `npm start`.
6. Создайте сервис и дождитесь первого успешного деплоя, чтобы получить его публичный URL.

## Environment

Добавьте в Settings → Environment:

- `DATABASE_URL` — Internal Database URL существующей PostgreSQL ЛР7 из меню Connect.
- `PGSSL` — `false` для Internal Database URL.
- `APP_URL` — публичный URL созданного сервиса, например `https://wt-lab11-nextjs-players.onrender.com`.

Web Service и PostgreSQL должны находиться в одном аккаунте/workspace и одном регионе Render. При использовании External Database URL используйте `PGSSL=true`, так как внешние подключения требуют TLS.

После изменения переменных выполните Save, Build & Deploy.

## Проверка

- `https://<service>.onrender.com/api/db-test`
- `https://<service>.onrender.com/api/players`
- `https://<service>.onrender.com/players`

В `/api/db-test` ожидается `status: ok`, `database` с именем существующей БД и `table: Players`.
