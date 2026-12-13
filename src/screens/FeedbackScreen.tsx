import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, type Resolver } from 'react-hook-form';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { InputField } from '@/components/InputField';
import { feedbackSchema, type FeedbackFormData } from '@/schemas/feedbackSchema';

const STARS = [1, 2, 3, 4, 5] as const;

export default function FeedbackScreen() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FeedbackFormData>({
    // `.default(false)` makes the schema input optional, while FeedbackFormData is
    // the parsed output. Form values always include the default, so the resolver can
    // safely operate on FeedbackFormData.
    resolver: zodResolver(feedbackSchema) as unknown as Resolver<FeedbackFormData>,
    defaultValues: {
      name: '',
      email: '',
      rating: 5,
      comment: '',
      isAnonymous: false,
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const onSubmit = (data: FeedbackFormData) => {
    const author = data.isAnonymous ? 'Анонім' : data.name;

    Alert.alert(
      'Дякуємо за відгук!',
      [
        `Ім'я: ${author}`,
        `Email: ${data.email}`,
        `Оцінка: ${data.rating}`,
        `Відгук: ${data.comment}`,
      ].join('\n'),
      [{ text: 'Чудово', onPress: () => reset() }],
    );
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Залишити відгук</Text>
            <Text style={styles.subtitle}>Поділіться вашими враженнями від сервісу</Text>
          </View>

          <View style={styles.formCard}>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <InputField
                  label="Ваше ім'я"
                  placeholder="Олександр Коваленко"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={error?.message}
                  onClear={() => onChange('')}
                  returnKeyType="next"
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <InputField
                  label="Електронна пошта"
                  placeholder="example@domain.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={error?.message}
                  onClear={() => onChange('')}
                  returnKeyType="next"
                />
              )}
            />

            <Controller
              control={control}
              name="rating"
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <View>
                  <Text style={styles.fieldLabel}>Ваша оцінка</Text>
                  <View style={styles.starsRow}>
                    {STARS.map((starValue) => {
                      const isActive = starValue <= value;
                      return (
                        <Pressable
                          key={starValue}
                          accessibilityRole="button"
                          accessibilityLabel={`Оцінка ${starValue}`}
                          accessibilityState={{ selected: isActive }}
                          onPress={() => onChange(starValue)}
                          hitSlop={4}
                          style={({ pressed }) => [styles.starButton, pressed && styles.pressed]}>
                          <Text
                            style={[
                              styles.star,
                              isActive ? styles.starActive : styles.starInactive,
                            ]}>
                            ★
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                  {error && <Text style={styles.errorText}>{error.message}</Text>}
                </View>
              )}
            />

            <Controller
              control={control}
              name="comment"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <InputField
                  label="Текст відгуку"
                  placeholder="Напишіть ваш відгук..."
                  multiline={true}
                  numberOfLines={4}
                  textAlignVertical="top"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={error?.message}
                  onClear={() => onChange('')}
                />
              )}
            />

            <Controller
              control={control}
              name="isAnonymous"
              render={({ field: { onChange, value } }) => (
                <View style={styles.switchRow}>
                  <Text style={styles.switchLabel}>Опублікувати анонімно</Text>
                  <Switch
                    value={value}
                    onValueChange={onChange}
                    trackColor={{ false: '#CBD5E1', true: '#2563EB' }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              )}
            />

            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={() => handleSubmit(onSubmit)()}
              style={({ pressed }) => [
                styles.submitButton,
                pressed && styles.submitButtonPressed,
                isSubmitting && styles.submitButtonDisabled,
              ]}>
              <Text style={styles.submitLabel}>Надіслати відгук</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    ...(Platform.OS === 'web' ? { paddingTop: 64 } : null),
  },
  content: {
    gap: 16,
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    gap: 4,
  },
  title: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
  },
  formCard: {
    gap: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  fieldLabel: {
    marginBottom: 6,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#0F172A',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4,
  },
  starButton: {
    padding: 2,
  },
  star: {
    fontSize: 30,
    lineHeight: 36,
  },
  starActive: {
    color: '#F59E0B',
  },
  starInactive: {
    color: '#CBD5E1',
  },
  pressed: {
    opacity: 0.7,
  },
  errorText: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: '#EF4444',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  switchLabel: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#0F172A',
  },
  submitButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#2563EB',
  },
  submitButtonPressed: {
    backgroundColor: '#1D4ED8',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
