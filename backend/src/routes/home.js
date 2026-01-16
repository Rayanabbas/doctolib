const express = require('express');
const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    header: { brand: "Doctolib", tagline: "Je t'accompagne aujourd'hui" },
    search: { placeholder: "Nom, spécialité, établissement" },
    agenda: { title: "Actualité de ton agenda", buttonLabel: "Mes rendez-vous", items: [] },
    caregivers: { title: "Mes soignants", items: [] },
    lastConsult: { title: "Dernière consultation", text: "Aucun rendez-vous prévu" },
    stats: [
      { value: "80 millions", label: "de personnes mieux soignées" },
      { value: "400 000", label: "soignants utilisent Doctolib" },
      { value: "9 millions", label: "de documents partagés / mois" }
    ],
    cta: { title: "Aide-soignante, c'est bien ça ?", button: "En savoir plus" },
    bottomNav: [
      { label: "Accueil", icon: "home", to: "/" },
      { label: "Rechercher", icon: "search", to: "/recherche" },
      { label: "Rendez-vous", icon: "calendar", to: "/rendez-vous" },
      { label: "Santé", icon: "heart", to: "/sante" }
    ]
  });
});

module.exports = router;
