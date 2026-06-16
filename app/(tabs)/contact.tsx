import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ContactModal } from '@/components/ContactModal';
import { contactInfo } from '@/constants/portfolio-data';

export default function ContactScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Text style={styles.heading}>Let&apos;s Connect</Text>
          <Text style={styles.subheading}>
            Have a project in mind or just want to say hi? Reach out below.
          </Text>
        </View>

        <Pressable style={styles.contactButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.contactButtonLabel}>Contact Me</Text>
        </Pressable>
      </ScrollView>

      <ContactModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        email={contactInfo.email}
        phone={contactInfo.phone}
        github={contactInfo.github}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FA',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: 'center',
  },
  intro: {
    alignItems: 'center',
    marginBottom: 32,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#11181C',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 15,
    lineHeight: 22,
    color: '#3A4348',
    textAlign: 'center',
  },
  contactButton: {
    backgroundColor: '#0A7EA4',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  contactButtonLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
