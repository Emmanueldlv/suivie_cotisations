import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, AlertCircle, TrendingUp, Wallet, Target, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useYear } from '../../context/YearContext';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ total_collected: 0, total_expected: 0, membersCount: 0, late: 0, fullyPaid: 0 });
    const { selectedYear } = useYear();
    const currentMonthIndex = new Date().getMonth();
    const navigate = useNavigate();

    const formatFCFA = (amount) => {
        return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('adminToken');
                const response = await axios.get(`http://localhost:5000/api/members?year=${selectedYear}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                const data = response.data;
                
                let collected = 0;
                let expected = 0;
                let lateList = 0;
                let fullyPaidList = 0;

                data.forEach(m => {
                    collected += m.yearlyTotalPaid;
                    expected += m.yearlyExpected;
                    
                    const currentMonthStatus = m.months[currentMonthIndex + 1]?.status;
                    if (currentMonthStatus !== 'paye' && currentMonthStatus !== 'partiel' && currentMonthStatus !== 'exclu') {
                        lateList++;
                    }
                    if (currentMonthStatus === 'paye' || currentMonthStatus === 'exclu') {
                        fullyPaidList++;
                    }
                });

                setStats({ 
                    total_collected: collected, 
                    total_expected: expected, 
                    membersCount: data.length, 
                    late: lateList,
                    fullyPaid: fullyPaidList
                });
            } catch (err) {
                if (err.response && err.response.status === 401) {
                    navigate('/admin/login');
                }
            }
        };

        fetchData();
    }, [selectedYear, currentMonthIndex, navigate]);

    const collectionProgress = stats.total_expected > 0 ? (stats.total_collected / stats.total_expected) * 100 : 0;

    return (
        <div style={{ paddingBottom: 'var(--space-2xl)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--grid-gap)', marginBottom: 'var(--grid-gap)' }}>
                {/* Collecte globale */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="label" style={{ margin: 0 }}>Total Collecté</span>
                        <div style={{ backgroundColor: 'var(--color-mist)', padding: '10px', borderRadius: '12px', color: 'var(--color-cta)' }}>
                            <TrendingUp size={22} />
                        </div>
                    </div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: 'var(--color-text-primary)', fontFamily: "'DM Mono', monospace", lineHeight: 1 }}>
                        {formatFCFA(stats.total_collected)}
                    </div>
                    <div style={{ marginTop: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '6px', fontWeight: 600 }}>
                            <span>Progression annuelle</span>
                            <span>{collectionProgress.toFixed(1)}%</span>
                        </div>
                        <div style={{ height: '8px', backgroundColor: 'var(--color-mist)', borderRadius: '99px', overflow: 'hidden' }}>
                            <div style={{ width: `${Math.min(collectionProgress, 100)}%`, height: '100%', backgroundColor: 'var(--color-cta)', borderRadius: '99px', transition: 'width 1s ease-out' }}></div>
                        </div>
                    </div>
                </div>

                {/* Objectif Annuel */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="label" style={{ margin: 0 }}>Objectif Annuel</span>
                        <div style={{ backgroundColor: 'rgba(155, 214, 232, 0.2)', padding: '10px', borderRadius: '12px', color: 'var(--color-azure)' }}>
                            <Target size={22} />
                        </div>
                    </div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: 'var(--color-text-secondary)', fontFamily: "'DM Mono', monospace", lineHeight: 1 }}>
                        {formatFCFA(stats.total_expected)}
                    </div>
                    <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                        <Wallet size={16} /> 
                        <span>Reste à collecter: <strong>{formatFCFA(Math.max(0, stats.total_expected - stats.total_collected))}</strong></span>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--grid-gap)' }}>
                {/* Membres à jour */}
                <div className="card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div>
                            <span className="label" style={{ margin: 0 }}>Membres à jour</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Ce mois-ci</span>
                        </div>
                        <div style={{ backgroundColor: 'rgba(82, 196, 160, 0.15)', padding: '10px', borderRadius: '12px', color: 'var(--color-success)' }}>
                            <Users size={22} />
                        </div>
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>
                        {stats.fullyPaid} <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>/ {stats.membersCount}</span>
                    </div>
                </div>

                {/* En retard */}
                <div className="card" style={{ borderLeft: '4px solid var(--color-error)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div>
                            <span className="label" style={{ margin: 0, color: 'var(--color-error)' }}>En retard</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Ce mois-ci</span>
                        </div>
                        <div style={{ backgroundColor: 'rgba(224, 90, 107, 0.15)', padding: '10px', borderRadius: '12px', color: 'var(--color-error)' }}>
                            <AlertCircle size={22} />
                        </div>
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>
                        {stats.late} <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>membres</span>
                    </div>
                </div>
            </div>
            
        </div>
    );
};

export default AdminDashboard;
