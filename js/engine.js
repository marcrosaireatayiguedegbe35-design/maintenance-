/* Moteur : fabrique des questions à l'infini (rédigées, paires, calculs, schémas) */
(function () {
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
  function fmt(n) { return String(n).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function make(q, right, wrongs, e, ch, sig, kind) {
    wrongs = uniq(wrongs).filter(function (x) { return x !== right; });
    var opts = shuffle([right].concat(shuffle(wrongs).slice(0, 3)));
    return { q: q, opts: opts, ai: opts.indexOf(right), e: e || "", ch: ch, sig: sig, kind: kind || "q" };
  }

  /* --- générateurs de calculs (infinis) --- */
  function dur(s) { s = Math.round(s); if (s < 120) return "≈ " + fmt(s) + " s"; var m = Math.floor(s / 60), r = s % 60; if (m < 120) return "≈ " + m + " min " + (r < 10 ? "0" : "") + r + " s"; var h = Math.floor(m / 60); return "≈ " + h + " h " + (m % 60) + " min"; }
  QCM.gen(2, function () {
    var size = pick([20, 50, 100, 200, 500, 1000]);
    var bus = pick([["SATA III (600 Mo/s)", 600], ["USB 2.0 (60 Mo/s)", 60], ["USB 3.2 Gen 2 (1 250 Mo/s)", 1250], ["NVMe PCIe 4.0 x4 (7 000 Mo/s)", 7000]]);
    var s = size * 1000 / bus[1];
    return make("Quelle est la durée théorique minimale pour transférer " + fmt(size) + " Go sur un bus " + bus[0] + " ? (1 Go = 1 000 Mo)", dur(s),
      [dur(s * 10), dur(s / 10), dur(s * 2), dur(s / 2), dur(s * 60 / 8)], "Durée = taille ÷ débit = " + fmt(size * 1000) + " Mo ÷ " + fmt(bus[1]) + " Mo/s " + dur(s) + ". En pratique le débit réel est plus faible.", 2, "g2t" + size + bus[1]);
  });
  QCM.gen(2, function () {
    var g = pick([1, 2, 2.5, 3, 3.5, 4, 4.5, 5]);
    var ans = fmt(g) + " milliards de cycles par seconde";
    return make("Un processeur cadencé à " + fmt(g) + " GHz réalise environ…", ans,
      [fmt(g) + " millions de cycles par seconde", fmt(g * 1000) + " milliards de cycles par seconde", fmt(g) + " mille cycles par seconde", fmt(g * 100) + " millions d'instructions par cycle"],
      "1 GHz = 1 milliard de cycles par seconde ; " + fmt(g) + " GHz = " + fmt(g) + " milliards.", 2, "g2g" + g);
  });
  QCM.gen(2, function () {
    var t = [[16, "64 Ko"], [20, "1 Mo"], [24, "16 Mo"], [32, "4 Go"], [36, "64 Go"], [40, "1 To"]];
    var c = pick(t), others = t.filter(function (x) { return x !== c; }).map(function (x) { return x[1]; });
    return make("Un bus d'adresses de " + c[0] + " bits permet d'adresser au maximum…", c[1], others, "2^" + c[0] + " octets = " + c[1] + ". Un système 32 bits adresse donc 4 Go.", 2, "g2a" + c[0]);
  });
  QCM.gen(2, function () {
    var n = pick([2, 4, 6, 8, 16]);
    return make("Combien de bits y a-t-il dans " + n + " octets ?", String(n * 8), [String(n * 4), String(n * 10), String(n * 16), String(n * 1024)], "1 octet = 8 bits (bit = binary digit).", 2, "g2b" + n);
  });
  QCM.gen(4, function () {
    var cpu = pick([65, 95, 105, 125, 150, 170]), gpu = pick([0, 75, 120, 170, 220, 285, 320]);
    var base = cpu + gpu + 100, need = base * 1.3, ans = Math.ceil(need / 50) * 50;
    return make("Un poste comporte un processeur de " + cpu + " W de TDP et une carte graphique de " + gpu + " W. Quelle puissance de bloc d'alimentation choisir (règle : +100 W pour le reste, puis 30 % de marge, arrondi au 50 W supérieur) ?", ans + " W",
      [base + " W", (Math.ceil((cpu + gpu) * 1.3 / 50) * 50) + " W", (ans + 200) + " W", Math.max(250, ans - 150) + " W", Math.ceil(base * 1.1 / 50) * 50 + " W"],
      cpu + " + " + gpu + " + 100 = " + base + " W ; × 1,3 = " + Math.round(need) + " W → bloc de " + ans + " W.", 4, "g4p" + cpu + "-" + gpu);
  });
  QCM.gen(4, function () {
    var n = pick([1, 2, 4]), cap = pick([4, 8, 16, 32]);
    return make("Quelle capacité totale offrent " + n + " barrette" + (n > 1 ? "s" : "") + " de " + cap + " Go ?", (n * cap) + " Go",
      [(n * cap * 2) + " Go", (n * cap + 8) + " Go", Math.max(2, cap / 2) + " Go", (n * cap * 1000) + " Mo de moins"], "Capacité = nombre × capacité unitaire = " + n * cap + " Go. Deux barrettes identiques en A2/B2 activent aussi le double canal.", 4, "g4r" + n + cap);
  });
  function raidCap(level, n, s) { return { 0: n * s, 1: s, 5: (n - 1) * s, 6: (n - 2) * s, 10: n * s / 2 }[level]; }
  QCM.gen(8, function () {
    var lv = pick([0, 5, 6, 10, 1]), n = lv === 1 ? 2 : lv === 5 ? pick([3, 4, 5, 6]) : lv === 6 ? pick([4, 5, 6]) : pick([4, 6, 8]), s = pick([2, 4, 6, 8, 10, 12]);
    var ans = raidCap(lv, n, s), w = [n * s, (n - 1) * s, (n - 2) * s, n * s / 2, s, s * 2, s * 3, s + 2].filter(function (x) { return x > 0 && x !== ans; });
    return make("Une grappe RAID " + lv + " est montée avec " + n + " disques de " + s + " To. Quelle est la capacité utile ?", ans + " To", w.map(function (x) { return x + " To"; }),
      { 0: "RAID 0 : n × s (aucune redondance).", 1: "RAID 1 : un seul disque utile (miroir).", 5: "RAID 5 : (n−1) × s (une parité).", 6: "RAID 6 : (n−2) × s (double parité).", 10: "RAID 10 : (n × s) / 2 (miroirs agrégés en bandes)." }[lv] + " Ici " + ans + " To.", 8, "g8c" + lv + n + s);
  });
  QCM.gen(8, function () {
    var t = [[0, "aucun disque"], [1, "un disque"], [5, "un disque"], [6, "deux disques"], [10, "un disque par miroir"]], c = pick(t);
    return make("Combien de disques en panne le RAID " + c[0] + " tolère-t-il ?", c[1], uniq(t.map(function (x) { return x[1]; })).concat(["trois disques"]), "RAID 0 : aucun ; RAID 1 et 5 : un ; RAID 6 : deux ; RAID 10 : un par miroir.", 8, "g8t" + c[0]);
  });
  function ipRand(a, b, c, d) { return a + "." + b + "." + c + "." + d; }
  QCM.gen(10, function () {
    var kinds = [
      function () { return [ipRand(192, 168, rnd(256), 1 + rnd(254)), "privée (192.168.0.0/16)"]; },
      function () { return [ipRand(10, rnd(256), rnd(256), 1 + rnd(254)), "privée (10.0.0.0/8)"]; },
      function () { return [ipRand(172, 16 + rnd(16), rnd(256), 1 + rnd(254)), "privée (172.16.0.0 à 172.31.255.255)"]; },
      function () { return [ipRand(169, 254, rnd(256), 1 + rnd(254)), "APIPA : auto-attribuée faute de réponse DHCP"]; },
      function () { return ["127.0.0." + (1 + rnd(20)), "boucle locale (le poste lui-même)"]; },
      function () { return [ipRand(172, pick([15, 32, 33, 40]), rnd(256), 1 + rnd(254)), "publique (hors des plages privées)"]; },
      function () { return [ipRand(pick([8, 1, 20, 51, 80, 142]), rnd(256), rnd(256), 1 + rnd(254)), "publique (hors des plages privées)"]; }
    ];
    var k = pick(kinds)(), all = ["privée (192.168.0.0/16)", "privée (10.0.0.0/8)", "privée (172.16.0.0 à 172.31.255.255)", "APIPA : auto-attribuée faute de réponse DHCP", "boucle locale (le poste lui-même)", "publique (hors des plages privées)"];
    var wr = all.filter(function (x) { return x !== k[1]; });
    return make("Que représente l'adresse IPv4 " + k[0] + " ?", k[1], wr, "Plages privées : 10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16 ; 169.254.x.x = APIPA ; 127.0.0.1 = boucle locale.", 10, "g10i" + k[0]);
  });
  QCM.gen(10, function () {
    var c = pick([[2, "Cat 5e", "1 Gbit/s"], [3, "Cat 6", "1 Gbit/s (10 Gbit/s jusqu'à 55 m)"], [4, "Cat 6a", "10 Gbit/s"]]);
    var d = [90, 100, 150, 300, 55][rnd(5)];
    var ok = d <= 100;
    return make("Un cordon Ethernet cuivre mesure " + d + " m. Respecte-t-il la longueur maximale du câblage ?", ok ? "Oui, il est dans la limite de 100 m" : "Non : au-delà de 100 m il faut un répéteur, un commutateur ou de la fibre",
      [ok ? "Non, il faut un répéteur dès 50 m" : "Oui, jusqu'à 300 m en Cat 6", ok ? "Non, la limite est de 10 m" : "Oui, tant que le câble est blindé", "Cela dépend uniquement de la couleur du câble"], "Longueur maximale du cuivre : 100 m.", 10, "g10l" + d + c[0]);
  });

  /* --- construction des questions --- */
  function pairQuestion(ch) {
    var gs = QCM.groups[ch]; if (!gs || !gs.length) return null;
    var g = pick(gs), P = g.p, i = rnd(P.length), k = P[i][0], v = P[i][1];
    var canR = !!g.r && uniq(P.map(function (x) { return x[1]; })).length === P.length;
    var dir = (canR && Math.random() < 0.5) ? "r" : "f";
    if (!g.f && !canR) return null;
    if (dir === "f") {
      var wr = g.fixed ? g.fixed : P.map(function (x) { return x[1]; }); wr = uniq(wr).filter(function (x) { return x !== v; });
      if (wr.length < 2) return null;
      return make(g.f.replace("{k}", k), v, wr, "À retenir : " + k + " → " + v + ".", ch, "p:" + g.t + k + "f", "pair");
    }
    var wk = uniq(P.map(function (x) { return x[0]; })).filter(function (x) { return x !== k; });
    if (wk.length < 2) return null;
    return make(g.r.replace("{v}", v), k, wk, "À retenir : " + k + " → " + v + ".", ch, "p:" + g.t + k + "r", "pair");
  }
  function curated(ch, seen) {
    var b = QCM.bank[ch]; if (!b || !b.length) return null;
    for (var t = 0; t < 12; t++) { var x = pick(b); var sig = "c:" + x.q; if (seen && seen[sig]) continue; return make(x.q, x.a, x.w, x.e, ch, sig, "q"); }
    var x2 = pick(b); return make(x2.q, x2.a, x2.w, x2.e, ch, "c:" + x2.q, "q");
  }
  function genq(ch) { var g = QCM.gens[ch]; return (g && g.length) ? pick(g)() : null; }
  /* questions « photo » : vraies photos (Wikimedia Commons) à identifier */
  function photoQuestion(ch) {
    var all = QCM.photos || [], pool = all.filter(function (p) { return p.ch === ch; });
    if (!pool.length) return null;
    var p = pick(pool), near = all.filter(function (x) { return x.id !== p.id && x.ch === ch; }), far = all.filter(function (x) { return x.id !== p.id && x.ch !== ch; });
    var wr = shuffle(near).concat(shuffle(far)).map(function (x) { return x.name; });
    var q = make(pick(["Quel élément est visible sur cette photo ?", "Que montre cette photo ?", "Identifie l'élément photographié."]), p.name, wr, "Il s'agit de : " + p.name + ".", ch, "ph:" + p.id, "photo");
    q.img = "img/" + p.id + ".jpg"; q.credit = "Photo : " + (p.artist || "auteur inconnu") + " — " + p.license + " (Wikimedia Commons)"; return q;
  }
  /* tire une question du chapitre ch en évitant les doublons (seen = objet de signatures) */
  QCM.build = function (ch, seen) {
    seen = seen || {};
    for (var t = 0; t < 40; t++) {
      var r = Math.random(), q = null;
      if (r < 0.36) q = curated(ch, seen);
      else if (r < 0.62) q = pairQuestion(ch);
      else if (r < 0.72) q = genq(ch) || pairQuestion(ch);
      else if (r < 0.92) q = photoQuestion(ch) || (QCM.figQuestion && QCM.figQuestion(ch)) || curated(ch, seen);
      else q = (QCM.figQuestion && QCM.figQuestion(ch)) || photoQuestion(ch) || curated(ch, seen);
      if (q && !seen[q.sig]) { seen[q.sig] = 1; return q; }
    }
    var f = curated(ch, {}); f.sig += ":" + Math.random(); seen[f.sig] = 1; return f;
  };
  /* épreuve de synthèse mélangeant tous les chapitres */
  QCM.buildMixed = function (n, seen, chapters) {
    var chs = (chapters && chapters.length ? chapters : QCM.chapters.map(function (c) { return c.id; })), out = [], order = [];
    while (order.length < n) order = order.concat(shuffle(chs));
    order = order.slice(0, n);
    order.forEach(function (ch) { out.push(QCM.build(ch, seen)); });
    return shuffle(out);
  };
  QCM.photoQuestion = photoQuestion;
  /* série « photos et schémas » : uniquement des questions visuelles, tous chapitres confondus */
  QCM.buildMedia = function (n, seen) {
    var out = [], tries = 0, chs = QCM.chapters.map(function (c) { return c.id; });
    while (out.length < n && tries++ < 300) {
      var ch = pick(chs), q = Math.random() < 0.6 ? (photoQuestion(ch) || (QCM.figQuestion && QCM.figQuestion(ch))) : ((QCM.figQuestion && QCM.figQuestion(ch)) || photoQuestion(ch));
      if (q && !seen[q.sig]) { seen[q.sig] = 1; out.push(q); }
    }
    return out;
  };
  QCM.stats = function () {
    var cur = 0, pairs = 0; Object.keys(QCM.bank).forEach(function (k) { cur += QCM.bank[k].length; });
    Object.keys(QCM.groups).forEach(function (k) { QCM.groups[k].forEach(function (g) { pairs += g.p.length * (g.r ? 2 : 1); }); });
    return { curated: cur, pair: pairs };
  };
})();
