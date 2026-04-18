import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Shield, Home } from 'lucide-react';
import { useYear } from '../context/YearContext';

const Layout = () => {
    const { selectedYear } = useYear();

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <header style={{ backgroundColor: 'var(--color-bg-surface)', padding: 'var(--space-md) 0', borderBottom: '1px solid var(--color-bg-section)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ margin: 0, color: 'var(--color-text-primary)', fontSize: '1.5rem' }}>Famille ESSIGA</h2>
                        <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Suivi des Cotisations — <strong>Campagne {selectedYear}</strong></span>
                    </div>
                    <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                        <Link to="/" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                            <Home size={16} /> Accueil
                        </Link>
                        <Link to="/admin" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                            <Shield size={16} /> Espace Admin
                        </Link>
                    </nav>
                </div>
            </header>

            <main style={{ flex: 1, padding: 'var(--space-xl) 0' }}>
                <Outlet />
            </main>

            <footer style={{ backgroundColor: 'var(--color-text-primary)', color: 'var(--color-bg-surface)', padding: 'var(--space-lg) 0', textAlign: 'center' }}>
                <div className="container">
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-bg-deep)' }}>&copy; {selectedYear} Famille ESSIGA. Suivi des contributions mensuelles.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
