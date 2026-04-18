const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');

const config = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'suivi_cotisations'
};

async function updateAdmin() {
    try {
        const hash = await bcrypt.hash('Emmanuel1', 10);
        console.log('Hash généré:', hash);

        const connection = await mysql.createConnection(config);
        
        // Mettre à jour l'admin (en supposant que l'id=1 existe)
        await connection.query('UPDATE admins SET username = ?, password_hash = ? WHERE id = 1', ['LEBOUMA', hash]);
        
        // Si aucun admin n'existe, on en insère un
        const [rows] = await connection.query('SELECT * FROM admins');
        if(rows.length === 0) {
            await connection.query('INSERT INTO admins (username, password_hash) VALUES (?, ?)', ['LEBOUMA', hash]);
        }

        console.log('Administrateur mis à jour avec succès : LEBOUMA / Emmanuel1');
        await connection.end();
    } catch (err) {
        console.error('Erreur:', err);
    }
}

updateAdmin();
