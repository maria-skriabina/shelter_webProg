import { parseId } from "../validation.js";

export async function sendRecordById(req, res, model) {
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
