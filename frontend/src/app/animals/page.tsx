import { getAnimals } from "@/lib/api";

export default async function AnimalsPage() {
  const animals = await getAnimals().catch((error) => {
    console.error(error);
    return null;
  });

  return (
    <main>
      <h1>Наши питомцы</h1>

      {animals === null ? (
        <p className="empty-state">
          Не удалось загрузить питомцев.
        </p>
      ) : animals.length === 0 ? (
        <p className="empty-state">
          В каталоге пока нет питомцев.
        </p>
      ) : (
        <div className="record-grid">
          {animals.map((animal) => (
            <article key={animal.id} className="record-card">
              <h2>{animal.name}</h2>

              <p>Вид: {animal.species}</p>
              <p>Возраст: {animal.ageMonths} месяцев</p>
              <p>Статус: {animal.status}</p>
              <p>Приют: {animal.shelter.name}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}