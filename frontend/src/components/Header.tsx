import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <Link href="/" className="logo">
          <span className="logo-icon">🐾</span>
          <span>Лапки!</span>
        </Link>

        <nav className="navigation" aria-label="Основное меню">
          <Link href="/">Главная</Link>
          <Link href="/animals">Питомцы</Link>
          <Link href="/shelters">Приюты</Link>
          <Link href="/curators">Кураторы</Link>
        </nav>

        <Link href="/animals" className="primary-button">
          Найти питомца
        </Link>
      </div>
    </header>
  );
}