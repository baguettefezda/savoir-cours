# Savoir — plateforme de vente de cours en ligne

**Savoir** est une plateforme statique de vente de cours en ligne développée dans le cadre du module **Gestion de Projet & Travail Collaboratif** (Prof. M. Aymen Assali).

Le site présente six cours, permet de rechercher et filtrer le catalogue, d'ouvrir une fiche détaillée, d'ajouter des cours au panier, de conserver ce panier dans le navigateur et d'envoyer un message via le formulaire de contact.

## Équipe et rôles Scrum

| Membre | Compte GitHub | Rôle Scrum |
| --- | --- | --- |
| Safa Jelliti | `baguettefezda` | Product Owner / développeuse |
| Binôme | `theswingingjunk` | Scrum Master / développeur et relecteur |

Aucun chef de projet : les choix techniques et le volume engagé sont décidés par l'équipe de développement.

## Périmètre livré (Sprint 1)

- R1 — Catalogue de six cours
- R2 — Recherche par titre (insensible aux accents)
- R3 — Filtre par catégorie
- R4 — Fiche détaillée d'un cours
- R6 — Formulaire de contact validé
- R10 — Prix affichés en dinars tunisiens
- R9 — Affichage mobile et accessibilité de base
- R7 — Panier d'inscription
- R8 — Panier conservé après fermeture (`localStorage`)

Hors Sprint 1 : tableau de bord « Mes cours » (R5, prochaine itération), paiement en ligne (R11, bloqué), espace formateur (R12, bloqué).

## Stack

- HTML5, CSS3, JavaScript natif
- Données dans `data/cours.json`
- Persistance du panier dans `localStorage`
- Tests unitaires Python (`unittest`)

## Lancer le site

```bash
python3 -m http.server 8000
```

Ouvrir <http://localhost:8000>.

## Lancer les tests

```bash
python3 -m unittest discover -s tests -v
```

La suite doit afficher `Ran 16 tests` puis `OK`. Avant chaque Pull Request, vérifier aussi l'absence de marqueur de conflit :

```bash
grep -RInE '^(<<<<<<<|=======|>>>>>>>)' --exclude-dir=.git .
```

La commande ne doit rien afficher.

## Structure

```text
index.html        # accueil et cours à la une
cours.html        # catalogue, recherche et filtre
fiche.html        # détail d'un cours
panier.html       # panier et confirmation de commande
contact.html      # formulaire de contact
css/style.css     # styles communs et responsive
js/               # catalogue, fiche, panier, contact
data/cours.json   # six cours
outils.py         # logique métier testable
tests/            # tests unitaires Python
```

## Workflow Git

- `main` est protégée : PR obligatoire, une approbation, pas de force push ni de suppression.
- Une branche par sujet, une PR par sujet, moins de 400 lignes ajoutées.
- Commits conventionnels : `type(portée): sujet` à l'impératif, en minuscules, sans point final.

## Liens

- Dépôt : <https://github.com/baguettefezda/savoir-cours>
- Site : <https://baguettefezda.github.io/savoir-cours/>
