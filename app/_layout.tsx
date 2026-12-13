import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="place/[id]"
        options={{ title: 'Деталі місця', headerBackTitle: 'Назад' }}
      />
    </Stack>
  );
}
