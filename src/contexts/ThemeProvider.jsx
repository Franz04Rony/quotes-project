// src/context/ThemeProvider.js
import { useState } from 'react';
import { ThemeContext } from './ThemeContext';

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  const themes = {
    dark: {
      '--bg-color': '#121212',
      '--header-bg': '#1E1E1E',
      '--text-color': '#FFFFFF',
      '--quote-box-border': '#FFFFFF',
      '--quote-text-color': '#FFFFFF',
      '--author-text-color': '#CCCCCC',
      '--icon-color': '#FFFFFF',
      '--nav-button-bg': 'transparent',
      '--nav-button-hover': '#333333'
    },
    rosePine: {
      '--bg-color': '#F9E8EB',
      '--header-bg': '#E8C3D0',
      '--text-color': '#5E405F',
      '--quote-box-border': '#9B6EA6',
      '--quote-text-color': '#5E405F',
      '--author-text-color': '#7D4E80',
      '--icon-color': '#9B6EA6',
      '--nav-button-bg': 'transparent',
      '--nav-button-hover': '#E8C3D0'
    },
    futurePunk: {
      '--bg-color': '#2A0D3F',
      '--header-bg': '#1A0526',
      '--text-color': '#00FF41',
      '--quote-box-border': '#00FF41',
      '--quote-text-color': '#FFFFFF',
      '--author-text-color': '#00FF41',
      '--icon-color': '#00FF41',
      '--nav-button-bg': 'transparent',
      '--nav-button-hover': '#3A1D4F'
    }
  };

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    const selectedTheme = themes[newTheme];
    for (const [property, value] of Object.entries(selectedTheme)) {
      document.documentElement.style.setProperty(property, value);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};