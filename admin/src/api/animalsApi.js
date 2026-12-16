import animals from '../mock/animals.json'

export async function getAnimals() {
  return structuredClone(animals)
}