/* Schémas SVG nets (redessinés à partir des figures floues du cours) + questions « image » */
(function () {
  var G = "#e6ecf4", S = "#7a8aa3", HI = "#ffc000", INK = "#001030", NAVY = "#001030";
  function wrap(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Inter,Arial,sans-serif">' + inner + '</svg>';
  }
  function R(x, y, w, h, hi, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 6) + '" fill="' + (hi ? HI : G) + '" stroke="' + (hi ? "#b07d00" : S) + '" stroke-width="' + (hi ? 3 : 1.5) + '" ' + (extra || "") + '/>';
  }
  function T(x, y, s, size, color, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" fill="' + (color || INK) + '" text-anchor="' + (anchor || "middle") + '" font-weight="' + (weight || 600) + '">' + s + '</text>';
  }
  function QB(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + HI + '" stroke="#b07d00" stroke-width="2"/>' + T(x, y + 5.5, "?", 16, NAVY, "middle", 800); }
  function Q(x, y, size) { return T(x, y, "?", size || 28, NAVY, "middle", 800); }

  /* 1. Ports ------------------------------------------------ */
  var portNames = ["USB-A", "USB-C", "HDMI", "DisplayPort", "VGA", "RJ45", "Jack 3,5 mm", "SATA interne"];
  function drawPort(i) {
    var c = "";
    c += '<rect x="20" y="15" width="260" height="130" rx="18" fill="#f4f7fb" stroke="#cdd6e3"/>';
    var s = "";
    switch (i) {
      case 0: s = '<rect x="90" y="55" width="120" height="48" rx="3" fill="#cfd6e1" stroke="#475569" stroke-width="3"/><rect x="100" y="78" width="100" height="14" fill="#1e293b"/><rect x="104" y="64" width="6" height="8" fill="#94a3b8"/><rect x="190" y="64" width="6" height="8" fill="#94a3b8"/>'; break;
      case 1: s = '<rect x="95" y="62" width="110" height="36" rx="18" fill="#cfd6e1" stroke="#475569" stroke-width="3"/><rect x="110" y="74" width="80" height="12" rx="6" fill="#1e293b"/>'; break;
      case 2: s = '<polygon points="80,58 220,58 220,84 205,102 95,102 80,84" fill="#cfd6e1" stroke="#475569" stroke-width="3"/><rect x="100" y="70" width="100" height="10" fill="#1e293b"/>'; break;
      case 3: s = '<polygon points="80,58 220,58 220,102 105,102 80,84" fill="#cfd6e1" stroke="#475569" stroke-width="3"/><rect x="104" y="70" width="100" height="10" fill="#1e293b"/><text x="150" y="124" font-size="11" fill="#475569" text-anchor="middle">angle coupé</text>'; break;
      case 4: s = '<path d="M80 58 H220 L212 102 H88 Z" fill="#3b6fd8" stroke="#1e3a8a" stroke-width="3"/>'; for (var r = 0; r < 3; r++) for (var k = 0; k < 5; k++) s += '<circle cx="' + (112 + k * 19 + (r === 1 ? 9 : 0)) + '" cy="' + (70 + r * 12) + '" r="3.2" fill="#0b1b4d"/>'; break;
      case 5: s = '<rect x="105" y="50" width="90" height="62" rx="4" fill="#cfd6e1" stroke="#475569" stroke-width="3"/><rect x="138" y="44" width="24" height="10" fill="#cfd6e1" stroke="#475569" stroke-width="2"/>'; for (var p = 0; p < 8; p++) s += '<rect x="' + (112 + p * 10.3) + '" y="82" width="5" height="22" fill="#c9a227"/>'; s += '<circle cx="100" cy="124" r="5" fill="#16a34a"/><circle cx="200" cy="124" r="5" fill="#f59e0b"/>'; break;
      case 6: s = '<circle cx="150" cy="80" r="38" fill="#22c55e" stroke="#166534" stroke-width="3"/><circle cx="150" cy="80" r="14" fill="#0b1b2b"/>'; break;
      case 7: s = '<path d="M85 55 H215 V80 H150 V102 H85 Z" fill="#cfd6e1" stroke="#475569" stroke-width="3"/><rect x="95" y="70" width="40" height="10" fill="#1e293b"/>'; break;
    }
    return wrap(300, 160, c + s);
  }

  /* 2. Carte mère ------------------------------------------- */
  var mbNames = ["Socket du processeur", "Emplacements mémoire (DIMM)", "Slot PCIe x16 (carte graphique)", "Slot M.2 NVMe", "Chipset (avec dissipateur)", "Connecteur ATX 24 broches",
                 "Pile CMOS", "Ports SATA", "Connecteur EPS 4+4 (processeur)", "Cavalier CLR_CMOS", "Connecteurs de façade (F_PANEL)"];
  function drawMB(h) {
    var s = '<rect x="5" y="5" width="410" height="310" rx="10" fill="#d9efe0" stroke="#2f7a4b" stroke-width="3"/>';
    var z = [
      function (hi) { return R(90, 50, 80, 80, hi, 4) + (hi ? Q(130, 100) : ""); },
      function (hi) { var o = ""; for (var i = 0; i < 4; i++) o += R(215 + i * 20, 40, 12, 130, hi, 2); return o + (hi ? Q(250, 110) : ""); },
      function (hi) { return R(50, 195, 240, 14, hi, 3) + (hi ? QB(304, 202) : ""); },
      function (hi) { return R(100, 142, 80, 12, hi, 3) + (hi ? QB(192, 148) : ""); },
      function (hi) { return R(305, 215, 50, 50, hi, 4) + (hi ? Q(330, 248) : ""); },
      function (hi) { return R(376, 60, 24, 125, hi, 3) + (hi ? Q(388, 130, 20) : ""); },
      function (hi) { return '<circle cx="160" cy="262" r="20" fill="' + (hi ? HI : "#cbd5e1") + '" stroke="' + (hi ? "#b07d00" : S) + '" stroke-width="' + (hi ? 3 : 1.5) + '"/>' + (hi ? Q(160, 271, 22) : ""); },
      function (hi) { var o = ""; for (var i = 0; i < 4; i++) o += R(250 + i * 15, 280, 11, 22, hi, 2); return o; },
      function (hi) { return R(60, 14, 74, 18, hi, 3) + (hi ? QB(148, 23) : ""); },
      function (hi) { return R(210, 270, 28, 12, hi, 2) + (hi ? QB(224, 257) : ""); },
      function (hi) { return R(25, 240, 60, 22, hi, 3) + (hi ? Q(55, 258, 18) : ""); }
    ];
    for (var i = 0; i < z.length; i++) if (i !== h) s += z[i](false);
    s += z[h](true);
    return wrap(420, 320, s);
  }

  /* 3. Von Neumann ------------------------------------------- */
  var vnNames = ["Entrées (clavier, souris, scanner)", "Unité de commande (UC)", "Unité arithmétique et logique (UAL)", "Registres", "Mémoire centrale", "Sorties (écran, imprimante)"];
  function drawVN(h) {
    var B = [[10, 95, 100, 56, "Entrées"], [150, 28, 100, 44, "Unité de commande"], [260, 28, 110, 44, "UAL"], [150, 84, 220, 32, "Registres"], [150, 170, 220, 56, "Mémoire centrale"], [410, 95, 100, 56, "Sorties"]];
    var s = '<rect x="135" y="14" width="250" height="118" rx="10" fill="none" stroke="' + S + '" stroke-dasharray="6 5"/>' + T(260, 11, "Unité centrale de traitement", 11, "#475569");
    s += '<path d="M110 123 H135 M385 123 H410 M260 132 V170" stroke="' + S + '" stroke-width="2.5" fill="none"/>' + T(300, 156, "bus", 11, "#475569");
    for (var i = 0; i < B.length; i++) {
      var b = B[i], hi = i === h;
      s += R(b[0], b[1], b[2], b[3], hi, 8);
      s += hi ? (b[3] < 40 ? Q(b[0] + b[2] / 2, b[1] + b[3] / 2 + 7, 20) : Q(b[0] + b[2] / 2, b[1] + b[3] / 2 + 9)) : (i === 1 ? T(b[0] + b[2] / 2, b[1] + b[3] / 2 - 2, "Unité de", 12) + T(b[0] + b[2] / 2, b[1] + b[3] / 2 + 13, "commande", 12) : T(b[0] + b[2] / 2, b[1] + b[3] / 2 + 5, b[4], 12));
    }
    return wrap(520, 245, s);
  }

  /* 4. OSI --------------------------------------------------- */
  var osiNames = ["Couche 1 – Physique", "Couche 2 – Liaison", "Couche 3 – Réseau", "Couche 4 – Transport", "Couche 5 – Session", "Couche 6 – Présentation", "Couche 7 – Application"];
  function drawOSI(h) {
    var s = "";
    for (var i = 6; i >= 0; i--) {
      var y = 10 + (6 - i) * 38, hi = i === h;
      s += R(30, y, 300, 32, hi, 6) + T(52, y + 21, String(i + 1), 15, NAVY, "middle", 800) + (hi ? T(190, y + 22, "? nom de la couche", 14, NAVY, "middle", 800) : "");
    }
    s += T(350, 30, "↑ application", 11, "#475569", "start") + T(350, 255, "↓ physique", 11, "#475569", "start");
    return wrap(450, 280, s);
  }

  /* 5. RAID -------------------------------------------------- */
  var raidNames = ["RAID 0", "RAID 1", "RAID 5", "RAID 10"];
  function disk(x, y, label, blocks) {
    var s = '<ellipse cx="' + (x + 30) + '" cy="' + (y + 90) + '" rx="30" ry="9" fill="#cbd5e1" stroke="' + S + '"/><rect x="' + x + '" y="' + (y + 10) + '" width="60" height="80" fill="#e6ecf4" stroke="' + S + '"/><ellipse cx="' + (x + 30) + '" cy="' + (y + 10) + '" rx="30" ry="9" fill="#f4f7fb" stroke="' + S + '"/>';
    s += T(x + 30, y + 4, label, 11, "#475569");
    for (var i = 0; i < blocks.length; i++) {
      var par = blocks[i].charAt(0) === "P";
      s += '<rect x="' + (x + 8) + '" y="' + (y + 22 + i * 21) + '" width="44" height="17" rx="3" fill="' + (par ? "#fde68a" : "#bfdbfe") + '" stroke="' + S + '"/>' + T(x + 30, y + 35 + i * 21, blocks[i], 11);
    }
    return s;
  }
  function drawRAID(h) {
    var cfg = [
      [["A1", "A3", "A5"], ["A2", "A4", "A6"]],
      [["A1", "A2", "A3"], ["A1", "A2", "A3"]],
      [["A1", "B1", "P3"], ["A2", "P2", "B3"], ["P1", "B2", "C3"]],
      [["A1", "A3", "A5"], ["A1", "A3", "A5"], ["A2", "A4", "A6"], ["A2", "A4", "A6"]]
    ][h];
    var s = "";
    for (var i = 0; i < cfg.length; i++) s += disk(15 + i * 82, 20, "Disque " + (i + 1), cfg[i]);
    s += T(190, 168, "(P = parité) — de quel niveau RAID s'agit-il ?", 12, "#475569");
    return wrap(370, 180, s);
  }

  /* 6. T568B ------------------------------------------------- */
  var tNames = ["Blanc-orange", "Orange", "Blanc-vert", "Bleu", "Blanc-bleu", "Vert", "Blanc-marron", "Marron"];
  var tCol = ["#f97316", "#f97316", "#22c55e", "#2563eb", "#2563eb", "#22c55e", "#92400e", "#92400e"];
  function drawT(h) {
    var s = '<defs><linearGradient id="cyl" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".35" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>';
    for (var k = 0; k < 8; k++) s += '<clipPath id="tw' + k + '"><rect x="' + (24 + k * 45) + '" y="72" width="32" height="64" rx="6"/></clipPath>';
    s += '</defs>';
    s += T(200, 12, "Norme T568B \u2014 broches 1 \u00e0 8, vue de face", 11, "#475569");
    s += '<rect x="14" y="20" width="372" height="54" rx="10" fill="#e8eef5" stroke="#9fb0c6" stroke-width="2"/><rect x="14" y="20" width="372" height="12" rx="6" fill="#fff" opacity=".7"/>';
    for (var i = 0; i < 8; i++) {
      var x = 24 + i * 45, white = i === 0 || i === 2 || i === 4 || i === 6, hi = i === h;
      s += '<rect x="' + (x + 8) + '" y="26" width="16" height="30" rx="2" fill="#d9a521" stroke="#8a6508" stroke-width="1.5"/>';
      s += '<g clip-path="url(#tw' + i + ')"><rect x="' + x + '" y="72" width="32" height="64" fill="' + (white ? "#f8fafc" : tCol[i]) + '"/>';
      if (white) for (var j = 0; j < 5; j++) s += '<polygon points="' + x + "," + (74 + j * 14) + " " + (x + 32) + "," + (62 + j * 14) + " " + (x + 32) + "," + (70 + j * 14) + " " + x + "," + (82 + j * 14) + '" fill="' + tCol[i] + '"/>';
      s += '<rect x="' + x + '" y="72" width="32" height="64" fill="url(#cyl)"/></g>';
      s += '<rect x="' + x + '" y="72" width="32" height="64" rx="6" fill="none" stroke="' + (hi ? "#b07d00" : "#64748b") + '" stroke-width="' + (hi ? 4 : 1) + '"/>';
      s += T(x + 16, 176, String(i + 1), 13, NAVY, "middle", 700);
      if (hi) s += '<rect x="' + x + '" y="72" width="32" height="64" rx="6" fill="' + HI + '" opacity=".92"/>' + Q(x + 16, 114, 26);
    }
    return wrap(400, 184, s);
  }

  /* 7. Hiérarchie mémoire ------------------------------------ */
  var memNames = ["Registres", "Cache L1", "Cache L2", "Cache L3", "Mémoire vive (RAM)", "SSD NVMe", "Disque dur"];
  function drawMem(h) {
    var s = "";
    for (var i = 0; i < 7; i++) {
      var w = 90 + i * 45, x = 190 - w / 2 + 80, y = 10 + i * 36, hi = i === h;
      s += R(x, y, w, 30, hi, 6) + (hi ? Q(x + w / 2, y + 23, 22) : T(x + w / 2, y + 20, memNames[i], 12));
    }
    s += T(10, 40, "plus rapide", 11, "#475569", "start") + T(10, 60, "plus cher", 11, "#475569", "start") + T(10, 240, "plus lent", 11, "#475569", "start") + T(10, 260, "plus grand", 11, "#475569", "start");
    return wrap(480, 270, s);
  }

  /* 8. Démarrage --------------------------------------------- */
  var bootNames = ["Mise sous tension", "POST", "Initialisation", "Ordre d'amorçage", "Chargeur", "Système"];
  function drawBoot(h) {
    var s = "";
    for (var i = 0; i < 6; i++) {
      var x = 10 + i * 82, hi = i === h;
      s += R(x, 40, 72, 60, hi, 8) + T(x + 36, 28, String(i + 1), 14, NAVY, "middle", 800) + (hi ? Q(x + 36, 80, 28) : T(x + 36, 74, bootNames[i].split(" ")[0], 11) + T(x + 36, 88, bootNames[i].split(" ").slice(1).join(" "), 11));
      if (i < 5) s += '<path d="M' + (x + 73) + ' 70 h8" stroke="' + S + '" stroke-width="2.5"/>';
    }
    return wrap(510, 120, s);
  }

  /* 9. Réseau local ------------------------------------------ */
  var netNames = ["Routeur / box (passerelle, NAT, DHCP)", "Commutateur (switch)", "Point d'accès Wi-Fi", "Serveur / NAS", "Imprimante réseau", "Poste fixe en RJ45"];
  function drawNet(h) {
    var B = [[165, 50, 130, 34], [165, 120, 130, 34], [370, 200, 100, 34], [160, 200, 90, 34], [260, 200, 100, 34], [30, 200, 100, 34]];
    var s = '<rect x="195" y="4" width="70" height="30" rx="15" fill="#dbeafe" stroke="#3b6fd8"/>' + T(230, 24, "Internet", 12);
    s += '<path d="M230 34 V50 M230 84 V120 M230 154 V176 M80 176 H420 M80 176 V200 M205 176 V200 M310 176 V200 M420 176 V200" stroke="' + S + '" stroke-width="2.5" fill="none"/>';
    for (var i = 0; i < B.length; i++) {
      var b = B[i], hi = i === h, lab = ["Routeur / box", "Commutateur", "Point d'accès", "Serveur / NAS", "Imprimante", "Poste fixe RJ45"][i];
      s += R(b[0], b[1], b[2], b[3], hi, 8) + (hi ? Q(b[0] + b[2] / 2, b[1] + 26, 24) : T(b[0] + b[2] / 2, b[1] + 22, lab, 11));
    }
    return wrap(500, 250, s);
  }

  var FIGS = [
    { id: "ports", ch: 3, n: portNames, draw: drawPort, ask: "Quel port est représenté sur ce schéma ?", expl: function (i) { return "Il s'agit du port « " + portNames[i] + " » — voir le tableau « Reconnaître les ports et interfaces » du chapitre 3."; } },
    { id: "mb", ch: 5, n: mbNames, draw: drawMB, ask: "Sur cette carte mère schématisée, quel élément est mis en évidence (?) ?", expl: function (i) { return "Élément repéré : " + mbNames[i] + " (anatomie de la carte mère, chapitre 5)."; } },
    { id: "vn", ch: 2, n: vnNames, draw: drawVN, ask: "Dans le schéma de von Neumann, quel bloc est caché sous le « ? »", expl: function (i) { return "Bloc : " + vnNames[i] + "."; } },
    { id: "osi", ch: 10, n: osiNames, draw: drawOSI, ask: "Quelle est la couche OSI mise en évidence (?) ?", expl: function (i) { return osiNames[i] + "."; } },
    { id: "raid", ch: 8, n: raidNames, draw: drawRAID, ask: "Quel niveau de RAID ce schéma illustre-t-il ?", expl: function (i) { return ["RAID 0 : bandes, aucune redondance.", "RAID 1 : miroir, mêmes données sur chaque disque.", "RAID 5 : bandes avec parité répartie (P).", "RAID 10 : miroirs agrégés en bandes."][i]; } },
    { id: "t568", ch: 10, n: tNames, draw: drawT, ask: "En norme T568B, quelle est la couleur du fil mis en évidence (?) ?", expl: function (i) { return "Broche " + (i + 1) + " en T568B : " + tNames[i].toLowerCase() + "."; } },
    { id: "mem", ch: 4, n: memNames, draw: drawMem, ask: "Dans la hiérarchie des mémoires, quel niveau est caché sous le « ? »", expl: function (i) { return memNames[i] + " — du plus rapide (registres) au plus lent (disque dur)."; } },
    { id: "boot", ch: 5, n: bootNames, draw: drawBoot, ask: "Quelle étape de la séquence de démarrage est mise en évidence (?) ?", expl: function (i) { return "Étape " + (i + 1) + " : " + bootNames[i] + "."; } },
    { id: "net", ch: 10, n: netNames, draw: drawNet, ask: "Dans ce réseau local, quel équipement est mis en évidence (?) ?", expl: function (i) { return netNames[i] + "."; } }
  ];
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  QCM.figures = FIGS;
  QCM.figQuestion = function (ch) {
    var pool = FIGS.filter(function (f) { return !ch || f.ch === ch; });
    if (!pool.length) return null;
    var f = pool[Math.floor(Math.random() * pool.length)];
    var i = Math.floor(Math.random() * f.n.length);
    var others = shuffle(f.n.filter(function (_, k) { return k !== i; })).slice(0, 3);
    var opts = shuffle([f.n[i]].concat(others));
    return { q: f.ask, svg: f.draw(i), opts: opts, ai: opts.indexOf(f.n[i]), e: f.expl(i), ch: f.ch, sig: "fig:" + f.id + ":" + i, kind: "fig" };
  };
})();
