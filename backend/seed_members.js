const mysql = require('mysql2/promise');

const config = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'suivi_cotisations'
};

const names = [
    "Amadou Diallo", "Awa Ndoye", "Babacar Fall", "Bintou Traoré", "Cheikh Diop", 
    "Coumba Sylla", "Demba Ba", "Fatou Ndiaye", "Ibrahima Sarr", "Khadija Sow", 
    "Lamine Touré", "Mariama Cissé", "Moussa Keita", "Ndeye Fall", "Oumar Kane", 
    "Ousmane Sané", "Rokhaya Diouf", "Mamadou Lamine", "Seydou Kone", "Aminata Diagne", 
    "Kouamé Koffi", "Aya Konan", "Bénédicte Yao", "Cedric N'Guessan", "Sylvain Gbohouo", 
    "Emeline Kessié", "Franck Dja Djédjé", "Gisèle Ouattara", "Hervé Kassi", "Inès Bamba"
];

// Distribution
// 7 x 1000F
// 4 x 2000F
// 5 x 3000F
// 13 x 10000F
// 1 x 20000F

const distribution = [
    ...Array(7).fill(1000),
    ...Array(4).fill(2000),
    ...Array(5).fill(3000),
    ...Array(13).fill(10000),
    ...Array(1).fill(20000)
];

async function seed() {
    try {
        const connection = await mysql.createConnection(config);
        
        console.log('Connexion à la base de données réussie.');
        console.log('Ajout de 30 membres...');

        for (let i = 0; i < 30; i++) {
            const name = names[i];
            const amount = distribution[i];
            
            await connection.execute(
                'INSERT INTO members (name, expected_amount) VALUES (?, ?)', 
                [name, amount]
            );
        }
        
        console.log('✅ 30 membres ont été ajoutés avec succès !');
        await connection.end();
    } catch (err) {
        console.error('Erreur lors du seeding:', err);
    }
}

seed();
