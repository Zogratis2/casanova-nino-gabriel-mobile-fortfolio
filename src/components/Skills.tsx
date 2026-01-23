// src/components/Skills.tsx
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const theme = useTheme();
  if (!theme) return null;
  const { colors } = theme;
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Skills</Text>
      <View style={styles.tags}>
        {portfolioData.skills.map((skill) => (
          <View key={skill} style={[styles.tag, { backgroundColor: colors.background, borderColor: colors.primary }]}>
            <Text style={[styles.tagText, { color: colors.text }]}>{skill}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, marginVertical: 8 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  tagText: { fontSize: 14 },
});