import { getCurators } from "@/lib/api";
import PetImage from "@/components/PetImage";

export const dynamic = "force-dynamic";

export default async function CuratorsPage() {
  const curators = await getCurators().catch((error) => {
    console.error(error);
    return null;
  });

  return (
    <main className="directory-page">
      <div className="page-heading">
        <h1>Наши кураторы</h1>
        <p>Люди, которые помогают питомцам обрести семью.</p>
      </div>

      {curators === null ? (
        <div className="empty-state">
          Не удалось загрузить информацию о кураторах.
          Попробуйте обновить страницу.
        </div>
      ) : curators.length === 0 ? (
        <div className="empty-state">
          Информация о кураторах пока отсутствует.
        </div>
      ) : (
        <div className="directory-grid">
          {curators.map((curator) => (
            <article
              key={curator.id}
              className="directory-card"
            >
              <PetImage
                imageUrl={curator.imageUrl}
                name={curator.name}
              />

              <div className="directory-card-content">
                <h2>{curator.name}</h2>

                <p className="directory-description">
                  {curator.description || "Описание пока отсутствует."}
                </p>

                <div className="directory-contacts">
                  <div>
                    <h3>Телефон</h3>
                    <a href={`tel:${curator.phone}`}>
                      {curator.phone}
                    </a>
                  </div>

                  <div>
                    <h3>Электронная почта</h3>
                    <a href={`mailto:${curator.email}`}>
                      {curator.email}
                    </a>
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