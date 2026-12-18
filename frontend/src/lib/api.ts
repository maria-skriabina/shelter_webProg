import type {
  Animal,
  Shelter,
  Curator
} from "@/types";

const API_URL = process.env.API_URL;

export class ApiError extends Error {
  constructor(public status: number) {
    super(`Ошибка API: ${status}`);
    this.name = "ApiError";
  }
}

async function getData<T>(path: string): Promise<T> {
  if (!API_URL) {
    throw new Error("Не задана переменная API_URL");
  }

  const response = await fetch(`${API_URL}${path}`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return (await response.json()) as T;
}

export function getAnimals(): Promise<Animal[]> {
  return getData<Animal[]>("/animals");
}

export function getShelters(): Promise<Shelter[]> {
  return getData<Shelter[]>("/shelters");
}

export function getCurators(): Promise<Curator[]> {
  return getData<Curator[]>("/curators");
}

export async function getAnimal(
  id: number
): Promise<Animal | null> {
  try {
    return await getData<Animal>(`/animals/${id}`);
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.status === 404
    ) {
      return null;
    }

    throw error;
  }
}