import animals from '../mock/animals.json'
import type { Animal } from '../types'

export async function getAnimals(): Promise<Animal[]> {
  return structuredClone(animals).map((animal): Animal => {
    const { species, gender, status } = animal

    if (species !== 'Кошка' && species !== 'Собака') {
      throw new Error(`Неизвестный вид животного: ${species}`)
    }

    if (gender !== 'Мальчик' && gender !== 'Девочка') {
      throw new Error(`Неизвестный пол животного: ${gender}`)
    }

    if (
      status !== 'Ищет дом' &&
      status !== 'На лечении' &&
      status !== 'Нашёл семью'
    ) {
      throw new Error(`Неизвестный статус животного: ${status}`)
    }

    return { ...animal, species, gender, status }
  })
}