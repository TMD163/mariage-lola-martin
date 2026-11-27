// Reçoit les réponses du formulaire du site et les ajoute à la feuille.
// À coller dans « Extensions › Apps Script » depuis la feuille « RSVP – Site du mariage ».

// Nom de l'onglet où écrire ; null = le premier onglet de la feuille.
const ONGLET = null;

// Colonnes écrites par le site. Celles qui manquent sont ajoutées à droite des en-têtes existants.
const COLONNES = ["Date", "Nom", "Vendredi - Mairie", "Samedi - Mariage", "Dimanche - Brunch"];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Champ piège invisible : seul un robot le remplit
  if (p.site_web) return reponse({ ok: true });

  const nom = nettoyer(p["Nom"]);
  if (!nom) return reponse({ ok: false, erreur: "Nom manquant" });

  const verrou = LockService.getScriptLock();
  verrou.waitLock(10000);
  try {
    const classeur = SpreadsheetApp.getActiveSpreadsheet();
    const feuille = ONGLET ? classeur.getSheetByName(ONGLET) : classeur.getSheets()[0];

    let entetes = feuille.getRange(1, 1, 1, Math.max(feuille.getLastColumn(), 1)).getValues()[0].map(String);
    if (entetes.every((h) => !h)) entetes = [];
    for (const colonne of COLONNES) {
      if (!entetes.includes(colonne)) {
        entetes.push(colonne);
        feuille.getRange(1, entetes.length).setValue(colonne);
      }
    }

    const valeurs = {
      "Date": new Date(),
      "Nom": nom,
      "Vendredi - Mairie": ouiNon(p["Vendredi - Mairie"]),
      "Samedi - Mariage": ouiNon(p["Samedi - Mariage"]),
      "Dimanche - Brunch": ouiNon(p["Dimanche - Brunch"]),
    };
    feuille.appendRow(entetes.map((h) => (h in valeurs ? valeurs[h] : "")));
  } finally {
    verrou.releaseLock();
  }

  return reponse({ ok: true });
}

// Permet de vérifier dans le navigateur que le déploiement répond
function doGet() {
  return reponse({ ok: true, message: "Le script RSVP est en ligne." });
}

function nettoyer(valeur) {
  const texte = String(valeur || "").trim().slice(0, 200);
  // Empêche qu'un texte soit interprété comme une formule par Sheets
  return /^[=+\-@]/.test(texte) ? "'" + texte : texte;
}

function ouiNon(valeur) {
  return valeur === "Oui" ? "Oui" : "Non";
}

function reponse(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet)).setMimeType(ContentService.MimeType.JSON);
}
