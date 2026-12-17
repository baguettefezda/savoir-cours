# Journal des modifications

Toutes les évolutions notables de **Savoir** sont consignées ici, dans l'ordre demandé : Ajouté, Corrigé, Modifié, Divers.

## Ajouté

- Catalogue de six cours avec recherche par titre (accents ignorés) et filtre par catégorie
- Fiche détaillée d'un cours : objectifs, programme, formateur, prix, note
- Avis des élèves sous la fiche
- Panier persistant dans `localStorage` (`savoir-panier`), retrait et confirmation
- Formulaire de contact validé (nom, e-mail, message, consentement)
- Prix formatés en dinars tunisiens avec espace insécable

## Corrigé

- Recherche insensible aux accents (normalisation NFD)

## Modifié

- Rien pour l'instant.

## Divers

- Création du dépôt et du cadre de travail (gabarit de PR, README, tests)
- 16 tests unitaires Python (`python3 -m unittest discover -s tests -v`)
