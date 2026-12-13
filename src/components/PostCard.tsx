import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { PostCardProps } from '@/types/post';

export function PostCard({ post, onDelete }: PostCardProps) {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked((liked) => !liked);
    setLikes((count) => (isLiked ? Math.max(0, count - 1) : count + 1));
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title} numberOfLines={2}>
        {post.title}
      </Text>

      <Text style={styles.body} numberOfLines={3}>
        {post.body}
      </Text>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isLiked ? 'Прибрати вподобання' : 'Вподобати пост'}
          accessibilityState={{ selected: isLiked }}
          onPress={handleLike}
          style={({ pressed }) => [styles.likeButton, pressed && styles.pressed]}>
          <Text style={[styles.likeLabel, isLiked && styles.likeLabelActive]}>
            {isLiked ? '♥' : '♡'} {likes}
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Видалити пост"
          onPress={() => onDelete(post.id)}
          style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}>
          <Text style={styles.deleteLabel}>Видалити</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 4,
  },
  likeButton: {
    minWidth: 64,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  likeLabel: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#64748B',
  },
  likeLabelActive: {
    color: '#DC2626',
  },
  deleteButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
  },
  deleteLabel: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#B91C1C',
  },
  pressed: {
    opacity: 0.7,
  },
});
