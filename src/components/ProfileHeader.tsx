import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { portfolioData } from '../data/portfolioData';

export default function ProfileHeader() {
  const theme = useTheme();

  if (!theme) {
    return null;
  }

  const { colors } = theme;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: portfolioData.photo }}
        style={[styles.photo, { borderColor: colors.primary }]}
      />

      <Text style={[styles.name, { color: colors.text }]}>
        {portfolioData.name}
      </Text>

      <Text style={[styles.role, { color: colors.textSecondary }]}>
        {portfolioData.role}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
  },
  role: {
    fontSize: 14,
    marginTop: 4,
  },
});
