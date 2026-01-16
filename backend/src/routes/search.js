const express = require('express');
const router = express.Router();

const PROFESSIONALS = [
  { id: 1, name: "Dr. Alice Martin", specialty: "Généraliste", city: "Paris 15" },
  { id: 2, name: "Dr. Karim Ben Ali", specialty: "Dermatologue", city: "Paris 11" },
  { id: 3, name: "Clinique des Lilas", specialty: "Établissement", city: "Les Lilas" }
];

router.get('/', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  const out = q
    ? PROFESSIONALS.filter(p => (p.name+p.specialty+p.city).toLowerCase().includes(q))
    : PROFESSIONALS;
  res.json({ query: q, results: out });
});

module.exports = router;
