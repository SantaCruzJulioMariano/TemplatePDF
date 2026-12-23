import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './theme';

export type NumberStepperProps = {
  subtitle: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
};

export default function NumberStepper({
  subtitle, value, onChange, min = 0, max = Number.MAX_SAFE_INTEGER, step = 1,
}: NumberStepperProps) {
  const [text, setText] = useState(String(value));

  // Mantiene el texto sincronizado cuando el valor cambia desde afuera o con los botones
  useEffect(() => setText(String(value)), [value]);

  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  const handleText = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, ''); // solo números
    if (digits === '') return setText('');
    const next = clamp(Number(digits));
    setText(String(next));
    onChange(next);
  };

  return (
    <View>
      <View style={styles.row}>
        <Pressable
          style={[styles.button, value <= min && styles.buttonDisabled]}
          onPress={() => onChange(clamp(value - step))}
          disabled={value <= min}
          accessibilityRole="button"
          accessibilityLabel="Disminuir"
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={handleText}
          onBlur={() => setText(String(value))}
          keyboardType="number-pad"
          textAlign="center"
          accessibilityLabel={subtitle}
        />
        <Pressable
          style={[styles.button, value >= max && styles.buttonDisabled]}
          onPress={() => onChange(clamp(value + step))}
          disabled={value >= max}
          accessibilityRole="button"
          accessibilityLabel="Aumentar"
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: {
    flex: 1, borderWidth: 1.5, borderColor: colors.line, borderRadius: 8,
    paddingVertical: 10, fontSize: 18, color: colors.ink,
  },
  button: {
    width: 46, height: 46, borderRadius: 8, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  buttonDisabled: { backgroundColor: colors.line },
  buttonText: { color: colors.surface, fontSize: 24, lineHeight: 28, fontWeight: '600' },
  subtitle: { marginTop: 6, fontSize: 13, color: colors.muted },
});
