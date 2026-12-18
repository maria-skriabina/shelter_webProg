"use client";

import { useState } from "react";
import type { Animal, Shelter } from "@/types";
import AnimalCard from "@/components/AnimalCard";

interface AnimalCatalogProps {
  animals: Animal[];
  shelters: Shelter[];
}

export default function AnimalCatalog({
  animals,
  shelters,
}: AnimalCatalogProps) {
  const [search, setSearch] = useState("");
  const [species, setSpecies] = useState("");
  const [gender, setGender] = useState("");
  const [shelterId, setShelterId] = useState("");
  const [status, setStatus] = useState("");

  const filteredAnimals = animals.filter((animal) => {
    return (
      animal.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (species === "" || animal.species === species) &&
      (gender === "" || animal.gender === gender) &&
      (shelterId === "" || String(animal.shelterId) === shelterId) &&
      (status === "" || animal.status === status)
    );
  });

  function resetFilters() {
    setSearch("");
    setSpecies("");
    setGender("");
    setShelterId("");
    setStatus("");
  }

  return (
    <>
      <div className="catalog-filters">
        <div className="filter-field">
          <label htmlFor="search">Поиск по кличке</label>
          <input
            id="search"
            type="search"
            placeholder="Введите кличку питомца"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filters-grid">
          <div className="filter-field">
            <label htmlFor="species">Вид животного</label>
            <select
              id="species"
              value={species}
              onChange={(event) => setSpecies(event.target.value)}
            >
              <option value="">Все животные</option>
              <option value="Кошка">Кошки</option>
              <option value="Собака">Собаки</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="gender">Пол</label>
            <select
              id="gender"
              value={gender}
              onChange={(event) => setGender(event.target.value)}
            >
              <option value="">Любой</option>
              <option value="Мальчик">Мальчик</option>
              <option value="Девочка">Девочка</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="shelter">Приют</label>
            <select
              id="shelter"
              value={shelterId}
              onChange={(event) => setShelterId(event.target.value)}
            >
              <option value="">Все приюты</option>

              {shelters.map((shelter) => (
                <option
                  key={shelter.id}
                  value={String(shelter.id)}
                >
                  {shelter.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="status">Статус</label>
            <select
              id="status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">Все статусы</option>
              <option value="Ищет дом">Ищет дом</option>
              <option value="На лечении">На лечении</option>
              <option value="Нашёл семью">Нашёл семью</option>
            </select>
          </div>
        </div>

        <div className="filter-actions">
          <p>Найдено животных: {filteredAnimals.length}</p>

          <button
            type="button"
            className="secondary-button"
            onClick={resetFilters}
          >
            Сбросить фильтры
          </button>
        </div>
      </div>

      {animals.length === 0 ? (
        <div className="empty-state">
          В каталоге пока нет питомцев.
        </div>
      ) : filteredAnimals.length === 0 ? (
        <div className="empty-state">
          <p>По вашему запросу ничего не найдено.</p>
          <button
            type="button"
            className="secondary-button"
            onClick={resetFilters}
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="animals-grid">
          {filteredAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </>
  );
}