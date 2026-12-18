export type AnimalSpecies = 'Кошка' | 'Собака'

export type AnimalGender = 'Мальчик' | 'Девочка'

export type AnimalStatus =
  | 'Ищет дом'
  | 'На лечении'
  | 'Нашёл семью'

export interface ShelterInput {
  name: string
  address: string
  phone: string
  workingHours: string
  description: string
  imageUrl: string | null
}

export interface Shelter extends ShelterInput {
  id: number
}

export interface CuratorInput {
  name: string
  phone: string
  email: string
  description: string
  imageUrl: string | null
}

export interface Curator extends CuratorInput {
  id: number
}

export interface AnimalInput {
  name: string
  species: AnimalSpecies
  breed: string | null
  ageMonths: number
  gender: AnimalGender
  description: string
  imageUrl: string | null
  status: AnimalStatus
  shelterId: number
  curatorId: number
}

export interface Animal extends AnimalInput {
  id: number
  shelter: Shelter
  curator: Curator
}