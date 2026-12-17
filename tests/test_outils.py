import unittest
from outils import charger_cours, filtrer_cours, formater_duree, formater_prix, trouver_cours, valider_contact, valider_email
class TestCatalogue(unittest.TestCase):
    def setUp(self):
        self.cours = charger_cours()
    def test_catalogue_contient_six_cours(self):
        self.assertEqual(len(self.cours), 6)
    def test_identifiants_uniques(self):
        identifiants = [c["id"] for c in self.cours]
        self.assertEqual(len(identifiants), len(set(identifiants)))
    def test_prix_gratuit(self):
        self.assertEqual(formater_prix(0), "Gratuit")
    def test_prix_payant(self):
        self.assertEqual(formater_prix(120), "120\u00A0DT")
    def test_duree(self):
        self.assertEqual(formater_duree(24), "24 h")
    def test_trouver_cours(self):
        self.assertEqual(trouver_cours(self.cours, "python-data")["titre"], "Python pour la data")
    def test_identifiant_inconnu(self):
        self.assertIsNone(trouver_cours(self.cours, "inexistant"))
    def test_filtre_categorie(self):
        self.assertEqual(len(filtrer_cours(self.cours, "Data")), 1)
    def test_recherche_titre(self):
        self.assertEqual(len(filtrer_cours(self.cours, "Toutes", "Python")), 1)
    def test_recherche_insensible_a_la_casse(self):
        self.assertEqual(len(filtrer_cours(self.cours, "Toutes", "python")), 1)
    def test_recherche_insensible_aux_accents(self):
        self.assertEqual(len(filtrer_cours(self.cours, "Toutes", "developpement")), 1)
class TestContact(unittest.TestCase):
    def test_email_valide(self):
        self.assertTrue(valider_email("safa@exemple.tn"))
    def test_email_sans_domaine(self):
        self.assertFalse(valider_email("safa@"))
        self.assertFalse(valider_email("safa@exemple"))
    def test_email_avec_espace(self):
        self.assertFalse(valider_email("safa esp@exemple.tn"))
        self.assertFalse(valider_email("safa@exemple .tn"))
    def test_contact_valide(self):
        self.assertEqual(valider_contact("Safa Jelliti", "safa@exemple.tn", "Bonjour, une question sur le cours."), [])
    def test_contact_incomplet(self):
        self.assertEqual(valider_contact("S", "sans-arobase", "Court"), ["nom", "email", "message"])
if __name__ == "__main__":
    unittest.main()
