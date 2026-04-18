import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
            localStorage.setItem('adminToken', res.data.token);
            navigate('/admin');
        } catch (err) {
            setError('Identifiants incorrects.');
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: 'var(--color-bg-base)' }}>
            <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                    <h2 style={{ margin: 0, color: 'var(--color-text-primary)' }}>Administration</h2>
                    <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.85rem' }}>Famille ESSIGA</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="label">Nom d'utilisateur</label>
                        <input
                            type="text"
                            className="form-control"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group" style={{ marginBottom: 'var(--space-xl)' }}>
                        <label className="label">Mot de passe</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <div style={{ color: 'var(--color-error)', marginBottom: 'var(--space-md)', textAlign: 'center' }}>{error}</div>}

                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                        Se connecter
                    </button>

                    <div style={{ textAlign: 'center', marginTop: 'var(--space-lg)' }}>
                        <a href="/" style={{ color: 'var(--color-support-blue)', fontSize: '0.85rem' }}>Retour au site protégé</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
