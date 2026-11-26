import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tournament Hub | WT-11 Next.js",
  description: "Учебное Next.js-приложение с данными игроков из PostgreSQL ЛР7.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/" aria-label="Tournament Hub — главная">
              <span className="brand-mark">TH</span>
              <span>Tournament Hub</span>
            </Link>
            <nav className="main-nav" aria-label="Основная навигация">
              <Link href="/">Главная</Link>
              <Link href="/about">О приложении</Link>
              <Link href="/players">Игроки</Link>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <span>WT-11 · Web-технологии · Next.js</span>
            <span>Данные: PostgreSQL wt_lab7 / Players</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
