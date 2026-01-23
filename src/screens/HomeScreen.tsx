import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import ProfileHeader from '../components/ProfileHeader';
import Bio from '../components/Bio';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import ProjectCard from '../components/ProjectCard';
import ThemeToggle from '../components/ThemeToggle';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../theme/ThemeContext';

export default function HomeScreen() {
  const theme = useTheme();
  
  if (!theme) {
    return null;
  }
  
  const { colors } = theme;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ThemeToggle />
      
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
        <ProfileHeader />
        <Bio />
        <Skills />
        
        <View style={styles.projectsHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Projects</Text>
        </View>
        
        <FlatList
          data={portfolioData.projects}
          renderItem={({ item }) => <ProjectCard project={item} />}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.projectsList}
        />
        
        <Contact />
        
        {/* Extra bottom space */}
        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1 },
  projectsHeader: {
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  projectsList: {
    paddingBottom: 20,
  },
});