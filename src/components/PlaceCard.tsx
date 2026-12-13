import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Place } from '@/data/places';

export type PlaceCardProps = {
  item: Place;
  onPress?: () => void;
};

export function PlaceCard({ item, onPress }: PlaceCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.title}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.image}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />

      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeLabel}>{item.category}</Text>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.rating}>★ {item.rating.toFixed(1)}</Text>
        </View>

        <Text style={styles.location} numberOfLines={1} ellipsizeMode="tail">
          📍 {item.location}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  cardPressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    height: 160,
  },
  content: {
    gap: 8,
    padding: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
  },
  badgeLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    color: '#2563EB',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#0F172A',
  },
  rating: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#F59E0B',
  },
  location: {
    fontSize: 13,
    lineHeight: 18,
    color: '#64748B',
  },
});
