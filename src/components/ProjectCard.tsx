// src/components/ProjectCard.tsx
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import type { Project } from '../data/portfolioData';

type Props = { project: Project };

export default function ProjectCard({ project }: Props) {
  const theme = useTheme();
  if (!theme) return null;
  const { colors } = theme;

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {project.title}
      </Text>

      <Text style={[styles.desc, { color: colors.textSecondary }]}>
        {project.description}
      </Text>

      <View style={styles.techContainer}>
        {project.technologies.map((tech) => (
          <View
            key={tech}
            style={[
              styles.tech,
                { backgroundColor: 'rgba(13,110,253,0.15)' },
            ]}
          >
            <Text style={[styles.techText, { color: colors.primary }]}>
              {tech}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  desc: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tech: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  techText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
