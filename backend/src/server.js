import express from "express";
import { prisma } from "./db.js";

const app = express();
const port = 4000;

app.use(express.json());

function parseId(rawId) {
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

app.get("/api/animals", async (req, res) => {
  const animals = await prisma.animal.findMany({
    orderBy: { id: "asc" },
    include: { shelter: true, curator: true },
  });

  return res.json(animals);
});

app.get("/api/shelters", async (req, res) => {
  const shelters = await prisma.shelter.findMany({
    orderBy: { id: "asc" },
  });

  return res.json(shelters);
});

app.get("/api/curators", async (req, res) => {
  const curators = await prisma.curator.findMany({
    orderBy: { id: "asc" },
  });

  return res.json(curators);
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/animals/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "ID должен быть положительным целым числом",
      errors: {},
    });
  }

  try {
    const animal = await prisma.animal.findUnique({
      where: { id },
      include: { shelter: true, curator: true },
    });

    if (animal === null) {
      return res.status(404).json({
        message: "Запись не найдена",
        errors: {},
      });
    }

    return res.json(animal);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Внутренняя ошибка сервера",
      errors: {},
    });
  }
});

app.patch("/api/animals/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "ID должен быть положительным целым числом",
      errors: {},
    });
  }

  const body = req.body;
  if (
    !body ||
    Array.isArray(body) ||
    Object.keys(body).length !== 1 ||
    !Object.hasOwn(body, "status")
  ) {
    return res.status(400).json({
      message: "Передайте одно поле status",
      errors: {},
    });
  }

  const status = typeof body.status === "string" ? body.status.trim() : null;
  const allowedStatuses = ["Ищет дом", "На лечении", "Нашёл семью"];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: "Проверьте поля формы",
      errors: { status: "Выберите допустимый статус" },
    });
  }

  try {
    const animal = await prisma.animal.update({
      where: { id },
      data: { status },
      include: { shelter: true, curator: true },
    });

    return res.json(animal);
  } catch (error) {
    if (error?.code === "P2025") {
      return res.status(404).json({
        message: "Запись не найдена",
        errors: {},
      });
    }

    console.error(error);
    return res.status(500).json({
      message: "Внутренняя ошибка сервера",
      errors: {},
    });
  }
});

async function sendRecordById(req, res, model) {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "ID должен быть положительным целым числом",
      errors: {},
    });
  }

  const record = await model.findUnique({ where: { id } });

  if (record === null) {
    return res.status(404).json({
      message: "Запись не найдена",
      errors: {},
    });
  }

  return res.json(record);
}

app.get("/api/shelters/:id", (req, res) => {
  return sendRecordById(req, res, prisma.shelter);
});

app.get("/api/curators/:id", (req, res) => {
  return sendRecordById(req, res, prisma.curator);
});

app.use((error, req, res, next) => {
  console.error(error);

  return res.status(500).json({
    message: "Внутренняя ошибка сервера",
    errors: {},
  });
});

app.listen(port, () => {
  console.log(`API запущен на http://localhost:${port}`);
});
