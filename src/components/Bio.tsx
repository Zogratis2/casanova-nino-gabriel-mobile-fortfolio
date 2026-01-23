// src/components/Bio.tsx
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { portfolioData } from '../data/portfolioData';

export default function Bio() {
  const theme = useTheme();
  if (!theme) return null;
  const { colors } = theme;
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>About Me</Text>
      <Text style={[styles.bio, { color: colors.textSecondary }]}>
        {portfolioData.bio}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, marginVertical: 16 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  bio: { fontSize: 16, lineHeight: 24 },
});