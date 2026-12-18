import type { Animal, AnimalInput } from '../types'
import { ApiError, changedFields, getList, saveRecord } from './client'

function checkAnimal(animal: Animal): Animal {
  if (!['Кошка', 'Собака'].includes(animal.species)) {
    throw new ApiError('Неизвестный вид животного')
  }

  if (!['Мальчик', 'Девочка'].includes(animal.gender)) {
    throw new ApiError('Неизвестный пол животного')
  }

  if (!['Ищет дом', 'На лечении', 'Нашёл семью'].includes(animal.status)) {
    throw new ApiError('Неизвестный статус животного')
  }

  if (
    !animal.shelter || animal.shelter.id !== animal.shelterId ||
    !animal.curator || animal.curator.id !== animal.curatorId
  ) {
    throw new ApiError('Не удалось подтвердить приют и куратора. Обновите список животных.')
  }

  return animal
}

export async function getAnimals(): Promise<Animal[]> {
  const animals = await getList<Animal>('animals')
  return animals.map(checkAnimal)
}

export async function createAnimal(data: AnimalInput): Promise<Animal> {
  const created = await saveRecord<Animal>('animals', data)
  return checkAnimal(created)
}

export async function updateAnimal(
  animal: Animal,
  data: AnimalInput,
): Promise<Animal | null> {
  const changes = changedFields<AnimalInput>(animal, data)

  if (Object.keys(changes).length === 0) {
    return null
  }

  const updated = await saveRecord<Animal>('animals', changes, animal.id)
  return checkAnimal(updated)
}
