import type { Curator, CuratorInput } from '../types'
import { changedFields, getList, saveRecord } from './client'

export function getCurators(): Promise<Curator[]> {
  return getList<Curator>('curators')
}

export function createCurator(
  data: CuratorInput
): Promise<Curator> {
  return saveRecord<Curator>('curators', data)
}

export async function updateCurator(
  curator: Curator,
  data: CuratorInput,
): Promise<Curator | null> {
  const changes = changedFields<CuratorInput>(curator, data)

  if (Object.keys(changes).length === 0) {
    return null
  }

  return saveRecord<Curator>('curators', changes, curator.id)
}
