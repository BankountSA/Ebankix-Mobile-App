import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme } from '../styles/themes';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemTheme = useColorScheme(); // Detect system theme (light or dark)
  const [isLightTheme, setIsLightTheme] = useState(systemTheme === 'light');

  useEffect(() => {
    setIsLightTheme(systemTheme === 'light'); // Update when system theme changes
  }, [systemTheme]);

  const toggleTheme = () => {
    setIsLightTheme((prev) => !prev); // Allow manual toggle
  };

  const value = {
    theme: isLightTheme ? lightTheme : darkTheme,
    isLightTheme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
