import Link from "next/link";

export default function HomePage() {
  return (
    <div className="page-content">
      <section className="hero">
        <div className="eyebrow">WT-11 · ОБЗОРНАЯ РАБОТА С NEXT.JS</div>
        <h1>Профили игроков<br /><span className="accent-text">в Tournament Hub</span></h1>
        <p className="hero-copy">
          Учебное веб-приложение на Next.js и React. Оно показывает записи из существующей
          базы PostgreSQL, созданной в лабораторной работе № 7.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/players">Открыть игроков <span aria-hidden="true">→</span></Link>
          <Link className="button button-secondary" href="/about">О лабораторной</Link>
        </div>
      </section>

      <section className="feature-grid" aria-label="Возможности приложения">
        <article className="feature-card">
          <div className="feature-number">01</div>
          <h2>App Router</h2>
          <p>Страницы и API-маршруты формируются из структуры каталога <code>app</code>.</p>
        </article>
        <article className="feature-card">
          <div className="feature-number">02</div>
          <h2>Серверные данные</h2>
          <p>Страница игроков получает JSON от собственного API на стороне сервера.</p>
        </article>
        <article className="feature-card">
          <div className="feature-number">03</div>
          <h2>Одна база данных</h2>
          <p>Используется таблица <code>Players</code> из БД <code>wt_lab7</code> без миграций.</p>
        </article>
      </section>

      <section className="bottom-callout">
        <div>
          <div className="eyebrow">ПОДКЛЮЧЕНИЕ К ЛР7</div>
          <h2>Те же данные, новый интерфейс</h2>
          <p>Приложение читает никнеймы, игры, рейтинг, победы, поражения и команды из PostgreSQL.</p>
        </div>
        <Link className="text-link" href="/api/db-test">Проверить базу данных ↗</Link>
      </section>
    </div>
  );
}
