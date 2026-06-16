import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View } from 'react-native';

import type { SkillIconName } from '@/constants/portfolio-data';

export interface SkillChipProps {
  label: string;
  icon: SkillIconName;
}

export function SkillChip({ label, icon }: SkillChipProps) {
  return (
    <View style={styles.chip}>
      <MaterialCommunityIcons name={icon} size={16} color="#0A7EA4" style={styles.icon} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F2F7',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A7EA4',
  },
});
