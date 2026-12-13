import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DestinationCard } from '@/components/DestinationCard';
import { CATEGORIES, DESTINATIONS } from '@/data/destinations';
import { useTheme } from '@/theme/ThemeProvider';
import type { DestinationItem } from '@/types/destination';

export default function CatalogScreen() {
  const { theme, colors, toggleTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0]);
  const [refreshing, setRefreshing] = useState(false);

  const filteredData = useMemo(
    () =>
      activeCategory === 'Усі'
        ? DESTINATIONS
        : DESTINATIONS.filter((destination) => destination.category === activeCategory),
    [activeCategory],
  );

  const renderItem = useCallback(
    ({ item }: { item: DestinationItem }) => (
      <DestinationCard
        item={item}
        onPress={() => console.log('Обрано місце:', item.title)}
      />
    ),
    [],
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 800);
  }, []);

  const resetFilter = useCallback(() => {
    setActiveCategory(CATEGORIES[0]);
  }, []);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Каталог місць</Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Перемкнути тему"
            onPress={toggleTheme}
            style={({ pressed }) => [
              styles.themeToggle,
              { backgroundColor: colors.surface, borderColor: colors.border },
              pressed && styles.pressed,
            ]}>
            <Text style={[styles.themeToggleLabel, { color: colors.text }]}>
              {theme === 'light' ? '☀️ Світла' : '🌙 Темна'}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}>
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
                  {
                    backgroundColor: isActive ? colors.primary : colors.surface,
                    borderColor: isActive ? colors.primary : colors.border,
                  },
                  pressed && styles.pressed,
                ]}>
                <Text
                  style={[
                    styles.chipLabel,
                    { color: isActive ? colors.onPrimary : colors.textSecondary },
                  ]}>
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <FlatList
          style={{ flex: 1 }}
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={ItemSeparator}
          ListHeaderComponent={
            <Text style={[styles.resultCount, { color: colors.textSecondary }]}>
              Знайдено: {filteredData.length} місць
            </Text>
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                Нічого не знайдено
              </Text>
              <Text style={[styles.emptyHint, { color: colors.textSecondary }]}>
                Спробуйте обрати іншу категорію або скиньте фільтр.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={resetFilter}
                style={({ pressed }) => [
                  styles.emptyButton,
                  { backgroundColor: colors.primary },
                  pressed && { backgroundColor: colors.primaryPressed },
                ]}>
                <Text style={[styles.emptyButtonLabel, { color: colors.onPrimary }]}>
                  Скинути фільтр
                </Text>
              </Pressable>
            </View>
          }
          contentContainerStyle={[
            styles.listContent,
            filteredData.length === 0 && styles.listContentEmpty,
          ]}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
        />
      </SafeAreaView>
    </View>
  );
}

function ItemSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    ...(Platform.OS === 'web' ? { paddingTop: 64 } : null),
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
  },
  themeToggle: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  themeToggleLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
  chipsContent: {
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipLabel: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  resultCount: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    marginBottom: 12,
  },
  separator: {
    height: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 24,
  },
  emptyTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyHint: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  emptyButtonLabel: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
});
