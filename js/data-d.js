/* Chapitres 10 à 12 */
QCM.add(10, [
  ["Quel équipement relie deux réseaux différents et sert de passerelle vers Internet ?", "Le routeur", ["Le commutateur", "Le point d'accès", "Le répéteur"], "Il assure souvent aussi le DHCP et le NAT."],
  ["Selon quoi le commutateur (switch) aiguille-t-il les trames ?", "l'adresse physique (MAC)", ["l'adresse IP publique", "le nom DNS", "le numéro de port TCP"], "Il relie les postes d'un même réseau local."],
  ["Que fait un point d'accès Wi-Fi ?", "prolonge le réseau filaire en radio sans créer un autre réseau", ["relie deux réseaux différents", "traduit les noms en adresses", "attribue les adresses IP obligatoirement"], "Il étend le même réseau."],
  ["D'où vient plutôt une panne qui touche tous les postes ?", "du commutateur, du routeur ou du fournisseur d'accès", ["d'un poste", "d'un cordon", "d'une souris"], "Panne d'un seul poste : poste ou son cordon."],
  ["Quelle est la norme de câblage RJ45 la plus répandue ?", "T568B", ["T568A", "T100", "RJ11"], "Les deux extrémités doivent suivre la même norme : câble droit."],
  ["Un câble croisé est-il encore nécessaire ?", "Non, grâce à l'auto-négociation MDI/MDI-X", ["Oui, toujours", "Oui pour le Wi-Fi", "Seulement en Cat 5"], "Câble croisé = T568A d'un côté, T568B de l'autre."],
  ["Quelle est la longueur maximale d'un câble Ethernet cuivre ?", "100 mètres", ["10 mètres", "300 mètres", "1 kilomètre"], "Au-delà : répéteur, commutateur intermédiaire ou fibre."],
  ["Quelle catégorie de câble supporte 10 Gbit/s sur 100 m ?", "Cat 6a", ["Cat 5e", "Cat 5", "Cat 3"], "Cat 6 : 10 Gbit/s seulement jusqu'à 55 m."],
  ["Pourquoi ne pas faire passer un câble réseau le long d'un câble électrique ?", "Les perturbations dégradent le débit", ["Il chauffe", "Il fond", "Il consomme plus"], "Rayon de courbure ≈ 8 fois le diamètre."],
  ["Aucune diode allumée sur le port RJ45 : de quelle couche OSI s'agit-il ?", "La couche 1 (physique)", ["La couche 3 (réseau)", "La couche 7 (application)", "La couche 4 (transport)"], "Câble coupé, port mort."],
  ["Quels sont les quatre paramètres IP indispensables ?", "Adresse IP, masque de sous-réseau, passerelle par défaut, serveur DNS", ["IP, MAC, SSID, DNS", "IP, DHCP, VPN, NAT", "Masque, pare-feu, proxy, DNS"], "Si faux ou absent : symptômes spécifiques."],
  ["Que signifie une adresse en 169.254.x.x ?", "Le poste s'est auto-attribué une adresse faute de réponse du serveur DHCP (APIPA)", ["Le poste a une adresse publique", "Le DNS est en panne", "Le poste est en boucle locale"], "Câble, port ou service DHCP en cause."],
  ["Quelle adresse désigne le poste lui-même (boucle locale) ?", "127.0.0.1", ["192.168.1.1", "169.254.0.1", "8.8.8.8"], "Un ping réussi prouve seulement que la pile réseau fonctionne."],
  ["Le réseau local fonctionne mais Internet est inaccessible : quel paramètre suspecter ?", "La passerelle par défaut", ["Le masque", "L'adresse MAC", "Le DNS uniquement"], "Passerelle erronée, routeur en panne, coupure du FAI."],
  ["Les adresses IP répondent mais pas les noms de sites. Quel paramètre est en cause ?", "Le serveur DNS", ["La passerelle", "Le masque", "La carte réseau"], "ipconfig /flushdns, nslookup."],
  ["Quelle est la première commande de tout dépannage réseau ?", "ipconfig /all", ["tracert", "netstat -ano", "arp -a"], "Une adresse en 169.254 signale un échec DHCP."],
  ["La commande ping 8.8.8.8 réussit mais ping www.exemple.com échoue. De quel type de problème s'agit-il ?", "DNS", ["câble", "passerelle", "carte réseau"], "Succès par IP, échec par nom = DNS."],
  ["ping 127.0.0.1 échoue. Que faire ?", "Réparer la pile TCP/IP (netsh int ip reset)", ["Changer de câble", "Redémarrer la box", "Changer de DNS"], "La pile TCP/IP est corrompue."],
  ["Que fait la commande tracert ?", "Affiche les routeurs traversés et le temps à chaque saut", ["Libère l'adresse IP", "Vide le cache DNS", "Liste les ports ouverts"], "Le saut où le temps explose localise la coupure."],
  ["Quelle commande affiche la correspondance entre adresses IP et adresses MAC ?", "arp -a", ["nslookup", "netstat -ano", "ipconfig /all"], "Deux IP pour une MAC (ou l'inverse) = conflit."],
  ["Quelle commande indique canal, débit et puissance du signal Wi-Fi ?", "netsh wlan show interfaces", ["ipconfig /all", "ping", "tracert"], "Signal inférieur à 40 % = lenteurs et coupures."],
  ["Dans le modèle OSI, quelle couche gère les adresses IP et le routage ?", "La couche 3 (réseau)", ["La couche 2 (liaison)", "La couche 4 (transport)", "La couche 7 (application)"], "TCP/UDP = couche 4 ; MAC = couche 2."],
  ["Quel est le sens du diagnostic avec le modèle OSI ?", "De bas en haut, en commençant par la couche physique", ["De haut en bas", "Au hasard", "En commençant par le navigateur"], "Inutile de chercher un problème de navigateur si le câble est débranché."],
  ["Tout le réseau est très lent et saturé après un rangement de câbles. Quelle panne cela évoque-t-il ?", "une boucle réseau", ["une pile CMOS morte", "un DNS public", "un mot de passe faible"], "Rechercher le câble bouclé, isoler les segments, spanning tree."],
  ["Quels canaux Wi-Fi 2,4 GHz sont les seuls à ne pas se chevaucher ?", "1, 6 et 11", ["2, 4 et 8", "3, 7 et 9", "5, 10 et 12"], "Choisir un canal libre parmi eux."],
  ["Quelle bande Wi-Fi traverse le mieux les murs ?", "2,4 GHz", ["5 GHz", "6 GHz", "Toutes pareil"], "Mais elle est plus saturée en zone dense."],
  ["Quel protocole de sécurité Wi-Fi faut-il éviter absolument ?", "WEP", ["WPA3", "WPA2-AES", "WPA3 personnel"], "WEP et WPA-TKIP sont cassables en quelques minutes."],
  ["Quel réglage désactiver sur une box pour sécuriser le Wi-Fi ?", "Le WPS", ["Le DHCP", "Le NAT", "Le DNS"], "Changer aussi le mot de passe d'administration."],
  ["Où placer un point d'accès Wi-Fi ?", "En hauteur, dégagé, au centre de la zone à couvrir", ["Dans un placard métallique", "Derrière un écran", "Au sol dans un coin"], "Un répéteur divise le débit par deux."]
]);
QCM.pairs(10, { t: "Couches du modèle OSI",
  f: "Quel est le rôle de la couche {k} ?", r: "Quelle couche OSI correspond à : « {v} » ?",
  p: [["1 – physique", "câble, prise, port, signal radio"], ["2 – liaison", "adresse MAC, commutateur, VLAN"], ["3 – réseau", "adresse IP, masque, passerelle, routage"],
      ["4 – transport", "TCP, UDP, numéros de port"], ["5 – session", "ouverture et maintien du dialogue"], ["6 – présentation", "chiffrement TLS, formats, encodage"], ["7 – application", "navigateur, messagerie, partage de fichiers"]] });
QCM.pairs(10, { t: "Commandes de diagnostic réseau",
  f: "À quoi sert la commande {k} ?", r: "Quelle commande sert à : « {v} » ?",
  p: [["ipconfig /all", "afficher la configuration complète de toutes les interfaces"], ["ping <passerelle>", "tester la liaison jusqu'au routeur"], ["ping 8.8.8.8", "tester l'accès à Internet par adresse IP"],
      ["tracert", "lister les routeurs traversés"], ["nslookup", "interroger le serveur DNS sur un nom"], ["ipconfig /flushdns", "vider le cache de résolution de noms"],
      ["arp -a", "afficher la correspondance IP / MAC"], ["netstat -ano", "voir les connexions actives et les ports en écoute"]] });
QCM.pairs(10, { t: "Pannes réseau",
  f: "Symptôme : « {k} ». Quelle est la cause probable ?", r: "Quel symptôme évoque : « {v} » ?",
  p: [["adresse en 169.254.x.x", "serveur DHCP injoignable"], ["aucune diode sur le port RJ45", "cordon coupé ou port mort"], ["réseau local OK mais Internet non", "passerelle erronée ou routeur en panne"],
      ["IP répondent mais noms non", "DNS injoignable ou cache corrompu"], ["conflit d'adresse IP", "deux machines avec la même adresse fixe"], ["débit très inférieur à l'attendu", "cordon de catégorie insuffisante ou négociation en 100 Mbit/s"],
      ["réseau entier très lent et saturé", "boucle réseau ou ver informatique"]] });
QCM.pairs(10, { t: "Catégories de câbles",
  f: "Quel débit offre un câble {k} ?", r: "Quelle catégorie offre {v} ?",
  p: [["Cat 5e", "1 Gbit/s, 100 MHz"], ["Cat 6", "1 Gbit/s (10 Gbit/s à 55 m), 250 MHz"], ["Cat 6a", "10 Gbit/s, 500 MHz"], ["Cat 7", "10 Gbit/s et au-delà, 600 à 1 000 MHz"]] });
QCM.pairs(10, { t: "Ordre T568B",
  f: "En T568B, quelle est la couleur du fil n°{k} ?", r: "En T568B, quelle broche porte le fil « {v} » ?",
  p: [["1", "blanc-orange"], ["2", "orange"], ["3", "blanc-vert"], ["4", "bleu"], ["5", "blanc-bleu"], ["6", "vert"], ["7", "blanc-marron"], ["8", "marron"]] });
QCM.pairs(10, { t: "Bandes Wi-Fi",
  f: "Quelles sont les caractéristiques de la bande {k} ?", r: "Quelle bande a : {v} ?",
  p: [["2,4 GHz", "bonne portée, débit modeste"], ["5 GHz", "portée réduite, débit élevé"], ["6 GHz (Wi-Fi 6E)", "portée faible, débit très élevé"]] });

/* ---------- CHAPITRE 11 ---------- */
QCM.add(11, [
  ["Comment rechercher efficacement un message d'erreur ?", "Le chercher exact, entre guillemets", ["Le décrire approximativement", "Chercher seulement « mon PC ne marche pas »", "Ne pas citer le modèle"], "Ajouter modèle précis, version du système, nature du symptôme."],
  ["Quelle requête de recherche est la plus efficace ?", "« ThinkPad T480 » Windows 11 écran bleu après mise à jour", ["portable Lenovo bug", "ordi lent", "problème Windows"], "Le modèle précis vaut mieux qu'une marque."],
  ["Pourquoi filtrer par date récente ?", "Une solution de 2014 peut ne plus s'appliquer, voire nuire", ["Pour trouver plus de pubs", "Parce que les anciennes pages sont payantes", "Pour obtenir des vidéos"], "Réflexe critique."],
  ["Quelle source a une fiabilité très élevée ?", "La documentation du constructeur ou de l'éditeur", ["Les sites de « solutions miracles »", "Un forum quelconque", "Une vidéo non vérifiée"], "iFixit : élevée ; forums, vidéos : variable ; miracles : faible."],
  ["Quel type de site est à éviter ?", "Les sites de « solutions miracles » (nettoyeurs douteux, registre modifié à l'aveugle)", ["La documentation constructeur", "iFixit", "La doc de l'éditeur"], "Fiabilité faible."],
  ["Combien de questions se poser avant d'appliquer une solution trouvée en ligne ?", "Trois : date, correspondance exacte, effet précis", ["Une seule", "Cinq", "Aucune"], "Ne jamais exécuter une commande dont on ne comprend pas l'effet."],
  ["Dans quel cas une IA est-elle très utile pour un dépannage ?", "Interpréter un message d'erreur obscur et proposer une liste d'hypothèses", ["Mesurer une tension", "Entendre un bruit", "Voir la machine"], "Aussi : expliquer une commande, traduire une documentation, rédiger un rapport."],
  ["Qu'est-ce que l'IA fait mal en dépannage ?", "Elle peut inventer une référence de pièce ou une commande qui n'existe pas, avec un aplomb parfait", ["Traduire une documentation", "Reformuler un rapport", "Rédiger un message clair"], "Elle ne voit pas la machine."],
  ["Quelle est la bonne posture face à l'IA ?", "Un collègue expérimenté que l'on consulte, jamais un manuel qui fait autorité", ["Un manuel infaillible", "Un remplaçant du technicien", "Un outil à ne jamais utiliser"], "Le technicien observe, mesure, teste et décide."],
  ["Que ne faut-il JAMAIS transmettre à une IA ?", "Données personnelles, mots de passe, clés de licence, captures contenant des informations de client", ["Le modèle du PC", "Le message d'erreur générique", "La version de Windows"], "Précautions indispensables."],
  ["Une réponse d'IA peut-elle justifier seule le remplacement d'une pièce facturée ?", "Non, jamais", ["Oui, si elle est détaillée", "Oui, si elle cite une référence", "Oui, si le client est d'accord"], "Toute réponse se recoupe avec la documentation officielle."],
  ["Quelles sont les cinq parties d'un bon message de dépannage ?", "Contexte, Symptôme, Historique, Tests déjà faits, Demande", ["Câble, Système, Hardware, Test, Diagnostic", "Client, Serveur, Hôte, Trame, Débit", "Cause, Solution, Hypothèse, Temps, Date"], "Un message vague appelle une réponse vague."],
  ["Quelle réponse obtient-on avec un message vague comme « Mon PC ne marche pas, aide-moi » ?", "une liste générique inutilisable", ["un diagnostic exploitable en quelques minutes", "une réparation automatique", "une réponse parfaite"], "Le message structuré produit un diagnostic exploitable."],
  ["Que dit la charte IA de l'UAC à propos d'une décision d'intervention en maintenance ?", "Elle ne doit jamais reposer sur la seule réponse d'une IA", ["Elle ne doit jamais être prise", "Elle n'est jamais documentée", "Elle n'a aucune conséquence"], "Responsabilité humaine."],
  ["Une IA vous indique d'activer « Thermal Boost Recovery » introuvable dans le SETUP. Que faire ?", "Soupçonner une invention et vérifier dans la documentation officielle", ["Chercher dans tous les menus indéfiniment", "Réinstaller le BIOS", "Remplacer la carte mère"], "Hallucination probable."],
  ["Une solution de forum demande de supprimer une clé de registre. Que faire avant de l'appliquer ?", "Vérifier la date, la correspondance et l'effet, sauvegarder le registre ou créer un point de restauration", ["L'appliquer immédiatement", "Désactiver l'antivirus", "Réinstaller Windows"], "Réflexe critique."]
]);
QCM.pairs(11, { t: "Fiabilité des sources",
  f: "Quelle est la fiabilité de : {k} ?", r: "Quelle source a une fiabilité « {v} » ?",
  p: [["la documentation constructeur", "très élevée"], ["la documentation de l'éditeur", "très élevée"], ["iFixit et guides de réparation", "élevée"], ["les forums spécialisés", "variable"], ["les sites de « solutions miracles »", "faible"]] });
QCM.pairs(11, { t: "Structure d'un message de dépannage",
  f: "Que contient la partie « {k} » du message de dépannage ?", r: "Quelle partie du message correspond à : « {v} » ?",
  p: [["Contexte", "matériel exact, système et version, ancienneté"], ["Symptôme", "ce qui se passe, avec messages et codes relevés"], ["Historique", "depuis quand, après quel événement, ce qui a changé"],
      ["Tests déjà faits", "ce qui a été essayé et le résultat obtenu"], ["Demande", "ce que l'on attend : hypothèses ordonnées, procédure"]] });

/* ---------- CHAPITRE 12 : TP et examen ---------- */
QCM.add(12, [
  ["Combien de séances de TP compte le cours, et de quelle durée ?", "Cinq séances de trois heures", ["Trois séances de cinq heures", "Dix séances d'une heure", "Une séance de quinze heures"], "15 h au total, en binômes sur un poste."],
  ["Que faut-il faire avant toute manipulation en TP ?", "débrancher le cordon, maintenir le bouton cinq secondes, basculer le bloc sur O", ["laisser le poste en veille", "retirer la RAM", "ouvrir le bloc d'alimentation"], "Sur ordinateur portable : débrancher aussi la batterie."],
  ["Où poser les composants retirés ?", "Sur le tapis antistatique ou dans leur sachet", ["Sur une surface plastique", "Sur un textile", "Sur le bureau"], "Jamais sur plastique ou textile."],
  ["Comment tenir une carte ?", "Par les bords, jamais par les contacts dorés ni les puces", ["Par les contacts dorés", "Par la puce principale", "Avec des gants mouillés"], "Ne jamais forcer : un composant qui résiste est mal orienté."],
  ["Quand remplir la fiche d'observation ?", "Au fur et à mesure, jamais à la fin", ["À la fin de l'année", "À la maison", "Le lendemain"], "Traçabilité."],
  ["Dans quel état le poste doit-il être en fin de séance ?", "remonté, câblé, remis sous tension et démarré avec succès", ["laissé démonté", "éteint sans vérification", "emporté chez soi"], "Fiche signée par les deux membres du binôme."],
  ["Pendant le TP1, comment tenir la bombe d'air ?", "Verticale et à vingt centimètres", ["À l'horizontale, collée aux composants", "À l'envers", "À deux mètres"], "Sinon du liquide peut s'échapper."],
  ["Pendant le TP1, pourquoi bloquer les ventilateurs au doigt pendant le soufflage ?", "Les faire tourner à l'air produit un courant qui peut endommager la carte", ["Pour les nettoyer", "Pour réduire le bruit", "Pour les tester"], "Règle de sécurité."],
  ["Pendant le TP1, dans quel sens souffler ?", "De l'extérieur vers l'intérieur", ["De l'intérieur vers l'extérieur", "Uniquement sur l'écran", "Sans direction"], "Insister sur le dissipateur, la carte graphique, le bloc et les filtres."],
  ["Pendant le TP2, dans quel ordre faut-il remonter les composants ?", "exactement l'inverse de celui du démontage", ["Au hasard", "Identique au démontage", "Sans importance"], "Du plus accessible au plus profond, puis l'inverse."],
  ["Pendant le TP2, à quel moment vérifier les entretoises ?", "Avant de poser la carte mère : une par trou de vis, aucune ailleurs", ["Après le démarrage", "Jamais", "Seulement sur ordinateur portable"], "Sinon : court-circuit."],
  ["Pendant le TP2, dans quels emplacements enficher deux barrettes ?", "A2 et B2", ["A1 et A2", "B1 et B2 uniquement", "Au hasard"], "Jusqu'au clic des deux côtés."],
  ["Pendant le TP2, quel connecteur ne faut-il pas oublier au remontage ?", "L'EPS 4+4 du processeur", ["Le Molex", "Le DVI", "Le VGA"], "Sans lui le PC ne démarre pas."],
  ["Pendant le TP3, comment desserrer les vis du ventirad ?", "En croix, un demi-tour à la fois", ["Une vis entièrement avant les autres", "Au tournevis électrique", "Une seule vis suffit"], "Faire pivoter légèrement le ventirad avant de le soulever."],
  ["Pendant le TP3, avec quoi retirer l'ancienne pâte thermique ?", "Alcool isopropylique et chiffon non pelucheux", ["Un cutter", "De l'eau", "Une lame métallique"], "Ne jamais gratter avec un objet métallique."],
  ["Pendant le TP3, comment poser le processeur ?", "Aligné sur le détrompeur, sans force et sans glisser", ["En l'enfonçant au marteau", "En le tournant", "Sans regarder le détrompeur"], "Cadre refermé, levier abaissé."],
  ["Pendant le TP4, en combien de tentatives au maximum faut-il réussir à entrer dans le SETUP ?", "Moins de trois", ["Dix", "Une seule", "Illimitées"], "Puis y accéder aussi par le démarrage avancé de Windows."],
  ["Pendant le TP4, quelle règle de sécurité faut-il respecter pour les réglages du SETUP ?", "Aucun overclocking ni réglage de tension ; photographier chaque écran avant modification", ["Overclocker pour tester", "Modifier sans noter", "Changer toutes les tensions"], "Noter tout mot de passe défini."],
  ["Pendant le TP4, comment amorcer une seule fois sur la clé sans changer l'ordre permanent ?", "Par le menu d'amorçage ponctuel (touche dédiée)", ["En modifiant l'ordre d'amorçage définitivement", "En retirant le disque", "En réinstallant le BIOS"], "Manipulation n°5."],
  ["Pendant le TP4, comment réinitialiser le CMOS ?", "Hors tension, par le cavalier CLR_CMOS ou le retrait de la pile", ["En appuyant sur F2", "Avec sfc /scannow", "En vidant la corbeille"], "Constater la perte des réglages."],
  ["Pendant le TP5, quel schéma de partition choisir dans Rufus ?", "GPT avec système cible UEFI", ["MBR avec BIOS", "FAT sans partition", "RAID"], "Ou Media Creation Tool."],
  ["Pendant le TP5, dans quel ordre installer les pilotes ?", "Chipset d'abord, puis carte graphique, réseau, audio", ["Audio d'abord", "Réseau puis chipset", "Imprimante en premier"], "Aucun point d'exclamation dans le gestionnaire de périphériques."],
  ["Pendant le TP5, combien de temps dure la phase « installer » ?", "50 minutes", ["5 minutes", "3 heures", "10 minutes"], "Éligibilité 20, support 25, SETUP 15, installer 50."],
  ["Combien de points chaque TP vaut-il à la grille ?", "20", ["10", "100", "5"], "Chaque TP est noté sur 20."],
  ["Quels sont la durée et le barème de l'examen terminal ?", "3 heures, 20 points, documents et IA non autorisés", ["1 heure, 10 points, IA autorisée", "3 heures, 100 points", "30 minutes"], "Cours 6 + matériel 6 + réseau 5 + synthèse 3."],
  ["À l'examen, que valorise-t-on avant tout ?", "La méthode : démarche ordonnée et justifiée", ["La liste de pièces à remplacer", "Le jargon technique", "La vitesse"], "Citer la bonne pièce sans expliquer rapporte moins."],
  ["Quelle erreur coûte le plus cher à l'examen ?", "Proposer le remplacement d'une pièce sans décrire le test qui l'incrimine", ["Faire des phrases complètes", "Citer la sauvegarde", "Mentionner l'ESD"], "Erreurs : oublier la sauvegarde, confondre RAID et sauvegarde, ignorer la sécurité."]
]);
QCM.pairs(12, { t: "Grilles des TP",
  f: "Quel est le thème du {k} ?", r: "Quel TP correspond à : « {v} » ?",
  p: [["TP1", "reconnaissance des composants et entretien d'un PC"], ["TP2", "démontage et montage d'une unité centrale"], ["TP3", "démontage et montage des composants d'une carte mère"],
      ["TP4", "configuration du SETUP du BIOS"], ["TP5", "installation et configuration de Windows 11"]] });
QCM.pairs(12, { t: "Barème de l'examen terminal", fixed: ["6 points", "5 points", "3 points", "4 points", "8 points"],
  f: "Combien de points vaut la partie « {k} » de l'examen ?", r: null,
  p: [["questions de cours", "6 points"], ["étude de cas matérielle", "6 points"], ["étude de cas réseau", "5 points"], ["question de synthèse", "3 points"]] });
