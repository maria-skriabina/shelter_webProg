import Link from "next/link";
import type { Animal, AnimalStatus } from "@/types";
import { formatAge } from "@/lib/formatAge";
import PetImage from "@/components/PetImage";

interface AnimalCardProps {
  animal: Animal;
}

const statusClasses: Record<AnimalStatus, string> = {
  "Ищет дом": "status-home",
  "На лечении": "status-treatment",
  "Нашёл семью": "status-adopted",
};

export default function AnimalCard({
  animal,
}: AnimalCardProps) {
  return (
    <article className="animal-card">
      <PetImage
        imageUrl={animal.imageUrl}
        name={animal.name}
      />

      <div className="animal-card-content">
        <span
          className={`animal-status ${statusClasses[animal.status]}`}
        >
          {animal.status}
        </span>

        <h3>{animal.name}</h3>

        <p className="animal-card-info">
          {animal.species} · {formatAge(animal.ageMonths)}
        </p>

        <p className="animal-card-info">
          {animal.gender}
        </p>

        <p className="animal-card-shelter">
          Приют: {animal.shelter.name}
        </p>

        <Link
          href={`/animals/${animal.id}`}
          className="primary-button animal-card-link"
        >
          Подробнее
        </Link>
      </div>
    </article>
  );
}