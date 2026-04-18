const express = require('express');
const router = express.Router();
const db = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');

// GET /api/settings - Public
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT value FROM settings WHERE key_name = "app_year"');
        if (rows.length > 0) {
            res.json({ app_year: parseInt(rows[0].value) });
        } else {
            res.json({ app_year: new Date().getFullYear() });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

// POST /api/settings - Admin Only
router.post('/', authMiddleware, async (req, res) => {
    const { app_year } = req.body;
    if (!app_year) return res.status(400).json({ message: 'L\'année est requise' });

    try {
        await db.query('INSERT INTO settings (key_name, value) VALUES ("app_year", ?) ON DUPLICATE KEY UPDATE value = ?', [app_year.toString(), app_year.toString()]);
        res.json({ message: 'Configuration mise à jour', app_year });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

module.exports = router;
