// Liste tous les énoncés finis (questions rédigées, associations, schémas, photos) dont l'audio est pré-généré.
const fs = require("fs"), vm = require("vm"), path = require("path");
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ["core", "data-a", "data-b", "data-c", "data-d", "photos", "figures", "engine"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", f + ".js"), "utf8"), ctx);
const Q = ctx.QCM, set = new Set();
Object.values(Q.bank).forEach((l) => l.forEach((x) => set.add(x.q)));
Object.values(Q.groups).forEach((l) => l.forEach((g) => {
  const uniq = new Set(g.p.map((x) => x[1])).size === g.p.length;
  g.p.forEach(([k, v]) => { if (g.f) set.add(g.f.replace("{k}", k)); if (g.r && uniq) set.add(g.r.replace("{v}", v)); });
}));
Q.figures.forEach((f) => set.add(f.ask));
["Quel élément est visible sur cette photo ?", "Que montre cette photo ?", "Identifie l'élément photographié."].forEach((s) => set.add(s));
const list = [...set];
fs.writeFileSync("/tmp/stems.json", JSON.stringify(list));
console.log(list.length, "énoncés,", list.reduce((a, s) => a + s.length, 0), "caractères");
