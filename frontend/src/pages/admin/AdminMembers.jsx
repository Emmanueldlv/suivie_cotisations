import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ChevronLeft, ChevronRight, Edit2, Trash2 } from 'lucide-react';

const AdminMembers = () => {
    const [members, setMembers] = useState([]);
    const [formData, setFormData] = useState({ name: '', expected_amount: '' });
    const [editingId, setEditingId] = useState(null);

    // Pagination et filtre
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const fetchMembers = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`http://localhost:5000/api/members`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMembers(response.data);
        } catch (err) {
            console.error('Erreur', err);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('adminToken');
        try {
            if (editingId) {
                await axios.put(`http://localhost:5000/api/members/${editingId}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post(`http://localhost:5000/api/members`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            setFormData({ name: '', expected_amount: '' });
            setEditingId(null);
            fetchMembers();
        } catch (err) {
            console.error('Erreur submission', err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce membre ? Tous ses paiements seront effacés.")) return;
        const token = localStorage.getItem('adminToken');
        try {
            await axios.delete(`http://localhost:5000/api/members/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchMembers();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (member) => {
        setEditingId(member.id);
        setFormData({ name: member.name, expected_amount: member.expected_amount });
    };

    const formatFCFA = (amount) => {
        return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount);
    };

    // Filtrage et Pagination
    const filteredMembers = members.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
    const paginatedMembers = filteredMembers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    // Reset page quand on cherche
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    return (
        <div>
            <h2>Gestion des Membres</h2>

            <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
                <h3>{editingId ? 'Modifier le membre' : 'Ajouter un nouveau membre'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <label className="label">Nom complet</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ width: '150px' }}>
                        <label className="label">Montant / mois (CFA)</label>
                        <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            value={formData.expected_amount}
                            onChange={(e) => setFormData({ ...formData, expected_amount: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary">
                        {editingId ? 'Enregistrer' : 'Ajouter'}
                    </button>
                    {editingId && (
                        <button type="button" className="btn-ghost" onClick={() => { setEditingId(null); setFormData({ name: '', expected_amount: '' }); }}>
                            Annuler
                        </button>
                    )}
                </form>
            </div>

            <div className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                    <h3 style={{ margin: 0 }}>Liste des membres</h3>
                    <input
                        type="text"
                        placeholder="Rechercher un membre..."
                        className="form-control"
                        style={{ width: '250px', padding: '8px 12px' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nom</th>
                                <th>Mensuel Attendu</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedMembers.map(m => (
                                <tr key={m.id}>
                                    <td>#{m.id}</td>
                                    <td><strong>{m.name}</strong></td>
                                    <td>{formatFCFA(m.expected_amount)}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button 
                                                className="btn-ghost" 
                                                style={{ padding: '8px', color: 'var(--color-azure)', backgroundColor: 'rgba(155, 214, 232, 0.1)', borderRadius: '8px' }} 
                                                onClick={() => handleEdit(m)}
                                                title="Modifier"
                                            >
                                                <Edit2 size={18} strokeWidth={1.75} />
                                            </button>
                                            <button 
                                                className="btn-ghost" 
                                                style={{ padding: '8px', color: 'var(--color-error)', backgroundColor: 'rgba(242, 56, 39, 0.1)', borderRadius: '8px' }} 
                                                onClick={() => handleDelete(m.id)}
                                                title="Supprimer"
                                            >
                                                <Trash2 size={18} strokeWidth={1.75} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {paginatedMembers.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>Aucun membre trouvé.</td>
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

export default AdminMembers;
