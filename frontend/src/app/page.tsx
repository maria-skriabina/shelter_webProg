import Image from "next/image";
import Link from "next/link";
import { getAnimals } from "@/lib/api";
import AnimalCard from "@/components/AnimalCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const animals = await getAnimals().catch((error) => {
    console.error(error);
    return null;
  });

  const featuredAnimals = animals?.slice(0, 3) ?? [];

  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Твой новый друг уже ждёт тебя!</h1>

          <p>
            Познакомься с питомцами из приютов и помоги
            им обрести любящую семью.
          </p>

          <Link href="/animals" className="primary-button">
            Найти питомца
          </Link>
        </div>

        <div className="hero-photo">
          <Image
            src="/images/hero.jpg"
            alt="Щенок и котёнок"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="eager"
          />
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <h2>Наши питомцы</h2>

          <Link href="/animals" className="text-link">
            Смотреть всех →
          </Link>
        </div>

        {animals === null ? (
          <p className="empty-state">
            Не удалось загрузить информацию о питомцах.
            Попробуйте обновить страницу.
          </p>
        ) : featuredAnimals.length === 0 ? (
          <p className="empty-state">
            В каталоге пока нет питомцев.
          </p>
        ) : (
          <div className="animals-grid">
            {featuredAnimals.map((animal) => (
              <AnimalCard
                key={animal.id}
                animal={animal}
              />
            ))}
          </div>
        )}
      </section>

      <section className="home-section about-section">
        <h2>Как найти своего питомца?</h2>

        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">1</span>
            <h3>Выбери питомца</h3>
            <p>
              Посмотри каталог и найди животное,
              с которым хочешь познакомиться.
            </p>
          </article>

          <article className="step-card">
            <span className="step-number">2</span>
            <h3>Свяжись с куратором</h3>
            <p>
              Узнай больше о питомце и условиях
              знакомства с ним.
            </p>
          </article>

          <article className="step-card">
            <span className="step-number">3</span>
            <h3>Подари ему дом</h3>
            <p>
              Познакомься с животным и обсуди
              возможность его переезда в семью.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}