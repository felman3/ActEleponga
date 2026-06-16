import { useState } from 'react';
import {
  Image,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type ImageSourcePropType,
} from 'react-native';

import { ImageViewerModal } from './ImageViewerModal';

export interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  url: string;
  images: ImageSourcePropType[];
}

const IMAGE_ASPECT_RATIO = 1918 / 867;

export function ProjectCard({ title, description, techStack, url, images }: ProjectCardProps) {
  const { width: windowWidth } = useWindowDimensions();
  const galleryWidth = windowWidth - 48;
  const galleryHeight = galleryWidth / IMAGE_ASPECT_RATIO;
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / galleryWidth);
    setActiveIndex(index);
  };

  return (
    <View style={styles.card}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={{ width: galleryWidth, height: galleryHeight }}>
        {images.map((image, index) => (
          <Pressable key={index} onPress={() => setViewerVisible(true)}>
            <Image
              source={image}
              style={{ width: galleryWidth, height: galleryHeight, backgroundColor: '#E6ECEF' }}
              resizeMode="contain"
            />
          </Pressable>
        ))}
      </ScrollView>

      {images.length > 1 ? (
        <View style={styles.dotRow}>
          {images.map((_, index) => (
            <View key={index} style={[styles.dot, index === activeIndex && styles.dotActive]} />
          ))}
        </View>
      ) : null}

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.tagRow}>
          {techStack.map((tech) => (
            <View key={tech} style={styles.tag}>
              <Text style={styles.tagLabel}>{tech}</Text>
            </View>
          ))}
        </View>
        <Pressable onPress={() => Linking.openURL(url)} style={styles.linkButton}>
          <Text style={styles.linkLabel}>View Project</Text>
        </Pressable>
      </View>

      <ImageViewerModal
        visible={viewerVisible}
        onClose={() => setViewerVisible(false)}
        caption={title}
        image={images[activeIndex] ?? null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  dotRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 10,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#C9D3D8',
  },
  dotActive: {
    backgroundColor: '#0A7EA4',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#11181C',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#3A4348',
    marginBottom: 12,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 14,
  },
  tag: {
    backgroundColor: '#E6F2F7',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  tagLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0A7EA4',
  },
  linkButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#0A7EA4',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  linkLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
