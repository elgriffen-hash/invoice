import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeType = 'light' | 'dark';

export interface AppColors {
    background: string;
    card: string;
    text: string;
    border: string;
    primary: string;
}

interface ThemeContextProps {
    theme: ThemeType;
    toggleTheme: () => void;
    colors: AppColors;
}

const lightColors: AppColors = {
    background: '#ffffff',
    card: '#f8fafc',
    text: '#22313f',
    border: '#d1d5db',
    primary: '#6c4ab6',
};

const darkColors: AppColors = {
    background: '#0f172a',
    card: '#1e293b',
    text: '#ffffff',
    border: '#334155',
    primary: '#8b5cf6',
};

const ThemeContext = createContext<ThemeContextProps>({
    theme: 'light',
    toggleTheme: () => { },
    colors: lightColors,
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<ThemeType>('light');

    useEffect(() => {
        const loadTheme = async () => {
            const saved = await AsyncStorage.getItem('appTheme');
            if (saved === 'light' || saved === 'dark') {
                setTheme(saved);
            }
        };
        loadTheme();
    }, []);

    const toggleTheme = async () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        await AsyncStorage.setItem('appTheme', newTheme);
    };

    const colors = theme === 'dark' ? darkColors : lightColors;

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);