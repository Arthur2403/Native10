import { createMMKV } from 'react-native-mmkv';

import type { ThemeMode, UserProfile } from '@/types/auth';

const storage = createMMKV();

const STORAGE_KEYS = {
  theme: 'theme',
  launchCount: 'launchCount',
  userProfile: 'userProfile',
} as const;

export const mmkvStorage = {
  getTheme(): ThemeMode {
    return storage.getString(STORAGE_KEYS.theme) === 'dark' ? 'dark' : 'light';
  },

  setTheme(theme: ThemeMode): void {
    storage.set(STORAGE_KEYS.theme, theme);
  },

  getLaunchCount(): number {
    return storage.getNumber(STORAGE_KEYS.launchCount) ?? 0;
  },

  incrementLaunchCount(): number {
    const nextCount = (storage.getNumber(STORAGE_KEYS.launchCount) ?? 0) + 1;
    storage.set(STORAGE_KEYS.launchCount, nextCount);
    return nextCount;
  },

  saveUserProfile(profile: UserProfile): void {
    storage.set(STORAGE_KEYS.userProfile, JSON.stringify(profile));
  },

  getUserProfile(): UserProfile | null {
    const rawProfile = storage.getString(STORAGE_KEYS.userProfile);

    if (!rawProfile) {
      return null;
    }

    try {
      return JSON.parse(rawProfile) as UserProfile;
    } catch {
      return null;
    }
  },

  clearUserCache(): void {
    storage.remove(STORAGE_KEYS.userProfile);
  },
};

export default mmkvStorage;
