import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext(null);

const themePalettes = {
  dark: {
    base100: '#0C0A14',
    base200: '#141020',
    base300: '#211B33',
    baseContent: '#ECEAF5',
    primary: '#8B5CF6',
    secondary: '#ec4899',
    neutralContent: '#9A93B4',
    cardBorder: '#211B33',
    statusGreen: '#10B981',
    statusAmber: '#F59E0B',
  },
  light: {
    base100: '#FCFBFE',
    base200: '#F6F3FC',
    base300: '#EBE5F8',
    baseContent: '#181425',
    primary: '#8B5CF6',
    secondary: '#db2777',
    neutralContent: '#69628A',
    cardBorder: '#EBE5F8',
    statusGreen: '#15803D',
    statusAmber: '#B45309',
  },
};

export function AppProvider({ children }) {
  const [themeName, setThemeName] = useState('dark'); // Donna default brand is dark
  const [isAISpeaking, setIsAISpeaking] = useState(false);
  const [user, setUser] = useState({
    name: 'Elena Maya',
    email: 'elena@emayalabs.com',
    plan: 'Pro Member',
    avatarInitials: 'EM',
  });

  const toggleTheme = () => {
    setThemeName((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const updateUserInfo = (newData) => {
    setUser((prev) => ({ ...prev, ...newData }));
  };

  const colors = themePalettes[themeName];

  return (
    <AppContext.Provider
      value={{
        themeName,
        colors,
        toggleTheme,
        user,
        updateUserInfo,
        isAISpeaking,
        setIsAISpeaking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
