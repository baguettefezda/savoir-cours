const CHEMIN_DONNEES = 'data/cours.json';
const etat = { cours: [], categorie: 'Toutes', requete: '' };

function normaliser(texte) {
  return String(texte).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function echapper(texte) {
  return String(texte).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function formaterPrix(prix) {
  return prix === 0 ? 'Gratuit' : `${prix}\u00A0DT`;
}

function formaterDuree(heures) {
  return `${heures} h`;
}

function carte(cours) {
  return `
    <article class="course-card">
      <div class="course-card__top">
        <span class="badge">${echapper(cours.categorie)}</span>
        <span class="badge badge--ghost">${echapper(cours.niveau)}</span>
      </div>
      <h3 class="course-card__title"><a href="fiche.html?id=${encodeURIComponent(cours.id)}">${echapper(cours.titre)}</a></h3>
      <p class="course-card__desc">${echapper(cours.description)}</p>
      <dl class="course-meta">
        <div><dt>Durée</dt><dd>${formaterDuree(cours.duree)}</dd></div>
        <div><dt>Prix</dt><dd>${formaterPrix(cours.prix)}</dd></div>
      </dl>
      <div class="course-card__footer">
        <span>Par ${echapper(cours.formateur)}</span>
        <a class="btn btn--ghost btn--small" href="fiche.html?id=${encodeURIComponent(cours.id)}">Voir le cours</a>
      </div>
    </article>`;
}

function coursVisibles() {
  return etat.cours.filter((cours) => {
    const categorieOk = etat.categorie === 'Toutes' || cours.categorie === etat.categorie;
    const requeteOk = etat.requete === '' || normaliser(cours.titre).includes(normaliser(etat.requete));
    return categorieOk && requeteOk;
  });
}

function afficher(cours) {
  const liste = document.querySelector('#liste-cours');
  const vide = document.querySelector('#etat-vide');
  if (!liste) return;
  liste.innerHTML = cours.map(carte).join('');
  if (vide) vide.hidden = cours.length !== 0;
  const compteur = document.querySelector('#compteur');
  if (compteur) compteur.textContent = cours.length === 0 ? 'Aucun cours' : `${cours.length} cours ${cours.length > 1 ? 'disponibles' : 'disponible'}`;
}

function rafraichir() {
  afficher(coursVisibles());
}

async function chargerCours() {
  const reponse = await fetch(CHEMIN_DONNEES);
  if (!reponse.ok) throw new Error(`Chargement impossible (${reponse.status})`);
  return reponse.json();
}

async function initialiserCatalogue() {
  const liste = document.querySelector('#liste-cours');
  if (!liste) return;
  try {
    etat.cours = await chargerCours();
    const recherche = document.querySelector('#recherche');
    const categorie = document.querySelector('#categorie');
    if (recherche) recherche.addEventListener('input', () => { etat.requete = recherche.value; rafraichir(); });
    if (categorie) categorie.addEventListener('change', () => { etat.categorie = categorie.value; rafraichir(); });
    rafraichir();
  } catch (erreur) {
    liste.innerHTML = '<p class="empty-state">Le catalogue est momentanément indisponible. Servez le site avec un serveur HTTP puis rechargez.</p>';
  }
}

async function initialiserVedettes() {
  const conteneur = document.querySelector('#cours-vedettes');
  if (!conteneur) return;
  try {
    const cours = await chargerCours();
    const vedettes = [...cours].sort((a, b) => b.note - a.note).slice(0, 3);
    conteneur.innerHTML = vedettes.map(carte).join('');
  } catch (erreur) {
    conteneur.innerHTML = '<p class="empty-state">Les cours à la une sont momentanément indisponibles.</p>';
  }
}

initialiserCatalogue();
initialiserVedettes();
