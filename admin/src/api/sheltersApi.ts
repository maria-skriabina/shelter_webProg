import shelters from '../mock/shelters.json'
import type { Shelter } from '../types'

export async function getShelters(): Promise<Shelter[]> {
  return structuredClone(shelters)
}