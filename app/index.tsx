import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { mmkvStorage } from '@/services/mmkvStorage';
import { removeAuthToken } from '@/services/secureStorage';
import type { ThemeMode } from '@/types/auth';

const lightPalette = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  border: '#E2E8F0',
  text: '#0F172A',
  muted: '#64748B',
  chip: '#F1F5F9',
  chipActive: '#2563EB',
  chipActiveText: '#FFFFFF',
  status: '#EFF6FF',
};

const darkPalette: typeof lightPalette = {
  background: '#0F172A',
  card: '#1E293B',
  border: '#334155',
  text: '#F8FAFC',
  muted: '#94A3B8',
  chip: '#334155',
  chipActive: '#3B82F6',
  chipActiveText: '#FFFFFF',
  status: '#1E293B',
};

export default function HomeScreen() {
  const [theme, setTheme] = useState<ThemeMode>(() => mmkvStorage.getTheme());
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const profile = mmkvStorage.getUserProfile();
  const launchCount = mmkvStorage.getLaunchCount();

  const isDark = theme === 'dark';
  const palette = isDark ? darkPalette : lightPalette;
  const fullName = profile ? `${profile.firstName} ${profile.lastName}` : 'Користувач';

  const handleThemeChange = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    mmkvStorage.setTheme(nextTheme);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await removeAuthToken();
      mmkvStorage.clearUserCache();
      router.replace('/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: palette.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView style={styles.flex} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <View
            style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {profile?.image ? (
              <Image source={{ uri: profile.image }} style={styles.avatar} />
            ) : (
              <View
                style={[
                  styles.avatar,
                  styles.avatarPlaceholder,
                  { backgroundColor: palette.chip },
                ]}>
                <Text style={styles.avatarEmoji}>👤</Text>
              </View>
            )}

            <Text style={[styles.name, { color: palette.text }]}>{fullName}</Text>
            <Text style={[styles.username, { color: palette.muted }]}>
              @{profile?.username ?? '—'}
            </Text>
            <Text style={[styles.email, { color: palette.muted }]}>{profile?.email ?? '—'}</Text>

            <View
              style={[
                styles.statusCard,
                { backgroundColor: palette.status, borderColor: palette.border },
              ]}>
              <Text style={[styles.statusText, { color: palette.text }]}>
                🔒 Сесія збережена в SecureStore (зашифровано)
              </Text>
              <Text style={[styles.statusText, { color: palette.text }]}>
                🚀 Кількість запусків застосунку: {launchCount}
              </Text>
            </View>
          </View>

          <View
            style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
            <Text style={[styles.sectionTitle, { color: palette.text }]}>Тема</Text>

            <View style={styles.themeRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: theme === 'light' }}
                onPress={() => handleThemeChange('light')}
                style={({ pressed }) => [
                  styles.themeButton,
                  {
                    backgroundColor: theme === 'light' ? palette.chipActive : palette.chip,
                  },
                  pressed && styles.pressed,
                ]}>
                <Text
                  style={[
                    styles.themeLabel,
                    { color: theme === 'light' ? palette.chipActiveText : palette.text },
                  ]}>
                  Світла
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: theme === 'dark' }}
                onPress={() => handleThemeChange('dark')}
                style={({ pressed }) => [
                  styles.themeButton,
                  {
                    backgroundColor: theme === 'dark' ? palette.chipActive : palette.chip,
                  },
                  pressed && styles.pressed,
                ]}>
                <Text
                  style={[
                    styles.themeLabel,
                    { color: theme === 'dark' ? palette.chipActiveText : palette.text },
                  ]}>
                  Темна
                </Text>
              </Pressable>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={handleLogout}
            disabled={isLoggingOut}
            style={({ pressed }) => [
              styles.logoutButton,
              pressed && styles.pressed,
              isLoggingOut && styles.disabled,
            ]}>
            <Text style={styles.logoutLabel}>Вийти</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    gap: 16,
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    alignItems: 'center',
    gap: 8,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    marginBottom: 4,
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 40,
    lineHeight: 48,
  },
  name: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  username: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
  },
  email: {
    fontSize: 14,
    lineHeight: 20,
  },
  statusCard: {
    alignSelf: 'stretch',
    gap: 6,
    marginTop: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 13,
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
  },
  themeRow: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    gap: 10,
  },
  themeButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  themeLabel: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
  },
  logoutButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#DC2626',
  },
  logoutLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.6,
  },
});
