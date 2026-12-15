import "dotenv/config";
import { readFile } from "node:fs/promises";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.ts";

const seedPath = process.argv[2];
if (!seedPath) {
  throw new Error("Передай путь к seed.json при запуске скрипта.");
}

const seed = JSON.parse(await readFile(seedPath, "utf8"));
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

try {
  await prisma.$transaction(async (db) => {
    if (
      (await db.shelter.count()) ||
      (await db.curator.count()) ||
      (await db.animal.count())
    ) {
      throw new Error(
        "В таблицах уже есть записи. Начальные данные не загружены.",
      );
    }

    const shelterIds = new Map();
    for (const { id, ...fields } of seed.shelters) {
      const shelter = await db.shelter.create({ data: fields });
      shelterIds.set(id, shelter.id);
    }

    const curatorIds = new Map();
    for (const { id, ...fields } of seed.curators) {
      const curator = await db.curator.create({ data: fields });
      curatorIds.set(id, curator.id);
    }

    for (const { id, shelterId, curatorId, ...fields } of seed.animals) {
      await db.animal.create({
        data: {
          ...fields,
          shelterId: shelterIds.get(shelterId),
          curatorId: curatorIds.get(curatorId),
        },
      });
    }
  });

  console.log("Начальные данные загружены.");
} finally {
  await prisma.$disconnect();
}
