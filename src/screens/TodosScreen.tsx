import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAddTodoMutation, useGetTodosQuery } from '@/services/todosApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addTodo, removeTodo, toggleTodo } from '@/store/slices/todosSlice';
import type { Todo } from '@/types/todo';

export default function TodosScreen() {
  const dispatch = useAppDispatch();
  const localItems = useAppSelector((state) => state.todos.items);

  const [localTitle, setLocalTitle] = useState('');
  const [serverTitle, setServerTitle] = useState('');

  const {
    data: serverTodos = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetTodosQuery();
  const [addTodoToServer, { isLoading: isAddingTodo }] = useAddTodoMutation();

  const handleAddLocal = () => {
    const title = localTitle.trim();

    if (!title) {
      return;
    }

    dispatch(addTodo({ id: Date.now(), title, completed: false, userId: 1 }));
    setLocalTitle('');
  };

  const handleAddServer = async () => {
    const title = serverTitle.trim();

    if (!title) {
      return;
    }

    try {
      await addTodoToServer({ title, completed: false, userId: 1 }).unwrap();
      setServerTitle('');
    } catch {
      // Keep the entered title so the user can retry.
    }
  };

  const renderServerTodo = ({ item }: { item: Todo }) => {
    const isSaved = localItems.some((local) => local.id === item.id);

    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={styles.status}>{item.completed ? '✅ Виконано' : '❌ Не виконано'}</Text>

        {isSaved ? (
          <View style={styles.savedRow}>
            <Text style={styles.savedLabel}>Збережено</Text>
            <View style={styles.cardActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Перемкнути виконання"
                onPress={() => dispatch(toggleTodo(item.id))}
                style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
                <Text style={styles.secondaryLabel}>Перемкнути</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Видалити локальне завдання"
                onPress={() => dispatch(removeTodo(item.id))}
                style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}>
                <Text style={styles.deleteLabel}>Видалити</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => dispatch(addTodo(item))}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryLabel}>Зберегти локально</Text>
          </Pressable>
        )}
      </View>
    );
  };

  const header = (
    <View style={styles.header}>
      <View style={styles.block}>
        <Text style={styles.blockTitle}>Додати локально</Text>
        <Text style={styles.counter}>Локально — {localItems.length}</Text>

        <TextInput
          style={styles.input}
          placeholder="Назва завдання"
          placeholderTextColor="#94A3B8"
          value={localTitle}
          onChangeText={setLocalTitle}
          onSubmitEditing={handleAddLocal}
          returnKeyType="done"
        />

        <Pressable
          accessibilityRole="button"
          onPress={handleAddLocal}
          disabled={!localTitle.trim()}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
            !localTitle.trim() && styles.disabled,
          ]}>
          <Text style={styles.primaryLabel}>Додати локально</Text>
        </Pressable>
      </View>

      <View style={styles.block}>
        <Text style={styles.blockTitle}>Додати на сервер</Text>

        <TextInput
          style={styles.input}
          placeholder="Назва завдання"
          placeholderTextColor="#94A3B8"
          value={serverTitle}
          onChangeText={setServerTitle}
          onSubmitEditing={handleAddServer}
          returnKeyType="done"
        />

        <Pressable
          accessibilityRole="button"
          onPress={handleAddServer}
          disabled={!serverTitle.trim() || isAddingTodo}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
            (!serverTitle.trim() || isAddingTodo) && styles.disabled,
          ]}>
          <Text style={styles.primaryLabel}>
            {isAddingTodo ? 'Додаємо...' : 'Додати на сервер'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.listTitle}>Серверний список</Text>
    </View>
  );

  const emptyOrStatus = isLoading ? (
    <View style={styles.statusBox}>
      <ActivityIndicator size="large" color="#2563EB" />
      <Text style={styles.mutedText}>Завантаження завдань...</Text>
    </View>
  ) : isError ? (
    <View style={styles.statusBox}>
      <Text style={styles.errorTitle}>Не вдалося завантажити завдання</Text>
      <Text style={styles.errorText}>Перевірте зʼєднання та спробуйте ще раз.</Text>
      <Pressable
        accessibilityRole="button"
        onPress={refetch}
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
        <Text style={styles.primaryLabel}>Повторити спробу</Text>
      </Pressable>
    </View>
  ) : (
    <View style={styles.statusBox}>
      <Text style={styles.mutedText}>Серверних завдань немає</Text>
    </View>
  );

  const footer = (
    <View style={styles.footer}>
      <Text style={styles.listTitle}>Локальний список</Text>

      {localItems.length === 0 ? (
        <Text style={styles.mutedText}>Немає збережених завдань</Text>
      ) : (
        localItems.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title}
            </Text>

            <View style={styles.localActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ checked: item.completed }}
                onPress={() => dispatch(toggleTodo(item.id))}
                style={({ pressed }) => [styles.status, pressed && styles.pressed]}>
                <Text style={styles.statusLabel}>
                  {item.completed ? '✅ Виконано' : '❌ Не виконано'}
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Видалити завдання"
                onPress={() => dispatch(removeTodo(item.id))}
                style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}>
                <Text style={styles.deleteLabel}>Видалити</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}
    </View>
  );

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={serverTodos}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderServerTodo}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={header}
      ListEmptyComponent={emptyOrStatus}
      ListFooterComponent={footer}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        <RefreshControl
          refreshing={isFetching}
          onRefresh={() => {
            refetch();
          }}
          tintColor="#2563EB"
          colors={['#2563EB']}
        />
      }
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    gap: 20,
    marginBottom: 12,
  },
  block: {
    gap: 10,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  blockTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  counter: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#2563EB',
  },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    lineHeight: 20,
    color: '#0F172A',
  },
  listTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  statusBox: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  errorTitle: {
    fontSize: 16,
    lineHeight: 22,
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
  mutedText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#64748B',
  },
  card: {
    gap: 8,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  cardTitle: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
    color: '#0F172A',
  },
  status: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
  },
  statusLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    color: '#334155',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  savedRow: {
    gap: 8,
  },
  savedLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    color: '#16A34A',
  },
  localActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  primaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#2563EB',
  },
  primaryLabel: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  secondaryLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    color: '#334155',
  },
  deleteButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
  },
  deleteLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    color: '#B91C1C',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
  separator: {
    height: 12,
  },
  footer: {
    gap: 12,
    marginTop: 24,
  },
});
