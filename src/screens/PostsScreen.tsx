import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
  type AppStateStatus,
} from 'react-native';

import { OfflineNotice } from '@/components/OfflineNotice';
import { PostCard } from '@/components/PostCard';
import { useFetch } from '@/hooks/useFetch';
import type { Post } from '@/types/post';

const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=15';

export default function PostsScreen() {
  const { data, isLoading, error, refetch } = useFetch<Post[]>(API_URL);
  const [posts, setPosts] = useState<Post[]>([]);
  const appState = useRef<AppStateStatus>(AppState.currentState as AppStateStatus);

  // Keep local state in sync with fresh server data while preserving local edits
  // (deletions/likes) between re-renders.
  useEffect(() => {
    if (data) {
      // Syncing fetched data into local state is intentional: it lets deletions
      // be applied on top of the server response while keeping local edits.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPosts(data);
    }
  }, [data]);

  // Refresh posts when the app returns from the background.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      const wasInactive = appState.current === 'background' || appState.current === 'inactive';

      if (wasInactive && nextAppState === 'active') {
        refetch();
      }

      appState.current = nextAppState;
    });

    return () => subscription.remove();
  }, [refetch]);

  const handleDelete = useCallback((id: number) => {
    setPosts((current) => current.filter((post) => post.id !== id));
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Post }) => <PostCard post={item} onDelete={handleDelete} />,
    [handleDelete],
  );

  if (isLoading && posts.length === 0) {
    return (
      <View style={styles.screen}>
        <OfflineNotice />
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.loadingText}>Завантаження постів...</Text>
        </View>
      </View>
    );
  }

  if (error && posts.length === 0) {
    return (
      <View style={styles.screen}>
        <OfflineNotice />
        <View style={styles.centered}>
          <Text style={styles.errorTitle}>Не вдалося завантажити пости</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={refetch}
            style={({ pressed }) => [styles.retryButton, pressed && styles.retryButtonPressed]}>
            <Text style={styles.retryLabel}>Повторити спробу</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <OfflineNotice />
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refetch}
            tintColor="#2563EB"
            colors={['#2563EB']}
          />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Постів поки немає</Text>
            <Text style={styles.emptyText}>Потягніть список вниз, щоб оновити дані.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  loadingText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
  },
  errorTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#0F172A',
  },
  errorText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#64748B',
  },
  retryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#2563EB',
  },
  retryButtonPressed: {
    backgroundColor: '#1D4ED8',
  },
  retryLabel: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  listContent: {
    gap: 12,
    padding: 16,
    paddingBottom: 32,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#64748B',
  },
});
