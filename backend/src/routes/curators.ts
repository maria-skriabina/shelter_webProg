import { Router } from "express";
import { prisma } from "../db.ts";
import { Prisma } from "../generated/prisma/client.ts";
import { sendRecordById } from "./sendRecordById.ts";
import {
  curatorPatchSchema,
  curatorSchema,
  getFieldErrors,
  parseId,
} from "../validation.ts";

const router = Router();

router.get("/", async (req, res) => {
  const curators = await prisma.curator.findMany({
    orderBy: { id: "asc" },
  });

  return res.json(curators);
});

router.get("/:id", (req, res) => {
  return sendRecordById(req, res, prisma.curator);
});

router.post("/", async (req, res) => {
  const result = curatorSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Проверьте поля формы",
      errors: getFieldErrors(result.error.issues),
    });
  }

  const curator = await prisma.curator.create({
    data: result.data,
  });

  return res.status(201).json(curator);
});

router.patch("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "ID должен быть положительным целым числом",
      errors: {},
    });
  }

  const result = curatorPatchSchema.safeParse(req.body);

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
    const curator = await prisma.curator.update({
      where: { id },
      data: result.data,
    });

    return res.status(200).json(curator);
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
