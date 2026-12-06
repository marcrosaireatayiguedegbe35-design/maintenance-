/* Serveur : sert le jeu + API classement/progression (MongoDB). L'URI reste dans .env, jamais côté navigateur. */
require("dotenv").config();
const path = require("path");
const express = require("express");
const { MongoClient } = require("mongodb");

const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json({ limit: "50kb" }));

let players = null, attempts = null, dbError = null;
async function connect() {
  try {
    const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || "qcm_maintenance");
    players = db.collection("players");
    attempts = db.collection("attempts");
    await players.createIndex({ key: 1 }, { unique: true });
    await players.createIndex({ xp: -1 });
    await players.createIndex({ bestEval: -1 });
    dbError = null;
    console.log("MongoDB connecté.");
  } catch (e) { dbError = e.message; console.error("MongoDB indisponible :", e.message); }
}
connect();

const clean = (s) => String(s || "").replace(/[\u0000-\u001f<>]/g, "").trim().replace(/\s+/g, " ").slice(0, 24);
const keyOf = (n) => clean(n).toLocaleLowerCase("fr");
const num = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));
const need = (res) => { if (!players) { res.status(503).json({ error: "db", detail: dbError || "connexion en cours" }); return false; } return true; };
const pub = (p) => ({ name: p.name, xp: p.xp || 0, stars: p.stars || 0, levels: p.levels || {}, bestEval: p.bestEval || 0, evals: p.evals || 0, answered: p.answered || 0, correct: p.correct || 0, updatedAt: p.updatedAt });

app.get("/api/health", (req, res) => res.json({ ok: !!players, error: dbError }));

app.post("/api/login", async (req, res) => {
  if (!need(res)) return;
  const name = clean(req.body.name);
  if (name.length < 2) return res.status(400).json({ error: "Nom trop court (2 caractères minimum)." });
  const key = keyOf(name), now = new Date();
  await players.updateOne({ key }, { $setOnInsert: { key, name, xp: 0, stars: 0, levels: {}, bestEval: 0, evals: 0, answered: 0, correct: 0, createdAt: now }, $set: { lastSeen: now } }, { upsert: true });
  res.json(pub(await players.findOne({ key })));
});

app.post("/api/progress", async (req, res) => {
  if (!need(res)) return;
  const key = keyOf(req.body.name), level = num(req.body.level, 1, 12), total = num(req.body.total, 1, 100), correct = num(req.body.correct, 0, total);
  const p = await players.findOne({ key });
  if (!p) return res.status(404).json({ error: "Joueur inconnu" });
  const stars = correct >= total ? 3 : correct >= total * 0.9 ? 2 : correct >= total * 0.7 ? 1 : 0;
  const old = (p.levels && p.levels[level]) || { stars: 0, best: 0, plays: 0 };
  const lv = { stars: Math.max(old.stars, stars), best: Math.max(old.best, correct), plays: old.plays + 1, total };
  const totalStars = Object.keys(p.levels || {}).reduce((a, k) => a + (k == level ? 0 : p.levels[k].stars || 0), 0) + lv.stars;
  await players.updateOne({ key }, { $set: { ["levels." + level]: lv, stars: totalStars, updatedAt: new Date() }, $inc: { xp: correct * 10 + (stars > old.stars ? (stars - old.stars) * 50 : 0), answered: total, correct } });
  await attempts.insertOne({ key, name: p.name, kind: "level", level, correct, total, at: new Date() });
  res.json(pub(await players.findOne({ key })));
});

app.post("/api/eval", async (req, res) => {
  if (!need(res)) return;
  const key = keyOf(req.body.name), total = num(req.body.total, 1, 100), correct = num(req.body.correct, 0, total), seconds = num(req.body.seconds, 0, 86400);
  const p = await players.findOne({ key });
  if (!p) return res.status(404).json({ error: "Joueur inconnu" });
  const score20 = Math.round((correct / total) * 200) / 10;
  const by = {}; Object.keys(req.body.byChapter || {}).slice(0, 12).forEach((k) => { by[num(k, 1, 12)] = req.body.byChapter[k]; });
  await players.updateOne({ key }, { $max: { bestEval: score20 }, $inc: { evals: 1, xp: correct * 15, answered: total, correct }, $set: { updatedAt: new Date() } });
  await attempts.insertOne({ key, name: p.name, kind: "eval", correct, total, score20, seconds, byChapter: by, at: new Date() });
  res.json(pub(await players.findOne({ key })));
});

app.post("/api/train", async (req, res) => {
  if (!need(res)) return;
  const key = keyOf(req.body.name), total = num(req.body.total, 1, 1000), correct = num(req.body.correct, 0, total);
  const r = await players.findOneAndUpdate({ key }, { $inc: { xp: correct * 5, answered: total, correct }, $set: { updatedAt: new Date() } }, { returnDocument: "after" });
  if (!r) return res.status(404).json({ error: "Joueur inconnu" });
  res.json(pub(r));
});

/* Lecture audio d'une question (ElevenLabs), mise en cache sur disque : une même question n'est facturée qu'une fois. */
const crypto = require("crypto"), fs = require("fs");
const CACHE = path.join(__dirname, "audio-cache"); fs.mkdirSync(CACHE, { recursive: true });
const hits = new Map();
app.post("/api/tts", async (req, res) => {
  if (!need(res)) return;
  const key = keyOf(req.body.name), text = String(req.body.text || "").replace(/\s+/g, " ").trim().slice(0, 900);
  if (!text || !(await players.findOne({ key }))) return res.status(400).json({ error: "requête invalide" });
  const pre = path.join(__dirname, "..", "audio", "pre", crypto.createHash("sha1").update(text).digest("hex") + ".mp3");
  if (fs.existsSync(pre)) return res.type("audio/mpeg").sendFile(pre);
  const f = path.join(CACHE, crypto.createHash("sha1").update(text + process.env.ELEVENLABS_VOICE + process.env.ELEVENLABS_MODEL).digest("hex") + ".mp3");
  if (fs.existsSync(f)) return res.type("audio/mpeg").sendFile(f);
  const now = Date.now(), arr = (hits.get(key) || []).filter((t) => now - t < 60000);
  if (arr.length >= 15) return res.status(429).json({ error: "trop de lectures, patiente une minute" });
  arr.push(now); hits.set(key, arr);
  if (!process.env.ELEVENLABS_API_KEY) return res.status(503).json({ error: "audio non configuré" });
  try {
    const r = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + process.env.ELEVENLABS_VOICE + "?output_format=mp3_44100_128", { method: "POST", headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ text, model_id: process.env.ELEVENLABS_MODEL || "eleven_v3" }) });
    if (!r.ok) return res.status(502).json({ error: "audio indisponible" });
    const buf = Buffer.from(await r.arrayBuffer()); fs.writeFileSync(f, buf); res.type("audio/mpeg").send(buf);
  } catch (e) { res.status(502).json({ error: "audio indisponible" }); }
});

app.get("/api/leaderboard", async (req, res) => {
  if (!need(res)) return;
  const by = req.query.by === "eval" ? { bestEval: -1, xp: -1 } : { xp: -1, stars: -1 };
  const list = await players.find(req.query.by === "eval" ? { evals: { $gt: 0 } } : {}).sort(by).limit(50).toArray();
  res.json(list.map((p, i) => ({ rank: i + 1, name: p.name, xp: p.xp || 0, stars: p.stars || 0, bestEval: p.bestEval || 0, evals: p.evals || 0, levelsDone: Object.keys(p.levels || {}).filter((k) => (p.levels[k].stars || 0) >= 1).length })));
});

app.get("/api/player/:name", async (req, res) => {
  if (!need(res)) return;
  const p = await players.findOne({ key: keyOf(req.params.name) });
  if (!p) return res.status(404).json({ error: "Joueur inconnu" });
  const hist = await attempts.find({ key: p.key }).sort({ at: -1 }).limit(15).toArray();
  res.json({ player: pub(p), history: hist.map((h) => ({ kind: h.kind, level: h.level, correct: h.correct, total: h.total, score20: h.score20, at: h.at })) });
});

const ROOT = path.join(__dirname, "..");
app.use("/js", express.static(path.join(ROOT, "js")));   // jamais le dossier server/ ni _notes/
app.use("/css", express.static(path.join(ROOT, "css")));
app.use("/img", express.static(path.join(ROOT, "img")));
app.get("/", (req, res) => res.sendFile(path.join(ROOT, "index.html")));
app.listen(PORT, () => console.log("Jeu disponible sur http://localhost:" + PORT));
