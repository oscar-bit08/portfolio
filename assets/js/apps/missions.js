/* =====================================================================
   apps/missions.js — APPLICATION « MISE À JOUR » (missions en alternance)
   =====================================================================
   Mes missions chez TDI-Group présentées comme une MISE À JOUR WINDOWS,
   en plein écran sur fond noir :
     1. écran de démarrage : le cercle de points de Windows et le message
        « Démarrage de la mise à jour » ;
     2. transition « Chargement de l'expérience en alternance » : une
        sphère dégradée tourne, entourée de trois anneaux qui basculent
        en 3D puis se réalignent ; à la fin, la sphère grandit et
        s'efface, comme si on plongeait dedans ;
     3. puis les missions défilent, chacune avec un texte et une image.
        À gauche, un tube se remplit d'EAU au fil du défilement : son
        niveau est l'avancement de la « mise à jour » (0 → 100 %). Chaque
        mission (« paquet ») passe de En attente à Installé quand l'eau
        l'atteint ; la dernière (PRISM) reste Planifiée ;
     4. à 100 %, le bouton « Redémarrer » ramène au bureau.
   Échap ou le bouton « Quitter » referment l'écran à tout moment.

   Le niveau de l'eau rejoint sa cible en douceur (interpolation à
   chaque image) ; la vitesse de montée agite la surface, puis elle se
   calme. La boucle d'animation s'arrête dès que l'eau est immobile.

   C'est une application « action » (comme la Veille) : pas de fenêtre.
   Elle n'a pas d'icône : une notification la propose après la visite de
   deux modules, et une cloche en bas à droite la garde accessible
   (section 3).
   Les données viennent de PORTFOLIO.missions (data.js).
   ===================================================================== */

(function () {
  "use strict";
  const OS = window.OS;
  const M = window.PORTFOLIO.missions;

  let actif = false;       // l'écran de mise à jour est-il affiché ?
  let nettoyer = null;     // fonction qui débranche tout à la fermeture

  /* -------------------------------------------------------------------
     1. PETITS MORCEAUX DE HTML
     ------------------------------------------------------------------- */

  /** Cercle de points de Windows (5 points qui tournent avec un décalage). */
  const spinner = (classe = "") =>
    `<span class="maj-spinner ${classe}" aria-hidden="true">${"<i></i>".repeat(5)}</span>`;

  /* Vague : une sinusoïde répétée sur 200 unités de large. L'élément fait
     200 % de la largeur du tube et glisse de -50 % en boucle : les deux
     moitiés étant identiques, la boucle est invisible. */
  function trajetVague(amplitude) {
    let d = "M0 10";
    for (let x = 0; x < 200; x += 25) {
      const sens = (x / 25) % 2 === 0 ? -1 : 1;
      d += ` Q${x + 12.5} ${10 + sens * amplitude} ${x + 25} 10`;
    }
    return `${d} V40 H0 Z`;
  }

  const LIBELLES = { attente: "En attente", cours: "Installation…", ok: "Installé", planifie: "Planifiée" };

  /** Schéma de PRISM : le support passe par le prisme pour atteindre la base. */
  const SVG_PRISME = `
    <svg class="maj-prisme" viewBox="0 0 380 200" role="img" aria-label="Le support passe par PRISM, qui ne laisse passer que les actions nécessaires vers la base de données">
      <defs>
        <linearGradient id="maj-prisme-verre" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/>
        </linearGradient>
      </defs>
      <!-- Faisceau d'entrée (les demandes du support) -->
      <path d="M78 100 L160 100" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
      <!-- Faisceaux de sortie : seules quelques actions passent -->
      <path d="M196 96 L270 70" stroke="#4cc2ff" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M197 104 L270 100" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M196 112 L270 130" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Le prisme -->
      <path d="M180 54 L224 138 H136 Z" fill="url(#maj-prisme-verre)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- Support (à gauche) -->
      <g transform="translate(14 74)">
        <rect width="64" height="52" rx="10" fill="#111" stroke="#fff" stroke-opacity=".3"/>
        <circle cx="32" cy="20" r="7" fill="#fff" opacity=".85"/>
        <path d="M18 42c2-7 7-10 14-10s12 3 14 10" fill="#fff" opacity=".85"/>
      </g>
      <!-- Base de données (à droite) -->
      <g transform="translate(276 64)" fill="#111" stroke="#fff" stroke-opacity=".5" stroke-width="1.5">
        <path d="M0 10v52c0 5.5 15.7 10 35 10s35-4.5 35-10V10"/>
        <ellipse cx="35" cy="10" rx="35" ry="10"/>
        <path d="M0 36c0 5.5 15.7 10 35 10s35-4.5 35-10" fill="none"/>
      </g>
      <text x="46" y="148" text-anchor="middle">Support</text>
      <text x="180" y="162" text-anchor="middle" class="maj-prisme__nom">PRISM</text>
      <text x="311" y="160" text-anchor="middle">Base de données</text>
    </svg>`;

  /** Construit le visuel qui accompagne une étape. */
  function visuel(v) {
    if (!v) return "";
    switch (v.type) {
      case "image":
        return `
          <figure class="maj-photo ${v.logo ? "maj-photo--logo" : ""}">
            <img src="${OS.esc(v.src)}" alt="${OS.esc(v.alt)}" loading="lazy" decoding="async">
          </figure>`;

      case "tickets":
        return `
          <figure class="maj-tickets">
            ${v.items.map((t, i) => `
              <div class="maj-ticket" style="--t:${i}">
                <span class="maj-ticket__num">#${4821 + i}</span>
                <strong>${OS.esc(t.sujet)}</strong>
                <span class="maj-ticket__statut" data-statut="${OS.esc(t.statut)}">${OS.esc(t.statut)}</span>
              </div>`).join("")}
            <figcaption>Exemples de demandes</figcaption>
          </figure>`;

      case "logs":
        return `
          <figure class="maj-logs">
            <div class="maj-logs__barre"><i></i><i></i><i></i><span>logs</span></div>
            <div class="maj-logs__corps">${v.lignes.map(([h, niveau, appli, msg]) => `
              <span class="maj-logs__h">${OS.esc(h)}</span>
              <span class="maj-logs__n" data-niveau="${OS.esc(niveau)}">${OS.esc(niveau)}</span>
              <span class="maj-logs__a">${OS.esc(appli)}</span>
              <span>${OS.esc(msg)}</span>`).join("")}</div>
            <figcaption>Extrait d'exemple</figcaption>
          </figure>`;

      case "equipes":
        return `
          <figure class="maj-equipes">
            <span class="maj-equipes__moi">Moi · N1</span>
            <ul>${v.items.map((q) => `<li><strong>${OS.esc(q.nom)}</strong><span>${OS.esc(q.detail)}</span></li>`).join("")}</ul>
          </figure>`;

      case "prisme":
        return `<figure class="maj-schema">${SVG_PRISME}</figure>`;

      default:
        return "";
    }
  }

  /** Une étape : visuel + texte (le côté du visuel alterne). */
  function etapeHTML(e, i, total) {
    return `
      <section class="maj-etape ${i % 2 ? "maj-etape--inverse" : ""}" data-etat="attente" ${e.aVenir ? 'data-avenir="1"' : ""}>
        <div class="maj-etape__visuel">${visuel(e.visuel)}</div>
        <div class="maj-etape__texte">
          <p class="maj-etape__meta">
            <span class="maj-etape__paquet">${OS.esc(e.paquet)}</span>
            <span>${i + 1}/${total}</span>
            <span class="maj-etape__statut"><i aria-hidden="true"></i><span>${LIBELLES.attente}</span></span>
          </p>
          <h2 class="maj-etape__titre">${OS.esc(e.titre)}</h2>
          <p class="maj-etape__para">${e.texte}</p>
          ${e.points ? `<ul class="maj-points">${e.points.map((p) => `
            <li><strong>${OS.esc(p.titre)}</strong> ${OS.esc(p.texte)}</li>`).join("")}</ul>` : ""}
          ${e.outils ? `<p class="maj-outils">${e.outils.map((o) => `<span>${OS.esc(o)}</span>`).join("")}</p>` : ""}
        </div>
      </section>`;
  }

  /* -------------------------------------------------------------------
     2. OUVERTURE
     ------------------------------------------------------------------- */
  async function ouvrir() {
    if (actif) return;
    actif = true;
    const focusAvant = document.activeElement;
    const total = M.etapes.length;
    const planifiees = M.etapes.filter((e) => e.aVenir).length;

    const ecran = document.createElement("div");
    ecran.className = "maj-ecran";
    ecran.setAttribute("role", "dialog");
    ecran.setAttribute("aria-modal", "true");
    ecran.setAttribute("aria-label", `Mise à jour : ${M.titre}`);
    ecran.innerHTML = `
      <!-- Phase 1 : démarrage -->
      <div class="maj-demarrage">
        ${spinner()}
        <p class="maj-demarrage__texte">${OS.esc(M.demarrage)}</p>
        <p class="maj-demarrage__aide">Ne mettez pas votre ordinateur hors tension.</p>
      </div>

      <!-- Transition : la sphère et ses anneaux, puis on « plonge » dedans -->
      <div class="maj-chargement" aria-live="polite">
        <div class="maj-orbe" aria-hidden="true">
          <span class="maj-orbe__halo"></span>
          <span class="maj-orbe__sphere"><span class="maj-orbe__matiere"></span></span>
          <span class="maj-orbe__anneau"></span>
          <span class="maj-orbe__anneau"></span>
          <span class="maj-orbe__anneau"></span>
          <span class="maj-orbe__arc"></span>
        </div>
        <p class="maj-chargement__texte">${OS.esc(M.chargement)}</p>
        <p class="maj-chargement__sous">${OS.esc(M.poste)} · TDI-Group</p>
      </div>

      <!-- Phase 2 : les missions défilent -->
      <div class="maj-tube" aria-hidden="true">
        <div class="maj-tube__verre">
          <div class="maj-eau">
            <div class="maj-eau__surface">
              <svg class="maj-vague maj-vague--fond" viewBox="0 0 200 40" preserveAspectRatio="none"><path d="${trajetVague(5)}"/></svg>
              <svg class="maj-vague" viewBox="0 0 200 40" preserveAspectRatio="none"><path d="${trajetVague(4)}"/></svg>
            </div>
            <span class="maj-eau__bulles">${[0, 1, 2, 3].map((n) => `<i style="--b:${n}"></i>`).join("")}</span>
          </div>
          ${M.etapes.map(() => `<i class="maj-tube__repere"></i>`).join("")}
        </div>
        <span class="maj-tube__pct">0 %</span>
      </div>

      <header class="maj-haut">
        ${spinner("maj-spinner--petit")}
        <p class="maj-haut__texte" aria-live="polite">Mise à jour en cours · <strong>0 %</strong></p>
        <button class="maj-quitter" type="button">${OS.icon("x", { taille: 15 })}<span>Quitter</span></button>
      </header>

      <div class="maj-defile" tabindex="-1">
        <section class="maj-intro">
          <p class="maj-intro__version">OscarOS · mise à jour ${OS.esc(M.version)}</p>
          <h1 class="maj-intro__titre">${OS.esc(M.titre)}</h1>
          <p class="maj-intro__poste">${OS.esc(M.poste)} · ${OS.esc(M.periode)}</p>
          <p class="maj-intro__aide">${OS.icon("chevronDown", { taille: 18 })} Faites défiler pour installer les missions</p>
        </section>

        ${M.etapes.map((e, i) => etapeHTML(e, i, total)).join("")}

        <section class="maj-fin">
          <span class="maj-fin__icone">${OS.icon("checkCircle", { taille: 44, epaisseur: 1.6 })}</span>
          <h2>Mise à jour terminée</h2>
          <p>${total - planifiees} paquets installés · ${planifiees} planifié pour la prochaine version.</p>
          <button class="maj-redemarrer" type="button">${OS.icon("refresh", { taille: 16 })} Redémarrer</button>
        </section>
      </div>`;

    document.body.append(ecran);

    /* ----- Références et état ----- */
    const defile = OS.$(".maj-defile", ecran);
    const etapes = OS.$$(".maj-etape", ecran);
    const reperes = OS.$$(".maj-tube__repere", ecran);
    const pct = OS.$(".maj-tube__pct", ecran);
    const texteHaut = OS.$(".maj-haut__texte", ecran);

    let seuils = [];        // avancement (0 → 1) auquel chaque étape s'installe
    let cible = 0;          // niveau visé (d'après le défilement)
    let niveau = 0;         // niveau affiché (rejoint la cible en douceur)
    let agitation = 0;      // hauteur des vagues, nourrie par la vitesse
    let boucle = null;
    let dernierPct = -1;

    /** Avancement du défilement, entre 0 et 1. */
    function avancement() {
      const max = defile.scrollHeight - defile.clientHeight;
      return max <= 1 ? 1 : Math.min(1, Math.max(0, defile.scrollTop / max));
    }

    /* Seuil d'une étape : l'avancement pour lequel son milieu passe aux
       2/3 de la hauteur de l'écran. offsetTop (et non
       getBoundingClientRect) : insensible aux animations d'apparition. */
    function calculerSeuils() {
      const max = defile.scrollHeight - defile.clientHeight;
      seuils = etapes.map((el, i) => {
        if (max <= 1) return 0;
        const milieu = el.offsetTop + el.offsetHeight / 2;
        const s = (milieu - defile.clientHeight * 0.66) / max;
        return Math.min(1, Math.max(0.03 + i * 0.01, s));
      });
      reperes.forEach((r, i) => { r.style.bottom = `${seuils[i] * 100}%`; });
    }

    /** Met à jour l'état des étapes et les textes selon le niveau de l'eau. */
    function appliquerEtats(n) {
      let enCoursTrouve = false;
      etapes.forEach((el, i) => {
        const atteinte = n >= seuils[i] - 0.001;
        let etat;
        if (atteinte) etat = el.dataset.avenir ? "planifie" : "ok";
        else if (!enCoursTrouve) { etat = "cours"; enCoursTrouve = true; }
        else etat = "attente";
        if (el.dataset.etat !== etat) {
          el.dataset.etat = etat;
          OS.$(".maj-etape__statut span", el).textContent = LIBELLES[etat];
        }
        reperes[i].classList.toggle("is-atteint", atteinte);
      });

      const p = Math.round(n * 100);
      if (p !== dernierPct) {
        dernierPct = p;
        pct.textContent = `${p} %`;
        ecran.classList.toggle("is-termine", p >= 100);
        texteHaut.innerHTML = p >= 100
          ? "Mise à jour terminée · <strong>100 %</strong>"
          : `Mise à jour en cours · <strong>${p} %</strong>`;
      }
    }

    /* ----- Animation de l'eau ----- */
    function image() {
      const ecart = cible - niveau;
      niveau += ecart * (OS.reduceMotion ? 1 : 0.12);   // 12 % de l'écart par image
      if (Math.abs(cible - niveau) < 0.0005) niveau = cible;
      agitation = Math.min(1, agitation * 0.92 + Math.abs(ecart) * 2.2);

      ecran.style.setProperty("--niveau", niveau.toFixed(4));
      ecran.style.setProperty("--agitation", agitation.toFixed(3));
      appliquerEtats(niveau);

      boucle = (niveau !== cible || agitation > 0.01) ? requestAnimationFrame(image) : null;
    }

    function relancer() {
      cible = avancement();
      if (defile.scrollTop > 40) ecran.classList.add("a-defile");
      if (!boucle) boucle = requestAnimationFrame(image);
    }

    /* ----- Apparition des étapes quand elles entrent à l'écran ----- */
    const apparition = new IntersectionObserver((entrees) => {
      entrees.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-vue");
          apparition.unobserve(en.target);
        }
      });
    }, { root: defile, threshold: 0.18 });

    /* ----- Changement de taille de l'écran → les seuils changent ----- */
    let attente = null;
    const observateur = new ResizeObserver(() => {
      if (attente) return;
      attente = requestAnimationFrame(() => {
        attente = null;
        calculerSeuils();
        relancer();
      });
    });

    /* ----- Clavier et boutons ----- */
    function surTouche(e) {
      if (e.key === "Escape") fermer();
    }
    OS.$(".maj-quitter", ecran).addEventListener("click", () => fermer());
    OS.$(".maj-redemarrer", ecran).addEventListener("click", () => fermer({ redemarrer: true }));

    /* ----- Fermeture ----- */
    let fermeture = false;
    async function fermer({ redemarrer = false } = {}) {
      if (fermeture) return;
      fermeture = true;
      document.removeEventListener("keydown", surTouche);
      if (redemarrer) {
        // Court écran « Redémarrage… » avant de revenir au bureau
        ecran.classList.add("is-redemarrage");
        OS.$(".maj-demarrage__texte", ecran).textContent = "Redémarrage…";
        await OS.sleep(OS.reduceMotion ? 200 : 1600);
      }
      ecran.classList.remove("is-visible");
      await OS.sleep(OS.reduceMotion ? 0 : 500);
      nettoyer();
      if (redemarrer) {
        installee = true;                    // la cloche passe à « à jour »
        majCloche();
        OS.toast({ titre: "OscarOS est à jour", texte: `Missions ${M.version} installées.`, icone: "check", duree: 3500 });
      }
    }

    nettoyer = () => {
      observateur.disconnect();
      apparition.disconnect();
      if (boucle) cancelAnimationFrame(boucle);
      if (attente) cancelAnimationFrame(attente);
      ecran.remove();
      actif = false;
      nettoyer = null;
      if (focusAvant && typeof focusAvant.focus === "function") focusAvant.focus();
    };

    document.addEventListener("keydown", surTouche);

    /* ----- Phase 1 : démarrage ----- */
    void ecran.offsetWidth;                 // force le calcul avant la transition
    ecran.classList.add("is-visible");
    await OS.sleep(OS.reduceMotion ? 700 : 2600);
    if (fermeture) return;

    /* ----- Transition : « Chargement de l'expérience en alternance » ----- */
    ecran.classList.add("is-chargement");
    await OS.sleep(OS.reduceMotion ? 900 : 3600);   // un peu plus d'un cycle des anneaux
    if (fermeture) return;

    /* ----- Phase 2 : les missions (la sphère s'agrandit et s'efface) ----- */
    ecran.classList.add("is-contenu");
    defile.addEventListener("scroll", relancer, { passive: true });
    observateur.observe(defile);
    etapes.forEach((el) => apparition.observe(el));
    OS.$$(".maj-intro, .maj-fin", ecran).forEach((el) => apparition.observe(el));
    calculerSeuils();
    appliquerEtats(0);
    relancer();
    defile.focus({ preventScroll: true });  // les flèches et Espace font défiler
  }

  /* -------------------------------------------------------------------
     3. CLOCHE ET NOTIFICATION « MISE À JOUR DISPONIBLE »
     -------------------------------------------------------------------
     L'application n'a pas d'icône sur le bureau ni dans le dock.
     - En bas à droite du bureau, une petite CLOCHE (centre de
       notifications) est toujours là : un clic ouvre ou ferme la
       notification du moment.
     - Une fois que le visiteur a ouvert DEUX modules différents
       (Compétences, Réalisations, Contact, Veille), la mise à jour devient
       disponible : la notification s'affiche d'elle-même une première
       fois, et la cloche porte une pastille « 1 » tant qu'elle n'a pas
       été installée jusqu'au bout. « Plus tard » la range dans la cloche.
     - Avant : « Aucune notification ». Après : « OscarOS est à jour »,
       avec un bouton pour revoir les missions.
     windows.js émet « app:lance » à chaque lancement d'application.
     ------------------------------------------------------------------- */
  const MODULES_AVANT_NOTIF = 2;
  const visites = new Set();   // modules différents déjà ouverts
  let disponible = false;      // seuil atteint : la mise à jour est proposée
  let installee = false;       // mise à jour suivie jusqu'à « Redémarrer »
  let notif = null;            // la notification affichée (ou null)
  let cloche = null;           // le bouton cloche
  let minuterieNotif = null;

  /** Un écran plein (démarrage, présentation, veille…) recouvre-t-il le bureau ? */
  function bureauOccupe() {
    if (actif) return true;
    const bureau = OS.$("#desktop");
    if (!bureau || bureau.hidden) return true;
    return ["#boot", "#oobe", "#hello", "#extinction", "#veille-erreur", "#terminal"]
      .some((sel) => { const el = OS.$(sel); return el && !el.hidden; });
  }

  /* ----- La cloche ----- */
  function creerCloche() {
    const bureau = OS.$("#desktop");
    if (!bureau || cloche) return;
    cloche = document.createElement("button");
    cloche.type = "button";
    cloche.className = "maj-cloche glass";
    cloche.innerHTML = `${OS.icon("bell", { taille: 17 })}<span class="maj-cloche__badge" aria-hidden="true">1</span>`;
    cloche.addEventListener("click", () => (notif ? masquerNotif() : afficherNotif()));
    bureau.append(cloche);   // dans le bureau : elle disparaît avec lui
    majCloche();
  }

  /** Pastille et texte accessible de la cloche selon l'état. */
  function majCloche() {
    if (!cloche) return;
    const nouvelle = disponible && !installee;
    cloche.classList.toggle("a-nouvelle", nouvelle);
    cloche.setAttribute("aria-label", nouvelle ? "Notifications : 1 nouvelle, mise à jour disponible" : "Notifications");
    cloche.setAttribute("aria-expanded", notif ? "true" : "false");
    cloche.title = nouvelle ? "Mise à jour disponible" : "Notifications";
  }

  /* ----- La notification ----- */
  function contenuNotif() {
    const entete = `
      <div class="maj-notif__entete">
        <span class="maj-notif__app">${OS.appIcon("missions")}</span>
        <span class="maj-notif__source">Mise à jour d'OscarOS</span>
        <button class="maj-notif__fermer" type="button" aria-label="Fermer la notification">${OS.icon("x", { taille: 14 })}</button>
      </div>`;
    if (!disponible) {
      return `${entete}
        <p class="maj-notif__titre">Aucune notification</p>
        <p class="maj-notif__texte">Explorez le bureau : les nouveautés d'OscarOS apparaîtront ici.</p>`;
    }
    if (installee) {
      return `${entete}
        <p class="maj-notif__titre">OscarOS est à jour</p>
        <p class="maj-notif__texte">Mise à jour ${OS.esc(M.version)} installée : mes missions chez TDI-Group.</p>
        <div class="maj-notif__actions">
          <button class="btn btn--ghost" type="button" data-notif="installer">Revoir mes missions</button>
        </div>`;
    }
    return `${entete}
      <p class="maj-notif__titre">Mise à jour disponible</p>
      <p class="maj-notif__texte">OscarOS ${OS.esc(M.version)} · ${OS.esc(M.titre)}. Découvrez mes missions de ${OS.esc(M.poste)}.</p>
      <div class="maj-notif__actions">
        <button class="btn btn--primary" type="button" data-notif="installer">Installer maintenant</button>
        <button class="btn btn--ghost" type="button" data-notif="plus-tard">Plus tard</button>
      </div>`;
  }

  function afficherNotif() {
    if (notif) return;
    notif = document.createElement("aside");
    notif.className = "maj-notif glass";
    notif.id = "maj-notif";
    notif.setAttribute("aria-label", "Notification");
    notif.setAttribute("aria-live", "polite");
    notif.innerHTML = contenuNotif();

    notif.addEventListener("click", (e) => {
      if (e.target.closest('[data-notif="installer"]')) {
        masquerNotif();
        OS.wm.open("missions");
      } else if (e.target.closest('[data-notif="plus-tard"], .maj-notif__fermer')) {
        masquerNotif();
      }
    });

    (OS.$("#desktop") || document.body).append(notif);
    void notif.offsetWidth;                  // force le calcul avant la transition
    notif.classList.add("is-visible");
    majCloche();
  }

  async function masquerNotif() {
    if (!notif) return;
    const n = notif;
    notif = null;
    majCloche();
    n.classList.remove("is-visible");
    await OS.sleep(OS.reduceMotion ? 0 : 350);
    n.remove();
  }

  /** Première apparition automatique, dès que le bureau est libre. */
  function planifierNotif(delai = 1400) {
    clearTimeout(minuterieNotif);
    minuterieNotif = setTimeout(function essayer() {
      if (installee) return;
      if (bureauOccupe()) { minuterieNotif = setTimeout(essayer, 1000); return; }
      afficherNotif();
    }, delai);
  }

  OS.on("app:lance", (id) => {
    if (id === "missions") {                // ouverte : la notification s'efface
      clearTimeout(minuterieNotif);
      masquerNotif();
      return;
    }
    visites.add(id);
    if (!disponible && visites.size >= MODULES_AVANT_NOTIF) {
      disponible = true;
      majCloche();
      planifierNotif();                     // une seule fois ; ensuite, la cloche
    }
  });

  creerCloche();

  OS.registerApp({
    id: "missions",
    titre: "Mise à jour",
    icone: "missions",
    infobulle: "Mise à jour — mes missions en alternance chez TDI-Group",
    action: ouvrir
  });
})();
