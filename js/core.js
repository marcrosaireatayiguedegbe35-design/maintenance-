/* Noyau des données : chapitres, banque de questions rédigées, groupes de paires (générateur) */
window.QCM = {
  chapters: [
    { id: 1, icon: "🛠️", title: "Introduction à la maintenance", sub: "Types, niveaux, kit, sécurité" },
    { id: 2, icon: "🧠", title: "Architecture des ordinateurs", sub: "Von Neumann, Harvard, bus, CISC/RISC" },
    { id: 3, icon: "🖥️", title: "Typologie et périphériques", sub: "Types de PC, ports, évolution" },
    { id: 4, icon: "🔩", title: "Composants de l'unité centrale", sub: "Alimentation, CPU, RAM, stockage" },
    { id: 5, icon: "⚙️", title: "Carte mère, BIOS/UEFI et SETUP", sub: "POST, CMOS, MBR/GPT, bips" },
    { id: 6, icon: "🔍", title: "Diagnostic et réparation", sub: "8 étapes, outils, pannes, fiche" },
    { id: 7, icon: "💿", title: "Logiciels et systèmes d'exploitation", sub: "Windows 11, installation, commandes" },
    { id: 8, icon: "🛡️", title: "Sécurité des données", sub: "3-2-1, RAID, onduleur, récupération" },
    { id: 9, icon: "🦠", title: "Virus, bugs et causes logicielles", sub: "Maliciels, éradication, rançongiciel" },
    { id: 10, icon: "🌐", title: "Pannes liées au réseau", sub: "IP, OSI, commandes, Wi-Fi" },
    { id: 11, icon: "🤖", title: "Internet et IA au service du dépannage", sub: "Recherche, sources, message, charte" },
    { id: 12, icon: "🧰", title: "Travaux pratiques et examen", sub: "TP1 à TP5, barème, révision" }
  ],
  bank: {},    // bank[ch] = [ {q, a, w:[], e} ]
  groups: {},  // groups[ch] = [ {t, f, r, p:[[k,v],...]} ]
  gens: {},    // gens[ch] = [function() -> question]
  add: function (ch, list) {
    this.bank[ch] = this.bank[ch] || [];
    list.forEach(function (x) { QCM.bank[ch].push({ q: x[0], a: x[1], w: x[2], e: x[3] || "", ch: ch }); });
  },
  pairs: function (ch, g) {
    this.groups[ch] = this.groups[ch] || [];
    g.ch = ch;
    this.groups[ch].push(g);
  },
  gen: function (ch, fn) {
    this.gens[ch] = this.gens[ch] || [];
    this.gens[ch].push(fn);
  }
};
