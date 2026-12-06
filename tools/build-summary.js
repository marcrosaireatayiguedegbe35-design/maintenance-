// Transforme les notes de cours (_notes/*.md) en js/summary.js (résumé consultable dans le jeu)
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "_notes");
const out = {};
let cur = null;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md")).sort()) {
  for (const raw of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
    const line = raw.trimEnd();
    if (!line.trim()) continue;
    const m = line.match(/^#+\s*(.*)$/);
    if (m) {
      const t = m[1], c = t.match(/CH\s?(\d+)/i);
      cur = c ? +c[1] : (/TP|TRAVAUX|ÉVALUATION|EVALUATION/i.test(t) ? 12 : cur);
      out[cur] = out[cur] || [];
      out[cur].push({ h: t.replace(/^CH\d+\s*(\(suite\))?\s*[—-]\s*/i, "").replace(/\s*\(slides?[^)]*\)\s*/i, ""), items: [] });
      continue;
    }
    if (cur == null) continue;
    const it = line.replace(/^-\s*/, "");
    const sec = out[cur][out[cur].length - 1];
    sec.items.push(it);
  }
}
fs.writeFileSync(path.join(__dirname, "..", "js", "summary.js"), "window.QCM_SUMMARY = " + JSON.stringify(out) + ";\n");
console.log(Object.keys(out).map((k) => k + ":" + out[k].reduce((a, s) => a + s.items.length, 0)).join(" "));
