import shelters from '../mock/shelters.json'

export async function getShelters() {
  return structuredClone(shelters)
}