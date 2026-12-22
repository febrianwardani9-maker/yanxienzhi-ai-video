import { useState } from "react";
import "../../style.css";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("cinematic");
  const [duration, setDuration] = useState("5s");
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [resultUrl, setResultUrl] = useState("");

  async function handleGenerate(e) {
    e.preventDefault();
    setErrorMsg("");

    if (!prompt.trim()) {
      setErrorMsg("Isi dulu prompt videonya.");
      return;
    }

    setStatus("loading");

    try {
      const apiUrl = import.meta.env.VITE_API_URL;

      if (!apiUrl) {
        // Mode preview lokal/awal kalau belum menghubungkan backend/API
        await new Promise((r) => setTimeout(r, 1200));
        setResultUrl("");
        setStatus("preview");
        return;
      }

      const res = await fetch(`${apiUrl}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style, duration }),
      });

      if (!res.ok) {
        throw new Error(`Request gagal (${res.status})`);
      }

      const data = await res.json();
      setResultUrl(data.videoUrl || data.url || "");
      setStatus("done");
    } catch (err) {
      setErrorMsg(err.message || "Terjadi kesalahan saat memproses.");
      setStatus("error");
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>yanxienzhi-ai-video</h1>
        <p>AI Video Generator</p>
      </header>

      <main className="app-main">
        <form onSubmit={handleGenerate} className="gen-form">
          <label htmlFor="prompt">Prompt Video</label>
          <textarea
            id="prompt"
            rows={4}
            placeholder="Contoh: Kucing astronot berjalan di bulan saat matahari terbit..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <div className="row">
            <div>
              <label htmlFor="style">Gaya</label>
              <select
                id="style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              >
                <option value="cinematic">Cinematic</option>
                <option value="anime">Anime</option>
                <option value="realistic">Realistic</option>
                <option value="3d">3D Render</option>
              </select>
            </div>

            <div>
              <label htmlFor="duration">Durasi</label>
              <select
                id="duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="5s">5 detik</option>
                <option value="10s">10 detik</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Memproses..." : "Generate Video"}
          </button>
        </form>

        {errorMsg && <p className="error-box">{errorMsg}</p>}

        {status === "preview" && (
          <div className="result-box">
            <strong>Mode Preview Aktif</strong>
            <p>
              Prompt: <em>{prompt}</em> ({style}, {duration})
            </p>
            <p>
              Tambahkan <code>VITE_API_URL</code> di Environment Variables Vercel
              untuk menghubungkan ke API/backend video sungguhan.
            </p>
          </div>
        )}

        {status === "done" && resultUrl && (
          <div className="result-box">
            <video src={resultUrl} controls autoPlay loop />
          </div>
        )}
      </main>
    </div>
  );
}
