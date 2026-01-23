import React, { createContext, useContext, useState } from 'react';

interface Colors {
  primary: string;
  card: string;
  text: string;
  textSecondary: string;
  background: string;
  border: string;
}

interface ThemeContextProps {
  isDark: boolean;
  toggleTheme: () => void;
  colors: Colors;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  const colors: Colors = {
    primary: isDark ? '#60A5FA' : '#60A5FA',
    card: isDark ? '#1a1a1a' : '#ffffff',
    text: isDark ? '#ffffff' : '#000000',
    textSecondary: isDark ? '#cccccc' : '#666666',
    background: isDark ? '#000000' : '#f8f8f8',
    border: isDark ? '#333333' : '#e0e0e0',
  };

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}