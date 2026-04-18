import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const YearContext = createContext();

export const YearProvider = ({ children }) => {
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [loading, setLoading] = useState(true);

    const fetchYear = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/settings');
            if (response.data.app_year) {
                setSelectedYear(response.data.app_year);
            }
        } catch (err) {
            console.error('Erreur lors de la récupération de l\'année active:', err);
        } finally {
            setLoading(false);
        }
    };

    const updateYear = async (newYear) => {
        const token = localStorage.getItem('adminToken');
        if (!token) return;

        try {
            await axios.post('http://localhost:5000/api/settings', { app_year: newYear }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSelectedYear(newYear);
        } catch (err) {
            console.error('Erreur lors de la mise à jour de l\'année activée:', err);
            alert('Erreur lors de la sauvegarde de l\'année.');
        }
    };

    useEffect(() => {
        fetchYear();
    }, []);

    return (
        <YearContext.Provider value={{ selectedYear, updateYear, loading, refreshYear: fetchYear }}>
            {children}
        </YearContext.Provider>
    );
};

export const useYear = () => useContext(YearContext);
