import curators from '../mock/curators.json'
import type { Curator } from '../types'

export async function getCurators(): Promise<Curator[]> {
  return structuredClone(curators)
}