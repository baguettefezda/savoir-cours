const CHEMIN_DONNEES = 'data/cours.json';
const CLE_PANIER = 'savoir-panier';

function echapper(texte) {
  return String(texte).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function formaterPrix(prix) {
  return prix === 0 ? 'Gratuit' : `${prix}\u00A0DT`;
}

function lirePanier() {
  try {
    const valeurs = JSON.parse(localStorage.getItem(CLE_PANIER));
    return Array.isArray(valeurs) ? valeurs.filter((id) => typeof id === 'string') : [];
  } catch (erreur) {
    return [];
  }
}

function enregistrerPanier(ids) {
  localStorage.setItem(CLE_PANIER, JSON.stringify([...new Set(ids)]));
}

function afficherStatut(message) {
  const statut = document.querySelector('#statut-panier');
  if (!statut) return;
  statut.textContent = message;
  statut.hidden = message === '';
}

function afficherPanier(cours) {
  const conteneur = document.querySelector('#panier-contenu');
  if (!conteneur) return;
  const ids = lirePanier();
  const lignes = ids.map((id) => cours.find((c) => c.id === id)).filter(Boolean);
  if (lignes.length === 0) {
    conteneur.innerHTML = `<div class="empty-state"><p>Votre panier est vide.</p><p><a class="btn btn--primary" href="cours.html">Découvrir le catalogue</a></p></div>`;
    return;
  }
  const total = lignes.reduce((somme, c) => somme + c.prix, 0);
  conteneur.innerHTML = `
    <section class="panel panier-liste" aria-labelledby="titre-lignes">
      <h2 id="titre-lignes">Cours sélectionnés (${lignes.length})</h2>
      <ul class="lignes-panier">
        ${lignes.map((c) => `
          <li class="ligne-panier">
            <div><a href="fiche.html?id=${encodeURIComponent(c.id)}">${echapper(c.titre)}</a><span class="ligne-meta">${echapper(c.formateur)} · ${c.duree} h</span></div>
            <strong>${formaterPrix(c.prix)}</strong>
            <button class="btn btn--ghost btn--small" type="button" data-retirer="${echapper(c.id)}" aria-label="Retirer ${echapper(c.titre)} du panier">Retirer</button>
          </li>`).join('')}
      </ul>
    </section>
    <aside class="panel panier-resume" aria-labelledby="titre-total">
      <h2 id="titre-total">Récapitulatif</h2>
      <dl class="fiche__meta">
        <div><dt>Nombre de cours</dt><dd>${lignes.length}</dd></div>
        <div><dt>Total</dt><dd id="total-panier">${formaterPrix(total)}</dd></div>
      </dl>
      <button id="confirmer-commande" class="btn btn--primary btn--full" type="button">Confirmer la commande</button>
      <a class="btn btn--ghost btn--full" href="cours.html">Continuer mes achats</a>
    </aside>`;
}

async function initialiser() {
  const conteneur = document.querySelector('#panier-contenu');
  if (!conteneur) return;
  const params = new URLSearchParams(window.location.search);
  const idAjoute = params.get('id');
  if (idAjoute) {
    enregistrerPanier([...lirePanier(), idAjoute]);
    afficherStatut('Cours ajouté au panier.');
    window.history.replaceState({}, '', 'panier.html');
  }
  try {
    const reponse = await fetch(CHEMIN_DONNEES);
    if (!reponse.ok) throw new Error(`Chargement impossible (${reponse.status})`);
    const cours = await reponse.json();
    if (idAjoute && !cours.some((c) => c.id === idAjoute)) {
      enregistrerPanier(lirePanier().filter((id) => id !== idAjoute));
      afficherStatut('Ce cours n’existe pas ou n’est plus disponible.');
    }
    afficherPanier(cours);
    conteneur.addEventListener('click', (evenement) => {
      const bouton = evenement.target.closest('[data-retirer]');
      if (bouton) {
        enregistrerPanier(lirePanier().filter((id) => id !== bouton.dataset.retirer));
        afficherPanier(cours);
        afficherStatut('Cours retiré du panier.');
        return;
      }
      if (evenement.target.closest('#confirmer-commande')) {
        enregistrerPanier([]);
        afficherPanier(cours);
        afficherStatut('Commande confirmée. Merci pour votre achat !');
      }
    });
  } catch (erreur) {
    conteneur.innerHTML = '<p class="empty-state">Le panier est momentanément indisponible. Servez le site avec un serveur HTTP puis rechargez.</p>';
  }
}

initialiser();
