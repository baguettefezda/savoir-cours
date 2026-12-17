const CHEMIN_DONNEES = 'data/cours.json';

function echapper(texte) {
  return String(texte).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function formaterPrix(prix) {
  return prix === 0 ? 'Gratuit' : `${prix}\u00A0DT`;
}

function formaterNote(note) {
  return note.toFixed(1).replace('.', ',');
}

function detail(cours) {
  const objectifs = cours.objectifs.map((objectif) => `<li>${echapper(objectif)}</li>`).join('');
  const modules = cours.modules.map((module, index) => `
    <li class="module">
      <span class="module__num" aria-hidden="true">${index + 1}</span>
      <span class="module__titre">${echapper(module.titre)}</span>
      <span class="module__duree">${module.duree} h</span>
    </li>`).join('');
  return `
    <div class="fiche__grid">
      <div class="fiche__main">
        <div class="badge-row">
          <span class="badge">${echapper(cours.categorie)}</span>
          <span class="badge badge--ghost">${echapper(cours.niveau)}</span>
        </div>
        <h1 class="fiche__title">${echapper(cours.titre)}</h1>
        <p class="fiche__desc">${echapper(cours.description)}</p>
        <section class="panel" aria-labelledby="titre-objectifs">
          <h2 id="titre-objectifs">Ce que vous saurez faire</h2>
          <ul class="objectifs">${objectifs}</ul>
        </section>
        <section class="panel" aria-labelledby="titre-programme">
          <h2 id="titre-programme">Programme (${cours.duree} h)</h2>
          <ol class="programme">${modules}</ol>
        </section>
      </div>
      <aside class="panel fiche__aside" aria-labelledby="titre-infos">
        <h2 id="titre-infos">Informations pratiques</h2>
        <dl class="fiche__meta">
          <div><dt>Formateur</dt><dd>${echapper(cours.formateur)}</dd></div>
          <div><dt>Durée</dt><dd>${cours.duree} h</dd></div>
          <div><dt>Prix</dt><dd>${formaterPrix(cours.prix)}</dd></div>
          <div><dt>Places</dt><dd>${cours.places}</dd></div>
          <div><dt>Note</dt><dd>${formaterNote(cours.note)} / 5</dd></div>
        </dl>
        <a class="btn btn--primary btn--full" href="panier.html?id=${encodeURIComponent(cours.id)}">Ajouter au panier</a>
        <a class="btn btn--ghost btn--full" href="cours.html">Retour au catalogue</a>
      </aside>
    </div>`;
}

function messageErreur(message) {
  return `<div class="empty-state"><p>${echapper(message)}</p><p><a class="btn btn--primary" href="cours.html">Revenir au catalogue</a></p></div>`;
}

async function initialiser() {
  const article = document.querySelector('#fiche-cours');
  if (!article) return;
  const identifiant = new URLSearchParams(window.location.search).get('id');
  const fil = document.querySelector('#fil-cours');
  if (!identifiant) {
    article.innerHTML = messageErreur('Aucun cours n’est précisé dans l’adresse.');
    return;
  }
  try {
    const reponse = await fetch(CHEMIN_DONNEES);
    if (!reponse.ok) throw new Error(`Chargement impossible (${reponse.status})`);
    const cours = await reponse.json();
    const trouve = cours.find((element) => element.id === identifiant);
    if (!trouve) {
      article.innerHTML = messageErreur('Ce cours n’existe pas ou n’est plus disponible.');
      return;
    }
    document.title = `${trouve.titre} — Savoir`;
    if (fil) fil.textContent = trouve.titre;
    article.innerHTML = detail(trouve);
  } catch (erreur) {
    article.innerHTML = messageErreur('La fiche est momentanément indisponible. Réessayez dans un instant.');
  }
}

initialiser();
