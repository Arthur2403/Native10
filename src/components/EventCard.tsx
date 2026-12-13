import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import type { EventItem } from '@/types/event';

export type EventCardProps = {
  event: EventItem;
  onSelect?: (event: EventItem) => void;
};

export function EventCard({ event, onSelect }: EventCardProps) {
  const handlePress = () => {
    console.log('Подію обрано:', event.title);
    onSelect?.(event);
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: event.imageUrl }}
        style={styles.image}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {event.title}
        </Text>

        <Text style={styles.description} numberOfLines={2} ellipsizeMode="tail">
          {event.description}
        </Text>

        <Text style={styles.meta} numberOfLines={1} ellipsizeMode="tail">
          Ціна: <Text style={styles.price}>{event.price}</Text> • {event.date}
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Детальніше: ${event.title}`}
          onPress={handlePress}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonLabel}>Детальніше</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    boxShadow: '0px 4px 16px rgba(17, 24, 39, 0.08)',
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 16,
  },
  content: {
    gap: Spacing.two,
    padding: Spacing.three,
  },
  title: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#111827',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    color: '#60646C',
  },
  meta: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#60646C',
  },
  price: {
    color: '#2563EB',
    fontWeight: '700',
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: Spacing.one,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 8,
    backgroundColor: '#2563EB',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
});
