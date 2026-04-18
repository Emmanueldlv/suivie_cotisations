const express = require('express');
const router = express.Router();
const db = require('../config/db');
const verifyToken = require('../middleware/authMiddleware');

router.post('/', verifyToken, async (req, res) => {
    const { member_id, year } = req.body;
    let { month, amount } = req.body;
    amount = parseFloat(amount);
    try {
        // Obtenir le montant attendu du membre
        const [memberRows] = await db.query('SELECT expected_amount FROM members WHERE id = ?', [member_id]);
        if (memberRows.length === 0) return res.status(404).json({ message: 'Membre non trouvé.' });
        const expected_amount = parseFloat(memberRows[0].expected_amount);

        // ALWAYS distribute starting from January (month 1) to find and fill any unpaid gaps
        let currentScanMonth = 1; 
        let remainingToDistribute = amount;
        const insertedPayments = [];

        while (remainingToDistribute > 0 && currentScanMonth <= 12) {
            // Combien a déjà été payé pour ce mois ?
            const [paidRows] = await db.query(
                'SELECT SUM(amount) as total FROM payments WHERE member_id = ? AND month = ? AND year = ?',
                [member_id, currentScanMonth, year]
            );
            const totalPaidThisMonth = parseFloat(paidRows[0].total || 0);
            
            // Combien reste-t-il à payer mathématiquement pour ce mois ?
            let currentMonthExpected = expected_amount;
            if (parseInt(year) === 2026 && currentScanMonth === 1) {
                currentMonthExpected = 0;
            }

            const leftToPayThisMonth = Math.max(0, currentMonthExpected - totalPaidThisMonth);
            
            let amountToInsertForThisMonth;
            
            if (currentScanMonth === 12) {
                // Si on est à la fin de l'année, on verse tout le reste ici (trop-perçu absorbé par décembre)
                amountToInsertForThisMonth = remainingToDistribute;
            } else {
                // Si le montant à distribuer couvre au moins le reste à payer de ce mois
                if (remainingToDistribute >= leftToPayThisMonth && leftToPayThisMonth > 0) {
                    amountToInsertForThisMonth = leftToPayThisMonth;
                } else if (remainingToDistribute < leftToPayThisMonth) {
                    amountToInsertForThisMonth = remainingToDistribute;
                } else {
                    // Mois déjà complètement payé ou exclu (0 attendu)
                    amountToInsertForThisMonth = 0;
                }
            }

            if (amountToInsertForThisMonth > 0) {
                const [result] = await db.query(
                    'INSERT INTO payments (member_id, month, year, amount) VALUES (?, ?, ?, ?)', 
                    [member_id, currentScanMonth, year, amountToInsertForThisMonth]
                );
                insertedPayments.push({ id: result.insertId, month: currentScanMonth, amount: amountToInsertForThisMonth });
                remainingToDistribute -= amountToInsertForThisMonth;
            }
            
            currentScanMonth++; // On passe au mois suivant pour combler les trous
        }

        res.status(201).json({ 
            message: 'Paiement enregistré avec succès (répartition automatique)', 
            details: insertedPayments
        });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur lors de l\'ajout du paiement avec répartition.' });
    }
});

// Récupérer le détail des paiements d'un membre pour un mois précis (utile pour l'admin si plusieurs versements)
router.get('/details', async (req, res) => {
    const { member_id, month, year } = req.query;
    try {
        const [payments] = await db.query(
            'SELECT * FROM payments WHERE member_id = ? AND month = ? AND year = ? ORDER BY created_at DESC',
            [member_id, month, year]
        );
        res.json(payments);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
});

// Supprimer un paiement (Protégé)
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        await db.query('DELETE FROM payments WHERE id = ?', [req.params.id]);
        res.json({ message: 'Paiement supprimé.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
});

module.exports = router;
