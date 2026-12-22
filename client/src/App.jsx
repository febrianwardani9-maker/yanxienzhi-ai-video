import { useState } from "react";
import { Sparkles, Film, Play, LoaderCircle, WandSparkles } from "lucide-react";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function generate() {
    setError(""); setResult(null);
    if (!prompt.trim()) return setError("Tulis ide video terlebih dahulu.");
    setBusy(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Permintaan gagal.");
      setResult(data.result);
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }

  const videoUrl = result?.video?.url || result?.video_url || result?.url;
  return <main className="shell">
    <header><div className="brand"><span className="brandmark"><Film size={20}/></span><span>YANXIENZHI <b>AI VIDEO</b></span></div><span className="tag">CREATIVE STUDIO</span></header>
    <section className="hero">
      <div className="eyebrow"><Sparkles size={15}/> AI VIDEO GENERATOR</div>
      <h1>Turn your ideas<br/><em>into motion.</em></h1>
      <p>Ubah deskripsi menjadi konsep video menggunakan model AI Fal.ai.</p>
    </section>
    <section className="panel">
      <label htmlFor="prompt">DESKRIPSI VIDEO</label>
      <textarea id="prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Contoh: Kota futuristik saat malam, lampu neon memantul di jalan basah, kamera bergerak perlahan..." />
      <div className="panelbottom"><span>{prompt.length} karakter</span><button onClick={generate} disabled={busy}>{busy ? <><LoaderCircle className="spin" size={17}/> MEMPROSES</> : <><WandSparkles size={17}/> GENERATE VIDEO</>}</button></div>
      {error && <p className="error">{error}</p>}
    </section>
    <section className="output">
      <div className="outputhead"><h2><Play size={17}/> HASIL GENERASI</h2><span>OUTPUT</span></div>
      {busy ? <div className="empty"><LoaderCircle className="spin" size={30}/><p>AI sedang memproses permintaanmu…</p></div> :
       videoUrl ? <video controls playsInline src={videoUrl}/> :
       result ? <pre>{JSON.stringify(result, null, 2)}</pre> :
       <div className="empty"><Film size={34}/><p>Hasil video akan muncul di sini.</p></div>}
    </section>
    <footer>YANXIENZHI AI VIDEO <span>•</span> BUILT FOR CREATORS</footer>
  </main>;
}
