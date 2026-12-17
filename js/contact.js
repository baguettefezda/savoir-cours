const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function afficherStatut(message, type) {
  const statut = document.querySelector('#statut-contact');
  if (!statut) return;
  statut.textContent = message;
  statut.hidden = message === '';
  statut.classList.toggle('message--erreur', type === 'erreur');
}

function validerFormulaire(donnees) {
  const nom = donnees.nom.trim();
  const email = donnees.email.trim();
  const message = donnees.message.trim();
  if (nom.length < 2) return 'Merci d’indiquer votre nom (2 caractères minimum).';
  if (!REGEX_EMAIL.test(email)) return 'Merci de saisir une adresse e-mail valide.';
  if (message.length < 10) return 'Votre message doit contenir au moins 10 caractères.';
  if (!donnees.consentement) return 'Merci d’accepter d’être recontacté(e) au sujet de votre demande.';
  return '';
}

function initialiserContact() {
  const formulaire = document.querySelector('#formulaire-contact');
  if (!formulaire) return;
  formulaire.addEventListener('submit', (evenement) => {
    evenement.preventDefault();
    const donnees = {
      nom: formulaire.nom.value,
      email: formulaire.email.value,
      cours: formulaire.cours.value,
      message: formulaire.message.value,
      consentement: formulaire.consentement.checked,
    };
    const erreur = validerFormulaire(donnees);
    if (erreur) {
      afficherStatut(erreur, 'erreur');
      return;
    }
    afficherStatut('Message envoyé. Merci, nous vous répondrons rapidement.', 'succes');
    formulaire.reset();
  });
}

initialiserContact();
