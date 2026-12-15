/* =====================================================================
   apps/competences.js — APPLICATION « COMPÉTENCES » (arbre)
   =====================================================================
   Les compétences sont présentées comme un ARBRE DE COMPÉTENCES en
   éventail, façon jeu vidéo :
     - en bas au centre, la racine : le logo « ob » ;
     - trois branches s'ouvrent en demi-cercle : Données & IA à gauche,
       Développement en haut, Systèmes & réseaux à droite ;
     - chaque domaine est un nœud sur le premier anneau ; ses compétences
       sont réparties sur deux anneaux : les plus maîtrisées à l'intérieur
       (reliées au domaine), les autres à l'extérieur (reliées à la
       compétence intérieure voisine).
   Tous les points ont le même style ; les 4 crans de couleur sous chaque
   point indiquent le niveau (1 = Notions … 4 = Avancé).

   Interactions :
     - survol d'une compétence → son chemin s'allume et des pointillés
       la relient aux compétences utilisées dans les mêmes projets ;
     - clic → un panneau s'ouvre à droite, PAR-DESSUS l'arbre, avec le
       détail (ce que je maîtrise, projets, outils…) ; l'arbre garde sa
       taille et glisse un peu à gauche si la compétence serait cachée ;
     - les points se glissent à la souris et reviennent à leur place
       avec un effet ressort ;
     - clic sur un domaine (ou dans la légende) → met ses compétences
       en évidence.

   Les données viennent de PORTFOLIO.competences (data.js).
   ===================================================================== */

(function () {
  "use strict";
  const OS = window.OS;
  const DATA = window.PORTFOLIO;
  const { categories, liste } = DATA.competences;

  /* -------------------------------------------------------------------
     OUTILS
     ------------------------------------------------------------------- */
  /** Rayon d'un point de compétence (le même pour tous : c'est son style
      et ses crans qui indiquent le niveau). */
  const RAYON = 22;

  /** Ordre des branches, de gauche à droite (domaine principal au milieu). */
  const ORDRE_BRANCHES = ["data", "dev", "sys"];
  const branches = [
    ...ORDRE_BRANCHES.map((id) => categories.find((k) => k.id === id)).filter(Boolean),
    ...categories.filter((k) => !ORDRE_BRANCHES.includes(k.id))
  ];

  /**
   * Symbole d'une compétence, dans sa couleur (currentColor) :
   *   - le logo du logiciel s'il y en a un (champ « logo » dans data.js,
   *     ex. Blender pour la modélisation 3D) ;
   *   - sinon son icône trait (champ « icone »).
   */
  const symbole = (c, taille) =>
    c.logo ? OS.brandIcon(c.logo, taille) : OS.icon(c.icone, { taille, epaisseur: 2 });

  /** Jauge de niveau : 4 segments, allumés selon le niveau. */
  const jauge = (c) => {
    const segments = [1, 2, 3, 4].map((i) => `<i class="${i <= c.niveau ? "on" : ""}"></i>`).join("");
    return `<span class="level" style="--c:${c.couleur}" title="Niveau : ${DATA.niveaux[c.niveau]}">
              <span class="level__bars" aria-hidden="true">${segments}</span>
              <span class="level__label">${DATA.niveaux[c.niveau]}</span>
            </span>`;
  };

  /**
   * Compétences « voisines » : celles qui ont servi dans au moins un
   * projet commun. Renvoie [{ competence, projets: [titres] }].
   */
  function voisines(c) {
    return liste
      .filter((autre) => autre.id !== c.id)
      .map((autre) => ({
        competence: autre,
        projets: c.projets.filter((p) => autre.projets.includes(p))
      }))
      .filter((v) => v.projets.length);
  }

  OS.registerApp({
    id: "competences",
    titre: "Compétences",
    icone: "competences",
    infobulle: "Compétences — mes savoir-faire techniques",
    taille: { largeur: 1080, hauteur: 680 },

    /**
     * Construit le contenu de la fenêtre.
     * @param {HTMLElement} corps  zone de contenu de la fenêtre
     * @param {object} ctx         { parametres, fermer, setTitre }
     */
    mount(corps, ctx) {
      corps.innerHTML = `
        <div class="graph">
          <div class="graph__stage">
            <svg class="graph__links" aria-hidden="true">
              <g class="graph__rings"></g>
              <g class="graph__base"></g>
              <g class="graph__extra"></g>
            </svg>
            <div class="graph__nodes"></div>
            <header class="graph__head">
              <h1>Compétences</h1>
              <p>${liste.length} compétences · ${categories.length} domaines<span class="graph__tip"> — cliquez sur un point pour voir le détail</span></p>
            </header>
            <div class="graph__legend">
              <div class="graph__cats" role="group" aria-label="Mettre un domaine en évidence">
                ${categories.map((cat) => `<button class="graph__cat" type="button" data-cat="${cat.id}" aria-pressed="false" title="${OS.esc(cat.nom)}">${OS.esc(cat.court || cat.nom)}</button>`).join("")}
              </div>
              <div class="graph__sizes" aria-label="Les crans sous chaque point indiquent le niveau">
                <span class="gnode__crans" style="--c:var(--accent)" aria-hidden="true"><i class="on"></i><i class="on"></i><i></i><i></i></span>
                Niveau : de ${DATA.niveaux[1]} (1 cran) à ${DATA.niveaux[4]} (4 crans)
              </div>
            </div>
          </div>
          <aside class="graph__panel" aria-label="Détail de la compétence" inert>
            <div class="graph__panel-inner"></div>
          </aside>
        </div>`;

      const racine = corps.querySelector(".graph");
      const scene = racine.querySelector(".graph__stage");
      const calqueAnneaux = scene.querySelector(".graph__rings");
      const calqueBase = scene.querySelector(".graph__base");
      const calqueExtra = scene.querySelector(".graph__extra");
      const calqueNoeuds = scene.querySelector(".graph__nodes");
      const panneau = racine.querySelector(".graph__panel");
      const contenuPanneau = panneau.querySelector(".graph__panel-inner");

      /* ---------------------------------------------------------------
         1. CONSTRUCTION DU GRAPHE (nœuds + liens)
         ---------------------------------------------------------------
         Chaque nœud garde sa position « de repos » (x, y), calculée par
         disposer(), et un décalage (dx, dy) quand on le fait glisser.
         --------------------------------------------------------------- */
      const noeuds = new Map();   // id → nœud
      const liens = [];           // { de, vers, el }

      function creerNoeud(id, type, html, attributs) {
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.className = `gnode gnode--${type}`;
        bouton.dataset.id = id;
        Object.entries(attributs).forEach(([cle, valeur]) => bouton.setAttribute(cle, valeur));
        bouton.innerHTML = html;
        calqueNoeuds.append(bouton);
        const noeud = { id, type, el: bouton, x: 0, y: 0, dx: 0, dy: 0, vx: 0, vy: 0 };
        noeuds.set(id, noeud);
        return noeud;
      }

      function creerLien(de, vers) {
        const ligne = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ligne.setAttribute("class", "glink");
        calqueBase.append(ligne);
        liens.push({ de, vers, el: ligne });
      }

      // Le centre : le logo « ob »
      creerNoeud("centre", "centre", `<span class="gnode__core">${OS.logo("gnode__logo")}</span>`, {
        "aria-label": "Vue d'ensemble des compétences"
      });

      // Les domaines, puis leurs compétences.
      // Dans chaque branche, les compétences sont triées par niveau puis
      // alternées : rang pair → anneau intérieur (relié au domaine),
      // rang impair → anneau extérieur (relié à la compétence précédente).
      const ordreBranche = {};    // id du domaine → compétences dans l'ordre de l'éventail
      const parentDe = {};        // compétence extérieure → compétence intérieure qui la porte
      branches.forEach((cat) => {
        // Domaine : une pastille posée sur le point (les lignes passent dessous)
        creerNoeud(`cat-${cat.id}`, "hub",
          `<span class="gnode__pill"><i></i>${OS.esc(cat.court || cat.nom)}</span>`,
          { "aria-label": `Mettre en évidence le domaine ${cat.nom}`, "data-cat": cat.id });
        creerLien("centre", `cat-${cat.id}`);

        const tries = liste.filter((c) => c.categorie === cat.id).sort((a, b) => b.niveau - a.niveau);
        ordreBranche[cat.id] = tries;
        tries.forEach((c, i) => {
          const crans = [1, 2, 3, 4].map((k) => `<i class="${k <= c.niveau ? "on" : ""}"></i>`).join("");
          const n = creerNoeud(c.id, "skill",
            `<span class="gnode__dot">${symbole(c, 20)}</span>
             <span class="gnode__crans" aria-hidden="true">${crans}</span>
             <span class="gnode__label"><strong>${OS.esc(c.nom)}</strong></span>`,
            { "aria-label": `${c.nom} — niveau ${DATA.niveaux[c.niveau]}. Afficher le détail`,
              "data-niv": c.niveau, style: `--c:${c.couleur};--r:${RAYON}px` });
          n.competence = c;
          n.exterieur = i % 2 === 1;
          if (n.exterieur) {
            parentDe[c.id] = tries[i - 1].id;
            creerLien(tries[i - 1].id, c.id);
          } else {
            creerLien(`cat-${cat.id}`, c.id);
          }
        });
      });

      /* ---------------------------------------------------------------
         2. DISPOSITION EN ÉVENTAIL (recalculée quand la fenêtre change)
         ---------------------------------------------------------------
         La racine est en bas au centre. Trois anneaux en demi-cercle :
           r1 → les domaines, r2 → compétences intérieures,
           r3 → compétences extérieures.
         Chaque branche occupe un secteur proportionnel à son nombre de
         compétences, avec un petit espace entre deux branches.
         --------------------------------------------------------------- */
      let compact = false;

      function disposer() {
        const l = scene.clientWidth;
        const h = scene.clientHeight;
        if (!l || !h) return;
        compact = l < 620;
        racine.classList.toggle("graph--compact", compact);
        // Éventail serré (panneau ouvert, petite fenêtre) : les noms se
        // chevaucheraient, seul celui du point survolé ou ouvert s'affiche
        racine.classList.toggle("graph--serre", l < 860);
        // Fenêtre basse ou étroite : l'astuce du sous-titre laisse la place
        // aux points du haut
        racine.classList.toggle("graph--bas", h < 620 || l < 1200);

        const cx = l / 2;
        const cy = h - (compact ? 76 : 88);                // au-dessus de la légende
        // Rayons horizontal (Rx) et vertical (Ry) : un demi-cercle sur une
        // fenêtre large ; sur téléphone (étroit et haut), l'éventail s'étire
        // en hauteur pour occuper la place
        const largeur = Math.max(110, l / 2 - (compact ? 34 : 80));
        const hauteur = Math.max(110, cy - (compact ? 74 : 84));
        const Rx = compact ? largeur : Math.min(largeur, hauteur);
        const Ry = compact ? Math.min(hauteur, largeur * 2.3) : Rx;
        const anneaux = [0.36, 0.67, 0.95];
        const [k1, k2, k3] = anneaux;

        // Anneaux décoratifs
        calqueAnneaux.innerHTML = anneaux.map((k) => {
          const rx = (Rx * k).toFixed(1), ry = (Ry * k).toFixed(1);
          return `<path d="M${(cx - Rx * k).toFixed(1)} ${cy.toFixed(1)}A${rx} ${ry} 0 0 1 ${(cx + Rx * k).toFixed(1)} ${cy.toFixed(1)}"/>`;
        }).join("");

        const ECART = 1;     // espace entre deux branches, en « places » de compétence
        const MARGE = 0.14;  // les branches ne descendent pas jusqu'à l'horizontale
        const total = liste.length + ECART * (branches.length - 1);
        const pas = (Math.PI - 2 * MARGE) / total;
        let angle = Math.PI - MARGE;                       // on part de la gauche

        noeuds.get("centre").x = cx;
        noeuds.get("centre").y = cy;

        branches.forEach((cat) => {
          const membres = ordreBranche[cat.id];
          const angles = membres.map((c, i) => angle - pas / 2 - i * pas);
          membres.forEach((c, i) => {
            const n = noeuds.get(c.id);
            const k = n.exterieur ? k3 : k2;
            placer(n, cx, cy, Rx * k, Ry * k, angles[i]);
          });
          const moyen = angles.reduce((s, a) => s + a, 0) / angles.length;
          placer(noeuds.get(`cat-${cat.id}`), cx, cy, Rx * k1, Ry * k1, moyen);
          angle -= pas * (membres.length + ECART);
        });

        dessiner();
        recadrer();
      }

      /**
       * Le panneau de détail passe PAR-DESSUS l'arbre, qui garde sa taille.
       * Si la compétence ouverte (avec son nom) tomberait sous le panneau,
       * l'arbre glisse vers la gauche juste assez pour qu'elle reste visible.
       */
      let decalage = 0;
      function recadrer() {
        decalage = 0;
        const n = selection && noeuds.get(selection);
        const couvre = panneau.offsetWidth;
        const visible = scene.clientWidth - couvre;
        // Fenêtre étroite : le panneau couvre tout, inutile de décaler
        if (n && visible > 160) {
          const droite = n.x + n.dx + 80;      // le point et la moitié de son nom
          if (droite > visible - 16) decalage = visible - 16 - droite;
        }
        racine.style.setProperty("--decalage", `${decalage.toFixed(1)}px`);
      }

      /** Place un nœud sur un anneau (angle en radians, 0 = à droite). */
      function placer(n, cx, cy, rx, ry, a) {
        n.x = cx + rx * Math.cos(a);
        n.y = cy - ry * Math.sin(a);
        n.el.dataset.side = "bottom";      // nom sous le point, sous les crans
      }

      /** Applique les positions aux nœuds (transform) et aux lignes.
          « rapide » (pendant un glisser) : pointillés en ligne droite, sans
          calcul de détour, recalculés une fois le point immobile. */
      function dessiner(rapide = false) {
        noeuds.forEach((n) => {
          n.el.style.transform = `translate(${(n.x + n.dx).toFixed(1)}px, ${(n.y + n.dy).toFixed(1)}px)`;
        });
        liens.forEach(({ de, vers, el }) => {
          const a = noeuds.get(de);
          const b = noeuds.get(vers);
          el.setAttribute("x1", (a.x + a.dx).toFixed(1));
          el.setAttribute("y1", (a.y + a.dy).toFixed(1));
          el.setAttribute("x2", (b.x + b.dx).toFixed(1));
          el.setAttribute("y2", (b.y + b.dy).toFixed(1));
        });
        dessinerExtras(rapide);
      }

      /* ---------------------------------------------------------------
         3. MISE EN ÉVIDENCE (survol / sélection / domaine)
         ---------------------------------------------------------------
         - « focus » : la compétence survolée ou sélectionnée ;
         - ses compétences voisines restent bien visibles, reliées par
           des pointillés de sa couleur (chemins directs qui contournent
           ce qui n'est pas concerné) ;
         - les autres points s'estompent.
         --------------------------------------------------------------- */
      let selection = null;       // id de la compétence ouverte dans le panneau
      let survol = null;          // id de la compétence survolée
      let domaine = null;         // id du domaine mis en évidence
      let extras = [];            // pointillés affichés : { de, vers, el }

      function mettreEnEvidence() {
        const focus = survol || selection;
        const c = focus ? OS.findSkill(focus) : null;
        const proches = c ? voisines(c).map((v) => v.competence.id) : [];

        racine.classList.toggle("has-focus", Boolean(c) || Boolean(domaine));
        noeuds.forEach((n) => {
          const dansDomaine = domaine && (n.competence?.categorie === domaine || n.id === `cat-${domaine}`);
          const actif = c && (n.id === c.id || n.id === `cat-${c.categorie}` || n.id === "centre" || n.id === parentDe[c.id]);
          n.el.classList.toggle("is-focus", Boolean(actif) || Boolean(!c && dansDomaine));
          n.el.classList.toggle("is-near", proches.includes(n.id));
          n.el.classList.toggle("is-selected", n.id === selection);
        });
        // Lignes du chemin centre → domaine → compétence
        liens.forEach(({ de, vers, el }) => {
          // Chemin racine → domaine → (compétence intérieure) → compétence
          const surChemin = c && (vers === c.id || vers === parentDe[c.id] || (de === "centre" && vers === `cat-${c.categorie}`));
          const dansDomaine = !c && domaine && (vers === `cat-${domaine}` || noeuds.get(vers).competence?.categorie === domaine);
          el.classList.toggle("is-on", Boolean(surChemin || dansDomaine));
          el.style.setProperty("--c", surChemin ? c.couleur : "");
        });
        // Pointillés vers les voisines
        calqueExtra.innerHTML = "";
        extras = proches.map((id) => {
          const chemin = document.createElementNS("http://www.w3.org/2000/svg", "path");
          chemin.setAttribute("class", "glink glink--extra");
          chemin.style.setProperty("--c", c.couleur);
          calqueExtra.append(chemin);
          return { de: c.id, vers: id, el: chemin };
        });
        dessinerExtras();
      }

      /* Pointillés vers les compétences voisines : le chemin le plus direct
         possible, qui part du BORD du cercle (du côté où il va) et contourne
         les points, étiquettes et lignes qui ne sont pas concernés.
         Pour chaque pointillé, on essaie une ligne droite puis des courbes
         de plus en plus bombées (d'un côté ou de l'autre), et on garde celle
         qui touche le moins d'obstacles, ne croise ni les autres pointillés
         ni le chemin éclairé, croise le moins de lignes grises et s'écarte
         le moins de la ligne droite. */
      const ECHANTILLONS = 24;

      /** Obstacles à éviter : disques des points, étiquettes, pastilles. */
      function obstacles(de, vers) {
        const liste = [];
        const k = compact ? 0.72 : 1;
        const rr = RAYON * k;
        const nomsVisibles = !racine.classList.contains("graph--serre");
        noeuds.forEach((n) => {
          const x = n.x + n.dx, y = n.y + n.dy;
          const bout = n.id === de || n.id === vers;
          if (n.type === "skill") {
            if (!bout) liste.push({ cercle: true, x, y, r: rr + 9 });
            // Crans + nom, sous le point
            const etiquette = n.el.querySelector(".gnode__label");
            const l = nomsVisibles ? etiquette.offsetWidth : 34;
            const h = nomsVisibles ? etiquette.offsetHeight + 9 : 5;
            liste.push({ x1: x - l / 2 - 5, y1: y + rr + 2, x2: x + l / 2 + 5, y2: y + rr + 6 + h + 4 });
          } else if (n.type === "hub") {
            const pastille = n.el.querySelector(".gnode__pill");
            const l = pastille.offsetWidth / 2 + 6, h = pastille.offsetHeight / 2 + 6;
            liste.push({ x1: x - l, y1: y - h, x2: x + l, y2: y + h });
          } else {
            liste.push({ cercle: true, x, y, r: 42 });
          }
        });
        return liste;
      }

      const dedans = (o, px, py) => o.cercle
        ? (px - o.x) ** 2 + (py - o.y) ** 2 < o.r ** 2
        : px > o.x1 && px < o.x2 && py > o.y1 && py < o.y2;

      /** Les segments [p1,p2] et [p3,p4] se croisent-ils ? */
      function seCroisent(p1, p2, p3, p4) {
        const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0;
      }

      /** Point de la courbe quadratique A → (contrôle C) → B, à t ∈ [0, 1]. */
      const point = (A, C, B, t) => [
        (1 - t) ** 2 * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0],
        (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1]
      ];

      function dessinerExtras(rapide = false) {
        if (!extras.length) return;
        const l = scene.clientWidth, h = scene.clientHeight;
        const rr = RAYON * (compact ? 0.72 : 1);
        const visibleX = selection ? l - panneau.offsetWidth : l;
        if (rapide) {
          extras.forEach(({ de, vers, el }) => {
            const a = noeuds.get(de), b = noeuds.get(vers);
            const A = [a.x + a.dx, a.y + a.dy], B = [b.x + b.dx, b.y + b.dy];
            const d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
            const ux = (B[0] - A[0]) / d * (rr + 4), uy = (B[1] - A[1]) / d * (rr + 4);
            el.setAttribute("d", `M${(A[0] + ux).toFixed(1)} ${(A[1] + uy).toFixed(1)}L${(B[0] - ux).toFixed(1)} ${(B[1] - uy).toFixed(1)}`);
          });
          return;
        }
        // Lignes de l'arbre qui ne sont pas sur le chemin éclairé
        const lignes = liens
          .filter(({ el }) => !el.classList.contains("is-on"))
          .map(({ de, vers }) => {
            const a = noeuds.get(de), b = noeuds.get(vers);
            return [[a.x + a.dx, a.y + a.dy], [b.x + b.dx, b.y + b.dy], de, vers];
          });

        // Lignes éclairées (chemin racine → compétence) : à ne pas croiser non plus
        const eclairees = liens
          .filter(({ el }) => el.classList.contains("is-on"))
          .map(({ de, vers }) => {
            const a = noeuds.get(de), b = noeuds.get(vers);
            return [[a.x + a.dx, a.y + a.dy], [b.x + b.dx, b.y + b.dy], de, vers];
          });

        /* Préparation de chaque pointillé : ses extrémités, ses obstacles
           et ses courbes candidates (droite, puis de plus en plus bombées).
           Chaque candidate est échantillonnée du bord d'un cercle au bord
           de l'autre. */
        const FACTEURS = [0, 0.05, -0.05, 0.1, -0.1, 0.15, -0.15, 0.2, -0.2, 0.26, -0.26, 0.33, -0.33, 0.4, -0.4];
        const bord = (P, cible) => {
          const dx = cible[0] - P[0], dy = cible[1] - P[1];
          const d = Math.hypot(dx, dy) || 1;
          return [P[0] + (dx / d) * (rr + 4), P[1] + (dy / d) * (rr + 4)];
        };
        const traces = extras.map(({ de, vers }) => {
          const a = noeuds.get(de), b = noeuds.get(vers);
          const A = [a.x + a.dx, a.y + a.dy], B = [b.x + b.dx, b.y + b.dy];
          const long = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
          const px = -(B[1] - A[1]) / long, py = (B[0] - A[0]) / long;   // perpendiculaire
          const obs = obstacles(de, vers);
          const exclues = ([, , d, v]) => d !== de && v !== de && d !== vers && v !== vers;
          const grises = lignes.filter(exclues);
          const chemin = eclairees.filter(exclues);

          const candidates = FACTEURS.map((f) => {
            const C = [(A[0] + B[0]) / 2 + px * f * long, (A[1] + B[1]) / 2 + py * f * long];
            const D = bord(A, C), F = bord(B, C);
            const points = [D];
            for (let i = 1; i <= ECHANTILLONS; i++) points.push(point(D, C, F, i / ECHANTILLONS));
            // Coût fixe : courbure (qui grandit vite : les grands arcs sont
            // rares), obstacles touchés, sortie de la scène, lignes croisées
            let fixe = f * f * 700;
            const touches = new Set();
            for (let i = 1; i < points.length; i++) {
              const P = points[i], Q = points[i - 1];
              obs.forEach((o, k) => { if (dedans(o, P[0], P[1])) touches.add(k); });
              // Hors de la partie visible (bords, ou sous le panneau ouvert)
              const xs = P[0] + decalage;
              if (xs < 4 || P[1] < 4 || xs > visibleX - 4 || P[1] > h - 4) fixe += 100;
              fixe += grises.filter(([u, v]) => seCroisent(Q, P, u, v)).length * 7;
              fixe += chemin.filter(([u, v]) => seCroisent(Q, P, u, v)).length * 90;
            }
            fixe += touches.size * 70;
            return { C, D, F, points, fixe };
          });
          return { candidates, choix: null };
        });

        /** Nombre de croisements entre deux polylignes. */
        const croisements = (p, q) => {
          let n = 0;
          for (let i = 1; i < p.length; i++) {
            for (let j = 1; j < q.length; j++) if (seCroisent(p[i - 1], p[i], q[j - 1], q[j])) n++;
          }
          return n;
        };

        /* Choix des courbes : d'abord chacune pour elle-même, puis on
           reprend chaque pointillé en tenant compte des autres, jusqu'à ce
           que plus rien ne change. Un croisement entre pointillés coûte
           plus cher que n'importe quelle courbure : comme ils partent tous
           du même point, des lignes droites ne se croisent jamais, il
           existe donc toujours une solution sans croisement. */
        traces.forEach((t) => { t.choix = t.candidates.reduce((m, c) => (c.fixe < m.fixe ? c : m)); });
        for (let passe = 0; passe < 6; passe++) {
          let change = false;
          traces.forEach((t) => {
            const autres = traces.filter((u) => u !== t).map((u) => u.choix.points);
            let meilleur = null, coutMin = Infinity;
            t.candidates.forEach((c) => {
              const cout = c.fixe + autres.reduce((s, pts) => s + croisements(c.points, pts) * 200, 0);
              if (cout < coutMin) { coutMin = cout; meilleur = c; }
            });
            if (meilleur !== t.choix) { t.choix = meilleur; change = true; }
          });
          if (!change) break;
        }

        extras.forEach(({ el }, i) => {
          const { C, D, F } = traces[i].choix;
          el.setAttribute("d", `M${D[0].toFixed(1)} ${D[1].toFixed(1)}Q${C[0].toFixed(1)} ${C[1].toFixed(1)} ${F[0].toFixed(1)} ${F[1].toFixed(1)}`);
        });
      }

      function choisirDomaine(id) {
        domaine = domaine === id ? null : id;
        OS.$$(".graph__cat", racine).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === domaine)));
        mettreEnEvidence();
      }

      /* ---------------------------------------------------------------
         4. PANNEAU DE DÉTAIL
         --------------------------------------------------------------- */
      function rendreDetail(c) {
        const categorie = categories.find((k) => k.id === c.categorie)?.nom || "";
        const projets = c.projets.map(OS.findProject).filter(Boolean);

        // Cartes « projets » : un clic ouvre le document dans Réalisations
        const cartesProjets = projets.map((p) => `
          <button class="proj-link" type="button" data-projet="${p.id}">
            <span class="proj-link__icon">${OS.docIcon(30, p.couleur)}</span>
            <span class="proj-link__text">
              <strong>${OS.esc(p.titre)}</strong>
              <span>${OS.esc(p.contexte)} · ${OS.esc(p.technos.slice(0, 3).join(", "))}</span>
            </span>
            <span class="proj-link__go">Ouvrir ${OS.icon("chevronRight", { taille: 14 })}</span>
          </button>`).join("");

        // Expériences / formations liées (non cliquables)
        const cartesContextes = (c.contextes || []).map((texte) => `
          <div class="proj-link proj-link--static">
            <span class="proj-link__icon" style="color:#a3e635">${OS.icon("briefcase", { taille: 18 })}</span>
            <span class="proj-link__text"><strong>${OS.esc(texte)}</strong><span>Mise en pratique sur le terrain</span></span>
          </div>`).join("");

        // Lien spécial vers l'application Veille
        const carteVeille = c.veille ? `
          <button class="proj-link" type="button" data-veille>
            <span class="proj-link__icon proj-link__icon--app">${OS.appIcon("veille")}</span>
            <span class="proj-link__text"><strong>Ma veille technologique : « ${OS.esc(DATA.veille.titreCourt)} »</strong><span>Mettre le PC en veille pour la lire dans le terminal</span></span>
            <span class="proj-link__go">Lire ${OS.icon("chevronRight", { taille: 14 })}</span>
          </button>` : "";

        const rienAMontrer = !cartesProjets && !cartesContextes && !carteVeille;
        const proches = voisines(c);

        contenuPanneau.innerHTML = `
          <header class="gpanel__head" style="--c:${c.couleur}">
            <span class="gpanel__icon">${symbole(c, 26)}</span>
            <span class="gpanel__titles">
              <span class="gpanel__cat">${OS.esc(categorie)}</span>
              <h2 class="gpanel__name" tabindex="-1">${OS.esc(c.nom)}</h2>
            </span>
            <button class="gpanel__close" type="button" aria-label="Fermer le détail">${OS.icon("x", { taille: 16 })}</button>
          </header>
          <div class="gpanel__level">${jauge(c)}</div>
          <p class="gpanel__resume">${OS.esc(c.resume)}</p>

          <h3 class="gpanel__h3">Ce que je maîtrise</h3>
          <div class="gpanel__box">
            ${c.maitrise.map((m) => `
              <div class="mastery">
                <span class="mastery__check" style="--c:${c.couleur}">${OS.icon("check", { taille: 12, epaisseur: 3 })}</span>
                <span>${OS.esc(m)}</span>
              </div>`).join("")}
          </div>

          <h3 class="gpanel__h3">Mise en œuvre</h3>
          <div class="proj-links">
            ${cartesProjets}${carteVeille}${cartesContextes}
            ${rienAMontrer ? `<p class="gpanel__empty">Compétence travaillée au quotidien et en formation.</p>` : ""}
          </div>

          <h3 class="gpanel__h3">Outils & technologies</h3>
          <div class="chips">${c.outils.map((o) => `<span class="chip">${OS.esc(o)}</span>`).join("")}</div>

          ${proches.length ? `
            <h3 class="gpanel__h3">Compétences liées <small>(mêmes projets)</small></h3>
            <div class="chips">${proches.map((v) => `
              <button class="chip chip--skill" type="button" data-skill="${v.competence.id}" style="--c:${v.competence.couleur}">
                <i></i>${OS.esc(v.competence.nom)}
              </button>`).join("")}</div>` : ""}`;
        contenuPanneau.scrollTop = 0;
      }

      function ouvrirDetail(id, { focusPanneau = false } = {}) {
        const c = OS.findSkill(id);
        if (!c) return;
        selection = id;
        survol = null;
        rendreDetail(c);
        racine.classList.add("has-detail");
        panneau.inert = false;
        ctx.setTitre(`${c.nom} — Compétences`);
        recadrer();
        mettreEnEvidence();
        if (!OS.reduceMotion) {
          contenuPanneau.animate([{ opacity: 0, transform: "translateX(14px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2, .8, .2, 1)" });
        }
        if (focusPanneau) contenuPanneau.querySelector(".gpanel__name").focus({ preventScroll: true });
      }

      function fermerDetail() {
        if (!selection) return;
        const ancien = selection;
        selection = null;
        racine.classList.remove("has-detail");
        panneau.inert = true;
        ctx.setTitre("Compétences");
        recadrer();
        mettreEnEvidence();
        // On rend le focus au point de la compétence qu'on vient de fermer
        if (panneau.contains(document.activeElement)) noeuds.get(ancien)?.el.focus({ preventScroll: true });
      }

      /* ---------------------------------------------------------------
         5. GLISSER LES POINTS (avec retour « ressort »)
         ---------------------------------------------------------------
         On ne déplace qu'après 4 px de mouvement : en dessous, c'est un
         simple clic. Au relâchement, le point revient à sa place grâce à
         une petite simulation de ressort amorti :
           accélération = -raideur × écart - amortissement × vitesse
         La boucle d'animation s'arrête dès que tout est immobile.
         --------------------------------------------------------------- */
      let boucle = 0;
      let glisseRecent = false;

      function ressort() {
        let enMouvement = false;
        noeuds.forEach((n) => {
          if (n.tenu || (!n.dx && !n.dy && !n.vx && !n.vy)) return;
          n.vx = (n.vx - n.dx * 0.12) * 0.78;
          n.vy = (n.vy - n.dy * 0.12) * 0.78;
          n.dx += n.vx;
          n.dy += n.vy;
          if (Math.abs(n.dx) + Math.abs(n.dy) + Math.abs(n.vx) + Math.abs(n.vy) < 0.08) {
            n.dx = n.dy = n.vx = n.vy = 0;
          } else {
            enMouvement = true;
          }
        });
        dessiner(enMouvement);
        boucle = enMouvement ? requestAnimationFrame(ressort) : 0;
      }

      calqueNoeuds.addEventListener("pointerdown", (e) => {
        const bouton = e.target.closest(".gnode--skill, .gnode--hub");
        if (!bouton || e.button !== 0) return;
        const n = noeuds.get(bouton.dataset.id);
        const depart = { x: e.clientX, y: e.clientY, dx: n.dx, dy: n.dy };
        let glisse = false;
        // On « capture » le pointeur dès l'appui : le point est petit, et un
        // geste rapide en sortirait avant même que le glisser commence
        bouton.setPointerCapture(e.pointerId);

        const bouger = (ev) => {
          const mx = ev.clientX - depart.x;
          const my = ev.clientY - depart.y;
          if (!glisse) {
            if (Math.hypot(mx, my) < 4) return;
            glisse = true;
            n.tenu = true;
            bouton.classList.add("is-dragging");
          }
          n.dx = depart.dx + mx;
          n.dy = depart.dy + my;
          dessiner(true);
        };
        const lacher = () => {
          bouton.removeEventListener("pointermove", bouger);
          bouton.removeEventListener("pointerup", lacher);
          bouton.removeEventListener("pointercancel", lacher);
          if (!glisse) return;
          n.tenu = false;
          bouton.classList.remove("is-dragging");
          glisseRecent = true;   // le « click » qui suit ne doit pas ouvrir le détail
          setTimeout(() => { glisseRecent = false; }, 60);
          if (OS.reduceMotion) { n.dx = n.dy = 0; dessiner(); }
          else if (!boucle) boucle = requestAnimationFrame(ressort);
        };
        bouton.addEventListener("pointermove", bouger);
        bouton.addEventListener("pointerup", lacher);
        bouton.addEventListener("pointercancel", lacher);
      });

      /* ---------------------------------------------------------------
         6. ÉVÉNEMENTS (délégation : un seul écouteur par zone)
         --------------------------------------------------------------- */
      calqueNoeuds.addEventListener("click", (e) => {
        const bouton = e.target.closest(".gnode");
        if (!bouton || glisseRecent) return;
        const n = noeuds.get(bouton.dataset.id);
        if (n.type === "skill") {
          if (selection === n.id) fermerDetail();
          else ouvrirDetail(n.id, { focusPanneau: e.detail === 0 });   // detail 0 = clavier
        } else if (n.type === "hub") {
          choisirDomaine(bouton.dataset.cat);
        } else {
          // Le centre : retour à la vue d'ensemble
          domaine = null;
          OS.$$(".graph__cat", racine).forEach((b) => b.setAttribute("aria-pressed", "false"));
          fermerDetail();
          mettreEnEvidence();
        }
      });

      // Survol : aperçu des liens (souris uniquement)
      calqueNoeuds.addEventListener("pointerover", (e) => {
        if (e.pointerType !== "mouse") return;
        const bouton = e.target.closest(".gnode--skill");
        const id = bouton ? bouton.dataset.id : null;
        if (id === survol) return;
        survol = id;
        mettreEnEvidence();
      });
      calqueNoeuds.addEventListener("pointerleave", () => {
        if (!survol) return;
        survol = null;
        mettreEnEvidence();
      });

      racine.querySelector(".graph__cats").addEventListener("click", (e) => {
        const bouton = e.target.closest("[data-cat]");
        if (bouton) choisirDomaine(bouton.dataset.cat);
      });

      panneau.addEventListener("click", (e) => {
        const cible = e.target.closest(".gpanel__close, [data-projet], [data-veille], [data-skill]");
        if (!cible) return;
        if (cible.classList.contains("gpanel__close")) fermerDetail();
        else if (cible.dataset.projet) OS.wm.open("realisations", { projet: cible.dataset.projet }, cible.getBoundingClientRect());
        else if (cible.dataset.skill) ouvrirDetail(cible.dataset.skill);
        else if ("veille" in cible.dataset) OS.wm.open("veille");
      });

      racine.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && selection) {
          e.stopPropagation();
          fermerDetail();
        }
      });

      /* ---------------------------------------------------------------
         7. TAILLE DE LA FENÊTRE
         ---------------------------------------------------------------
         ResizeObserver prévient quand la zone du graphe change de taille
         (fenêtre redimensionnée, agrandie, panneau qui s'ouvre…). On
         regroupe les appels dans requestAnimationFrame : au plus un
         calcul par image.
         --------------------------------------------------------------- */
      let demande = 0;
      const observateur = new ResizeObserver(() => {
        if (demande) return;
        demande = requestAnimationFrame(() => { demande = 0; disposer(); });
      });
      observateur.observe(scene);

      /* ---------------------------------------------------------------
         8. APPARITION : les points jaillissent de la racine
         --------------------------------------------------------------- */
      disposer();
      if (!OS.reduceMotion) {
        const centre = noeuds.get("centre");
        let k = 0;
        noeuds.forEach((n) => {
          if (n.type === "centre") return;
          n.el.animate(
            [
              { transform: `translate(${centre.x}px, ${centre.y}px) scale(.2)`, opacity: 0 },
              { transform: `translate(${n.x}px, ${n.y}px)`, opacity: 1 }
            ],
            { duration: 700, delay: 120 + (n.type === "hub" ? 0 : 140 + k++ * 35), easing: "cubic-bezier(.2, .9, .25, 1.1)", fill: "backwards" }
          );
        });
        calqueBase.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 450, fill: "backwards" });
      }

      // Une compétence peut être demandée à l'ouverture (ex. depuis un autre module)
      if (ctx.parametres.competence) ouvrirDetail(ctx.parametres.competence);

      // Méthodes appelées par le gestionnaire de fenêtres
      return {
        onParams(p) { if (p && p.competence) ouvrirDetail(p.competence); },
        onClose() {
          observateur.disconnect();
          cancelAnimationFrame(boucle);
          cancelAnimationFrame(demande);
        }
      };
    }
  });
})();
