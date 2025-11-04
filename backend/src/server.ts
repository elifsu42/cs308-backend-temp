import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => {
  console.log(`✅ API running at http://localhost:${port}`);
});
