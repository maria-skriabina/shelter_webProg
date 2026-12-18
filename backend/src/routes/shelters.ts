import { Router } from "express";
import { prisma } from "../db.ts";
import { Prisma } from "../generated/prisma/client.ts";
import { sendRecordById } from "./sendRecordById.ts";
import {
  getFieldErrors,
  parseId,
  shelterPatchSchema,
  shelterSchema,
} from "../validation.ts";

const router = Router();

router.get("/", async (req, res) => {
  const shelters = await prisma.shelter.findMany({
    orderBy: { id: "asc" },
  });

  return res.json(shelters);
});

router.get("/:id", (req, res) => {
  return sendRecordById(req, res, prisma.shelter);
});

router.post("/", async (req, res) => {
  const result = shelterSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Проверьте поля формы",
      errors: getFieldErrors(result.error.issues),
    });
  }

  const shelter = await prisma.shelter.create({
    data: result.data,
  });

  return res.status(201).json(shelter);
});

router.patch("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "ID должен быть положительным целым числом",
      errors: {},
    });
  }

  const result = shelterPatchSchema.safeParse(req.body);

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

  try {
    const shelter = await prisma.shelter.update({
      where: { id },
      data: result.data,
    });

    return res.status(200).json(shelter);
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
