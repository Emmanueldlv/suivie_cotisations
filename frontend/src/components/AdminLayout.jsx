import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { Users, CreditCard, LogOut, LayoutDashboard, Menu, X, Calendar } from 'lucide-react';
import { useYear } from '../context/YearContext';

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { selectedYear, updateYear } = useYear();

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/');
    };

    const isActive = (path) => {
        return location.pathname === path ? { color: 'var(--color-cta)', background: 'var(--color-bg-section)', borderRadius: '8px' } : { color: 'var(--color-text-secondary)' };
    };

    const years = [new Date().getFullYear() - 1, new Date().getFullYear(), new Date().getFullYear() + 1, new Date().getFullYear() + 2];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-bg-surface)', flexDirection: 'column' }}>
            {/* Mobile Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-md)', backgroundColor: 'var(--color-bg-surface)', color: 'var(--color-text-primary)', borderBottom: '1px solid var(--color-border-light)', '@media (min-width: 768px)': { display: 'none' } }} className="mobile-only-header">
                <span style={{ fontWeight: 'bold' }}>Admin Famille ESSIGA</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ background: 'none', border: 'none', color: 'var(--color-text-primary)' }}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
                {/* Sidebar */}
                <aside
                    style={{
                        width: '250px',
                        backgroundColor: 'var(--color-bg-base)',
                        borderRight: '1px solid var(--color-border-light)',
                        display: 'flex',
                        flexDirection: 'column',
                        position: 'absolute',
                        top: 0, bottom: 0, left: mobileMenuOpen ? 0 : '-250px',
                        zIndex: 10,
                        transition: 'left 0.3s ease',
                        '@media (min-width: 768px)': { position: 'static' }
                    }}
                    className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}
                >
                    <div style={{ padding: 'var(--space-lg)', borderBottom: '1px solid var(--color-border-light)' }}>
                        <div style={{ marginBottom: 'var(--space-md)' }}>
                            <h2 style={{ margin: 0, color: 'var(--color-text-primary)', fontSize: '1.25rem' }}>Administration</h2>
                            <span style={{ color: 'var(--color-cta)', fontSize: '0.75rem', fontWeight: 'bold' }}>FAMILLE ESSIGA</span>
                        </div>
                        
                        {/* Year Selector UI */}
                        <div style={{ padding: '8px 12px', backgroundColor: 'var(--color-mist)', borderRadius: '8px', border: '1px solid var(--color-border-light)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Calendar size={14} color="var(--color-cta)" />
                            <select 
                                value={selectedYear} 
                                onChange={(e) => updateYear(parseInt(e.target.value))}
                                style={{ border: 'none', background: 'transparent', color: 'var(--color-text-primary)', fontSize: '0.85rem', cursor: 'pointer', outline: 'none', width: '100%', fontWeight: '600' }}
                            >
                                {years.map(y => <option key={y} value={y}>Année {y}</option>)}
                            </select>
                        </div>
                    </div>

                    <nav style={{ flex: 1, padding: 'var(--space-md) 0' }}>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li>
                                <Link to="/admin" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 24px', textDecoration: 'none', ...isActive('/admin') }}>
                                    <LayoutDashboard size={20} /> Vue d'ensemble
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/membres" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 24px', textDecoration: 'none', ...isActive('/admin/membres') }}>
                                    <Users size={20} /> Membres
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/paiements" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 24px', textDecoration: 'none', ...isActive('/admin/paiements') }}>
                                    <CreditCard size={20} /> Paiements
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    <div style={{ padding: 'var(--space-lg)', borderTop: '1px solid var(--color-border-light)' }}>
                        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', background: 'none', border: 'none', color: 'var(--color-error)', cursor: 'pointer', fontFamily: "'Figtree', sans-serif", fontWeight: '600' }}>
                            <LogOut size={20} /> Déconnexion
                        </button>
                        <div style={{ marginTop: 'var(--space-md)' }}>
                            <Link to="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'underline', fontSize: '0.85rem' }}>Retour au site</Link>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main style={{ flex: 1, padding: 'var(--space-md)', overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>

            <style>{`
                .desktop-only-theme-toggle { display: none; }
                .sidebar { position: fixed; height: 100vh; z-index: 100; transition: left 0.3s ease; }
                @media (min-width: 768px) {
                    .mobile-only-header { display: none !important; }
                    .sidebar { position: static !important; display: flex !important; height: auto !important; min-height: 100vh; }
                    .desktop-only-theme-toggle { display: block; }
                    main { padding: var(--space-xl) !important; }
                }
            `}</style>
        </div>
    );
};

export default AdminLayout;
