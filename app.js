// Logique de l'application : choix d'humeur → filtres → suggestions.

const NB_SUGGESTIONS = 3;

const etat = {
  humeur: null,
  type: "tous", // "tous" | "film" | "serie"
  plateformes: new Set(), // vide = toutes les plateformes
  dejaVus: new Set(), // titres déjà proposés, pour varier les brassages
};

const grilleHumeurs = document.getElementById("grille-humeurs");
const etapeFiltres = document.getElementById("etape-filtres");
const etapeResultats = document.getElementById("etape-resultats");
const titreResultats = document.getElementById("titre-resultats");
const grilleCartes = document.getElementById("grille-cartes");
const aucunResultat = document.getElementById("aucun-resultat");

// ——— Construction des boutons d'humeur ———
HUMEURS.forEach((humeur) => {
  const bouton = document.createElement("button");
  bouton.className = "carte-humeur";
  bouton.dataset.humeur = humeur.id;
  bouton.innerHTML = `
    <span class="emoji">${humeur.emoji}</span>
    <span class="nom">${humeur.label}</span>
    <span class="desc">${humeur.description}</span>
  `;
  bouton.addEventListener("click", () => choisirHumeur(humeur.id));
  grilleHumeurs.appendChild(bouton);
});

// ——— Construction des filtres de plateformes ———
const filtrePlateformes = document.getElementById("filtre-plateformes");
Object.entries(PLATEFORMES).forEach(([id, plateforme]) => {
  const bouton = document.createElement("button");
  bouton.className = "puce plateforme";
  bouton.textContent = plateforme.nom;
  bouton.style.setProperty("--couleur-plateforme", plateforme.couleur);
  bouton.addEventListener("click", () => {
    if (etat.plateformes.has(id)) {
      etat.plateformes.delete(id);
      bouton.classList.remove("actif");
    } else {
      etat.plateformes.add(id);
      bouton.classList.add("actif");
    }
    etat.dejaVus.clear();
    afficherSuggestions();
  });
  filtrePlateformes.appendChild(bouton);
});

// ——— Filtre de format (film / série) ———
document.querySelectorAll("#filtre-type .puce").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    document.querySelectorAll("#filtre-type .puce").forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
    etat.type = bouton.dataset.type;
    etat.dejaVus.clear();
    afficherSuggestions();
  });
});

document.getElementById("btn-melanger").addEventListener("click", afficherSuggestions);

function choisirHumeur(id) {
  etat.humeur = id;
  etat.dejaVus.clear();
  document.querySelectorAll(".carte-humeur").forEach((b) => {
    b.classList.toggle("actif", b.dataset.humeur === id);
  });
  etapeFiltres.hidden = false;
  etapeResultats.hidden = false;
  afficherSuggestions();
  etapeResultats.scrollIntoView({ behavior: "smooth", block: "start" });
}

function titresCorrespondants() {
  return CATALOGUE.filter((titre) => {
    if (!titre.humeurs.includes(etat.humeur)) return false;
    if (etat.type !== "tous" && titre.type !== etat.type) return false;
    if (etat.plateformes.size > 0 && !titre.plateformes.some((p) => etat.plateformes.has(p))) return false;
    return true;
  });
}

function piger(liste, nombre) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie.slice(0, nombre);
}

function afficherSuggestions() {
  if (!etat.humeur) return;

  const humeur = HUMEURS.find((h) => h.id === etat.humeur);
  titreResultats.textContent = `${humeur.emoji} Pour ${humeur.label.toLowerCase()}, on te propose :`;

  const candidats = titresCorrespondants();
  grilleCartes.innerHTML = "";
  aucunResultat.hidden = candidats.length > 0;
  if (candidats.length === 0) return;

  // On privilégie les titres pas encore proposés; quand tout a été vu, on recommence.
  let pasEncoreVus = candidats.filter((t) => !etat.dejaVus.has(t.titre));
  if (pasEncoreVus.length < NB_SUGGESTIONS) {
    etat.dejaVus.clear();
    pasEncoreVus = candidats;
  }

  const selection = piger(pasEncoreVus, NB_SUGGESTIONS);
  selection.forEach((titre) => {
    etat.dejaVus.add(titre.titre);
    grilleCartes.appendChild(creerCarte(titre));
  });
}

function creerCarte(titre) {
  const carte = document.createElement("article");
  carte.className = "carte-titre";

  const badges = titre.plateformes
    .map((id) => {
      const plateforme = PLATEFORMES[id];
      return `<span class="badge-plateforme" style="background:${plateforme.couleur}">${plateforme.nom}</span>`;
    })
    .join("");

  const genres = titre.genres.map((g) => `<span class="genre">${g}</span>`).join("");

  carte.innerHTML = `
    <span class="badge-type">${titre.type === "film" ? "🎬 Film" : "📺 Série"}</span>
    <h3>${titre.titre}</h3>
    <span class="meta">${titre.annee} · ${titre.duree}</span>
    <div class="genres">${genres}</div>
    <p class="synopsis">${titre.synopsis}</p>
    <div class="dispo">
      <span class="libelle">Disponible sur :</span>
      <div class="badges-plateformes">${badges}</div>
    </div>
  `;
  return carte;
}
