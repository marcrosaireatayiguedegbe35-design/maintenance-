// Cherche sur Wikimedia Commons de vraies photos sous licence libre et les télécharge dans /tmp/cand (candidates à vérifier).
const fs = require("fs");
const UA = { "User-Agent": "QCM-Maintenance-ENEAM/1.0 (educational project)" };
const T = [
  ["chipset", "Chipset (pont sud / PCH)", 5, "chipset motherboard heatsink"], ["carte-mere", "Carte mère ATX", 4, "ATX motherboard"], ["socket", "Socket de processeur", 4, "CPU socket LGA"],
  ["cpu", "Processeur (CPU)", 4, "Intel Core processor top"], ["ram", "Barrette de RAM (DIMM)", 4, "DDR4 DIMM memory module"], ["sodimm", "Barrette SO-DIMM (portable)", 3, "SO-DIMM memory laptop"],
  ["psu", "Bloc d'alimentation ATX", 4, "ATX power supply unit"], ["hdd", "Disque dur (HDD)", 4, "hard disk drive open platter"], ["ssd", "SSD 2,5\" SATA", 4, "2.5 inch SATA SSD"],
  ["nvme", "SSD NVMe M.2", 4, "M.2 NVMe SSD"], ["gpu", "Carte graphique", 4, "graphics card PCI Express"], ["cmos", "Pile CMOS CR2032", 5, "CR2032 coin cell battery"],
  ["atx24", "Connecteur ATX 24 broches", 4, "ATX 24 pin power connector"], ["rj45", "Prise RJ45", 3, "RJ45 ethernet connector"], ["hdmi", "Port HDMI", 3, "HDMI port connector"],
  ["displayport", "Port DisplayPort", 3, "DisplayPort connector"], ["vga", "Port VGA", 3, "VGA connector D-sub"], ["usbc", "Port USB-C", 3, "USB-C port"],
  ["usba", "Port USB-A", 3, "USB Type-A port"], ["jack", "Prise jack 3,5 mm", 3, "3.5 mm audio jack"], ["sata", "Câble / connecteur SATA", 4, "SATA cable connector"],
  ["switch", "Commutateur (switch) réseau", 10, "network switch ethernet"], ["routeur", "Routeur / box", 10, "wireless router"], ["onduleur", "Onduleur (ASI)", 8, "uninterruptible power supply UPS"],
  ["ventirad", "Ventirad (dissipateur + ventilateur)", 4, "CPU cooler heatsink fan"], ["pate", "Pâte thermique", 4, "thermal paste CPU"], ["nas", "NAS", 8, "NAS network attached storage"],
  ["cle-usb", "Clé USB", 3, "USB flash drive"], ["serveur", "Serveur en rack", 3, "rack server"], ["bios", "Écran du SETUP (BIOS / UEFI)", 5, "UEFI BIOS setup screen"],
  ["multimetre", "Multimètre", 6, "digital multimeter"], ["bracelet", "Bracelet antistatique", 1, "anti-static wrist strap"], ["tournevis", "Jeu de tournevis de précision", 1, "precision screwdriver set"],
  ["testeur-rj45", "Testeur de câble RJ45", 6, "network cable tester"], ["lecteur-dvd", "Lecteur optique (DVD)", 4, "DVD optical drive"], ["ventilo", "Ventilateur de boîtier", 4, "computer case fan 120mm"],
  ["portable-ouvert", "Portable démonté", 3, "laptop disassembled motherboard"], ["eniac", "ENIAC (tubes à vide)", 3, "ENIAC computer"], ["pc-bureau", "Ordinateur de bureau (tour)", 3, "desktop computer tower"]
];
const free = (l) => /^(CC BY|CC BY-SA|CC0|Public domain|PD|Attribution)/i.test(l) && !/NC|ND/i.test(l);
const strip = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
(async () => {
  fs.mkdirSync("/tmp/cand", { recursive: true });
  const out = [];
  const idx = fs.existsSync("/tmp/cand/index.json") ? JSON.parse(fs.readFileSync("/tmp/cand/index.json", "utf8")) : [];
  out.push(...idx);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (const [id, name, ch, q] of T) {
    if (fs.existsSync("/tmp/cand/" + id + "_0.jpg") && !out.some((o) => o.id === id)) { /* fichiers sans index : on refait */ }
    if (out.some((o) => o.id === id)) continue;
    const url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" + encodeURIComponent("filetype:bitmap " + q) + "&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800&format=json";
    let j = null;
    for (let t = 0; t < 6 && !j; t++) { await sleep(2500 + t * 4000); const r = await fetch(url, { headers: UA }); const tx = await r.text(); try { j = JSON.parse(tx); } catch (e) { console.log("attente…", id); } }
    if (!j) continue;
    const pages = Object.values((j.query && j.query.pages) || {}).sort((a, b) => a.index - b.index);
    const c = pages.map((p) => ({ p, i: p.imageinfo && p.imageinfo[0] })).filter((x) => x.i && /jpeg|png/.test(x.i.mime) && x.i.width >= 500 && x.i.width / x.i.height > 0.6 && x.i.width / x.i.height < 2.2 && free(strip(x.i.extmetadata.LicenseShortName && x.i.extmetadata.LicenseShortName.value)));
    let n = 0;
    for (const x of c.slice(0, 3)) {
      const r = await fetch(x.i.thumburl, { headers: UA }); if (!r.ok) continue;
      fs.writeFileSync("/tmp/cand/" + id + "_" + n + ".jpg", Buffer.from(await r.arrayBuffer()));
      out.push({ id, n, name, ch, title: x.p.title, page: x.i.descriptionurl, artist: strip(x.i.extmetadata.Artist && x.i.extmetadata.Artist.value), license: strip(x.i.extmetadata.LicenseShortName.value), licenseUrl: (x.i.extmetadata.LicenseUrl || {}).value || "" });
      n++; await sleep(1500); fs.writeFileSync("/tmp/cand/index.json", JSON.stringify(out, null, 1));
    }
    console.log(id, n);
  }
  fs.writeFileSync("/tmp/cand/index.json", JSON.stringify(out, null, 1));
})();
