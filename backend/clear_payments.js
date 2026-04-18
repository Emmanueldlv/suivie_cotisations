const mysql = require('mysql2/promise');

const config = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'suivi_cotisations'
};

async function clearPayments() {
    try {
        const connection = await mysql.createConnection(config);
        
        console.log('Connexion à la base de données réussie.');
        console.log('Suppression de tous les paiements...');

        // Truncate remet aussi l'auto-increment des IDs à zéro, c'est plus propre
        await connection.query('TRUNCATE TABLE payments');
        
        console.log('✅ Tous les paiements ont été effacés avec succès. Les membres sont conservés.');
        await connection.end();
    } catch (err) {
        console.error('Erreur lors de la suppression des paiements:', err);
    }
}

clearPayments();
