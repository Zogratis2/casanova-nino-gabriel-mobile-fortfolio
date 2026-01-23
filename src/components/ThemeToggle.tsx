import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function ThemeToggle() {
  const themeContext = useTheme();
  
  if (!themeContext) return null;
  
  const { isDark, toggleTheme, colors } = themeContext;

  return (
    <TouchableOpacity 
      onPress={toggleTheme} 
      style={styles.button}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: colors.card }]}>
        <Text style={styles.emoji}>
          {isDark ? '☀️' : '🌙'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    top: 48,
    right: 20,
    zIndex: 10,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  emoji: {
    fontSize: 24,
  },
});