const express = require('express');
const router = express.Router();

const APPTS = [
  { id: 101, date: "2025-10-02 14:00", with: "Dr. Alice Martin", place: "Paris 15" }
];

router.get('/', (_req, res) => res.json({ upcoming: APPTS, past: [] }));

module.exports = router;
