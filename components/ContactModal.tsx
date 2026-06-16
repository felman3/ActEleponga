import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Linking, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

export interface ContactModalProps {
  visible: boolean;
  onClose: () => void;
  email: string;
  phone: string;
  github: string;
}

export function ContactModal({ visible, onClose, email, phone, github }: ContactModalProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.heading}>Get in Touch</Text>

          <Pressable style={styles.row} onPress={() => Linking.openURL(`mailto:${email}`)}>
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons name="email" size={20} color="#0A7EA4" />
            </View>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>Email</Text>
              <Text style={styles.rowValue}>{email}</Text>
            </View>
          </Pressable>

          <Pressable style={styles.row} onPress={() => Linking.openURL(`tel:${phone}`)}>
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons name="phone" size={20} color="#0A7EA4" />
            </View>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>Phone</Text>
              <Text style={styles.rowValue}>{phone}</Text>
            </View>
          </Pressable>

          <Pressable style={[styles.row, styles.rowLast]} onPress={() => Linking.openURL(github)}>
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons name="github" size={20} color="#0A7EA4" />
            </View>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>GitHub</Text>
              <Text style={styles.rowValue}>{github}</Text>
            </View>
          </Pressable>

          <Pressable style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeLabel}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(8, 14, 17, 0.6)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 19,
    fontWeight: '700',
    color: '#11181C',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E6F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#687076',
    marginBottom: 2,
  },
  rowValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#11181C',
  },
  closeButton: {
    marginTop: 20,
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: '#F0F4F6',
  },
  closeLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#11181C',
  },
});
