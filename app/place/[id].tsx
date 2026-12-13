import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getPlaceById } from '@/data/places';

export default function PlaceDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string | string[] }>();
  const placeId = Array.isArray(id) ? id[0] : id;
  const place = getPlaceById(placeId);

  if (!place) {
    return (
      <View style={styles.notFound}>
        <Stack.Screen options={{ title: 'Не знайдено' }} />
        <Text style={styles.notFoundTitle}>Місце не знайдено</Text>
        <Text style={styles.notFoundHint}>
          Локацію з ідентифікатором «{placeId ?? '—'}» не знайдено в довіднику.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}>
          <Text style={styles.backButtonLabel}>← Назад</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: place.title }} />

      <Image
        source={{ uri: place.imageUrl }}
        style={styles.image}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />

      <View style={styles.body}>
        <View style={styles.badge}>
          <Text style={styles.badgeLabel}>{place.category}</Text>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title}>{place.title}</Text>
          <Text style={styles.rating}>★ {place.rating.toFixed(1)}</Text>
        </View>

        <Text style={styles.location}>📍 {place.location}</Text>

        <Text style={styles.description}>{place.description}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.back()}
        style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}>
        <Text style={styles.backButtonLabel}>← Повернутися до каталогу</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: 16,
  },
  body: {
    gap: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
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
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#0F172A',
  },
  rating: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#F59E0B',
  },
  location: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: '#0F172A',
  },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#2563EB',
  },
  buttonPressed: {
    backgroundColor: '#1D4ED8',
  },
  backButtonLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#F8FAFC',
  },
  notFoundTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#0F172A',
  },
  notFoundHint: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#64748B',
  },
});
