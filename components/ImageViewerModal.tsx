import { Image, Modal, Pressable, StyleSheet, Text, type ImageSourcePropType } from 'react-native';

export interface ImageViewerModalProps {
  visible: boolean;
  onClose: () => void;
  caption: string | null;
  image: ImageSourcePropType | null;
}

export function ImageViewerModal({ visible, onClose, caption, image }: ImageViewerModalProps) {
  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.content} onPress={() => {}}>
          {image ? <Image source={image} style={styles.image} resizeMode="contain" /> : null}
          {caption ? <Text style={styles.caption}>{caption}</Text> : null}
          <Pressable style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeLabel}>Close</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 14, 17, 0.85)',
    padding: 24,
  },
  content: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 320,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
    marginBottom: 16,
  },
  caption: {
    fontSize: 15,
    fontWeight: '700',
    color: '#11181C',
    textAlign: 'center',
    marginBottom: 16,
  },
  closeButton: {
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
