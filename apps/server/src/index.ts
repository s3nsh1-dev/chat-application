import express from "express";
import cors from "cors";
import { API_BASE_PATH } from "@chat-app/shared";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

app.get(`${API_BASE_PATH}/health`, (_req, res) => {
  res.json({ status: "ok", service: "chat-server" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
