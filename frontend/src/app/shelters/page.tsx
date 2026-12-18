import { getShelters } from "@/lib/api";
import PetImage from "@/components/PetImage";

export const dynamic = "force-dynamic";

export default async function SheltersPage() {
  const shelters = await getShelters().catch((error) => {
    console.error(error);
    return null;
  });

  return (
    <main className="directory-page">
      <div className="page-heading">
        <h1>Наши приюты</h1>
        <p>Познакомься с местами, где заботятся о питомцах.</p>
      </div>

      {shelters === null ? (
        <div className="empty-state">
          Не удалось загрузить информацию о приютах.
          Попробуйте обновить страницу.
        </div>
      ) : shelters.length === 0 ? (
        <div className="empty-state">
          Информация о приютах пока отсутствует.
        </div>
      ) : (
        <div className="directory-grid">
          {shelters.map((shelter) => (
            <article
              key={shelter.id}
              className="directory-card"
            >
              <PetImage
                imageUrl={shelter.imageUrl}
                name={shelter.name}
              />

              <div className="directory-card-content">
                <h2>{shelter.name}</h2>

                <p className="directory-description">
                  {shelter.description || "Описание пока отсутствует."}
                </p>

                <div className="directory-contacts">
                  <div>
                    <h3>Адрес</h3>
                    <p>{shelter.address}</p>
                  </div>

                  <div>
                    <h3>Телефон</h3>
                    <a href={`tel:${shelter.phone}`}>
                      {shelter.phone}
                    </a>
                  </div>

                  <div>
                    <h3>Часы работы</h3>
                    <p>{shelter.workingHours}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}