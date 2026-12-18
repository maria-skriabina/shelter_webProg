import type { Request, Response } from "express";
import { parseId } from "../validation.ts";

type RecordModel = {
  findUnique(args: { where: { id: number } }): Promise<unknown>;
};

export async function sendRecordById(
  req: Request<{ id: string }>,
  res: Response,
  model: RecordModel,
) {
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
