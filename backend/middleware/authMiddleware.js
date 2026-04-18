const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
    }

    try {
        const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET || 'secret123'); // Fallback au cas où l'env est manquant
        req.admin = decoded;
        next();
    } catch (err) {
        res.status(400).json({ message: 'Token invalide.' });
    }
};

module.exports = verifyToken;
