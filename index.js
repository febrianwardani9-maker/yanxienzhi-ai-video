import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fal } from "@fal-ai/client";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors());
app.use(express.json({ limit: "2mb" }));

if (process.env.FAL_KEY) {
  fal.config({ credentials: process.env.FAL_KEY });
}

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/generate", async (req, res) => {
  try {
    const prompt = String(req.body?.prompt || "").trim();
    if (!prompt) return res.status(400).json({ error: "Tulis deskripsi video terlebih dahulu." });
    if (!process.env.FAL_KEY || !process.env.FAL_MODEL) {
      return res.status(500).json({ error: "FAL_KEY dan FAL_MODEL belum diatur di server." });
    }

    // Each Fal.ai model can require different input fields.
    // This starter sends a standard text-to-video prompt.
    const result = await fal.subscribe(process.env.FAL_MODEL, {
      input: { prompt },
      logs: true
    });

    res.json({ result: result.data ?? result });
  } catch (error) {
    console.error("Fal.ai generation error:", error);
    res.status(500).json({ error: error?.message || "Gagal membuat video. Periksa model dan konfigurasi Fal.ai." });
  }
});

const clientDist = path.resolve(__dirname, "../client/dist");
app.use(express.static(clientDist));
app.get("*", (_req, res) => res.sendFile(path.join(clientDist, "index.html")));

app.listen(port, () => console.log(`YANXIENZHI AI VIDEO running on ${port}`));
