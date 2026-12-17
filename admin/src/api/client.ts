const apiUrl: string =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:4000/api'

type Resource = 'animals' | 'shelters' | 'curators'

export async function getList<T>(resource: Resource): Promise<T[]> {
  const response = await fetch(`${apiUrl}/${resource}`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Ошибка загрузки ${resource}: HTTP ${response.status}`)
  }

  const data: unknown = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Сервер вернул данные в неожиданном формате')
  }

  return data
}

export class ApiError extends Error {
  fields: Record<string, string>

  constructor(message: string, fields: Record<string, string> = {}) {
    super(message)
    this.fields = fields
  }
}

export function changedFields<T extends object>(before: T, after: T): Partial<T> {
  const changes: Partial<T> = {}

  for (const key of Object.keys(after) as (keyof T)[]) {
    if (after[key] !== before[key]) {
      changes[key] = after[key]
    }
  }

  return changes
}

export async function saveRecord<T extends { id: number }>(
  resource: Resource,
  data: object,
  id?: number,
): Promise<T> {
  const url = id === undefined ? `${apiUrl}/${resource}` : `${apiUrl}/${resource}/${id}`

  const response = await fetch(url, {
    method: id === undefined ? 'POST' : 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError(
      result?.message || `Не удалось сохранить запись (HTTP ${response.status})`,
      result?.errors ?? {},
    )
  }

  if (!Number.isInteger(result?.id) || (id !== undefined && result.id !== id)) {
    throw new ApiError('Не удалось подтвердить сохранение. Обновите список перед повторной попыткой.')
  }

  return result
}
