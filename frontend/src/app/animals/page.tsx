import { getAnimals, getShelters } from "@/lib/api";
import AnimalCatalog from "@/components/AnimalCatalog";

export const dynamic = "force-dynamic";

export default async function AnimalsPage() {
  const data = await Promise.all([
    getAnimals(),
    getShelters(),
  ]).catch((error) => {
    console.error(error);
    return null;
  });

  return (
    <main className="catalog-page">
      <div className="page-heading">
        <h1>Наши питомцы</h1>
        <p>Найди друга, который ждёт именно тебя.</p>
      </div>

      {data === null ? (
        <div className="empty-state">
          Не удалось загрузить каталог. Попробуйте обновить страницу.
        </div>
      ) : (
        <AnimalCatalog
          animals={data[0]}
          shelters={data[1]}
        />
      )}
    </main>
  );
}