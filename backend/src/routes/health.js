const express = require('express');
const router = express.Router();

const DOCS = [
  { id: 'doc-1', title: "Résultat prise de sang", date: "2025-08-20" },
  { id: 'doc-2', title: "Ordonnance dermatologie", date: "2025-07-02" }
];

router.get('/', (_req, res) => res.json({ documents: DOCS }));

module.exports = router;
