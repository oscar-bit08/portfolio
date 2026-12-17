/* =====================================================================
   data.js — TOUT LE CONTENU DU PORTFOLIO
   =====================================================================
   C'est LE fichier à modifier pour mettre à jour le portfolio :
   ajouter une compétence, un projet, changer un lien, corriger un texte…
   Aucun autre fichier n'a besoin d'être touché pour le contenu.

   Organisation :
     PORTFOLIO.profil        → identité (nom, école, ville…)
     PORTFOLIO.slides        → les 5 étapes de l'écran « À propos »
     PORTFOLIO.niveaux       → libellés des niveaux de compétence
     PORTFOLIO.competences   → catégories + liste des compétences
     PORTFOLIO.realisations  → les projets (affichés comme des fichiers dans l'éditeur)
     PORTFOLIO.contacts      → les liens de contact
     PORTFOLIO.veille        → le texte de veille affiché dans le terminal

   Règles d'écriture :
     - Les textes sont entre guillemets doubles "…" : on peut donc utiliser
       l'apostrophe ' librement à l'intérieur.
     - Dans les textes des slides, la balise <strong>…</strong> est
       autorisée pour mettre un mot en gras.
     - Les « id » servent à relier les éléments entre eux (par exemple une
       compétence cite les id des projets où elle a été utilisée) :
       ils doivent être uniques, sans espace ni accent.
   ===================================================================== */

window.PORTFOLIO = {

  /* -------------------------------------------------------------------
     1. PROFIL
     ------------------------------------------------------------------- */
  profil: {
    prenom: "Oscar",
    nom: "Bonant",
    initiales: "OB",
    titre: "Étudiant en BTS SIO",
    specialite: "Support informatique & traitement de données",
    ecole: "NEXA Lyon",
    // Localisation volontairement large (pas de ville ni de code postal)
    region: "Métropole lyonnaise",
    // Alternance en cours (affichée sur le bureau, dans les slides et dans Contact)
    alternance: {
      entreprise: "TDI-Group",
      activite: "éditeur-intégrateur de solutions de gestion d'expéditions"
    },
    disponibilite: "En alternance chez TDI-Group",
    accroche: "Étudiant en BTS SIO · En alternance chez TDI-Group",   // sous le prénom, sur le bureau
    github: "oscar-bit08"
  },

  /* -------------------------------------------------------------------
     2. SLIDES « À PROPOS » (écran d'installation façon Windows)
     -------------------------------------------------------------------
     Chaque slide peut contenir :
       etape        → nom court affiché dans la barre de progression
       illustration → nom de l'illustration (voir illustrations.js)
       titre        → grand titre
       paragraphes  → liste de paragraphes
       atouts       → petites cartes avec icône (grille 2 colonnes)
       liste        → liste sélectionnable façon « Choisissez votre région »
       cartes       → cartes empilées (icône + titre + texte)
       bouton       → texte du bouton principal (par défaut « Suivant »)
     ------------------------------------------------------------------- */
  slides: [
    {
      id: "bienvenue",
      etape: "Bienvenue",
      illustration: "bienvenue",
      titre: "Bienvenue sur mon portfolio",
      paragraphes: [
        "Je m'appelle <strong>Oscar Bonant</strong> et je suis étudiant en <strong>BTS SIO</strong> (Services Informatiques aux Organisations) à NEXA Lyon, en <strong>alternance chez TDI-Group</strong>.",
        "Ce portfolio fonctionne comme un petit système d'exploitation. Avant d'arriver sur le bureau, je vous propose une configuration express en 5 étapes pour faire connaissance."
      ],
      bouton: "Commencer"
    },
    {
      id: "profil",
      etape: "Profil",
      illustration: "profil",
      titre: "Qui suis-je ?",
      paragraphes: [
        "Passionné d'informatique et toujours à jour sur l'actualité tech, j'aime comprendre comment les choses fonctionnent… puis les construire moi-même.",
        "Je me forme en continu à travers mes projets personnels : bots Python, serveur cloud sous Docker, applications web. En ce moment, je me forme à <strong>Claude Code</strong> et à la <strong>création d'agents IA</strong>."
      ],
      // Uniquement des FAITS vérifiables (pas de qualités du type « rigoureux »).
      // Penser à mettre à jour « 15 réalisations » si un document est ajouté.
      // court → étiquette reprise sur l'illustration de la slide.
      atouts: [
        { icone: "sparkles",  titre: "Agents IA & Claude Code", court: "Agents IA",       texte: "Outils et automatisations créés avec l'IA" },
        { icone: "briefcase", titre: "Support N1 chez TDI",     court: "Support N1",      texte: "Tickets clients : logs, SQL, API SOAP" },
        { icone: "rocket",    titre: "Dripr, mon SaaS",         court: "Dripr",           texte: "Conçu et mis en ligne : Next.js, Stripe" },
        { icone: "folder",    titre: "15 réalisations",         court: "15 réalisations", texte: "Projets et TP : voir l'appli Réalisations" }
      ]
    },
    {
      id: "formation",
      etape: "Formation",
      illustration: "formation",
      titre: "Mon parcours de formation",
      paragraphes: ["Sélectionnez une étape pour afficher le détail."],
      liste: [
        {
          titre: "BTS SIO",
          icone: "graduation",
          sousTitre: "Services Informatiques aux Organisations · NEXA Lyon",
          periode: "Depuis sept. 2026",
          details: [
            "Formation aux métiers de l'informatique : support et maintenance, administration des systèmes, développement et gestion des données.",
            "Je prépare ce BTS en alternance chez TDI-Group."
          ]
        },
        {
          titre: "Baccalauréat général",
          icone: "file",
          sousTitre: "Spécialités Mathématiques & NSI",
          periode: "2023 – 2026",
          details: [
            "Spécialités Mathématiques et Numérique & Sciences Informatiques (NSI).",
            "C'est en NSI que j'ai réalisé plusieurs de mes projets : recommandateur de quartiers lyonnais (Flask, SQLite), jeu du Pendu (Tkinter), site vitrine automobile et algorithmes sur les graphes."
          ]
        },
        {
          titre: "TUMO",
          icone: "cube",
          sousTitre: "Initiation à la programmation et à la modélisation 3D",
          periode: "Oct. 2023 – juil. 2025",
          details: [
            "Initiation à la création numérique : programmation et modélisation 3D.",
            "Près de deux ans de pratique (oct. 2023 – juil. 2025) sur des logiciels professionnels de programmation et de 3D."
          ]
        }
      ]
    },
    {
      id: "experiences",
      etape: "Expériences",
      illustration: "experiences",
      titre: "Mes expériences",
      paragraphes: ["Une alternance en cours, après deux stages d'observation qui ont confirmé mon orientation vers l'informatique."],
      liste: [
        {
          titre: "TDI-Group",
          icone: "briefcase",
          sousTitre: "Alternance BTS SIO",
          periode: "Depuis 2026",
          details: [
            "Éditeur-intégrateur spécialisé dans la gestion d'expéditions, qui relie les entreprises à plus de 300 transporteurs.",
            "Customer Care N1 : je traite les tickets clients (logs, SQL, API SOAP). Détail dans l'appli « Mise à jour »."
          ]
        },
        {
          titre: "Mairie de Caluire",
          icone: "wrench",
          sousTitre: "Stage d'observation · Métropole lyonnaise",
          periode: "Juin 2024",
          details: [
            "Diagnostic et résolution d'incidents sur Windows 10/11 (assistance niveau 1-2).",
            "Installation et configuration de plus de 15 postes informatiques et périphériques réseau en milieu scolaire."
          ]
        },
        {
          titre: "CGI",
          icone: "code",
          sousTitre: "Stage d'observation · Lyon",
          periode: "Janv. – févr. 2023",
          details: [
            "Immersion dans une entreprise de services numériques.",
            "Ce stage a renforcé mon intérêt pour les nouvelles technologies et le travail en équipe."
          ]
        }
      ]
    },
    {
      id: "projet",
      etape: "Projet pro",
      illustration: "projet",
      titre: "Mon projet professionnel",
      paragraphes: [
        "Je prépare mon <strong>BTS SIO en alternance chez TDI-Group</strong>. Mon objectif : <strong>travailler dans le secteur de l'intelligence artificielle</strong>. Pour y arriver, je consolide mes bases en <strong>support informatique</strong> et en <strong>traitement de données</strong>, en mettant en pratique en entreprise ce que j'apprends en formation."
      ],
      cartes: [
        { icone: "briefcase", titre: "Aujourd'hui",          texte: "BTS SIO à NEXA Lyon, en alternance chez TDI-Group, éditeur de solutions de gestion d'expéditions." },
        { icone: "target",    titre: "Ce que j'apporte",     texte: "Une première expérience terrain : assistance niveau 1-2 et déploiement de plus de 15 postes Windows, en stage à la mairie de Caluire." },
        { icone: "sparkles",  titre: "Ce que je développe",  texte: "Claude Code et la création d'agents IA, dans la continuité de mon objectif : travailler dans l'IA." }
      ],
      bouton: "Accéder au bureau"
    }
  ],

  /* -------------------------------------------------------------------
     3. NIVEAUX DE COMPÉTENCE (de 1 à 4)
     ------------------------------------------------------------------- */
  niveaux: {
    1: "Notions",
    2: "En progression",
    3: "Opérationnel",
    4: "Avancé"
  },

  /* -------------------------------------------------------------------
     4. COMPÉTENCES (application « Compétences », affichée en graphe)
     -------------------------------------------------------------------
     Champs d'une compétence :
       id, nom, categorie (id d'une catégorie), icone (voir icons.js),
       couleur (couleur du point dans le graphe : une par compétence), resume (une phrase),
       niveau (1 à 4 — À AJUSTER selon ton ressenti ; taille du point),
       maitrise  → ce que je sais faire (liste),
       outils    → technologies associées (liste),
       projets   → id des réalisations où la compétence a servi,
       contextes → expériences / formations liées (texte libre),
       veille    → true pour afficher un lien vers l'appli Veille
       logo      → logo du logiciel affiché dans le point du graphe (voir
                   MARQUES dans icons.js) ; sinon c'est l'icône qui est affichée
     Catégories : nom (légende), court (étiquette posée sur le graphe)
     ------------------------------------------------------------------- */
  competences: {
    categories: [
      { id: "dev",  nom: "Développement",               court: "Développement" },
      { id: "sys",  nom: "Systèmes, réseaux & support", court: "Systèmes & réseaux" },
      { id: "data", nom: "Données, IA & création",     court: "Données & IA" }
    ],
    liste: [
      {
        id: "python",
        nom: "Python",
        categorie: "dev",
        icone: "python",
        logo: "python",
        couleur: "#60a5fa",
        resume: "Mon langage de prédilection : scripts, interfaces graphiques, web et automatisation.",
        niveau: 4,
        maitrise: [
          "Programmation orientée objet (classes, méthodes, encapsulation)",
          "Interfaces graphiques avec Tkinter et Pillow",
          "Applications web avec Flask (routes, formulaires GET/POST, templates Jinja2)",
          "Web scraping de pages dynamiques avec Playwright et BeautifulSoup4",
          "Programmation asynchrone avec asyncio",
          "Bots Discord avec discord.py (messages enrichis, boucles de rafraîchissement)",
          "Lecture et écriture de fichiers (listes de mots, mémoire anti-doublon)",
          "Algorithmes sur les graphes : listes et matrices d'adjacence, parcours en profondeur"
        ],
        outils: ["Python 3", "Tkinter", "Flask", "discord.py", "Playwright", "BeautifulSoup4", "asyncio", "Spyder"],
        projets: ["bots-discord", "quartiers-lyon", "pendu", "plateforme-echange", "graphes"]
      },
      {
        id: "web",
        nom: "HTML / CSS / JavaScript",
        categorie: "dev",
        icone: "code",
        couleur: "#fb923c",
        resume: "Créer des interfaces web, de la page statique à l'application interactive.",
        niveau: 3,
        maitrise: [
          "Structurer une page en HTML5 sémantique",
          "Mettre en page en CSS3 : Flexbox, Grid, responsive design, animations",
          "Rendre une interface interactive en JavaScript (DOM, événements)",
          "Intégrer des médias : images, vidéos en iframe, polices Google Fonts",
          "Afficher une carte interactive avec Leaflet.js et OpenStreetMap",
          "Générer des pages côté serveur avec des templates Jinja2",
          "Développer et mettre en ligne une application Next.js sur Vercel, avec paiement Stripe"
        ],
        outils: ["HTML5", "CSS3", "JavaScript", "Next.js", "Vercel", "Stripe", "Leaflet.js", "Jinja2", "VS Code"],
        projets: ["dripr", "oscar-os", "jardin-lego-3d", "quartiers-lyon", "site-voitures", "plateforme-interactive"]
      },
      {
        id: "git",
        nom: "Git & environnement de dev",
        categorie: "dev",
        icone: "git",
        logo: "git",
        couleur: "#f87171",
        resume: "Versionner, documenter et partager mon code proprement.",
        niveau: 2,
        maitrise: [
          "Versionner un projet avec Git (commits, historique)",
          "Publier et documenter mes projets sur GitHub (README)",
          "Travailler au quotidien dans VS Code et Spyder",
          "Mettre un site en ligne à chaque push : GitHub Pages pour ce portfolio, Vercel pour Dripr"
        ],
        outils: ["Git", "GitHub", "GitHub Pages", "Vercel", "VS Code", "Spyder"],
        projets: ["oscar-os", "dripr", "bots-discord", "quartiers-lyon", "pendu", "site-voitures"]
      },
      {
        id: "api",
        nom: "API & services web",
        categorie: "dev",
        icone: "link",
        couleur: "#facc15",
        resume: "Faire dialoguer des logiciels entre eux : appels d'API SOAP en support, paiements et connexion dans mes projets.",
        niveau: 3,
        maitrise: [
          "Appeler une API SOAP pour tester les identifiants renouvelés d'un client en créant une étiquette",
          "Lire une réponse d'API et un message d'erreur pour en trouver la cause",
          "Intégrer le paiement d'abonnements avec Stripe",
          "Mettre en place une connexion sans mot de passe (compte Google ou lien par e-mail)",
          "Utiliser l'API Discord pour envoyer des messages enrichis"
        ],
        outils: ["SOAP", "XML", "HTTP", "Stripe", "discord.py"],
        projets: ["dripr", "bots-discord"],
        contextes: ["Alternance — TDI-Group, Customer Care N1 (depuis 2026)"]
      },
      {
        id: "systemes",
        nom: "Administration Linux & Windows",
        categorie: "sys",
        icone: "server",
        couleur: "#c084fc",
        resume: "Installer, configurer et administrer des postes et des serveurs.",
        niveau: 3,
        maitrise: [
          "Installer des systèmes d'exploitation Windows et Linux",
          "Installer et configurer un serveur Ubuntu",
          "Créer une machine virtuelle sous VirtualBox et gérer ses instantanés",
          "Déployer et configurer des postes Windows 10/11 (plus de 15 postes en stage)",
          "Créer des clés USB bootables avec Rufus",
          "Active Directory (notions)"
        ],
        outils: ["Windows 10/11", "Ubuntu", "VirtualBox", "Rufus", "Active Directory"],
        projets: ["tp-vm-ubuntu", "serveur-cloud"],
        contextes: ["Stage d'observation — Mairie de Caluire (juin 2024)"]
      },
      {
        id: "support",
        nom: "Support & maintenance",
        categorie: "sys",
        icone: "wrench",
        couleur: "#fbbf24",
        resume: "Diagnostiquer et résoudre les incidents : tickets clients en alternance, matériel et postes de travail.",
        niveau: 3,
        maitrise: [
          "Traiter des tickets clients en support N1 sur un logiciel de transport (TMS)",
          "Lire les logs applicatifs (Exlabel, Expedito) pour trouver l'origine d'une erreur de création d'étiquette ou de consignation d'un colis",
          "Escalader au bon service avec un diagnostic clair : Dev, Système & réseau, CSM, Mise en œuvre, Tracking",
          "Analyser et diagnostiquer des problèmes matériels et logiciels",
          "Résoudre des incidents Windows 10/11 (assistance niveau 1-2)",
          "Optimiser les performances logicielles d'un poste",
          "Démonter et réparer des PC et des smartphones",
          "Démonter et remonter une tour complète, puis diagnostiquer le démarrage (POST, BIOS / UEFI)",
          "Installer et configurer des postes et leurs périphériques"
        ],
        outils: ["Exlabel", "Expedito", "SQL Server", "SOAP", "Windows", "Linux", "Rufus"],
        projets: ["tp-demontage-pc"],
        contextes: [
          "Alternance — TDI-Group, Customer Care N1 (depuis 2026)",
          "Stage d'observation — Mairie de Caluire (juin 2024)",
          "Stage d'observation — CGI Lyon (janv. – févr. 2023)"
        ]
      },
      {
        id: "reseau",
        nom: "Réseau & annuaire",
        categorie: "sys",
        icone: "network",
        couleur: "#22d3ee",
        resume: "Les bases des réseaux TCP/IP et de la gestion d'un parc.",
        niveau: 1,
        maitrise: [
          "Modèle TCP/IP et adressage IP (notions)",
          "Configuration de périphériques réseau en milieu scolaire",
          "Active Directory (notions)",
          "Architecture client-serveur et requêtes HTTP GET/POST",
          "Analyser une capture réseau avec Wireshark (TCP, HTTP, FTP, DNS)"
        ],
        outils: ["TCP/IP", "Wireshark", "Active Directory", "HTTP"],
        projets: ["tp-wireshark-intrusion", "tp-scanner-rust", "quartiers-lyon"],
        contextes: ["Stage d'observation — Mairie de Caluire (juin 2024)"]
      },
      {
        id: "bash",
        nom: "Bash & automatisation",
        categorie: "sys",
        icone: "terminal",
        couleur: "#4ade80",
        resume: "Automatiser les tâches répétitives et l'administration de serveurs.",
        niveau: 2,
        maitrise: [
          "Administrer un système Linux en ligne de commande",
          "Écrire des scripts Bash pour automatiser l'administration de serveurs",
          "Automatiser le déploiement et la maintenance de services"
        ],
        outils: ["Bash", "Ubuntu"],
        projets: ["tp-vm-ubuntu", "serveur-cloud", "plateforme-echange"]
      },
      {
        id: "docker",
        nom: "Docker & conteneurs",
        categorie: "sys",
        icone: "layers",
        logo: "docker",
        couleur: "#818cf8",
        resume: "Déployer des services isolés et reproductibles grâce aux conteneurs.",
        niveau: 2,
        maitrise: [
          "Conteneuriser un service de stockage cloud",
          "Gérer des conteneurs sur un serveur Linux",
          "Comprendre l'intérêt de l'isolation des services"
        ],
        outils: ["Docker", "Ubuntu"],
        projets: ["serveur-cloud", "tp-scanner-rust"]
      },
      {
        id: "cyber",
        nom: "Cybersécurité",
        categorie: "sys",
        icone: "shield",
        couleur: "#cbd5e1",
        resume: "Comprendre les attaques pour mieux s'en défendre : scans, intrusions, mots de passe.",
        niveau: 2,
        maitrise: [
          "Analyser une capture réseau avec Wireshark pour reconstituer une attaque",
          "Coder un scanner de ports en Rust et étudier sa détection côté défenseur",
          "Tester la robustesse de mots de passe hachés avec John the Ripper",
          "Connaître les parades : chiffrement, hachage salé, MFA, Fail2ban, segmentation",
          "Respecter le cadre légal : tests uniquement en laboratoire isolé ou avec autorisation écrite"
        ],
        outils: ["Wireshark", "John the Ripper", "Rust", "Docker", "CyberChef"],
        projets: ["tp-wireshark-intrusion", "tp-scanner-rust"]
      },
      {
        id: "sql",
        nom: "SQL & bases de données",
        categorie: "data",
        icone: "database",
        couleur: "#2dd4bf",
        resume: "Concevoir, remplir et interroger des bases de données relationnelles.",
        niveau: 3,
        maitrise: [
          "Écrire des scripts de création et de remplissage de tables",
          "Interroger une base avec SELECT (filtres, tris, jointures)",
          "Utiliser SQLite dans une application Python / Flask",
          "Travailler avec SQL Server Management Studio",
          "Initialiser automatiquement une base au premier lancement d'une application",
          "Interroger au quotidien une base Microsoft SQL Server en support : suivi d'un colis, destinations desservies par un transporteur, clients de nos clients"
        ],
        outils: ["SQL", "Microsoft SQL Server", "SQL Server Management Studio", "SQLite"],
        projets: ["quartiers-lyon", "plateforme-interactive", "plateforme-echange"],
        contextes: ["Alternance — TDI-Group, Customer Care N1 (depuis 2026)"]
      },
      {
        id: "donnees",
        nom: "Bureautique & données",
        categorie: "data",
        icone: "chart",
        couleur: "#a3e635",
        resume: "Traiter, calculer et présenter des données pour aider à la décision.",
        niveau: 2,
        maitrise: [
          "Rédiger et mettre en forme des documents (Word) et des présentations (PowerPoint)",
          "Organiser et calculer des données dans Excel",
          "Visualiser des données avec Power BI",
          "Concevoir un système de notation par moyenne pondérée",
          "Croiser des données réelles : prix au m², transports, espaces verts",
          "Croiser des tendances (ventes Vinted, Google Trends, saisons) pour anticiper la demande"
        ],
        outils: ["Word", "PowerPoint", "Excel", "Power BI", "Google Trends"],
        projets: ["quartiers-lyon", "bots-discord", "dripr"]
      },
      {
        id: "ia",
        nom: "Intelligence artificielle",
        categorie: "data",
        icone: "sparkles",
        couleur: "#f472b6",
        resume: "Utilisation avancée des IA génératives, Claude Code et agents IA… et veille sur leur impact.",
        niveau: 4,
        maitrise: [
          "Rédiger des consignes (prompts) précises pour obtenir un résultat exploitable",
          "Développer des applications complètes avec Claude Code, comme ce portfolio",
          "Créer des agents IA et des automatisations (en cours d'approfondissement)",
          "Utiliser l'IA comme assistant de code, de recherche et de synthèse",
          "Générer des images et des vidéos (Sora, NanoBanana)",
          "Synthétiser des sources documentaires avec NotebookLM",
          "Analyser l'impact de l'IA sur le marché du logiciel (voir ma veille)"
        ],
        outils: ["Claude", "Claude Code", "ChatGPT", "Gemini", "Sora", "NotebookLM", "NanoBanana"],
        projets: ["oscar-os"],
        veille: true
      },
      {
        id: "3d",
        nom: "Modélisation 3D",
        categorie: "data",
        icone: "cube",
        logo: "blender",            // seul logiciel de 3D que je maîtrise
        couleur: "#f0abfc",
        resume: "Création numérique et modélisation 3D.",
        niveau: 2,
        maitrise: [
          "Modéliser des objets en 3D dans Blender",
          "Associer programmation et création numérique"
        ],
        outils: ["Blender"],
        projets: ["jardin-lego-3d"],
        contextes: ["TUMO — initiation programmation & modélisation 3D (oct. 2023 – juil. 2025)"]
      }
    ]
  },

  /* -------------------------------------------------------------------
     5. RÉALISATIONS (application « Réalisations », un éditeur de texte maison)
     -------------------------------------------------------------------
     Chaque projet = un « document » :
       id, fichier (nom affiché), titre, type ("scolaire" ou "perso"),
       contexte (étiquette), emplacement (chemin affiché sous le nom),
       couleur (bandeau de la miniature), technos, lien (GitHub ou null),
       resume, sections.
     Champs facultatifs :
       cursus → "bts" pour un TP de BTS SIO (section « Scolaire · BTS SIO »),
                sinon un projet scolaire est rangé dans « Scolaire · Lycée » ;
       sujet  → lien vers l'énoncé d'un TP ;
       demo   → lien vers une version du projet utilisable en ligne.
     Une section = { titre, blocs } ; types de blocs disponibles :
       { type: "p",       texte: "…" }                         paragraphe
       { type: "liste",   items: ["…", "…"] }                  liste à puces
       { type: "tableau", entetes: [...], lignes: [[...]] }    tableau
       { type: "code",    lignes: ["…"] }                      commandes
       { type: "note",    texte: "…" }                         encadré
     ------------------------------------------------------------------- */
  realisations: [
    {
      id: "bots-discord",
      fichier: "Bots_Discord_Amazon_Vinted.md",
      titre: "Bots Discord : suivi de prix Amazon & veille Vinted",
      type: "perso",
      contexte: "Projet personnel",
      emplacement: "GitHub › oscar-bit08 › Bots",
      couleur: "#5865f2",
      technos: ["Python", "discord.py", "Playwright", "BeautifulSoup4", "asyncio"],
      lien: "https://github.com/oscar-bit08/Bots",
      resume: "Deux bots Discord autonomes : l'un suit le prix d'un produit Amazon dans plusieurs pays européens, l'autre surveille en continu les nouvelles annonces Vinted selon des critères personnalisés et envoie une notification instantanée.",
      sections: [
        { titre: "Contexte & objectif", blocs: [
          { type: "p", texte: "Surveiller un prix ou guetter une bonne affaire oblige à rafraîchir des pages en permanence. L'idée : confier ce travail à des bots qui tournent en continu et publient automatiquement les informations utiles dans un salon Discord." }
        ]},
        { titre: "Bot Amazon — suivi de prix multi-pays", blocs: [
          { type: "liste", items: [
            "Récupération (scraping) du prix en temps réel sur Amazon France, Espagne et Allemagne.",
            "Envoi d'un message enrichi (embed) Discord qui compare les prix par pays, avec drapeaux.",
            "Rafraîchissement automatique toutes les 2 minutes."
          ]}
        ]},
        { titre: "Bot Vinted — veille d'annonces", blocs: [
          { type: "liste", items: [
            "Surveillance de plusieurs recherches en parallèle (marque, prix maximum…).",
            "Calcul du coût réel : prix de l'article + protection acheteur (0,70 € + 5 %) + frais de port (2,88 €).",
            "Extraction de la taille et de l'état de chaque article.",
            "Mémoire anti-doublon persistante (fichier deja_vus.txt créé automatiquement) : une annonce n'est jamais notifiée deux fois.",
            "Un message Discord par article : photo, prix, taille, état et lien direct.",
            "Installation automatique des dépendances au premier lancement."
          ]}
        ]},
        { titre: "Architecture technique", blocs: [
          { type: "tableau", entetes: ["Brique", "Rôle"], lignes: [
            ["Python", "Logique principale des deux bots"],
            ["discord.py", "Connexion à Discord et envoi des messages enrichis (embeds)"],
            ["Playwright", "Navigateur Chromium sans interface (headless) pour charger les pages générées en JavaScript"],
            ["BeautifulSoup4", "Analyse du HTML pour extraire prix, tailles et états"],
            ["asyncio", "Exécution asynchrone : surveiller plusieurs sources sans bloquer le bot"]
          ]},
          { type: "p", texte: "La configuration est regroupée en tête de script : jeton du bot et identifiant du salon, dictionnaire des URLs par pays pour Amazon, liste CONFIG_VINTED pour Vinted (nom de la recherche, URL, salon cible, couleur du message)." }
        ]},
        { titre: "Installation & lancement", blocs: [
          { type: "code", lignes: [
            "pip install discord.py playwright beautifulsoup4",
            "playwright install chromium",
            "python bot_amazon.py",
            "python bot_vinted.py"
          ]},
          { type: "note", texte: "Les bots sont conçus pour tourner en continu, par exemple sur un VPS ou un Raspberry Pi. Bonne pratique de sécurité : le jeton Discord ne doit jamais être publié." }
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: [
            "Web scraping de pages dynamiques",
            "Programmation asynchrone",
            "Automatisation et gestion de fichiers",
            "Utilisation d'une API tierce (Discord)"
          ]}
        ]}
      ]
    },
    {
      id: "quartiers-lyon",
      fichier: "Recommandateur_Quartiers_Lyon.md",
      titre: "Recommandateur de quartiers lyonnais",
      type: "scolaire",
      contexte: "Projet scolaire · NSI",
      emplacement: "GitHub › oscar-bit08 › Projet-zone-d-aménagement",
      couleur: "#10b981",
      technos: ["Python", "Flask", "SQLite", "Jinja2", "Leaflet.js", "HTML/CSS", "JavaScript"],
      lien: "https://github.com/oscar-bit08/Projet-zone-d-m-nagement",
      resume: "Une application web qui recommande les quartiers de la métropole lyonnaise les plus adaptés à chaque profil, en croisant des données réelles avec les priorités de l'utilisateur.",
      sections: [
        { titre: "Contexte & objectif", blocs: [
          { type: "p", texte: "Projet réalisé en spécialité NSI. Où habiter à Lyon quand on a un budget serré, des enfants ou des convictions écologiques ? L'application croise des données réelles — prix au m², infrastructures, transports — avec les priorités de l'utilisateur pour lui proposer un classement personnalisé des quartiers." }
        ]},
        { titre: "Fonctionnalités", blocs: [
          { type: "liste", items: [
            "Note sur 100 pour chaque zone, calculée par moyenne pondérée.",
            "Carte interactive Leaflet.js : marqueurs verts, orange ou rouges selon la compatibilité.",
            "Curseurs pour régler l'importance de chaque critère.",
            "Base de 35 zones couvrant Lyon, Villeurbanne et Bron."
          ]}
        ]},
        { titre: "Architecture orientée objet", blocs: [
          { type: "tableau", entetes: ["Classe", "Responsabilité"], lignes: [
            ["Zone", "Données d'un quartier : coordonnées GPS, prix au m², scores transport, espaces verts et commerces"],
            ["Preference", "Choix de l'utilisateur et calcul des poids normalisés"],
            ["CalculateurScore", "Moteur de calcul : moyenne pondérée qui produit la note finale"]
          ]},
          { type: "p", texte: "La base SQLite est créée et remplie automatiquement au premier lancement de l'application." }
        ]},
        { titre: "Organisation des fichiers", blocs: [
          { type: "tableau", entetes: ["Fichier", "Rôle"], lignes: [
            ["app.py", "Serveur Flask, classes et logique de recommandation"],
            ["database.sql", "Script de création et de remplissage de la base"],
            ["lyon.db", "Base de données SQLite générée"],
            ["index.html", "Formulaire de saisie des préférences"],
            ["resultats.html", "Carte et classement des quartiers"],
            ["style.css", "Mise en forme globale"]
          ]}
        ]},
        { titre: "Installation & lancement", blocs: [
          { type: "code", lignes: ["pip install flask", "python app.py", "# puis ouvrir http://localhost:5000"] }
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: [
            "Bases de données relationnelles (SQL, SQLite)",
            "Programmation orientée objet",
            "Architecture client-serveur et requêtes HTTP GET/POST",
            "Algorithme de pondération",
            "Cartographie web (Leaflet.js + OpenStreetMap)"
          ]}
        ]}
      ]
    },
    {
      id: "pendu",
      fichier: "Jeu_du_Pendu_Arcade.md",
      titre: "Jeu du Pendu — édition Arcade",
      type: "scolaire",
      contexte: "Projet scolaire · NSI",
      emplacement: "GitHub › oscar-bit08 › Projet-pendu",
      couleur: "#f43f5e",
      technos: ["Python", "Tkinter", "Pillow"],
      lien: "https://github.com/oscar-bit08/Projet-pendu",
      resume: "Un jeu du pendu en Python avec une interface graphique Tkinter au style arcade / pixel art, plusieurs modes de difficulté et des thèmes de mots.",
      sections: [
        { titre: "Contexte & objectif", blocs: [
          { type: "p", texte: "Projet réalisé en spécialité NSI : revisiter un grand classique en soignant à la fois la logique du jeu et l'expérience visuelle, avec une esthétique « Arcade » inspirée du pixel art." }
        ]},
        { titre: "Modes de jeu", blocs: [
          { type: "tableau", entetes: ["Mode", "Règle"], lignes: [
            ["Normal", "Mots classiques, 7 vies"],
            ["One Shot", "Une seule erreur autorisée"],
            ["Thématiques", "Capitales, Célébrités, Mots longs (« Rallonge »)"]
          ]}
        ]},
        { titre: "Fonctionnalités", blocs: [
          { type: "liste", items: [
            "Zone de dessin (Canvas) qui fait apparaître le pendu au fil des erreurs.",
            "Retour visuel soigné : police « Press Start 2P » et codes couleurs.",
            "Bouton de réinitialisation pour rejouer ou changer de mode sans relancer le programme.",
            "Listes de mots chargées depuis des fichiers .txt externes.",
            "Mot masqué mis à jour en temps réel, protection contre les saisies multiples ou invalides."
          ]}
        ]},
        { titre: "Structure du projet", blocs: [
          { type: "tableau", entetes: ["Fichier", "Rôle"], lignes: [
            ["pendu_final.py", "Script principal"],
            ["fond_pendu.png", "Fond en pixel art"],
            ["mots.txt · capitales.txt · celebrites.txt", "Listes de mots par thème"]
          ]}
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: [
            "Interfaces graphiques (Tkinter, Pillow)",
            "Gestion des états d'un jeu",
            "Lecture de fichiers (entrées / sorties)",
            "Contrôle des saisies utilisateur"
          ]}
        ]}
      ]
    },
    {
      id: "site-voitures",
      fichier: "Site_Voitures_de_Sport.md",
      titre: "Site vitrine : voitures de sport",
      type: "scolaire",
      contexte: "Projet scolaire · NSI",
      emplacement: "GitHub › oscar-bit08 › Projet-site-voitures",
      couleur: "#ef4444",
      technos: ["HTML5", "CSS3", "Flexbox", "Google Fonts"],
      lien: "https://github.com/oscar-bit08/Projet-site-voitures",
      resume: "Un site statique de plusieurs pages consacré aux youngtimers et aux supercars, pour mettre en pratique les fondamentaux du HTML et du CSS.",
      sections: [
        { titre: "Contexte & objectif", blocs: [
          { type: "p", texte: "Projet réalisé en NSI : appliquer les bases du développement web statique (HTML/CSS) sur un thème qui me passionne, l'automobile." }
        ]},
        { titre: "Pages du site", blocs: [
          { type: "tableau", entetes: ["Page", "Contenu"], lignes: [
            ["Home", "Page d'accueil qui mène aux fiches détaillées"],
            ["BMW M3 E30", "Homologation DTM et histoire du modèle"],
            ["Lamborghini Gallardo", "Le V10 et l'ère moderne de la marque"],
            ["Renault Clio V6", "Ingénierie française et moteur central arrière"]
          ]}
        ]},
        { titre: "Design & expérience utilisateur", blocs: [
          { type: "liste", items: [
            "Barre de navigation fixe pour passer d'une fiche à l'autre.",
            "Mise en page en Flexbox pour les aperçus et les descriptions des véhicules.",
            "Vidéos intégrées (iframes) pour écouter le son des moteurs.",
            "Police Google Fonts « Racing Sans One » pour l'identité visuelle."
          ]}
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: [
            "HTML5 et navigation entre plusieurs pages",
            "CSS3 et Flexbox",
            "Intégration multimédia",
            "Versionnement avec Git, développement dans VS Code"
          ]}
        ]}
      ]
    },
    {
      id: "serveur-cloud",
      fichier: "Serveur_Stockage_Cloud.md",
      titre: "Serveur de stockage cloud",
      type: "perso",
      contexte: "Projet personnel",
      emplacement: "Projets › Systèmes",
      couleur: "#0ea5e9",
      technos: ["Ubuntu", "Docker", "Bash"],
      lien: null,
      // À COMPLÉTER : logiciel de stockage utilisé, matériel, difficultés rencontrées…
      resume: "Déploiement d'un service de stockage cloud sur un serveur Linux, conteneurisé avec Docker et administré à l'aide de scripts Bash.",
      sections: [
        { titre: "Objectif", blocs: [
          { type: "p", texte: "Mettre en place un service de stockage cloud sur un serveur que j'administre moi-même, pour apprendre la gestion d'un serveur Linux de l'installation à l'automatisation." }
        ]},
        { titre: "Étapes de réalisation", blocs: [
          { type: "liste", items: [
            "Installation et configuration d'un serveur Ubuntu.",
            "Conteneurisation du service de stockage avec Docker.",
            "Administration du serveur et automatisation des tâches avec des scripts Bash."
          ]}
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: ["Administration système Linux", "Conteneurisation (Docker)", "Scripts Bash"] }
        ]}
      ]
    },
    {
      id: "plateforme-echange",
      fichier: "Plateforme_Echange_Temps_Reel.md",
      titre: "Plateforme d'échange en temps réel",
      type: "perso",
      contexte: "Projet",
      emplacement: "Projets › Développement",
      couleur: "#f59e0b",
      technos: ["Python", "Base de données", "Bash"],
      lien: null,
      // À COMPLÉTER : fonctionnement, captures, technologies précises…
      resume: "Une application d'échange en temps réel développée en Python, avec gestion de base de données et interface utilisateur dynamique.",
      sections: [
        { titre: "Présentation", blocs: [
          { type: "p", texte: "Application développée en Python permettant des échanges en temps réel, reliée à une base de données et dotée d'une interface utilisateur dynamique." }
        ]},
        { titre: "Points techniques", blocs: [
          { type: "liste", items: [
            "Gestion de la base de données de l'application.",
            "Interface utilisateur dynamique.",
            "Automatisation des serveurs grâce à des scripts Bash."
          ]}
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: ["Python", "Bases de données", "Scripts Bash"] }
        ]}
      ]
    },
    {
      id: "plateforme-interactive",
      fichier: "Plateforme_Interactive.md",
      titre: "Plateforme web interactive",
      type: "perso",
      contexte: "Projet",
      emplacement: "Projets › Web",
      couleur: "#e879f9",
      technos: ["HTML", "CSS", "JavaScript", "SQL"],
      lien: null,
      // À COMPLÉTER : sujet de la plateforme, fonctionnalités, captures…
      resume: "Une plateforme web interactive reliée à une base de données SQL, avec un travail particulier sur l'interface utilisateur.",
      sections: [
        { titre: "Présentation", blocs: [
          { type: "p", texte: "Plateforme web développée avec HTML, CSS et JavaScript, reliée à une base de données SQL, avec un soin particulier apporté à l'interface utilisateur." }
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: ["Intégration HTML / CSS", "Interactivité en JavaScript", "Requêtes SQL"] }
        ]}
      ]
    },
    {
      id: "graphes",
      fichier: "Algorithmes_sur_Graphes.md",
      titre: "Algorithmes sur les graphes",
      type: "scolaire",
      contexte: "Projet scolaire · NSI",
      emplacement: "Projets › NSI",
      couleur: "#8b5cf6",
      technos: ["Python"],
      lien: null,
      resume: "Implémentations pédagogiques d'algorithmes sur les graphes en Python : représentations, parcours de labyrinthe et analyse de réseaux sociaux.",
      sections: [
        { titre: "Contexte", blocs: [
          { type: "p", texte: "Travaux réalisés en spécialité NSI pour comprendre comment représenter et parcourir un graphe, une structure de données au cœur des réseaux informatiques, des GPS ou des réseaux sociaux." }
        ]},
        { titre: "Représentations d'un graphe", blocs: [
          { type: "liste", items: ["Liste d'adjacence.", "Matrice d'adjacence.", "Chargement d'un graphe depuis un fichier CSV."] }
        ]},
        { titre: "Algorithmes implémentés", blocs: [
          { type: "tableau", entetes: ["Algorithme", "Application"], lignes: [
            ["Méthode de la main gauche", "Sortir d'un labyrinthe"],
            ["Parcours en profondeur (DFS)", "Explorer un labyrinthe ou un graphe"],
            ["Analyse de réseau", "Étudier les liens d'un réseau social"]
          ]}
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: ["Structures de données", "Algorithmes de parcours", "Lecture de fichiers CSV"] }
        ]}
      ]
    },
    /* ----- TP du BTS SIO (section « Scolaire · BTS SIO ») -----
       cursus: "bts" → rangés à part des projets de lycée.
       sujet  → lien vers l'énoncé du TP (affiché à la place du code source). */
    {
      id: "dripr",
      fichier: "Dripr_Revente_Vinted.md",
      titre: "Dripr : savoir quoi acheter pour revendre sur Vinted",
      type: "scolaire",
      cursus: "bts",
      contexte: "Projet · BTS SIO",
      emplacement: "dripr.cloud",
      couleur: "#9b3fd9",
      technos: ["Next.js", "HTML / CSS / JavaScript", "Vercel", "Stripe", "Google Trends", "Connexion Google"],
      lien: null,
      demo: "https://dripr.cloud",
      resume: "Un service en ligne (SaaS) pour les revendeurs Vinted : chaque jour, une liste de vêtements de seconde main à acheter maintenant, avant que la demande monte, avec la marge possible et la raison de l'achat.",
      sections: [
        { titre: "Le problème", blocs: [
          { type: "p", texte: "Les revendeurs Vinted achètent souvent au hasard. Deux pièges reviennent : la « fausse bonne affaire », un lot acheté à petit prix qui reste en stock pendant des mois et dont on baisse le prix encore et encore ; et « la bonne pièce, trop tard », mise en vente après le pic de demande, quand les acheteurs ont déjà trouvé ailleurs. Dans les deux cas, l'argent dort dans le stock au lieu de servir à acheter ce qui se vend." }
        ]},
        { titre: "La solution en 3 étapes", blocs: [
          { type: "liste", items: [
            "Dire ce que l'on vend : vestes, sport vintage, maille, chaussures, manteaux, Y2K…",
            "Recevoir sa liste du jour : les pièces qui se vendent le mieux en ce moment et celles qui vont monter, repérées grâce aux tendances de ventes Vinted et à Google Trends, croisées avec la saison. Pour chaque pièce : prix d'achat, prix de revente, marge possible et raison de l'acheter maintenant.",
            "Acheter avant le pic : quelques semaines avant que la demande monte, quand les prix sont encore bas."
          ]},
          { type: "note", texte: "Dripr n'est pas un bot : il ne touche jamais au compte Vinted de l'utilisateur. Il donne une liste, et c'est l'utilisateur qui achète et publie, sur Vinted ou ailleurs (Leboncoin, eBay, Depop). Les marges affichées sont des estimations, sans garantie de vente." }
        ]},
        { titre: "Offre et modèle économique", blocs: [
          { type: "tableau", entetes: ["Forfait", "Prix", "Contenu"], lignes: [
            ["Gratuit", "0 €", "Aperçu de la liste du jour : 3 pièces à débloquer par semaine, avec la marge possible"],
            ["Essentiel", "12 €/mois ou 120 €/an", "Toute la liste chaque matin, la raison d'acheter chaque pièce, un filtre par marques, tailles et budget, les nouvelles pièces 2 h après leur découverte"],
            ["Pro", "29 €/mois ou 290 €/an", "Tout Essentiel, les nouvelles pièces sans attendre, les 3 meilleures marges du jour, le suivi des achats, ventes et bénéfices (import Gmail), le meilleur moment pour vendre chaque pièce"]
          ]},
          { type: "p", texte: "Les forfaits payants s'essaient 5 jours gratuitement et se résilient à tout moment ; l'abonnement annuel offre 2 mois." }
        ]},
        { titre: "Architecture technique", blocs: [
          { type: "tableau", entetes: ["Brique", "Rôle"], lignes: [
            ["Site vitrine (dripr.cloud)", "Pages en HTML, CSS et JavaScript, légères et rapides à charger, avec un formulaire d'inscription"],
            ["Application (app.dripr.cloud)", "Next.js : la liste du jour, les filtres et le suivi, derrière une connexion"],
            ["Vercel", "Hébergement des deux sites et déploiement continu, sur un nom de domaine personnalisé"],
            ["Connexion sans mot de passe", "Avec un compte Google, ou par un lien de connexion reçu par e-mail"],
            ["Stripe", "Paiement sécurisé des abonnements mensuels et annuels"],
            ["Données de tendances", "Ventes Vinted et Google Trends, croisées avec la saison, pour repérer la demande qui monte"]
          ]}
        ]},
        { titre: "Référencement naturel (SEO)", blocs: [
          { type: "p", texte: "Un nouveau service n'a aucun visiteur : il faut d'abord être trouvé sur Google. Le travail a porté sur la technique des pages et sur leur contenu." },
          { type: "tableau", entetes: ["Élément", "Rôle"], lignes: [
            ["Titre et méta-description", "Chaque page a son titre et son résumé, écrits avec les mots que tapent les revendeurs, comme « quoi acheter pour revendre sur Vinted »"],
            ["Adresses lisibles et balise canonique", "Une adresse claire par guide (/calculer-marge-vinted/) et une adresse de référence par page, pour éviter le contenu en double"],
            ["Plan du site et robots.txt", "Le fichier sitemap.xml liste les 9 pages à indexer avec leur date de mise à jour ; la page de remerciement est exclue par une balise noindex"],
            ["Données structurées (JSON-LD)", "Vocabulaire Schema.org : SoftwareApplication et Offer pour le service, FAQPage pour les 9 questions de l'accueil, Article pour chaque guide"],
            ["Partage sur les réseaux (Open Graph)", "Titre, description et image 1200 × 630 affichés quand un lien vers Dripr est partagé"],
            ["Pages légères", "Site vitrine en HTML, CSS et JavaScript, rapide à charger et déclaré en français : la vitesse compte aussi dans le classement"]
          ]},
          { type: "p", texte: "Côté contenu, le site propose des guides pratiques et une foire aux questions qui répondent aux recherches des revendeurs :" },
          { type: "liste", items: [
            "Que vendre ce mois-ci, et quoi acheter maintenant pour la saison suivante",
            "Où acheter pour revendre : vide-greniers, friperies, lots ou Vinted",
            "Calculer sa marge, avec tous les frais, sur un exemple chiffré",
            "L'achat-revente est-il légal, et comment déclarer ses ventes aux impôts"
          ]}
        ]},
        { titre: "Conformité RGPD", blocs: [
          { type: "p", texte: "Dripr traite des données personnelles : e-mail, profil revendeur, achats et ventes saisis, import Gmail. Le principe suivi est la minimisation : ne collecter que ce qui fait marcher le service. Rien n'est vendu ni utilisé pour de la publicité." },
          { type: "tableau", entetes: ["Exigence", "Mise en œuvre"], lignes: [
            ["Information des utilisateurs", "Une page Confidentialité : responsable du traitement, données collectées et raison de chacune, base légale (l'exécution du service demandé)"],
            ["Sous-traitants", "Liste des prestataires (Supabase, Vercel, Stripe, Google, Formspree) et encadrement des transferts hors de l'Union européenne"],
            ["Durée de conservation", "Tant que le compte existe ; l'utilisateur peut supprimer son compte lui-même dans l'application, ce qui efface son profil, ses favoris et ses dépenses"],
            ["Droits des personnes", "Accès, correction, suppression, export et opposition sur simple demande, avec recours possible auprès de la CNIL"],
            ["Cookies", "Aucun cookie publicitaire ni de mesure d'audience : seul un cookie de session, nécessaire à la connexion, donc sans bandeau de consentement"],
            ["Paiement", "Les données de carte ne passent jamais par Dripr : elles restent chez Stripe"],
            ["Import Gmail", "Lecture seule des e-mails Vinted des 180 derniers jours ; seuls la date, l'article et le montant sont gardés, et l'accès à la boîte n'est pas conservé"],
            ["Mentions légales", "Éditeur, directeur de la publication, hébergeur, paiements, propriété intellectuelle"]
          ]},
          { type: "note", texte: "Compétence du bloc 1 : « Développer la présence en ligne de l'organisation », en référençant le service et en tenant compte du cadre juridique." }
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: [
            "Conception d'un produit de A à Z : problème, cible, offre et tarifs",
            "Développement web : site vitrine et application Next.js",
            "Authentification sans mot de passe (Google, lien par e-mail)",
            "Paiement en ligne et gestion d'abonnements avec Stripe",
            "Exploitation de données de tendances (Vinted, Google Trends)",
            "Déploiement, hébergement et nom de domaine avec Vercel",
            "Référencement naturel (SEO) : balises, plan du site, données structurées et contenus",
            "Conformité RGPD : information, droits des personnes, sous-traitants et cookies"
          ]}
        ]}
      ]
    },
    {
      id: "tp-scanner-rust",
      fichier: "TP_Scanner_Reseau_Rust.md",
      titre: "Le ver en Rust : un scanner réseau pour comprendre et défendre",
      type: "scolaire",
      cursus: "bts",
      contexte: "TP · BTS SIO",
      emplacement: "BTS SIO › 1re année › Cybersécurité",
      couleur: "#ce422b",
      technos: ["Rust", "Tokio", "Docker", "Wireshark"],
      lien: null,
      sujet: "https://www.reussirmonbtssio.com/tp/ver-en-rust",
      resume: "Un scanner de ports codé en Rust, d'abord sur ma propre machine puis dans un laboratoire Docker isolé, pour comprendre comment un ver informatique trouve ses cibles… et comment le détecter.",
      sections: [
        { titre: "Contexte & cadre", blocs: [
          { type: "p", texte: "TP en deux séances, en première année de BTS SIO, sur le principe « comprendre pour défendre ». Tout se déroule dans un cadre maîtrisé : ma propre machine (127.0.0.1), puis un réseau Docker isolé, sans accès à Internet." },
          { type: "note", texte: "Le TP commence par le cadre légal : scanner un réseau sans autorisation écrite est une infraction (articles 323-1 à 323-3 du Code pénal)." }
        ]},
        { titre: "Séance 1 · Rust et premier scan", blocs: [
          { type: "liste", items: [
            "Installation de Rust avec rustup et création du projet avec Cargo.",
            "Bases de l'algorithmique puis de Rust : variables, conditions, boucles, fonctions, gestion des erreurs avec Result.",
            "Rappels réseau : adresses IP, notation CIDR, ports, poignée de main TCP (SYN, SYN-ACK, ACK).",
            "Premier scanner : test de connexion TCP avec délai maximal sur les ports 1 à 1024, vérifié face à un petit serveur de test.",
            "Côté défenseur : journaux du pare-feu UFW, détection d'un scan avec Suricata, blocage avec Fail2ban."
          ]},
          { type: "code", lignes: ["cargo new scanner", "cargo run"] }
        ]},
        { titre: "Séance 2 · Scanner un réseau", blocs: [
          { type: "liste", items: [
            "Scan en parallèle avec Tokio (programmation asynchrone) et mesure du gain face au scan séquentiel.",
            "Trois états de port : ouvert, fermé ou filtré, avec un délai d'attente de 300 ms.",
            "Limitation du nombre de connexions simultanées avec un sémaphore.",
            "Laboratoire Docker : réseau isolé avec des conteneurs nginx, httpd et MySQL, puis cartographie du réseau.",
            "Analyse du scan dans Wireshark (filtre sur les paquets SYN).",
            "Simulation inoffensive de la propagation d'un ver, puis plan de défense en 5 points pour un réseau d'entreprise fictif (GSB)."
          ]}
        ]},
        { titre: "Notions de sécurité", blocs: [
          { type: "liste", items: [
            "Signature d'un scan de ports et moyens de le détecter.",
            "Propagation d'un ver, à travers des exemples historiques (WannaCry, Mirai).",
            "Services mal configurés : bannières qui révèlent les versions, base de données sans authentification.",
            "Attaque par dictionnaire et parades : Fail2ban, clés SSH, segmentation du réseau, MFA.",
            "Défense en profondeur."
          ]}
        ]},
        { titre: "Compétences BTS SIO", blocs: [
          { type: "liste", items: [
            "Identifier les menaces et leurs vecteurs (C3.3)",
            "Garantir la disponibilité, l'intégrité et la confidentialité (C3.4)"
          ]}
        ]}
      ]
    },
    {
      id: "tp-wireshark-intrusion",
      fichier: "TP_Enquete_Intrusion_Wireshark.md",
      titre: "Le poste qui parlait trop : enquête d'intrusion avec Wireshark",
      type: "scolaire",
      cursus: "bts",
      contexte: "TP · BTS SIO",
      emplacement: "BTS SIO › 1re année › Cybersécurité",
      couleur: "#1e88e5",
      technos: ["Wireshark", "John the Ripper", "Python", "CyberChef"],
      lien: null,
      sujet: "https://www.reussirmonbtssio.com/tp/poste-qui-parlait-trop",
      resume: "Une enquête de cybersécurité : à partir d'une seule capture réseau, retrouver l'attaquant, reconstituer chaque étape de l'attaque et la prouver, puis mesurer les dégâts en cassant les mots de passe volés.",
      sections: [
        { titre: "Contexte", blocs: [
          { type: "p", texte: "Chez GSB, l'entreprise fictive du BTS SIO, le RSSI signale qu'un poste « a trop parlé » pendant la nuit. L'antivirus n'a rien détecté, mais le routeur a enregistré tout le trafic dans un fichier de capture. Ma mission : reconstituer l'attaque et prouver chaque étape." }
        ]},
        { titre: "L'enquête, étape par étape", blocs: [
          { type: "tableau", entetes: ["Étape", "Ce que j'ai retrouvé dans la capture"], lignes: [
            ["Reconnaissance", "Un scan de ports visant le serveur intranet, et la machine qui l'a lancé"],
            ["Intrusion", "Une attaque par force brute sur un formulaire de connexion envoyé en HTTP, donc en clair"],
            ["Élévation", "Des identifiants administrateur transmis en HTTP Basic Auth, simplement encodés en base64"],
            ["Vol", "Un fichier de comptes récupéré par FTP, un protocole non chiffré"],
            ["Exfiltration", "Des requêtes DNS puis un envoi de données vers un domaine suspect"]
          ]},
          { type: "p", texte: "J'ai rédigé un rapport d'incident sous forme de frise chronologique, avec pour chaque étape une preuve tirée de la capture (filtres d'affichage, suivi de flux TCP, statistiques des conversations)." }
        ]},
        { titre: "Casser les mots de passe volés", blocs: [
          { type: "p", texte: "Les mots de passe volés étaient stockés sous forme de hachés MD5, sans sel. Avec John the Ripper et une attaque par dictionnaire, la plupart ont été retrouvés : la démonstration qu'un hachage rapide et non salé ne protège pas les comptes." },
          { type: "note", texte: "Les identifiants et mots de passe retrouvés pendant l'enquête ne sont volontairement pas reproduits ici." }
        ]},
        { titre: "Ce que j'en retiens", blocs: [
          { type: "liste", items: [
            "Le base64 est un encodage, pas un chiffrement.",
            "HTTP et FTP transmettent tout en clair : HTTPS, SFTP ou FTPS sont indispensables. Un flux TLS, lui, reste illisible dans la capture.",
            "Les mots de passe doivent être hachés avec un algorithme lent et salé (bcrypt, argon2).",
            "Limiter les tentatives de connexion, activer la MFA, filtrer le DNS et le trafic sortant."
          ]}
        ]},
        { titre: "Compétences BTS SIO", blocs: [
          { type: "liste", items: [
            "Répondre aux incidents et aux demandes d'assistance (C1.2)",
            "Sécuriser les équipements et les usages des utilisateurs (C3.3)",
            "Garantir la disponibilité, l'intégrité et la confidentialité (C3.4)",
            "Organiser la collecte et la conservation des preuves numériques"
          ]}
        ]}
      ]
    },
    {
      id: "tp-vm-ubuntu",
      fichier: "TP_VM_Ubuntu_VirtualBox.md",
      titre: "Ma première machine Linux : Ubuntu sous VirtualBox",
      type: "scolaire",
      cursus: "bts",
      contexte: "TP · BTS SIO",
      emplacement: "BTS SIO › 1re année › Systèmes",
      couleur: "#2f61b4",
      technos: ["VirtualBox", "Ubuntu 24.04 LTS", "Bash", "APT"],
      lien: null,
      sujet: "https://www.reussirmonbtssio.com/tp/vm-ubuntu-virtualbox",
      resume: "Créer une machine virtuelle, y installer Ubuntu à la main, prendre en main le terminal Linux et utiliser les instantanés pour revenir en arrière.",
      sections: [
        { titre: "Objectif", blocs: [
          { type: "p", texte: "Découvrir la virtualisation : faire tourner un second système d'exploitation (l'invité, Ubuntu) à l'intérieur du système principal (l'hôte, Windows), grâce à un hyperviseur." }
        ]},
        { titre: "Configuration de la machine virtuelle", blocs: [
          { type: "tableau", entetes: ["Paramètre", "Valeur"], lignes: [
            ["Hyperviseur", "VirtualBox"],
            ["Système", "Ubuntu 24.04 LTS (64 bits)"],
            ["Mémoire", "4 Go"],
            ["Processeurs", "2"],
            ["Disque", "VDI de 25 Go, alloué dynamiquement"]
          ]}
        ]},
        { titre: "Étapes", blocs: [
          { type: "liste", items: [
            "Installation de VirtualBox, avec vérification de la virtualisation (VT-x / AMD-V) dans le BIOS.",
            "Installation manuelle d'Ubuntu : langue, clavier AZERTY, disque virtuel, compte utilisateur.",
            "Découverte de l'arborescence Linux (/, /home, /etc, /usr) et des droits root / sudo.",
            "Premières commandes dans le terminal et installation de logiciels avec APT.",
            "Instantané : sauvegarde de l'état de la VM, suppression volontaire d'un dossier, puis restauration.",
            "Identité réseau : lecture de l'adresse MAC, puis modification temporaire pour comprendre qu'elle peut être usurpée."
          ]},
          { type: "code", lignes: [
            "pwd && ls -l",
            "mkdir tp-linux && cd tp-linux",
            "nano salut.txt && cat salut.txt",
            "sudo apt update && sudo apt install neofetch -y",
            "ip link show enp0s3"
          ]}
        ]},
        { titre: "Compétences BTS SIO", blocs: [
          { type: "liste", items: [
            "Mettre à disposition des utilisateurs un service informatique (C1.5)",
            "Installer et configurer un système d'exploitation"
          ]}
        ]}
      ]
    },
    {
      id: "tp-demontage-pc",
      fichier: "TP_Demonter_Remonter_un_PC.md",
      titre: "Démonter et remonter un PC",
      type: "scolaire",
      cursus: "bts",
      contexte: "TP · BTS SIO",
      emplacement: "BTS SIO › 1re année › Matériel",
      couleur: "#64748b",
      technos: ["Matériel PC", "BIOS / UEFI", "Diagnostic"],
      lien: null,
      sujet: "https://www.reussirmonbtssio.com/tp/demonter-remonter-un-pc",
      resume: "En binôme, démonter entièrement une tour, identifier chaque composant, la remonter et vérifier qu'elle redémarre, en respectant les règles de sécurité électrique.",
      sections: [
        { titre: "Contexte", blocs: [
          { type: "p", texte: "Chez GSB, un poste fait un bruit anormal. Il faut l'ouvrir, vérifier chaque composant, tout remettre en place et confirmer le redémarrage. TP réalisé en binôme, une tour pour deux." }
        ]},
        { titre: "La sécurité avant tout", blocs: [
          { type: "liste", items: [
            "Mise hors tension complète : câble débranché, interrupteur arrière coupé, appui long sur le bouton pour vider les condensateurs.",
            "Protection contre l'électricité statique : mise à la masse sur le châssis, bracelet antistatique.",
            "Ne jamais ouvrir le bloc d'alimentation.",
            "Photo de l'intérieur avant le démontage, pour remonter à l'identique."
          ]}
        ]},
        { titre: "Composants démontés et identifiés", blocs: [
          { type: "tableau", entetes: ["Composant", "Ce que j'ai appris"], lignes: [
            ["Mémoire vive (RAM)", "Lire l'étiquette (capacité, génération DDR, fréquence), différences DDR3 / DDR4 / DDR5, dual channel"],
            ["Stockage", "Câbles SATA (données et alimentation), différences entre disque dur, SSD SATA et SSD NVMe"],
            ["Carte graphique", "Slot PCIe et son clip ; brancher l'écran sur la carte dédiée, pas sur la carte mère"],
            ["Alimentation", "Connecteurs 24 broches, 8 broches CPU, SATA et PCIe ; choix de la puissance, certification 80 PLUS"],
            ["Façade", "Câblage du panneau avant : bouton marche, reset, voyants"],
            ["Processeur et ventirad", "Fixation, branchement du ventilateur (CPU_FAN), rôle de la pâte thermique"]
          ]}
        ]},
        { titre: "Remontage et diagnostic", blocs: [
          { type: "p", texte: "Remontage dans l'ordre inverse, puis test de démarrage : POST, accès au BIOS / UEFI, lecture des codes bips en cas de panne et contrôle des températures." },
          { type: "p", texte: "Cas étudié : un poste qui ne redémarre plus à cause d'un ventilateur de processeur débranché, diagnostiqué grâce à la température affichée dans le BIOS." },
          { type: "p", texte: "Chaque intervention se termine par une fiche de suivi : composants démontés, état, redémarrage et remarques." }
        ]},
        { titre: "Compétences BTS SIO", blocs: [
          { type: "liste", items: [
            "Gérer le patrimoine informatique (C1.1)",
            "Assurer la traçabilité des interventions"
          ]}
        ]}
      ]
    },
    {
      id: "jardin-lego-3d",
      fichier: "Jardin_Fleurs_LEGO_3D.md",
      titre: "Jardin de fleurs LEGO en 3D",
      type: "perso",
      contexte: "Projet personnel",
      emplacement: "GitHub › oscar-bit08 › Projects",
      couleur: "#eab308",
      technos: ["JavaScript", "Three.js", "HTML / CSS"],
      lien: "https://github.com/oscar-bit08/Projects/tree/main/jardin-lego-3d",
      demo: "https://oscar-bit08.github.io/Projects/jardin-lego-3d/generateur_fleurs_3d.html",
      resume: "Une page web en un seul fichier qui transforme un inventaire de pièces LEGO en jardin 3D animé et interactif : fleurs constructibles, boutique, promeneurs et visite à la première personne.",
      sections: [
        { titre: "Principe", blocs: [
          { type: "p", texte: "À partir d'un inventaire de pièces LEGO (au format JSON), le programme calcule les fleurs que l'on peut construire — tulipe, marguerite, pâquerette, rose — en tenant compte de la pièce limitante et du stock partagé entre les modèles. Les fleurs sont ensuite plantées dans un jardin en 3D." }
        ]},
        { titre: "Fonctionnalités", blocs: [
          { type: "liste", items: [
            "Jardin 3D : massifs ronds, enclos, chemin, fontaine centrale, lampadaires et mode nuit.",
            "Boutique de fleurs avec un vendeur, un tableau des prix et des clients qui se promènent, admirent les fleurs et achètent.",
            "Mode première personne : se déplacer, sauter, cueillir des fleurs et les offrir aux passants.",
            "Fontaine à vœux : jeter une pièce, avec une chance sur 100 de déclencher un méga jet d'eau.",
            "Croissance automatique des fleurs et jardiniers qui replantent (30 fleurs au maximum par massif).",
            "Ajout de stock interactif et débit de clients réglable."
          ]}
        ]},
        { titre: "Technique", blocs: [
          { type: "liste", items: [
            "HTML et JavaScript dans un seul fichier, sans installation : il suffit de l'ouvrir dans un navigateur.",
            "Three.js (r128), chargé depuis un CDN, pour le rendu 3D.",
            "Géométries LEGO générées par le code : pétales, tiges, feuilles et tenons.",
            "Interface qui s'adapte au thème clair ou sombre du système."
          ]}
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: [
            "Algorithmique : calcul des fleurs constructibles selon le stock de pièces",
            "Rendu 3D et animation dans le navigateur",
            "Interface interactive : déplacement à la première personne, boutique, réglages"
          ]}
        ]}
      ]
    },
    {
      id: "oscar-os",
      fichier: "OscarOS_Portfolio.md",
      titre: "OscarOS — ce portfolio",
      type: "perso",
      contexte: "Projet personnel",
      emplacement: "GitHub › oscar-bit08 › portfolio",
      couleur: "#38bdf8",
      technos: ["HTML", "CSS", "JavaScript"],
      lien: "https://github.com/oscar-bit08/portfolio",
      resume: "Le portfolio que vous êtes en train de parcourir : un mini système d'exploitation développé en HTML, CSS et JavaScript, sans framework.",
      sections: [
        { titre: "Le concept", blocs: [
          { type: "p", texte: "Plutôt qu'une page classique, un portfolio qui se visite comme un ordinateur : une installation façon Windows pour faire connaissance, puis un bureau avec des applications à ouvrir, déplacer et réduire." }
        ]},
        { titre: "Fonctionnalités", blocs: [
          { type: "liste", items: [
            "Assistant d'accueil en 5 étapes inspiré de la première installation de Windows.",
            "Gestionnaire de fenêtres : ouverture, déplacement, redimensionnement, réduction dans le dock et plein écran.",
            "Icônes placées aléatoirement à chaque visite, déplaçables à la souris comme au doigt.",
            "Des applications à part entière : panneau de paramètres (compétences), éditeur de documents (réalisations), carnet de contacts.",
            "Mise en veille simulée : extinction de l'écran puis terminal qui écrit ma veille technologique.",
            "Thème « verre liquide » : transparences, flous et reflets inspirés des derniers iPhone."
          ]}
        ]},
        { titre: "Choix techniques", blocs: [
          { type: "tableau", entetes: ["Choix", "Pourquoi"], lignes: [
            ["HTML / CSS / JavaScript sans framework", "Aucune dépendance : le site s'ouvre directement dans un navigateur"],
            ["Contenu séparé dans data.js", "Mettre à jour le portfolio sans toucher au code"],
            ["Un fichier par application", "Code organisé, commenté et facile à faire évoluer"],
            ["Pointer Events", "Glisser-déposer compatible souris et écrans tactiles"]
          ]}
        ]},
        { titre: "Compétences mobilisées", blocs: [
          { type: "liste", items: [
            "Manipulation du DOM et gestion des événements",
            "Animations CSS et Web Animations API",
            "Architecture d'une application front-end",
            "Accessibilité et responsive design"
          ]}
        ]}
      ]
    }
  ],

  /* -------------------------------------------------------------------
     5 bis. MISSIONS EN ALTERNANCE (application « Mise à jour »)
     -------------------------------------------------------------------
     Affichées comme une mise à jour Windows, sur écran noir : chaque
     étape est un « paquet » qui s'installe quand l'eau de la barre
     latérale l'atteint.
       paquet  → petit nom technique affiché en police mono
       titre   → titre de l'étape
       texte   → paragraphe (le HTML simple <strong> est permis)
       points  → liste { titre, texte } (facultatif)
       outils  → étiquettes (facultatif)
       aVenir  → true : étape « planifiée » (pas encore installée)
       visuel  → ce qui accompagne le texte :
         { type: "image", src, alt, logo }  photo (logo: true = fond blanc)
         { type: "tickets", items }         pile de tickets d'exemple
         { type: "logs", lignes }           extrait de logs d'exemple
         { type: "equipes", items }         schéma d'escalade
         { type: "prisme" }                 schéma de PRISM
     ------------------------------------------------------------------- */
  missions: {
    version: "2026.1",
    titre: "Alternance chez TDI-Group",
    poste: "Customer Care N1",
    periode: "Depuis 2026",
    demarrage: "Démarrage de la mise à jour",
    chargement: "Chargement de l'expérience en alternance",
    etapes: [
      {
        paquet: "tdi.entreprise",
        titre: "TDI-Group, un TMS chargeur",
        texte: "TDI-Group est un <strong>TMS</strong> (Transport Management System) : l'entreprise fait l'intermédiaire entre ses <strong>clients</strong>, qui expédient des colis, et les <strong>transporteurs</strong>, avec plus de 300 transporteurs nationaux et internationaux intégrés.",
        visuel: { type: "image", src: "assets/img/missions/tdi.jpg", alt: "Logo de TDI", logo: true }
      },
      {
        paquet: "tdi.solutions",
        titre: "Une suite de logiciels",
        texte: "TDI-Group propose à ses clients une suite de logiciels pour gérer leurs expéditions de bout en bout :",
        points: [
          { titre: "Expedito Premium", texte: "le TMS : préparer et regrouper les expéditions." },
          { titre: "Exlabel", texte: "éditer les étiquettes certifiées et transmettre les données aux transporteurs (EDI)." },
          { titre: "ExTracking", texte: "« tracker » les colis chez chaque transporteur." },
          { titre: "ExPerform", texte: "suivre les performances et les délais de livraison." }
        ],
        visuel: { type: "image", src: "assets/img/missions/expedito.jpg", alt: "Logo d'Expedito Premium", logo: true }
      },
      {
        paquet: "support.tickets",
        titre: "Ma mission : répondre aux tickets",
        texte: "Je suis <strong>Customer Care N1</strong> : je traite les tickets des clients qui rencontrent un problème avec nos solutions ou nos services. Pour comprendre chaque cas, je dispose de plusieurs outils de diagnostic.",
        visuel: {
          type: "tickets",
          items: [
            { sujet: "Étiquette non générée", statut: "Nouveau" },
            { sujet: "Colis sans suivi depuis 3 jours", statut: "En cours" },
            { sujet: "Nouveaux identifiants API à tester", statut: "Résolu" }
          ]
        }
      },
      {
        paquet: "diag.logs",
        titre: "Lire les logs des solutions",
        texte: "Je consulte les logs d'<strong>Exlabel</strong> et d'<strong>Expedito</strong> pour repérer les erreurs lors de la <strong>création d'étiquettes</strong> ou de la <strong>consignation</strong> des colis.",
        outils: ["Exlabel", "Expedito"],
        visuel: {
          type: "logs",
          lignes: [
            ["10:42:07", "INFO", "Exlabel", "Création d'étiquette demandée"],
            ["10:42:08", "ERREUR", "Exlabel", "Code postal refusé par le transporteur"],
            ["10:51:30", "INFO", "Expedito", "Consignation du colis"],
            ["10:51:31", "OK", "Expedito", "Colis consigné"]
          ]
        }
      },
      {
        paquet: "diag.sql",
        titre: "Interroger la base de données",
        texte: "J'écris des <strong>requêtes SQL</strong> pour récolter les informations utiles au diagnostic :",
        points: [
          { titre: "Tracking", texte: "les événements de suivi d'un colis." },
          { titre: "Destinations", texte: "les zones desservies par un transporteur." },
          { titre: "Destinataires", texte: "les clients de nos clients." }
        ],
        outils: ["SQL Server", "SQL"],
        visuel: { type: "image", src: "assets/img/missions/sql-server.jpg", alt: "Logo de Microsoft SQL Server" }
      },
      {
        paquet: "diag.api-soap",
        titre: "Tester l'API SOAP",
        texte: "Certains clients doivent renouveler régulièrement leurs <strong>identifiants API</strong>. Pour vérifier que les nouveaux fonctionnent, j'effectue moi-même des appels de <strong>création d'étiquettes</strong>. Plus rarement, je peux aussi envoyer un appel de suppression de colis.",
        outils: ["SOAP", "XML"],
        visuel: { type: "image", src: "assets/img/missions/soap.jpg", alt: "Illustration d'un échange par API SOAP entre deux applications" }
      },
      {
        paquet: "support.escalade",
        titre: "Escalader quand il le faut",
        texte: "En N1, mes missions restent généralistes. Dès qu'un ticket demande une analyse plus poussée, je le transmets à l'équipe concernée, avec les éléments déjà vérifiés.",
        visuel: {
          type: "equipes",
          items: [
            { nom: "Dev team", detail: "Développement" },
            { nom: "Système & réseau", detail: "Infrastructure" },
            { nom: "CSM", detail: "Customer Success Management" },
            { nom: "MEO", detail: "Mise en œuvre" },
            { nom: "Tracking", detail: "Suivi des colis" }
          ]
        }
      },
      {
        paquet: "prism (préversion)",
        titre: "Prochaine version : PRISM",
        aVenir: true,
        texte: "Bientôt, je vais faire plus que du support : je m'oriente vers le <strong>développement d'outils pour l'équipe support</strong>, et sans doute vers <strong>PRISM</strong>, un outil interne.",
        points: [
          { titre: "Simplifier", texte: "tout le monde n'est pas expert en SQL, et l'organisation des bases de données est difficile à lire." },
          { titre: "Sécuriser", texte: "PRISM sert d'intermédiaire : le support n'effectue que les actions dont il a besoin, sans accès direct à la base." }
        ],
        visuel: { type: "prisme" }
      }
    ]
  },

  /* -------------------------------------------------------------------
     6. CONTACTS (application « Contact »)
     -------------------------------------------------------------------
     url    → lien ouvert au clic (nouvel onglet)
     copier → texte copié par le bouton « copier » (facultatif)
     ------------------------------------------------------------------- */
  contacts: [
    {
      id: "gmail",
      nom: "Gmail",
      valeur: "oscarbonant@gmail.com",
      action: "Écrire un e-mail",
      // Ouvre directement la fenêtre « Nouveau message » de Gmail
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=oscarbonant@gmail.com&su=Prise%20de%20contact%20-%20Portfolio",
      icone: "gmail",
      couleur: "#ea4335",
      copier: "oscarbonant@gmail.com"
    },
    {
      id: "linkedin",
      nom: "LinkedIn",
      valeur: "in/oscar-bonant-620522374",
      action: "Voir mon profil",
      url: "https://www.linkedin.com/in/oscar-bonant-620522374",
      icone: "linkedin",
      couleur: "#0a66c2"
    },
    {
      id: "github",
      nom: "GitHub",
      valeur: "github.com/oscar-bit08",
      action: "Voir mes dépôts",
      url: "https://github.com/oscar-bit08",
      icone: "github",
      couleur: "#24292f"
    },
    // Téléphone volontairement retiré de la version en ligne (site public).
    // Pour le remettre, ajouter un bloc { id: "telephone", nom, valeur,
    // action: "Appeler", url: "tel:+33…", icone: "phone", couleur, copier }.
    // L'ancienne « Page projets » (oscar-bit08.github.io/Projects) est retirée :
    // ce portfolio rassemble désormais les projets (appli Réalisations).
  ],

  /* -------------------------------------------------------------------
     7. VEILLE TECHNOLOGIQUE (terminal)
     -------------------------------------------------------------------
     vitesse  → nombre de caractères écrits par seconde
     erreur   → message « échec de la mise en veille » avant le terminal
     lectureErreur → secondes laissées pour lire ce message
     logs     → lignes de « démarrage » affichées très vite
     commande → commande tapée avant l'affichage de l'article
     sections → sommaire affiché à droite (une couche de l'illustration
                isométrique par section)
     blocs    → l'article, dans l'ordre. Types :
                kicker, h1, sub, p, h2 (avec n° de section), quote,
                chart, table
     ------------------------------------------------------------------- */
  veille: {
    fichier: "payer_ou_generer.md",
    // Titre court, repris dans le lien de l'appli Compétences
    titreCourt: "Payer, télécharger… ou générer ?",
    vitesse: 170,
    // Message affiché sur écran noir entre l'extinction et le terminal.
    // type : "titre" (gris foncé), "info" (gris), "erreur" (rouge, affichée
    // d'un coup), "detail" (gris, d'un coup), "action" (blanc),
    // "ok" (blanc + OK orange), "note" (encadré final, la phrase à lire)
    erreur: [
      { type: "titre",  texte: "oscar-os · gestionnaire d'alimentation" },
      { type: "info",   texte: "> Mise en veille de la session graphique…" },
      { type: "erreur", texte: "[ ERREUR ] Échec de la mise en veille (code 0x56 : VEILLE_DETOURNEE)" },
      { type: "detail", texte: "           La demande de mise en veille a été interceptée par le système." },
      { type: "action", texte: "> Déviation vers le dossier « veille informatique »…" },
      { type: "ok",     texte: "> Montage de ~/veille-informatique ..................... OK" },
      { type: "action", texte: "> Ouverture du terminal de lecture…" },
      { type: "note",   texte: "Ceci est une présentation à propos d'un sujet qui m'a marqué lors de ma veille informatique." }
    ],
    // Temps laissé pour lire l'encadré avant l'ouverture automatique (en secondes)
    lectureErreur: 6,
    logs: [
      "OSCAR-OS BIOS v2.6 — reprise en mode texte",
      "[ OK ] Session graphique sauvegardée",
      "[ OK ] Passage en mode terminal (TTY1)",
      "[ OK ] Dossier ~/veille-informatique ouvert",
      "[ OK ] Chargement du module analyse_technologique",
      "[ .. ] Lecture de la présentation…"
    ],
    commande: "cat ~/veille-informatique/payer_ou_generer.md",
    logsRedemarrage: [
      "[ OK ] Fermeture du dossier de veille",
      "[ OK ] Arrêt du terminal TTY1",
      "[ .. ] Redémarrage de l'interface graphique…"
    ],
    sections: [
      { code: "01", titre: "Copier presque tout",       texte: "REA et la rétro-ingénierie par l'IA.",      etiquette: "REA::CLONE",        binaire: "0101", icone: "copy" },
      { code: "02", titre: "Claude sort du navigateur", texte: "Applis de bureau et widgets sur mesure.",   etiquette: "APP::SUR_MESURE",   binaire: "1010", icone: "sparkles" },
      { code: "03", titre: "Payer ou générer ?",        texte: "Ce qui justifie encore de payer.",          etiquette: "VALEUR::CONFIANCE", binaire: "0011", icone: "chart" }
    ],
    blocs: [
      { type: "kicker", texte: "Veille technologique • Décembre 2026" },
      { type: "h1", texte: "Payer, télécharger… ou générer ? Le logiciel à l'heure de l'IA" },
      { type: "sub", texte: "Faut-il encore payer, ou même télécharger, une application quand Claude crée une solution sur mesure en moins d'une heure ?" },
      { type: "p", texte: "Il y a un an, recréer une application avec une IA restait une démonstration impressionnante. Fin 2026, c'est devenu presque banal : on décrit son besoin à Claude, et l'outil apparaît, prêt à l'emploi. Deux nouveautés récentes m'ont fait me poser une question simple : à quoi bon payer un abonnement, ou chercher une appli gratuite sur un store, si je peux obtenir exactement ce dont j'ai besoin en moins d'une heure ?" },

      { type: "h2", section: 0, texte: "REA : copier (presque) tout" },
      { type: "p", texte: "REA, pour « Reverse Engineer Anything », est un outil libre et gratuit (licence MIT) qui s'ajoute à un agent de code comme Claude Code, Codex ou Cursor. Il permet à l'agent d'observer une application, un jeu ou un site dont il n'a pas le code source, de comprendre comment il fonctionne, puis d'en reconstruire les fonctionnalités." },
      { type: "p", texte: "Le projet est devenu viral avec une promesse : cloner n'importe quelle app. La réalité est plus nuancée. REA aide surtout à comprendre et à reproduire des fonctions précises ; rien ne montre qu'il remplace une application complète, et les testeurs préviennent qu'il ne faut pas attendre un clone parfait en quelques minutes. Copier le code ou les images d'un autre, ou revendre un clone, pose en plus de vrais problèmes de propriété intellectuelle." },
      { type: "quote", texte: "« Le code d'une fonctionnalité n'est plus un secret bien gardé : ce qui reste difficile à copier, c'est tout ce qui l'entoure. »", auteur: "— Ce que je retiens de REA" },

      { type: "h2", section: 1, texte: "Claude sort du navigateur" },
      { type: "p", texte: "Côté Claude, les « artifacts », ces petites applications générées dans la conversation, ont franchi une étape. Depuis le 24 novembre 2026, le bouton « Installer comme application » (en bêta, sur toutes les offres, même gratuite) transforme un artifact en application de bureau sur Mac et Windows : une fenêtre et une icône à part, l'accès aux connecteurs de l'utilisateur, et même des notifications ou une icône dans la barre de menus." },
      { type: "p", texte: "Claude peut aussi créer des widgets personnalisés pour l'écran d'accueil du téléphone, sur iPhone comme sur Android. Concrètement, je peux demander un minuteur de révision, un suivi de dépenses ou le suivi de mes colis, et l'avoir sur mon ordinateur ou mon téléphone, fait pour moi, sans passer par un store." },
      {
        type: "chart",
        lignes: [
          { label: "Appli payante", etapes: [
            { texte: "Chercher", poids: 12 },
            { texte: "Essayer", poids: 14 },
            { texte: "Payer chaque mois", poids: 26 }
          ]},
          { label: "Appli gratuite", etapes: [
            { texte: "Chercher", poids: 12 },
            { texte: "Télécharger", poids: 8 },
            { texte: "Publicités et données", poids: 22 }
          ]},
          { label: "Solution Claude", etapes: [
            { texte: "Décrire le besoin", poids: 8 },
            { texte: "Ajuster (moins d'une heure)", poids: 14 }
          ]}
        ],
        legende: "Ce que coûte un petit outil, en effort et en contreparties (ordre de grandeur, à titre indicatif)"
      },

      { type: "h2", section: 2, texte: "Alors, payer ou générer ?" },
      { type: "p", texte: "Pour un besoin simple et personnel, ma réponse est de plus en plus claire : payer un logiciel, ou télécharger une appli gratuite qui se finance avec la publicité et mes données, devient difficile à justifier. Une solution générée fait exactement ce que je veux, rien de plus, et je peux la modifier quand je veux." },
      {
        type: "table",
        entetes: ["Critère", "Appli payante ou gratuite", "Solution générée par Claude"],
        lignes: [
          ["Coût", "Abonnement, ou gratuit financé par la pub et les données", "Compris dans l'abonnement Claude"],
          ["Adaptation", "Fonctions imposées, souvent trop nombreuses", "Sur mesure, modifiable à tout moment"],
          ["Fiabilité", "Testée, mise à jour, avec un support", "Cas limites imprévus, à maintenir soi-même"],
          ["Dépendance", "À l'éditeur de l'application", "À Claude : connexion et compte nécessaires"]
        ]
      },
      { type: "p", texte: "Mais le logiciel payant ne disparaît pas. On paie de moins en moins pour des lignes de code, et de plus en plus pour ce qu'une heure de génération ne fournit pas : la fiabilité sur des milliers de cas, la sécurité des données, le travail à plusieurs, le support. Et la dépendance ne fait que se déplacer : une application installée depuis Claude ne fonctionne qu'en ligne, connectée à son compte." },
      { type: "p", texte: "Ma conclusion : télécharger une appli gratuite pour un petit besoin sera de moins en moins pertinent, et payer se justifiera surtout pour les outils critiques, collaboratifs ou professionnels. C'est ce que je vois en alternance chez TDI-Group : nos clients ne paient pas seulement un logiciel, mais des intégrations avec plus de 300 transporteurs, des étiquettes certifiées et une équipe support qui répond quand quelque chose bloque." },
      { type: "p", texte: "Sources : rea.tools · MacRumors et TechRepublic (novembre 2026) · centre d'aide de Claude." }
    ],
    signature: "Analyse IA & économie logicielle — veille d'Oscar Bonant"
  }
};
