import Link from "next/link";

export default function AnimalNotFound() {
  return (
    <main className="not-found-page">
      <h1>Питомец не найден</h1>

      <p>
        Возможно, такого питомца не существует
        или информация о нём больше недоступна.
      </p>

      <Link href="/animals" className="primary-button">
        Вернуться к каталогу
      </Link>
    </main>
  );
}