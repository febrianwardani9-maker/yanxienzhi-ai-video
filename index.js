
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fal } from "@fal-ai/client";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

fal.config({
  credentials: process.env.FAL_KEY
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    name: "YANXIENZHI AI VIDEO"
  });
});

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        error: "Deskripsi video belum diisi"
      });
    }

    if (!process.env.FAL_KEY) {
      return res.status(500).json({
        error: "API key belum dipasang"
      });
    }

    const result = await fal.subscribe(
      "fal-ai/wan/v2.2-a14b/text-to-video",
      {
        input: {
          prompt: prompt.trim()
        },
        logs: true
      }
    );

    res.json({
      success: true,
      video: result.data.video.url
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Gagal membuat video AI"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("YANXIENZHI AI VIDEO berjalan di port " + PORT);
});
