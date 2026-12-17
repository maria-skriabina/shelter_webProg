import express from "express";
import animalsRouter from "./routes/animals.js";
import sheltersRouter from "./routes/shelters.js";
import curatorsRouter from "./routes/curators.js";
import cors from "cors";

const app = express();
const port = 4000;

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:5174",
    ],
    methods: ["GET", "POST", "PATCH", "OPTIONS"],
  }),
);
app.use("/api/animals", animalsRouter);
app.use("/api/shelters", sheltersRouter);
app.use("/api/curators", curatorsRouter);

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Тело запроса должно содержать корректный JSON",
      errors: {},
    });
  }

  console.error(error);

  return res.status(500).json({
    message: "Внутренняя ошибка сервера",
    errors: {},
  });
});

app.listen(port, () => {
  console.log(`API запущен на http://localhost:${port}`);
});
