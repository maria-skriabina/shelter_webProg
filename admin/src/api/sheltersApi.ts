import type { Shelter, ShelterInput } from '../types'
import { changedFields, getList, saveRecord } from './client'

export function getShelters(): Promise<Shelter[]> {
  return getList<Shelter>('shelters')
}

export function createShelter(
  data: ShelterInput
): Promise<Shelter> {
  return saveRecord<Shelter>('shelters', data)
}

export async function updateShelter(
  shelter: Shelter,
  data: ShelterInput,
): Promise<Shelter | null> {
  const changes = changedFields<ShelterInput>(shelter, data)

  if (Object.keys(changes).length === 0) {
    return null
  }

  return saveRecord<Shelter>('shelters', changes, shelter.id)
}