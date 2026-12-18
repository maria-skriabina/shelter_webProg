export type Species = "Кошка" | "Собака";

export type Gender = "Мальчик" | "Девочка";

export type AnimalStatus =
  | "Ищет дом"
  | "На лечении"
  | "Нашёл семью";

export interface Shelter {
  id: number;
  name: string;
  address: string;
  phone: string;
  workingHours: string;
  description: string;
  imageUrl: string | null;
}

export interface Curator {
  id: number;
  name: string;
  phone: string;
  email: string;
  description: string;
  imageUrl: string | null;
}

export interface Animal {
  id: number;
  name: string;
  species: Species;
  breed: string | null;
  ageMonths: number;
  gender: Gender;
  description: string;
  imageUrl: string | null;
  status: AnimalStatus;
  shelterId: number;
  curatorId: number;
  shelter: Shelter;
  curator: Curator;
}