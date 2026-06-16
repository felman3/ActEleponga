import { Image, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

// Swap this single source to replace the avatar with a real photo later.
const AVATAR_SOURCE: ImageSourcePropType = require('../assets/images/avatar/avatar.jpg');

export interface HeaderProps {
  name: string;
  tagline: string;
}

export function Header({ name, tagline }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.banner} />
      <View style={styles.avatarWrap}>
        <Image source={AVATAR_SOURCE} style={styles.avatar} />
      </View>
      <Text style={styles.name}>{name}</Text>
      <View style={styles.taglinePill}>
        <Text style={styles.tagline}>{tagline}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingBottom: 24,
  },
  banner: {
    width: '100%',
    height: 120,
    backgroundColor: '#0A7EA4',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  avatarWrap: {
    marginTop: -56,
    padding: 4,
    borderRadius: 64,
    backgroundColor: '#FFFFFF',
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#E2E8F0',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#11181C',
    marginTop: 16,
    marginBottom: 8,
  },
  taglinePill: {
    backgroundColor: '#E6F2F7',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '600',
    fontStyle: 'italic',
    color: '#0A7EA4',
  },
});
