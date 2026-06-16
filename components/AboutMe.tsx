import { StyleSheet, Text, View } from 'react-native';

export interface AboutMeProps {
  bio: string;
}

export function AboutMe({ bio }: AboutMeProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeading}>
        <View style={styles.accentBar} />
        <Text style={styles.heading}>About Me</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.bio}>{bio}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  accentBar: {
    width: 4,
    height: 18,
    borderRadius: 2,
    backgroundColor: '#0A7EA4',
    marginRight: 8,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#11181C',
    letterSpacing: 0.2,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  bio: {
    fontSize: 15,
    lineHeight: 22,
    color: '#3A4348',
  },
});
