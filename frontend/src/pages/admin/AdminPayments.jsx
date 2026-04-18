import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, User, Wallet, Calendar, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { useYear } from '../../context/YearContext';

const MONTHS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];

const AdminPayments = () => {
    const [members, setMembers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMemberId, setSelectedMemberId] = useState(null);
    const [month, setMonth] = useState(new Date().getMonth() + 1);
    const { selectedYear } = useYear();
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(true);

    const formatFCFA = (amount) => {
        return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount);
    };

    const fetchMembers = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`http://localhost:5000/api/members?year=${selectedYear}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMembers(response.data);
            if (response.data.length > 0 && !selectedMemberId) {
                setSelectedMemberId(response.data[0].id);
            }
            setLoading(false);
        } catch (err) {
            console.error('Erreur fetch mem', err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, [selectedYear]);

    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e, customAmount = null) => {
        if (e) e.preventDefault();
        
        const finalAmount = customAmount !== null ? customAmount : amount;
        if (!finalAmount || parseFloat(finalAmount) <= 0) return;

        const token = localStorage.getItem('adminToken');
        try {
            await axios.post(`http://localhost:5000/api/payments`, {
                member_id: selectedMemberId,
                month,
                year: selectedYear,
                amount: finalAmount
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            setAmount('');
            fetchMembers(); // Rafraîchir pour voir les nouveaux statuts
            
            // Notification rapide (Option B)
            setSuccessMessage(`Paiement de ${formatFCFA(finalAmount)} enregistré !`);
            setTimeout(() => setSuccessMessage(''), 3000);
            
        } catch (err) {
            console.error('Erreur submission', err);
            alert('Erreur lors de l\'enregistrement.');
        }
    };

    const selectedMember = members.find(m => m.id === selectedMemberId);
    const selectedMonthData = selectedMember ? selectedMember.months[month] : null;
    
    const filteredMembers = members.filter(m => 
        m.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Effet pour pré-remplir le montant quand on change de membre ou de mois
    useEffect(() => {
        if (selectedMonthData) {
            setAmount(selectedMonthData.leftToPay.toString());
        }
    }, [selectedMemberId, month]);

    if (loading) return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Chargement...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
                <h2>Saisie Rapide des Paiements</h2>
                
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'white', padding: '4px 12px', borderRadius: '10px', border: '1px solid var(--color-border-light)' }}>
                        <Calendar size={18} style={{ marginRight: '8px', color: 'var(--color-cta)' }} />
                        <select 
                            className="form-control" 
                            style={{ border: 'none', background: 'transparent', padding: '8px', width: '130px', fontWeight: 'bold' }}
                            value={month}
                            onChange={(e) => setMonth(parseInt(e.target.value))}
                        >
                            {MONTHS.map((m, index) => {
                                const isJan2026 = selectedYear === 2026 && index === 0;
                                return (
                                    <option key={index + 1} value={index + 1} disabled={isJan2026}>
                                        {m} {isJan2026 ? '(Hors cycle)' : ''}
                                    </option>
                                );
                            })}
                        </select>
                        <div style={{ padding: '8px 12px', borderLeft: '1px solid var(--color-border-light)', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>
                            {selectedYear}
                        </div>
                    </div>
                    {selectedYear === 2026 && (
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-cta)', fontWeight: '500' }}>
                            * Année 2026 débutant en Février
                        </div>
                    )}
                </div>
            </div>

            <div className="split-view">
                {/* Liste des membres (Master) */}
                <div className="master-panel">
                    <div className="search-sticky">
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                            <input 
                                type="text" 
                                placeholder="Rechercher un membre..." 
                                className="form-control" 
                                style={{ paddingLeft: '40px' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="member-list-scroll">
                        {filteredMembers.map(m => {
                            const mStatus = m.months[month]?.status;
                            return (
                                <div 
                                    key={m.id} 
                                    className={`member-selection-item ${selectedMemberId === m.id ? 'active' : ''}`}
                                    onClick={() => setSelectedMemberId(m.id)}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: selectedMemberId === m.id ? 'var(--color-cta)' : 'var(--color-mist)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: selectedMemberId === m.id ? 'white' : 'var(--color-cta)' }}>
                                            <User size={18} />
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>{m.name}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{formatFCFA(m.expected_amount)} / mois</div>
                                        </div>
                                    </div>
                                    <div>
                                        {mStatus === 'paye' ? (
                                            <CheckCircle size={18} color="var(--color-success)" />
                                        ) : mStatus === 'partiel' ? (
                                            <AlertCircle size={18} color="var(--color-warning)" />
                                        ) : (
                                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-error)' }}></div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Zone d'action (Detail) */}
                <div className="detail-panel">
                    {successMessage && (
                        <div style={{ backgroundColor: 'var(--color-success)', color: 'white', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: '8px', animation: 'fadeIn 0.3s ease' }}>
                            <CheckCircle size={18} /> {successMessage}
                        </div>
                    )}
                    
                    {selectedMember ? (
                        <div className="card">
                            <div style={{ marginBottom: 'var(--space-xl)' }}>
                                <span className="label">Membre Sélectionné</span>
                                <h3 style={{ fontSize: '1.75rem', margin: '4px 0', color: 'var(--color-text-primary)' }}>{selectedMember.name}</h3>
                                <p style={{ fontSize: '0.9rem' }}>Suivi pour le mois de <strong>{MONTHS[month-1]} {selectedYear}</strong></p>
                            </div>

                            <div className="mini-kpi-grid">
                                <div className="mini-kpi">
                                    <span className="label" style={{ fontSize: '0.65rem' }}>Attendu</span>
                                    <div style={{ fontFamily: 'DM Mono', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>
                                        {formatFCFA(selectedMember.expected_amount)}
                                    </div>
                                </div>
                                <div className="mini-kpi">
                                    <span className="label" style={{ fontSize: '0.65rem' }}>Déjà versé</span>
                                    <div style={{ fontFamily: 'DM Mono', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>
                                        {formatFCFA(selectedMonthData?.total || 0)}
                                    </div>
                                </div>
                                <div className="mini-kpi" style={{ borderLeft: '3px solid var(--color-cta)', backgroundColor: 'var(--color-mist)' }}>
                                    <span className="label" style={{ fontSize: '0.65rem', color: 'var(--color-cta)' }}>Reste à payer</span>
                                    <div style={{ fontFamily: 'DM Mono', fontWeight: '900', color: 'var(--color-text-primary)', fontSize: '1.1rem' }}>
                                        {formatFCFA(selectedMonthData?.leftToPay || 0)}
                                    </div>
                                </div>
                            </div>

                            <form onSubmit={(e) => handleSubmit(e)}>
                                <div className="form-group" style={{ marginBottom: 'var(--space-md)' }}>
                                    <label className="label">Montant à encaisser (CFA)</label>
                                    <div style={{ position: 'relative' }}>
                                        <Wallet size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-cta)' }} />
                                        <input 
                                            type="number" 
                                            step="0.01"
                                            className="form-control" 
                                            style={{ paddingLeft: '48px', fontSize: '1.25rem', fontWeight: 'bold', height: '56px' }}
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="quick-actions-bar">
                                    <button 
                                        type="button" 
                                        className="btn-primary" 
                                        style={{ flex: 2, height: '56px' }}
                                        onClick={(e) => handleSubmit(null)}
                                        disabled={!amount || parseFloat(amount) <= 0}
                                    >
                                        Valider le paiement <ArrowRight size={20} />
                                    </button>
                                    
                                    {selectedMonthData && selectedMonthData.leftToPay > 0 && (
                                        <button 
                                            type="button" 
                                            className="btn-secondary" 
                                            style={{ flex: 1, padding: '0 16px' }}
                                            onClick={() => handleSubmit(null, selectedMonthData.leftToPay)}
                                        >
                                            Tout régler ({formatFCFA(selectedMonthData.leftToPay)})
                                        </button>
                                    )}
                                </div>
                            </form>
                            
                            <div style={{ marginTop: 'var(--space-xl)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg-base)', border: '1px dashed var(--color-border)' }}>
                                <p style={{ fontSize: '0.85rem', margin: 0 }}>
                                    <strong>Astuce :</strong> Le système remplit automatiquement les mois impayés par ordre chronologique (depuis Janvier) si vous versez un surplus.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)', color: 'var(--color-text-muted)' }}>
                            Sélectionnez un membre dans la liste pour saisir un paiement.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPayments;
