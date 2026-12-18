import { getCurators } from "@/lib/api";

export default async function CuratorsPage() {
  const curators = await getCurators().catch((error) => {
    console.error(error);
    return null;
  });

  return (
    <main>
      <h1>Наши кураторы</h1>

      {curators === null ? (
        <p className="empty-state">
          Не удалось загрузить кураторов.
        </p>
      ) : curators.length === 0 ? (
        <p className="empty-state">
          Информация о кураторах пока отсутствует.
        </p>
      ) : (
        <div className="record-grid">
          {curators.map((curator) => (
            <article key={curator.id} className="record-card">
              <h2>{curator.name}</h2>

              <p>{curator.description}</p>
              <p>Телефон: {curator.phone}</p>
              <p>Почта: {curator.email}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}