import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './theme';

export type CheckBoxProps = {
  label: string;
  subtitle: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export default function CheckBox({ label, subtitle, checked, onChange }: CheckBoxProps) {
  return (
    <Pressable
      style={styles.row}
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      accessibilityHint={subtitle}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked && <Text style={styles.tick}>✓</Text>}
      </View>
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  box: {
    width: 24, height: 24, borderWidth: 2, borderColor: colors.line, borderRadius: 5,
    alignItems: 'center', justifyContent: 'center',
  },
  boxChecked: { backgroundColor: colors.accent, borderColor: colors.accent },
  tick: { color: colors.surface, fontSize: 15, fontWeight: '700' },
  texts: { flex: 1 },
  label: { fontSize: 16, color: colors.ink },
  subtitle: { marginTop: 2, fontSize: 13, color: colors.muted },
});
