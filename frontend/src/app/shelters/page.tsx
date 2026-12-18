import { getShelters } from "@/lib/api";

export default async function SheltersPage() {
  const shelters = await getShelters().catch((error) => {
    console.error(error);
    return null;
  });

  return (
    <main>
      <h1>Наши приюты</h1>

      {shelters === null ? (
        <p className="empty-state">
          Не удалось загрузить приюты.
        </p>
      ) : shelters.length === 0 ? (
        <p className="empty-state">
          Информация о приютах пока отсутствует.
        </p>
      ) : (
        <div className="record-grid">
          {shelters.map((shelter) => (
            <article key={shelter.id} className="record-card">
              <h2>{shelter.name}</h2>

              <p>{shelter.description}</p>
              <p>Адрес: {shelter.address}</p>
              <p>Телефон: {shelter.phone}</p>
              <p>Время работы: {shelter.workingHours}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}