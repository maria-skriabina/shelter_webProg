import { Router } from "express";
import { prisma } from "../db.ts";
import { Prisma } from "../generated/prisma/client.ts";
import {
  animalPatchSchema,
  animalSchema,
  getFieldErrors,
  parseId,
} from "../validation.ts";

const router = Router();
const animalRelations = { shelter: true, curator: true };

async function getAnimalRelationErrors(data: { shelterId?: number; curatorId?: number }) {
  const errors: Record<string, string> = {};

  if (data.shelterId !== undefined) {
    const shelter = await prisma.shelter.findUnique({
      where: { id: data.shelterId },
      select: { id: true },
    });

    if (shelter === null) {
      errors.shelterId = "Выберите существующий приют";
    }
  }

  if (data.curatorId !== undefined) {
    const curator = await prisma.curator.findUnique({
      where: { id: data.curatorId },
      select: { id: true },
    });

    if (curator === null) {
      errors.curatorId = "Выберите существующего куратора";
    }
  }

  return errors;
}

router.get("/", async (req, res) => {
  const animals = await prisma.animal.findMany({
    orderBy: { id: "asc" },
    include: animalRelations,
  });

  return res.json(animals);
});

router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "ID должен быть положительным целым числом",
      errors: {},
    });
  }

  const animal = await prisma.animal.findUnique({
    where: { id },
    include: animalRelations,
  });

  if (animal === null) {
    return res.status(404).json({
      message: "Запись не найдена",
      errors: {},
    });
  }

  return res.json(animal);
});

router.post("/", async (req, res) => {
  const result = animalSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Проверьте поля формы",
      errors: getFieldErrors(result.error.issues),
    });
  }

  const errors = await getAnimalRelationErrors(result.data);

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: "Проверьте поля формы",
      errors,
    });
  }

  const animal = await prisma.animal.create({
    data: result.data,
    include: animalRelations,
  });

  return res.status(201).json(animal);
});

router.patch("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "ID должен быть положительным целым числом",
      errors: {},
    });
  }

  const result = animalPatchSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Проверьте поля формы",
      errors: getFieldErrors(result.error.issues),
    });
  }

  if (Object.keys(result.data).length === 0) {
    return res.status(400).json({
      message: "Передайте хотя бы одно поле для изменения",
      errors: {},
    });
  }

  const errors = await getAnimalRelationErrors(result.data);

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: "Проверьте поля формы",
      errors,
    });
  }

  try {
    const animal = await prisma.animal.update({
      where: { id },
      data: result.data,
      include: animalRelations,
    });

    return res.status(200).json(animal);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return res.status(404).json({
        message: "Запись не найдена",
        errors: {},
      });
    }

    throw error;
  }
});

export default router;
