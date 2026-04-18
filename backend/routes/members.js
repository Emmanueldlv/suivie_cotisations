const express = require('express');
const router = express.Router();
const db = require('../config/db');
const verifyToken = require('../middleware/authMiddleware');

// Obtenir tous les membres avec leurs totaux et statuts pour l'année en cours
router.get('/', async (req, res) => {
    const year = req.query.year || new Date().getFullYear();

    try {
        // Trier par montant attendu croissant, puis par nom
        const [members] = await db.query('SELECT * FROM members ORDER BY expected_amount ASC, name ASC');
        
        // Obtenir tous les paiements de l'année pour enrichir
        const [payments] = await db.query('SELECT * FROM payments WHERE year = ?', [year]);

        // Structurer la réponse : chaque membre avec ses 12 mois
        const membersData = members.map(member => {
            const memberPayments = payments.filter(p => p.member_id === member.id);
            const months = {};
            let totalPaid = 0;

            const expected_base = parseFloat(member.expected_amount);

            for (let m = 1; m <= 12; m++) {
                const monthPayments = memberPayments.filter(p => p.month === m);
                const monthTotal = monthPayments.reduce((sum, p) => sum + parseFloat(p.amount), 0);
                
                let expected = expected_base;
                let status = 'non_paye';
                
                // Spécial 2026 : Janvier exclu
                if (parseInt(year) === 2026 && m === 1) {
                    expected = 0;
                }
                
                if (expected === 0) {
                    status = 'exclu'; // Nouveau statut interne
                } else if (monthTotal >= expected) {
                    status = 'paye';
                } else if (monthTotal > 0) {
                    status = 'partiel';
                }

                months[m] = {
                    total: monthTotal,
                    status: status,
                    leftToPay: expected - monthTotal > 0 ? expected - monthTotal : 0
                };
                
                totalPaid += monthTotal;
            }

            return {
                ...member,
                months,
                yearlyTotalPaid: totalPaid,
                yearlyExpected: (parseInt(year) === 2026) ? expected_base * 11 : expected_base * 12,
            };
        });

        res.json(membersData);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
});

// Ajouter un membre (Protégé)
router.post('/', verifyToken, async (req, res) => {
    const { name, expected_amount } = req.body;
    try {
        const [result] = await db.query('INSERT INTO members (name, expected_amount) VALUES (?, ?)', [name, expected_amount]);
        res.status(201).json({ id: result.insertId, name, expected_amount });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
});

// Modifier un membre (Protégé)
router.put('/:id', verifyToken, async (req, res) => {
    const { name, expected_amount } = req.body;
    try {
        await db.query('UPDATE members SET name = ?, expected_amount = ? WHERE id = ?', [name, expected_amount, req.params.id]);
        res.json({ message: 'Membre mis à jour.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
});

// Supprimer un membre (Protégé)
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        await db.query('DELETE FROM members WHERE id = ?', [req.params.id]);
        res.json({ message: 'Membre supprimé.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
});

module.exports = router;
