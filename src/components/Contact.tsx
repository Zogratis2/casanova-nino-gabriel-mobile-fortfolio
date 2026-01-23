import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { portfolioData } from '../data/portfolioData';

const ICON_MAP: Record<string, string> = {
  email: '📧',
  github: '🐙',
  linkedin: '💼',
  twitter: '🐦',
  facebook: '📘',
  website: '🌐',
};

export default function Contact() {
  const theme = useTheme();
  if (!theme) return null;
  const { colors } = theme;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Get in Touch</Text>
      <View style={styles.icons}>
        {Object.entries(portfolioData.contact).map(([key, value]) => (
          <TouchableOpacity
            key={key}
            style={[styles.iconButton, { backgroundColor: colors.card }]}
            onPress={() => {
              if (key === 'email') {
                Linking.openURL(`mailto:${value}`);
              } else {
                Linking.openURL(value);
              }
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{ICON_MAP[key] || '🔗'}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 24, 
    alignItems: 'center' 
  },
  title: { 
    fontSize: 22, 
    fontWeight: '700', 
    marginBottom: 24 
  },
  icons: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'center', 
    gap: 16 
  },
  iconButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  emoji: {
    fontSize: 28,
  },
});