import { readFile } from "node:fs/promises";
import { prisma } from "./db.ts";
import type { Prisma } from "./generated/prisma/client.ts";

type Seed = {
  shelters: (Prisma.ShelterCreateManyInput & { id: number })[];
  curators: (Prisma.CuratorCreateManyInput & { id: number })[];
  animals: (Prisma.AnimalCreateManyInput & { id: number })[];
};

const seedPath = process.argv[2];
if (!seedPath) {
  throw new Error("Передай путь к seed.json при запуске скрипта.");
}

const seed = JSON.parse(await readFile(seedPath, "utf8")) as Seed;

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

    const shelterIds = new Map<number, number>();
    for (const { id, ...fields } of seed.shelters) {
      const shelter = await db.shelter.create({ data: fields });
      shelterIds.set(id, shelter.id);
    }

    const curatorIds = new Map<number, number>();
    for (const { id, ...fields } of seed.curators) {
      const curator = await db.curator.create({ data: fields });
      curatorIds.set(id, curator.id);
    }

    for (const { id, shelterId, curatorId, ...fields } of seed.animals) {
      const newShelterId = shelterIds.get(shelterId);
      const newCuratorId = curatorIds.get(curatorId);
      if (newShelterId === undefined || newCuratorId === undefined) {
        throw new Error(
          `У питомца с ID ${id} отсутствует приют или куратор в seed.json.`,
        );
      }

      await db.animal.create({
        data: { ...fields, shelterId: newShelterId, curatorId: newCuratorId },
      });
    }
  });

  console.log("Начальные данные загружены.");
} finally {
  await prisma.$disconnect();
}
