import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react';
import { useYear } from '../context/YearContext';

const MONTHS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];

const PublicDashboard = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAllMonths, setShowAllMonths] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [stats, setStats] = useState({ total_collected: 0, total_expected: 0, on_track: 0, late: 0 });
    const { selectedYear } = useYear();
    const currentMonthIndex = new Date().getMonth(); // 0-11

    const formatFCFA = (amount) => {
        return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount);
    };

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/members?year=${selectedYear}`);
                const data = response.data;
                setMembers(data);

                // Calcul des statistiques globales
                let collected = 0;
                let expected = 0;
                let onTrackList = 0;
                let lateList = 0;

                data.forEach(m => {
                    collected += m.yearlyTotalPaid;
                    expected += m.yearlyExpected;

                    // Simple logic: a member is late if they are not "paye" in the current month
                    const currentMonthStatus = m.months[currentMonthIndex + 1]?.status;
                    if (currentMonthStatus === 'paye' || currentMonthStatus === 'partiel' || currentMonthStatus === 'exclu') {
                        onTrackList++; 
                    } else {
                        lateList++;
                    }
                });

                setStats({ total_collected: collected, total_expected: expected, on_track: onTrackList, late: lateList });
                setLoading(false);
            } catch (err) {
                console.error('Failed to fetch members', err);
                setLoading(false);
            }
        };

        fetchMembers();
    }, [selectedYear, currentMonthIndex]);

    const renderBadge = (status) => {
        switch (status) {
            case 'paye': return <span className="badge paye">Payé</span>;
            case 'partiel': return <span className="badge partiel">Partiel</span>;
            case 'exclu': return <span className="badge" style={{ backgroundColor: 'var(--color-bg-section)', color: 'var(--color-text-muted)', border: '1px dashed var(--color-border)' }}>N/A</span>;
            default: return <span className="badge non_paye">Non payé</span>;
        }
    };

    // Déterminer les mois à afficher dynamique
    const getDefaultMonths = () => {
        let start = Math.max(0, currentMonthIndex - 2);
        return [start, start + 1, start + 2].filter(m => m <= 11);
    };

    const displayedMonths = showAllMonths
        ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
        : getDefaultMonths();

    // Filtre et pagination
    const filteredMembers = members.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
    const paginatedMembers = filteredMembers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // Reset de page si la recherche change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    if (loading) return <div className="container" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>Chargement des données...</div>;

    return (
        <div className="container" style={{ paddingBottom: 'var(--space-xl)' }}>
            <h1 style={{ textAlign: 'center' }}>État des Cotisations {selectedYear}</h1>
            <p style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                Vision globale du suivi mensuel des membres.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--grid-gap)', marginBottom: 'var(--space-xl)' }}>
                <div className="kpi-card">
                    <span className="label">Total Collecté</span>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{formatFCFA(stats.total_collected)}</div>
                </div>
                <div className="kpi-card kpi-card-secondary">
                    <span className="label">Reste à Collecter (Année)</span>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{formatFCFA(Math.max(0, stats.total_expected - stats.total_collected))}</div>
                </div>
                <div className="kpi-card kpi-card-secondary">
                    <span className="label">Membres</span>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{members.length}</div>
                </div>
            </div>

            <div className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                    <h3>Tableau de suivi</h3>
                    <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center' }}>
                        <input
                            type="text"
                            placeholder="Rechercher un membre..."
                            className="form-control"
                            style={{ width: '250px', padding: '8px 12px' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button onClick={() => setShowAllMonths(!showAllMonths)} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                            {showAllMonths ? <><EyeOff size={16} /> Voir moins (3 mois)</> : <><Eye size={16} /> Voir les 12 mois</>}
                        </button>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Membre</th>
                                <th>Mensuel Attendu</th>
                                {displayedMonths.map(i => (
                                    <th key={i}>{MONTHS[i]}</th>
                                ))}
                                <th>Total Année</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedMembers.map(member => (
                                <tr key={member.id}>
                                    <td>
                                        <div style={{ fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{member.name}</div>
                                    </td>
                                    <td>{formatFCFA(member.expected_amount)}</td>
                                    {displayedMonths.map(i => {
                                        const mData = member.months[i + 1];
                                        return (
                                            <td key={i}>
                                                <div style={{ marginBottom: '4px' }}>{renderBadge(mData.status)}</div>
                                                {mData.status === 'partiel' && (
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                                                        Reste: {formatFCFA(mData.leftToPay)}
                                                    </div>
                                                )}
                                            </td>
                                        );
                                    })}
                                    <td style={{ fontWeight: 'bold', color: 'var(--color-support-blue)' }}>
                                        {formatFCFA(member.yearlyTotalPaid)}
                                    </td>
                                </tr>
                            ))}
                            {paginatedMembers.length === 0 && (
                                <tr>
                                    <td colSpan={displayedMonths.length + 3} style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>Aucun membre trouvé.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-md)' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                            Page {currentPage} sur {totalPages}
                        </span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                                className="btn-secondary"
                                style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            >
                                Précédent
                            </button>
                            <button
                                className="btn-secondary"
                                style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            >
                                Suivant
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PublicDashboard;
