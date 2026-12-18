import { z } from "zod";

export function parseId(rawId: string) {
  const id = Number(rawId);

  if (
    !/^\d+$/.test(rawId) ||
    !Number.isSafeInteger(id) ||
    id < 1 ||
    id > 2147483647
  ) {
    return null;
  }

  return id;
}

function requiredText(maxLength: number) {
  return z
    .string({ error: "Введите текст" })
    .trim()
    .min(1, "Поле обязательно")
    .max(maxLength, `Максимум ${maxLength} символов`);
}

const phoneSchema = z
  .string({ error: "Введите телефон" })
  .trim()
  .regex(/^\+7\d{10}$/, "Введите +7 и десять цифр");

const imageUrlSchema = z
  .string({ error: "Введите ссылку на фото" })
  .trim()
  .regex(/^https:\/\//i, "Ссылка должна начинаться с https://")
  .pipe(z.url({ error: "Введите корректную ссылку" }))
  .nullable()
  .optional();

export const shelterSchema = z.strictObject({
  name: requiredText(100),
  address: requiredText(200),
  phone: phoneSchema,
  workingHours: requiredText(100),
  description: requiredText(2000),
  imageUrl: imageUrlSchema,
});

export const shelterPatchSchema = shelterSchema.partial();

export const curatorSchema = z.strictObject({
  name: requiredText(100),
  phone: phoneSchema,
  email: z
    .string({ error: "Введите электронную почту" })
    .trim()
    .max(254, "Максимум 254 символа")
    .regex(
      /^[^\s@]+@[^.\s@]+(?:\.[^.\s@]+)+$/,
      "Введите почту в формате anna@example.org",
    ),
  description: requiredText(2000),
  imageUrl: imageUrlSchema,
});

export const curatorPatchSchema = curatorSchema.partial();

const relationIdSchema = z
  .number({ error: "Введите числовой ID" })
  .int("ID должен быть целым числом")
  .min(1, "ID должен быть больше нуля")
  .max(2147483647, "ID выходит за допустимый диапазон");

export const animalSchema = z.strictObject({
  name: requiredText(100),
  species: z.enum(["Кошка", "Собака"], {
    error: "Выберите вид животного",
  }),
  breed: requiredText(100).nullable().optional(),
  ageMonths: z
    .number({ error: "Введите возраст числом" })
    .int("Возраст должен быть целым числом")
    .min(0, "Возраст не может быть отрицательным")
    .max(360, "Максимальный возраст — 360 месяцев"),
  gender: z.enum(["Мальчик", "Девочка"], {
    error: "Выберите пол животного",
  }),
  description: requiredText(2000),
  imageUrl: imageUrlSchema,
  status: z
    .string()
    .trim()
    .pipe(
      z.enum(["Ищет дом", "На лечении", "Нашёл семью"], {
        error: "Выберите допустимый статус",
      }),
    ),
  shelterId: relationIdSchema,
  curatorId: relationIdSchema,
});

export const animalPatchSchema = animalSchema.partial();

export function getFieldErrors(issues: z.ZodIssue[]) {
  const entries = issues.flatMap((issue) => {
    if (issue.code === "unrecognized_keys") {
      return issue.keys.map((key) => [key, "Неизвестное поле"]);
    }

    const field = issue.path[0];
    return typeof field === "string" ? [[field, issue.message]] : [];
  });

  return Object.fromEntries(entries);
}
