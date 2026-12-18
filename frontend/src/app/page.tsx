import { getAnimals } from "@/lib/api";
import type { Animal } from "@/types";

export default async function HomePage() {
  let animals: Animal[] | null = null;

  try {
    animals = await getAnimals();
  } catch (error) {
    console.error(error);
  }

  if (animals === null) {
    return (
      <main>
        <h1>Приют для животных</h1>

        <p>
          Не удалось загрузить информацию о питомцах.
          Попробуйте обновить страницу.
        </p>
      </main>
    );
  }

  return (
    <main>
      <h1>Приют для животных</h1>

      <p>Наши питомцы</p>

      {animals.length === 0 ? (
        <p>В каталоге пока нет питомцев.</p>
      ) : (
        <ul>
          {animals.map((animal) => (
            <li key={animal.id}>
              <h2>{animal.name}</h2>

              <p>Вид: {animal.species}</p>

              <p>
                Возраст: {animal.ageMonths} месяцев
              </p>

              <p>Пол: {animal.gender}</p>

              <p>Статус: {animal.status}</p>

              <p>Приют: {animal.shelter.name}</p>

              <p>Куратор: {animal.curator.name}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}