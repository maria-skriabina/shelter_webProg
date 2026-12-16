import curators from '../mock/curators.json'

export async function getCurators() {
  return structuredClone(curators)
}