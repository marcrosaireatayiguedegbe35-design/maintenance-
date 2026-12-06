/* Application : même présentation que l'écran « Code » du premier projet (bannière, cartes à images, chapitres, cours, quiz) */
(function () {
  var $app = document.getElementById("app");
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var S = { player: null, online: true, unlockAll: false, lbBy: "xp", seen: {}, Q: null, timer: null, audio: null };
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var CH = QCM.chapters, PASS = 0.7, RUN = 10;
  var HERO = { 1: "bracelet", 2: "cpu", 3: "portable-ouvert", 4: "carte-mere", 5: "cmos", 6: "multimetre", 7: "nvme", 8: "nas", 9: "cle-usb", 10: "switch", 11: "routeur", 12: "tournevis" };
  var P = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; };
  var IC = {
    back: P('<path d="M15 5l-7 7 7 7"/>'), chev: P('<path d="M9 5l7 7-7 7"/>'), close: P('<path d="M6 6l12 12M18 6L6 18"/>'), check: P('<path d="M5 12l5 5 9-10"/>'),
    spk: P('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>'),
    pencil: P('<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/>'), image: P('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>'),
    clip: P('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>'), chart: P('<path d="M4 4v16h16"/><path d="M8 15l3-4 3 3 5-7"/>'),
    cap: P('<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>'), trophy: P('<path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M8 6H4v1a4 4 0 004 4M16 6h4v1a4 4 0 01-4 4M12 13v4M8 20h8"/>'),
    help: P('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.8.6-1.5 1-1.5 2M12 17h.01"/>'), x: P('<path d="M6 6l12 12M18 6L6 18"/>')
  };

  /* ---------- API (MongoDB) avec repli hors ligne ---------- */
  function post(path, body) { return fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error(j.error || "http"); e.status = r.status; throw e; } return j; }); }); }
  function get(path) { return fetch(path).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "http"); return j; }); }); }
  function lk(n) { return "qcm.p." + n.toLocaleLowerCase("fr"); }
  function localLoad(n) { try { return JSON.parse(LS.get(lk(n))) || null; } catch (e) { return null; } }
  function localSave(p) { LS.set(lk(p.name), JSON.stringify(p)); }
  function newPlayer(n) { return { name: n, xp: 0, stars: 0, levels: {}, bestEval: 0, evals: 0, answered: 0, correct: 0 }; }
  function starsOf(c, t) { return c >= t ? 3 : c >= t * 0.9 ? 2 : c >= t * PASS ? 1 : 0; }
  function localProgress(level, correct, total) {
    var p = S.player, old = p.levels[level] || { stars: 0, best: 0, plays: 0 }, st = starsOf(correct, total);
    p.levels[level] = { stars: Math.max(old.stars, st), best: Math.max(old.best, correct), plays: old.plays + 1, total: total };
    p.xp += correct * 10 + (st > old.stars ? (st - old.stars) * 50 : 0); p.answered += total; p.correct += correct;
    p.stars = Object.keys(p.levels).reduce(function (a, k) { return a + p.levels[k].stars; }, 0); localSave(p);
  }
  function saveProgress(level, correct, total) {
    if (S.online) return post("/api/progress", { name: S.player.name, level: level, correct: correct, total: total }).then(function (p) { S.player = p; localSave(p); }).catch(function () { S.online = false; localProgress(level, correct, total); });
    localProgress(level, correct, total); return Promise.resolve();
  }
  function localEval(c, t) { var p = S.player; p.bestEval = Math.max(p.bestEval, Math.round(c / t * 200) / 10); p.evals++; p.xp += c * 15; p.answered += t; p.correct += c; localSave(p); }
  function saveEval(c, t, secs, by) {
    if (S.online) return post("/api/eval", { name: S.player.name, correct: c, total: t, seconds: secs, byChapter: by }).then(function (p) { S.player = p; localSave(p); }).catch(function () { S.online = false; localEval(c, t); });
    localEval(c, t); return Promise.resolve();
  }
  function saveTrain(c, t) {
    function loc() { S.player.xp += c * 5; S.player.answered += t; S.player.correct += c; localSave(S.player); }
    if (!t) return Promise.resolve();
    if (S.online) return post("/api/train", { name: S.player.name, correct: c, total: t }).then(function (p) { S.player = p; localSave(p); }).catch(function () { S.online = false; loc(); });
    loc(); return Promise.resolve();
  }
  function tests() { try { return JSON.parse(LS.get("qcm.tests." + S.player.name.toLowerCase())) || {}; } catch (e) { return {}; } }
  function setTest(ch, c, t) { var o = tests(); if (!o[ch] || o[ch].c / o[ch].t < c / t) o[ch] = { c: c, t: t }; LS.set("qcm.tests." + S.player.name.toLowerCase(), JSON.stringify(o)); }
  function reads() { try { return JSON.parse(LS.get("qcm.read." + S.player.name.toLowerCase())) || {}; } catch (e) { return {}; } }

  /* ---------- briques d'écran ---------- */
  function isUnlocked(n) { if (S.unlockAll || n === 1) return true; var p = S.player.levels[n - 1]; return !!(p && p.stars >= 1); }
  function starsHtml(n) { var s = ""; for (var i = 1; i <= 3; i++) s += "<span" + (i > n ? ' class="off"' : "") + ">★</span>"; return '<span class="st">' + s + "</span>"; }
  function top(title, sub, backId, right) {
    return '<div class="top">' + (backId ? '<button class="round" id="' + backId + '" aria-label="Retour">' + IC.back + "</button>" : right && right.left ? right.left : '<span class="round" style="visibility:hidden"></span>') +
      "<h1>" + title + (sub ? "<small>" + sub + "</small>" : "") + "</h1>" + (right && right.html ? right.html : '<span class="round" style="visibility:hidden"></span>') + "</div>";
  }
  function view(inner, withDock) { $app.innerHTML = (S.online ? "" : '<div class="off-bar">Hors ligne</div>') + inner; window.scrollTo(0, 0); }
  function toast(m) { var t = document.createElement("div"); t.className = "off-bar"; t.style.cssText = "position:fixed;left:0;right:0;top:0;z-index:50"; t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2400); }
  function doneCount() { return CH.filter(function (c) { var l = S.player.levels[c.id]; return l && l.stars >= 1; }).length; }
  function bind(id, fn) { var e = document.getElementById(id); if (e) e.onclick = fn; }

  /* ---------- connexion ---------- */
  function renderLogin(msg) {
    var last = LS.get("qcm.last") || "";
    $app.innerHTML = '<div class="login"><h1>Maintenance<br><b>informatique</b></h1><form id="lf"><input class="field" id="nm" maxlength="24" autocomplete="nickname" placeholder="Ton nom" value="' + esc(last) + '" aria-label="Ton nom"><div class="err" id="er">' + esc(msg || "") + '</div><button class="cta" type="submit">Commencer</button></form></div>';
    document.getElementById("lf").onsubmit = function (e) {
      e.preventDefault(); var name = document.getElementById("nm").value.replace(/\s+/g, " ").trim(), er = document.getElementById("er");
      if (name.length < 2) { er.textContent = "Entre au moins 2 caractères."; return; }
      post("/api/login", { name: name }).then(function (p) { S.online = true; enter(p); }).catch(function () { S.online = false; enter(localLoad(name) || newPlayer(name)); });
    };
    if (!last) document.getElementById("nm").focus();
  }
  function enter(p) { S.player = p; localSave(p); LS.set("qcm.last", p.name); S.unlockAll = LS.get("qcm.unlock." + p.name.toLowerCase()) === "1"; renderHome(); }

  /* ---------- accueil (écran « Code ») ---------- */
  function tile(id, cls, img, ico, title, sub) { return '<button class="tile ' + cls + '" id="' + id + '" style="background-image:url(img/' + img + '.jpg)"><span class="ct"><span class="ic">' + IC[ico] + "</span><b>" + title + "</b><small>" + sub + '</small></span><span class="ar">' + IC.chev + "</span></button>"; }
  function renderHome() {
    stopAudio(); var d = doneCount(), p = S.player;
    view(top("Maintenance informatique", "", null, { left: '<button class="round" id="sw" aria-label="Changer de joueur">' + esc(p.name.charAt(0).toUpperCase()) + "</button>", html: '<button class="round" id="rs" aria-label="Mes résultats">' + IC.trophy + "</button>" }) +
      '<div class="body"><div class="banner" style="background-image:url(img/carte-mere.jpg)"><div class="in"><h2>Maintenance informatique</h2><div class="mini"><i style="width:' + Math.round(d / CH.length * 100) + '%"></i></div><small>' + d + " sur " + CH.length + ' chapitres validés</small><button class="startbtn" id="st">Commencer ' + IC.chev + "</button></div></div>" +
      '<div class="grid">' + tile("t1", "pink", "ram", "pencil", "Révision par chapitres", "Révise chapitre par chapitre avec des questions ciblées.") + tile("t2", "cyan", "gpu", "image", "Photos et schémas", "Reconnais tous les composants sur de vraies photos.") +
      tile("t3", "orange", "cpu", "clip", "Examens test", "Sujets pour te tester sur tous les chapitres.") + tile("t4", "green", "switch", "chart", "Mes résultats", "Tes notes, ton XP et ton classement.") + "</div>" +
      '<button class="wide" id="t5" style="background-image:url(img/ventirad.jpg)"><span class="ct"><span class="ic">' + IC.cap + '</span><span class="cp"><b>Chapitres</b><small>Accède à tous les chapitres expliqués en détail.</small></span><span class="ar">' + IC.chev + "</span></span></button></div>");
    bind("sw", function () { if (confirm("Changer de joueur ?")) { S.player = null; renderLogin(); } }); bind("rs", renderResults); bind("st", renderChapters);
    bind("t1", renderChapters); bind("t2", function () { startQuiz({ mode: "media" }); }); bind("t3", renderExamIntro); bind("t4", renderResults); bind("t5", renderCourses);
  }

  /* ---------- révision par chapitres ---------- */
  function renderChapters() {
    var T = tests(), h = top("Révision par chapitres", "Maintenance informatique", "hb") + '<div class="body"><div class="intro">Entraîne-toi aux questions, puis valide chaque chapitre avec un sujet test.</div><div class="list">';
    CH.forEach(function (c) {
      var lv = S.player.levels[c.id], ok = isUnlocked(c.id), t = T[c.id];
      h += '<div class="card chap' + (ok ? "" : " lock") + '"><button class="cardtop" data-q="' + c.id + '"><span class="num">' + c.id + '</span><span class="tx"><b>' + esc(c.title) + "</b><small>" + (t ? '<span class="done">' + IC.check + "Test validé · " + t.c + "/" + t.t + "</span>" : lv ? starsHtml(lv.stars) + " · meilleur " + lv.best + "/" + RUN : ok ? "Questions + sujet test" : "Verrouillé") + "</small></span>" + IC.chev + '</button><div class="divider"></div><div class="actions"><button class="abtn pr" data-q="' + c.id + '">' + IC.help + 'Questions</button><button class="abtn" data-t="' + c.id + '">' + IC.clip + "Sujet test</button></div></div>";
    });
    h += '</div><div class="stack"><button class="btn2" id="ul">' + (S.unlockAll ? "Reverrouiller les chapitres" : "Tout déverrouiller") + "</button></div></div>";
    view(h); bind("hb", renderHome);
    Array.prototype.forEach.call($app.querySelectorAll("[data-q],[data-t]"), function (b) { b.onclick = function () { var q = b.hasAttribute("data-q"), id = +b.getAttribute(q ? "data-q" : "data-t"); if (!isUnlocked(id)) { toast("Valide d'abord le chapitre " + (id - 1) + "."); return; } startQuiz({ mode: q ? "level" : "test", ch: id }); }; });
    bind("ul", function () { S.unlockAll = !S.unlockAll; LS.set("qcm.unlock." + S.player.name.toLowerCase(), S.unlockAll ? "1" : "0"); renderChapters(); });
  }

  /* ---------- cours (même mise en page que « Les cours ») ---------- */
  function renderCourses() {
    var R = reads(), n = CH.filter(function (c) { return R[c.id]; }).length;
    var h = top("Les cours", "Maintenance informatique", "hb") + '<div class="body"><div class="sub">' + n + " sur " + CH.length + ' terminé</div><div class="pbar"><i style="width:' + Math.round(n / CH.length * 100) + '%"></i></div><div class="list">';
    CH.forEach(function (c) { h += '<button class="card cardtop" data-c="' + c.id + '"><span class="num">' + (R[c.id] ? IC.check.replace("<svg", '<svg style="width:18px;height:18px"') : c.id) + '</span><span class="tx"><b>' + esc(c.title) + "</b><small>Texte et photos</small></span>" + IC.chev + "</button>"; });
    view(h + "</div></div>"); bind("hb", renderHome);
    Array.prototype.forEach.call($app.querySelectorAll("[data-c]"), function (b) { b.onclick = function () { renderCourse(+b.getAttribute("data-c")); }; });
  }
  function hl(t) { return esc(t).replace(/^([^:]{2,60}):\s/, "<b>$1 :</b> "); }
  function renderCourse(id) {
    var c = CH[id - 1], secs = (window.QCM_SUMMARY && QCM_SUMMARY[id]) || [], body = "", R = reads();
    secs.forEach(function (s) { body += "<h4>" + esc(s.h) + "</h4><ul>" + s.items.map(function (t) { return "<li>" + hl(t) + "</li>"; }).join("") + "</ul>"; });
    var ph = (QCM.photos || []).filter(function (p) { return p.ch === id; });
    if (ph.length) body += "<h4>Photos</h4><div class=\"gal\">" + ph.map(function (p) { return '<figure><img loading="lazy" src="img/' + p.id + '.jpg" alt="' + esc(p.name) + '"><figcaption>' + esc(p.name) + "</figcaption></figure>"; }).join("") + "</div>";
    var hp = (QCM.photos || []).filter(function (p) { return p.id === HERO[id]; })[0];
    view(top("Cours " + id, esc(c.title), "hb") + '<div class="body"><div class="ctitle">' + esc(c.title) + "</div>" + (hp ? '<div class="hero"><img src="img/' + hp.id + '.jpg" alt="' + esc(hp.name) + '"></div>' : "") + '<div class="card course">' + body + "</div>" +
      (ph.length ? '<div class="credits">Photos : ' + ph.map(function (p) { return '<a href="' + esc(p.page) + '" target="_blank" rel="noopener">' + esc(p.name) + "</a> (" + esc(p.artist || "auteur inconnu") + ", " + esc(p.license) + ")"; }).join(" · ") + " — Wikimedia Commons</div>" : "") + '</div><div class="dock"><button class="cta" id="dn">' + IC.check + (R[id] ? "Cours terminé" : "J'ai terminé ce cours") + "</button></div>");
    bind("hb", renderCourses); bind("dn", function () { var r = reads(); r[id] = 1; LS.set("qcm.read." + S.player.name.toLowerCase(), JSON.stringify(r)); renderCourses(); });
  }

  /* ---------- audio ---------- */
  function stopAudio() { if (S.audio) { try { S.audio.pause(); } catch (e) {} S.audio = null; } var b = document.getElementById("spk"); if (b) b.classList.remove("on"); }
  function speak(q) {
    var b = document.getElementById("spk"); if (S.audio) { stopAudio(); return; }
    var text = q.q + " " + q.opts.map(function (o, i) { return "Réponse " + "ABCD".charAt(i) + " : " + o + "."; }).join(" ");
    b.classList.add("on");
    fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: S.player.name, text: text }) }).then(function (r) { if (!r.ok) throw new Error(); return r.blob(); }).then(function (bl) {
      if (!document.getElementById("spk")) return; var a = new Audio(URL.createObjectURL(bl)); S.audio = a; a.onended = stopAudio; a.play().catch(stopAudio);
    }).catch(function () { b.classList.remove("on"); toast("Lecture audio indisponible"); });
  }

  /* ---------- quiz ---------- */
  function seenFor(k) { var s = S.seen[k] || (S.seen[k] = {}); if (Object.keys(s).length > 400) S.seen[k] = s = {}; return s; }
  function startQuiz(o) {
    var Q = { mode: o.mode, ch: o.ch, list: [], i: 0, correct: 0, ans: [], locked: false, t0: Date.now(), total: 0 };
    if (o.mode === "level" || o.mode === "test") { var seen = seenFor("l" + o.ch); for (var i = 0; i < RUN; i++) Q.list.push(QCM.build(o.ch, seen)); Q.total = RUN; }
    if (o.mode === "media") { Q.list = QCM.buildMedia(RUN, seenFor("media")); Q.total = Q.list.length; }
    if (o.mode === "exam") { Q.list = QCM.buildMixed(o.n, seenFor("exam")); Q.total = o.n; Q.limit = o.timed ? Math.round(o.n * 72) : 0; }
    Q.deferred = o.mode === "exam" || o.mode === "test";
    S.Q = Q; clearInterval(S.timer); if (Q.limit) S.timer = setInterval(tick, 500); renderQuestion();
  }
  function tick() { var Q = S.Q; if (!Q) return clearInterval(S.timer); var left = Q.limit - Math.floor((Date.now() - Q.t0) / 1000), el = document.getElementById("tm"); if (el) el.textContent = Math.floor(Math.max(left, 0) / 60) + ":" + ("0" + (Math.max(left, 0) % 60)).slice(-2); if (left <= 0) { clearInterval(S.timer); finish(true); } }
  var TITLES = { level: "Questions", test: "Sujet test", media: "Photos et schémas", exam: "Examen test" };
  function renderQuestion() {
    stopAudio();
    var Q = S.Q, q = Q.list[Q.i], pct = Math.round(Q.i / Q.total * 100); Q.locked = false; Q.sel = -1;
    var media = q.svg ? '<div class="fig">' + q.svg + "</div>" : q.img ? '<div class="fig"><img src="' + esc(q.img) + '" alt="Photo à identifier"></div>' + (q.credit ? '<div class="credit">' + esc(q.credit) + "</div>" : "") : "";
    var sub = Q.ch && Q.mode !== "exam" ? esc(CH[Q.ch - 1].title) : "";
    view('<div class="top"><button class="round white" id="qx" aria-label="Quitter">' + IC.close + "</button><h1>" + TITLES[Q.mode] + (sub ? "<small>" + sub + "</small>" : "") + '</h1><span class="round" style="visibility:hidden"></span></div><div class="body"><div class="pblock"><div class="plabel">Question ' + (Q.i + 1) + " / " + Q.total + (Q.mode === "exam" ? " · niveau " + q.ch : "") + '</div><div class="prow"><div class="pbar"><i style="width:' + pct + '%"></i></div>' + (Q.limit ? '<span class="timer" id="tm"></span>' : '<span class="ppct">' + pct + " %</span>") + "</div></div>" +
      '<div class="card ptext"><div class="qline"><p class="qtext">' + esc(q.q) + "</p>" + (S.online ? '<button class="spk" id="spk" aria-label="Écouter la question">' + IC.spk + "</button>" : "") + "</div></div>" + media +
      '<div class="atitle">Choisissez la bonne réponse</div><div class="opts">' + q.opts.map(function (o, k) { return '<button class="opt" data-k="' + k + '"><span class="b">' + "ABCD".charAt(k) + "</span><span>" + esc(o) + "</span></button>"; }).join("") + '</div><div id="fb"></div></div>' +
      '<div class="dock"><button class="cta" id="nx" disabled>' + IC.check + '<span id="nxl">Valider</span></button></div>');
    Array.prototype.forEach.call($app.querySelectorAll(".opt"), function (b) { b.onclick = function () { pick(+b.getAttribute("data-k")); }; });
    bind("nx", next); var sp = document.getElementById("spk"); if (sp) sp.onclick = function () { speak(q); };
    bind("qx", function () { if (confirm("Quitter la partie ?")) { stopAudio(); clearInterval(S.timer); S.Q = null; renderHome(); } });
    if (Q.limit) tick();
  }
  function pick(k) { var Q = S.Q; if (Q.locked) return; Q.sel = k; Array.prototype.forEach.call($app.querySelectorAll(".opt"), function (b, i) { b.classList.toggle("sel", i === k); }); document.getElementById("nx").disabled = false; }
  function next() {
    var Q = S.Q, q = Q.list[Q.i]; if (Q.sel < 0) return; stopAudio();
    if (!Q.locked) {
      Q.locked = true; var ok = Q.sel === q.ai; Q.ans.push({ q: q, sel: Q.sel, ok: ok }); if (ok) Q.correct++;
      if (!Q.deferred) {
        Array.prototype.forEach.call($app.querySelectorAll(".opt"), function (b, i) { b.disabled = true; b.classList.remove("sel"); if (i === q.ai) b.classList.add("ok"); else if (i === Q.sel) b.classList.add("ko"); });
        document.getElementById("fb").innerHTML = '<div class="fb ' + (ok ? "ok" : "ko") + '"><b>' + (ok ? "Bonne réponse" : "Bonne réponse : " + esc(q.opts[q.ai])) + "</b>" + esc(q.e || "") + "</div>";
        document.getElementById("nxl").textContent = Q.i === Q.total - 1 ? "Voir le résultat" : "Continuer"; document.getElementById("fb").scrollIntoView({ behavior: "smooth", block: "nearest" }); return;
      }
    }
    if (Q.i >= Q.total - 1) return finish(); Q.i++; renderQuestion();
  }
  document.addEventListener("keydown", function (e) {
    if (!S.Q || e.target.tagName === "INPUT") return;
    var k = "1234".indexOf(e.key); if (k < 0) k = "abcd".indexOf(e.key.toLowerCase());
    if (k >= 0 && k < S.Q.list[S.Q.i].opts.length) pick(k); else if (e.key === "Enter") { var nx = document.getElementById("nx"); if (nx && !nx.disabled) { e.preventDefault(); next(); } }
  });

  /* ---------- fin de série ---------- */
  function reviewList(ans, title, onBack) {
    view(top(title, "", "hb") + '<div class="body"><div class="rev">' + ans.map(function (a, i) { return '<div class="card"><b>Q' + (i + 1) + " · " + (a.ok ? "Correct" : "Incorrect") + "</b><br>" + esc(a.q.q) + "<br>" + (a.ok ? "" : '<span class="bad">Ta réponse : ' + esc(a.q.opts[a.sel]) + "</span><br>") + '<span class="good">Bonne réponse : ' + esc(a.q.opts[a.q.ai]) + "</span><br><small class='muted'>" + esc(a.q.e || "") + "</small></div>"; }).join("") + "</div></div>");
    bind("hb", onBack);
  }
  function bigStars(n) { var s = ""; for (var i = 1; i <= 3; i++) s += "<span" + (i > n ? ' class="off"' : "") + ">★</span>"; return '<div class="bigst">' + s + "</div>"; }
  function endPage(Q, extra, saver, again, backLabel, backFn) {
    saver.then(function () {
      var ratio = Q.total ? Q.correct / Q.total : 0, tt = ratio >= 0.7 ? "Bravo !" : ratio >= 0.5 ? "Bien joué" : "Terminé";
      view('<div class="top"><span class="round" style="visibility:hidden"></span><h1>' + TITLES[Q.mode] + '</h1><span class="round" style="visibility:hidden"></span></div><div class="body"><div class="center"><div class="checkc' + (ratio >= 0.5 ? "" : " bad") + '">' + (ratio >= 0.5 ? IC.check : IC.x) + '</div><div class="etitle">' + tt + '</div><p class="scoretx">' + Q.correct + " / " + Q.total + " bonne" + (Q.correct > 1 ? "s" : "") + " réponse" + (Q.correct > 1 ? "s" : "") + "</p>" + extra +
        '<div class="stack">' + (Q.ans.length ? '<button class="inl" id="rv">Mode correction</button>' : "") + '<button class="btn2" id="ag">Recommencer</button><button class="btn2" id="bk">' + backLabel + "</button></div></div></div>");
      bind("rv", function () { reviewList(Q.ans, "Mode correction", function () { endPage(Q, extra, Promise.resolve(), again, backLabel, backFn); }); }); bind("ag", again); bind("bk", backFn);
    });
  }
  function finish(timeUp) {
    var Q = S.Q; clearInterval(S.timer); stopAudio(); if (!Q) return; S.Q = null; var secs = Math.round((Date.now() - Q.t0) / 1000);
    if (Q.mode === "level") { var st = starsOf(Q.correct, Q.total); endPage(Q, bigStars(st) + (st ? "" : '<p class="muted">Il faut au moins 7 sur 10 pour valider.</p>'), saveProgress(Q.ch, Q.correct, Q.total), function () { startQuiz({ mode: "level", ch: Q.ch }); }, "Retour aux chapitres", renderChapters); }
    else if (Q.mode === "test") { if (Q.correct >= Q.total * PASS) setTest(Q.ch, Q.correct, Q.total); endPage(Q, "", saveTrain(Q.correct, Q.total), function () { startQuiz({ mode: "test", ch: Q.ch }); }, "Retour aux chapitres", renderChapters); }
    else if (Q.mode === "media") { endPage(Q, "", saveTrain(Q.correct, Q.total), function () { startQuiz({ mode: "media" }); }, "Retour à l'accueil", renderHome); }
    else {
      var by = {}; Q.list.forEach(function (q, i) { by[q.ch] = by[q.ch] || [0, 0]; by[q.ch][1]++; if (Q.ans[i] && Q.ans[i].ok) by[q.ch][0]++; });
      var tot = Q.total, note = Math.round(Q.correct / tot * 200) / 10;
      var bars = Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).map(function (k) { var p = by[k][0] / by[k][1]; return "<div><b>" + k + '</b><span class="pbar"><i style="width:' + Math.round(p * 100) + "%;background:" + (p >= 0.7 ? "var(--green)" : "var(--coral)") + '"></i></span><span>' + by[k][0] + "/" + by[k][1] + "</span></div>"; }).join("");
      endPage(Q, '<div class="score" style="font-family:var(--display);font-weight:800;font-size:2.4rem;color:' + (note >= 10 ? "var(--green)" : "var(--coral)") + '">' + String(note).replace(".", ",") + '/20</div><p class="muted">' + Math.floor(secs / 60) + " min " + secs % 60 + " s" + (timeUp ? " · temps écoulé" : "") + '</p><div class="bars">' + bars + "</div>", saveEval(Q.correct, tot, secs, by), renderExamIntro, "Retour à l'accueil", renderHome);
    }
  }

  /* ---------- examens test ---------- */
  function renderExamIntro() {
    view(top("Examens test", "Tous les chapitres", "hb") + '<div class="body"><div class="card pad"><div class="sub">Nombre de questions</div><div class="tabs" id="nq"><button data-n="20" class="on">20</button><button data-n="30">30</button><button data-n="40">40</button><button data-n="60">60</button></div><label style="display:flex;gap:.6rem;align-items:center;font-weight:600"><input type="checkbox" id="tmr" checked> Chronomètre</label></div></div><div class="dock"><button class="cta" id="go">Commencer</button></div>');
    bind("hb", renderHome); var n = 20;
    Array.prototype.forEach.call(document.querySelectorAll("#nq button"), function (b) { b.onclick = function () { n = +b.getAttribute("data-n"); Array.prototype.forEach.call(document.querySelectorAll("#nq button"), function (x) { x.classList.toggle("on", x === b); }); }; });
    bind("go", function () { startQuiz({ mode: "exam", n: n, timed: document.getElementById("tmr").checked }); });
  }

  /* ---------- mes résultats + classement ---------- */
  function renderResults() {
    var p = S.player, pc = p.answered ? Math.round(p.correct / p.answered * 100) : 0, T = tests();
    var rows = CH.map(function (c) { var l = p.levels[c.id], b = l ? Math.round(l.best / RUN * 100) : 0; return '<div class="card cardtop" style="cursor:default"><span class="num">' + c.id + '</span><span class="tx"><b>' + esc(c.title) + '</b><small>' + (l ? starsHtml(l.stars) + " · meilleur " + l.best + "/" + RUN : "Pas encore joué") + (T[c.id] ? " · test " + T[c.id].c + "/" + T[c.id].t : "") + '</small><div class="pbar" style="margin:.4rem 0 0;height:6px"><i style="width:' + b + '%"></i></div></span></div>'; }).join("");
    view(top("Mes résultats", esc(p.name), "hb") + '<div class="body"><div class="kpis"><div class="card kpi"><b>' + p.xp + '</b><small>XP</small></div><div class="card kpi"><b>' + p.stars + '</b><small>Étoiles</small></div><div class="card kpi"><b>' + pc + ' %</b><small>Réussite</small></div><div class="card kpi"><b>' + String(p.bestEval).replace(".", ",") + '/20</b><small>Meilleure note</small></div></div>' +
      '<h3 class="sec">Classement</h3><div class="tabs"><button data-by="xp" class="' + (S.lbBy === "xp" ? "on" : "") + '">XP</button><button data-by="eval" class="' + (S.lbBy === "eval" ? "on" : "") + '">Examens</button></div><div class="list" id="lb"></div><h3 class="sec">Par chapitre</h3><div class="list">' + rows + "</div></div>");
    bind("hb", renderHome);
    Array.prototype.forEach.call($app.querySelectorAll("[data-by]"), function (b) { b.onclick = function () { S.lbBy = b.getAttribute("data-by"); renderResults(); }; });
    var box = document.getElementById("lb");
    if (!S.online) { box.innerHTML = '<div class="card pad">Classement indisponible hors ligne.</div>'; return; }
    get("/api/leaderboard?by=" + S.lbBy).then(function (l) {
      if (!l.length) { box.innerHTML = '<div class="card pad">Aucun joueur pour l\'instant.</div>'; return; }
      box.innerHTML = l.map(function (x) { var m = x.name.toLowerCase() === p.name.toLowerCase(); return '<div class="lbrow' + (m ? " me2" : "") + '"><div class="rk">' + x.rank + "</div><div><b>" + esc(x.name) + "</b><small>" + (S.lbBy === "xp" ? "★ " + x.stars + " · " + x.levelsDone + "/12" : x.evals + " essai(s)") + '</small></div><div class="pts">' + (S.lbBy === "xp" ? x.xp + " XP" : String(x.bestEval).replace(".", ",") + "/20") + "</div></div>"; }).join("");
    }).catch(function () { box.innerHTML = '<div class="card pad">Classement indisponible.</div>'; });
  }

  renderLogin();
  window.QCM_APP = S;
})();
