import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <Link href="/" className="logo">
            <span className="logo-icon">🐾</span>
            <span>Лапки!</span>
          </Link>

          <p className="footer-description">
            Помогаем питомцам из приютов найти новый дом.
          </p>
        </div>

        <nav className="footer-navigation" aria-label="Меню подвала">
          <Link href="/animals">Питомцы</Link>
          <Link href="/shelters">Приюты</Link>
          <Link href="/curators">Кураторы</Link>
        </nav>
      </div>
    </footer>
  );
}