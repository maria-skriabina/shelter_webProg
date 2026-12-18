import Link from "next/link";
import { notFound } from "next/navigation";
import { getAnimal } from "@/lib/api";
import { formatAge } from "@/lib/formatAge";
import PetImage from "@/components/PetImage";

export const dynamic = "force-dynamic";

interface AnimalPageProps {
  params: Promise<{ id: string }>;
}

export default async function AnimalPage({
  params,
}: AnimalPageProps) {
  const { id } = await params;
  const animalId = Number(id);

  if (
    !/^[1-9]\d*$/.test(id) ||
    !Number.isSafeInteger(animalId) ||
    animalId > 2147483647
  ) {
    notFound();
  }

  const animal = await getAnimal(animalId).catch((error) => {
    console.error(error);
    return undefined;
  });

  if (animal === undefined) {
    return (
      <main>
        <Link href="/animals" className="text-link">
          ← Вернуться к каталогу
        </Link>

        <div className="empty-state">
          Не удалось загрузить информацию о питомце.
          Попробуйте обновить страницу.
        </div>
      </main>
    );
  }

  if (animal === null) {
    notFound();
  }

  return (
    <main className="animal-details-page">
      <Link href="/animals" className="text-link">
        ← Вернуться к каталогу
      </Link>

      <section className="animal-details-main">
        <PetImage
          imageUrl={animal.imageUrl}
          name={animal.name}
        />

        <div className="animal-details-info">
          <h1>{animal.name}</h1>

          <dl className="animal-characteristics">
            <div>
              <dt>Вид животного</dt>
              <dd>{animal.species}</dd>
            </div>

            <div>
              <dt>Порода</dt>
              <dd>{animal.breed || "Не указана"}</dd>
            </div>

            <div>
              <dt>Возраст</dt>
              <dd>{formatAge(animal.ageMonths)}</dd>
            </div>

            <div>
              <dt>Пол</dt>
              <dd>{animal.gender}</dd>
            </div>

            <div>
              <dt>Статус</dt>
              <dd>{animal.status}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="animal-description">
        <h2>О питомце</h2>
        <p>{animal.description || "Описание пока отсутствует."}</p>
      </section>

      <div className="animal-contacts">
        <section className="contact-card shelter-contact">
          <h2>Приют</h2>
          <h3>{animal.shelter.name}</h3>

          <p>
            <strong>Адрес:</strong> {animal.shelter.address}
          </p>

          <p>
            <strong>Телефон:</strong>{" "}
            <a href={`tel:${animal.shelter.phone}`}>
              {animal.shelter.phone}
            </a>
          </p>

          <p>
            <strong>Часы работы:</strong>{" "}
            {animal.shelter.workingHours}
          </p>

          <Link href="/shelters" className="text-link">
            Все приюты →
          </Link>
        </section>

        <section className="contact-card curator-contact">
          <h2>Куратор</h2>
          <h3>{animal.curator.name}</h3>

          <p>
            <strong>Телефон:</strong>{" "}
            <a href={`tel:${animal.curator.phone}`}>
              {animal.curator.phone}
            </a>
          </p>

          <p>
            <strong>Электронная почта:</strong>{" "}
            <a href={`mailto:${animal.curator.email}`}>
              {animal.curator.email}
            </a>
          </p>

          <Link href="/curators" className="text-link">
            Все кураторы →
          </Link>
        </section>
      </div>
    </main>
  );
}