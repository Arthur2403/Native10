import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';
import type { DestinationItem } from '@/types/destination';

export type DestinationCardProps = {
  item: DestinationItem;
  onPress?: () => void;
};

export function DestinationCard({ item, onPress }: DestinationCardProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.cardPressed,
      ]}>
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.image}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />

      {item.isFeatured && (
        <View style={[StyleSheet.absoluteFill, styles.imageOverlay]} pointerEvents="none">
          <View style={[styles.badge, { backgroundColor: colors.badge }]}>
            <Text style={[styles.badgeLabel, { color: colors.onPrimary }]}>TOP</Text>
          </View>
        </View>
      )}

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>

        <Text
          style={[styles.description, { color: colors.textSecondary }]}
          numberOfLines={2}
          ellipsizeMode="tail">
          {item.description}
        </Text>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.metaRow}>
          <Text
            style={[styles.location, { color: colors.textSecondary }]}
            numberOfLines={1}
            ellipsizeMode="tail">
            {item.location}
          </Text>
          <Text style={[styles.rating, { color: colors.text }]}>★ {item.rating.toFixed(1)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  cardPressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 12,
  },
  imageOverlay: {
    alignItems: 'flex-end',
    padding: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeLabel: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  content: {
    gap: 8,
    padding: 16,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  location: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  rating: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
});
