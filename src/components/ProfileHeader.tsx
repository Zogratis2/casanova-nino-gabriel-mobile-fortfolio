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
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <Image
        source={portfolioData.photo}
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
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 3,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
  },
});