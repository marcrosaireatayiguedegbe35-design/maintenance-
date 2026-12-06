// Pré-génère l'audio de tous les énoncés finis dans audio/pre/<sha1(texte)>.mp3 (ElevenLabs).
// Usage : node tools/pregen-audio.js [--model eleven_flash_v2_5] [--max 200]   (s'arrête avant d'épuiser le forfait)
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const env = Object.fromEntries(fs.readFileSync(path.join(__dirname, "..", "server", ".env"), "utf8").split("\n").filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.split("=")[0], l.slice(l.indexOf("=") + 1)]));
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : d; };
const model = arg("model", env.ELEVENLABS_MODEL || "eleven_v3"), max = +arg("max", 1e9), reserve = +arg("reserve", 500);
const perChar = /flash|turbo/.test(model) ? 0.5 : 1;
const out = path.join(__dirname, "..", "audio", "pre"); fs.mkdirSync(out, { recursive: true });
const H = { "xi-api-key": env.ELEVENLABS_API_KEY, "Content-Type": "application/json" };
(async () => {
  require("child_process").execSync("node " + path.join(__dirname, "list-stems.js"), { stdio: "ignore" });
  const stems = JSON.parse(fs.readFileSync("/tmp/stems.json", "utf8")).filter((t) => !fs.existsSync(path.join(out, crypto.createHash("sha1").update(t).digest("hex") + ".mp3")));
  const sub = await (await fetch("https://api.elevenlabs.io/v1/user/subscription", { headers: H })).json();
  let budget = sub.character_limit - sub.character_count - reserve, done = 0, i = 0;
  console.log("à générer:", stems.length, "· budget caractères:", budget, "· modèle:", model);
  async function worker() {
    while (i < stems.length && done < max) {
      const t = stems[i++]; if (t.length * perChar > budget) { console.log("budget épuisé"); i = stems.length; break; }
      budget -= t.length * perChar;
      for (let a = 0; a < 5; a++) {
        const r = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + env.ELEVENLABS_VOICE + "?output_format=mp3_44100_64", { method: "POST", headers: H, body: JSON.stringify({ text: t, model_id: model }) });
        if (r.ok) { fs.writeFileSync(path.join(out, crypto.createHash("sha1").update(t).digest("hex") + ".mp3"), Buffer.from(await r.arrayBuffer())); done++; if (done % 25 === 0) console.log(done, "fichiers"); break; }
        if (r.status === 429) { await new Promise((s) => setTimeout(s, 3000 * (a + 1))); continue; }
        console.log("échec", r.status, t.slice(0, 40)); break;
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  console.log("terminé :", done, "fichiers générés");
})();
