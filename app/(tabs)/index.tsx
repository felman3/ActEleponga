import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AboutMe } from '@/components/AboutMe';
import { Header } from '@/components/Header';
import { profile } from '@/constants/portfolio-data';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={[]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header name={profile.name} tagline={profile.tagline} />
        <AboutMe bio={profile.bio} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FA',
  },
  content: {
    paddingBottom: 24,
  },
});
