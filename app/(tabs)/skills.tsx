import { useState } from 'react';
import { ScrollView, StyleSheet, type ImageSourcePropType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ImageViewerModal } from '@/components/ImageViewerModal';
import { SkillsMatrix } from '@/components/SkillsMatrix';
import { certifications, skills, type Certification } from '@/constants/portfolio-data';

export default function SkillsScreen() {
  const [selectedCertification, setSelectedCertification] = useState<Certification | null>(null);

  const modalImage: ImageSourcePropType | null = selectedCertification?.image ?? null;
  const modalCaption: string | null = selectedCertification?.name ?? null;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <SkillsMatrix
          skills={skills}
          certifications={certifications}
          onSelectCertification={setSelectedCertification}
        />
      </ScrollView>

      <ImageViewerModal
        visible={selectedCertification !== null}
        onClose={() => setSelectedCertification(null)}
        caption={modalCaption}
        image={modalImage}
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
    paddingBottom: 24,
  },
});
