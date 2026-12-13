import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EventCard } from '@/components/EventCard';
import type { EventItem } from '@/types/event';

const CATEGORIES = ['Усі', 'IT', 'Музика', 'Спорт'] as const;

const EVENTS: EventItem[] = [
  {
    id: 'it-conference-2026',
    title: 'IT Conference 2026',
    location: 'Київ, КВЦ «Парковий»',
    date: '25 Вересня, 10:00',
    price: '1 500 ₴',
    description:
      'Головна технологічна подія року: доповіді про AI, продуктовий дизайн і хмарну архітектуру від провідних інженерів.',
    imageUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'music-night-live-session',
    title: 'Ніч музики: Live Session',
    location: 'Київ, Atlas',
    date: '3 Жовтня, 19:00',
    price: '800 ₴',
    description:
      'Живий виступ київських гуртів просто неба, лаунж-зона та барбекю у дворі клубу Atlas.',
    imageUrl:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'kyiv-marathon',
    title: 'Київський марафон',
    location: 'Київ, Оболонська набережна',
    date: '12 Жовтня, 08:00',
    price: '600 ₴',
    description:
      'Забіг уздовж Дніпра на дистанції 5, 10 та 21 км. Стартовий пакет, медаль фінішера та музичний супровід.',
    imageUrl:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80',
  },
];

const AVATAR_URL =
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80';

function getSelectedLabel(count: number) {
  if (count === 1) {
    return '1 подія';
  }
  if (count > 1 && count < 5) {
    return `${count} події`;
  }
  return `${count} подій`;
}

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('Усі');
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    () => new Set([EVENTS[0].id]),
  );

  const handleSelect = (event: EventItem) => {
    setSelectedIds((previous) => {
      if (previous.has(event.id)) {
        return previous;
      }
      const next = new Set(previous);
      next.add(event.id);
      return next;
    });
  };

  return (
    <View style={[styles.root, Platform.OS === 'web' && styles.rootWeb]}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Події у Києві</Text>
          <Image source={{ uri: AVATAR_URL }} style={styles.avatar} accessibilityLabel="Аватар" />
        </View>

        {/* Category chips */}
        <View style={styles.categories}>
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <Pressable
                key={category}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                onPress={() => setActiveCategory(category)}
                style={({ pressed }) => [
                  styles.chip,
                  isActive && styles.chipActive,
                  pressed && styles.chipPressed,
                ]}>
                <Text style={[styles.chipLabel, isActive && styles.chipLabelActive]}>
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Event list */}
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 16, padding: 16 }}>
          {EVENTS.map((event) => (
            <EventCard key={event.id} event={event} onSelect={handleSelect} />
          ))}
        </ScrollView>

        {/* Sticky footer */}
        <View style={styles.footer}>
          <Text style={styles.footerInfo}>Обрано: {getSelectedLabel(selectedIds.size)}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => console.log('Перейти до оплати:', selectedIds.size)}
            style={({ pressed }) => [styles.payButton, pressed && styles.payButtonPressed]}>
            <Text style={styles.payButtonLabel}>Перейти до оплати</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  rootWeb: {
    // Leave room for the absolute-positioned web tab bar.
    paddingTop: 64,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    color: '#111827',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E1E6',
  },
  categories: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  chipPressed: {
    opacity: 0.7,
  },
  chipLabel: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#60646C',
  },
  chipLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  footerInfo: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#60646C',
  },
  payButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#2563EB',
  },
  payButtonPressed: {
    opacity: 0.7,
  },
  payButtonLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
});
