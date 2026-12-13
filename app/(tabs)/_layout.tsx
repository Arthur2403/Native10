import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
        },
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTitleStyle: {
          color: '#0F172A',
          fontWeight: '700',
        },
        headerShadowVisible: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Місця',
          tabBarLabel: 'Головна',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'Про застосунок',
          tabBarLabel: 'Про нас',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle-outline" color={color as string} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
