import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Довідник місць України</Text>

      <Text style={styles.description}>
        Зручний довідник найцікавіших локацій України: гори, озера, замки та природні
        дива. Обирайте місце та дізнавайтеся більше про його особливості.
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>Версія: 1.0.0</Text>
        <Text style={styles.infoText}>Стек: React Native, Expo Router, TypeScript</Text>
      </View>

      <Link href="/" asChild>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <Text style={styles.buttonLabel}>Перейти до списку місць</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    gap: 16,
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
    color: '#0F172A',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#64748B',
  },
  infoCard: {
    gap: 8,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#0F172A',
  },
  button: {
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
  buttonLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
