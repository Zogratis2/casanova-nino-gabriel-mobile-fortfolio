import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const theme = useTheme();
  
  if (!theme) {
    return null;
  }
  
  const { colors } = theme;

  return (
    <>
      <StatusBar style="auto" />
      <HomeScreen />
    </>
  );
}