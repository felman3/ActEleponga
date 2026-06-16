import { Image, Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

import { SkillChip } from './SkillChip';
import type { SkillIconName } from '@/constants/portfolio-data';

export interface SkillsMatrixSkill {
  id: string;
  name: string;
  icon: SkillIconName;
}

export interface SkillsMatrixCertification {
  id: string;
  name: string;
  image: ImageSourcePropType;
}

export interface SkillsMatrixProps {
  skills: SkillsMatrixSkill[];
  certifications: SkillsMatrixCertification[];
  onSelectCertification: (certification: SkillsMatrixCertification) => void;
}

export function SkillsMatrix({ skills, certifications, onSelectCertification }: SkillsMatrixProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeading}>
        <View style={styles.accentBar} />
        <Text style={styles.heading}>Skills</Text>
      </View>
      <View style={styles.chipRow}>
        {skills.map((skill) => (
          <SkillChip key={skill.id} label={skill.name} icon={skill.icon} />
        ))}
      </View>

      <View style={styles.sectionHeading}>
        <View style={styles.accentBar} />
        <Text style={styles.heading}>Certifications</Text>
      </View>
      <View style={styles.certList}>
        {certifications.map((certification) => (
          <Pressable
            key={certification.id}
            style={({ pressed }) => [styles.certCard, pressed && styles.certCardPressed]}
            onPress={() => onSelectCertification(certification)}>
            <Image source={certification.image} style={styles.certImage} />
            <Text style={styles.certName}>{certification.name}</Text>
            <View style={styles.certChevronWrap}>
              <Text style={styles.certChevron}>›</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    marginTop: 8,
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
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  certList: {
    gap: 12,
  },
  certCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    gap: 12,
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  certCardPressed: {
    opacity: 0.85,
  },
  certImage: {
    width: 56,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  certName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#11181C',
  },
  certChevronWrap: {
    width: 22,
    alignItems: 'center',
  },
  certChevron: {
    fontSize: 20,
    color: '#A6B1B7',
    fontWeight: '700',
  },
});
