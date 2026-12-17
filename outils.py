"""Logique métier de référence de la plateforme Savoir."""
from __future__ import annotations

import json
import unicodedata
from pathlib import Path

RACINE = Path(__file__).resolve().parent
CHEMIN_COURS = RACINE / "data" / "cours.json"


def charger_cours(chemin: Path = CHEMIN_COURS) -> list[dict]:
    with open(chemin, encoding="utf-8") as fichier:
        return json.load(fichier)


def formater_prix(prix: int) -> str:
    return "Gratuit" if prix == 0 else f"{prix}\u00A0DT"


def formater_duree(heures: int) -> str:
    return f"{heures} h"


def trouver_cours(cours: list[dict], identifiant: str) -> dict | None:
    return next((c for c in cours if c["id"] == identifiant), None)


def filtrer_cours(cours: list[dict], categorie: str = "Toutes", requete: str = "") -> list[dict]:
    terme = requete.strip().lower()
    return [
        c for c in cours
        if (categorie == "Toutes" or c["categorie"] == categorie)
        and (terme == "" or terme in c["titre"].lower())
    ]
