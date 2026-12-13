import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

export interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string;
  onClear?: () => void;
}

export function InputField({
  label,
  error,
  onClear,
  value,
  style,
  onFocus,
  onBlur,
  ...rest
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  const hasError = Boolean(error);
  const showClearButton = Boolean(value) && onClear !== undefined;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputWrapper}>
        <TextInput
          placeholderTextColor="#94A3B8"
          {...rest}
          value={value}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            isFocused && styles.inputFocused,
            hasError && styles.inputError,
            showClearButton && styles.inputWithClear,
            style,
          ]}
        />

        {showClearButton && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Очистити поле"
            onPress={onClear}
            hitSlop={8}
            style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}>
            <Text style={styles.clearIcon}>✕</Text>
          </Pressable>
        )}
      </View>

      {hasError && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#0F172A',
  },
  inputWrapper: {
    justifyContent: 'center',
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    lineHeight: 22,
    color: '#0F172A',
  },
  inputFocused: {
    borderColor: '#2563EB',
    borderWidth: 2,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  inputWithClear: {
    paddingRight: 44,
  },
  clearButton: {
    position: 'absolute',
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E2E8F0',
  },
  clearButtonPressed: {
    opacity: 0.6,
  },
  clearIcon: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  errorText: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: '#EF4444',
  },
});
