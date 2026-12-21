import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './theme';

export type Option = { id: string; label: string };

export type MultipleChoiceProps = {
  title: string;
  options: Option[];
  selected: string[];
  onChange: (selected: string[]) => void;
  /** true permite marcar varias opciones */
  multiple?: boolean;
};

export default function MultipleChoice({ title, options, selected, onChange, multiple = false }: MultipleChoiceProps) {
  const toggle = (id: string) => {
    if (!multiple) return onChange([id]);
    onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
  };

  return (
    <View accessibilityRole={multiple ? undefined : 'radiogroup'}>
      <Text style={styles.title}>{title}</Text>
      {options.map((option) => {
        const active = selected.includes(option.id);
        return (
          <Pressable
            key={option.id}
            style={styles.row}
            onPress={() => toggle(option.id)}
            accessibilityRole={multiple ? 'checkbox' : 'radio'}
            accessibilityState={{ checked: active }}
          >
            <View style={[styles.mark, !multiple && styles.round, active && styles.markActive]}>
              {active && <View style={[styles.dot, !multiple && styles.round]} />}
            </View>
            <Text style={styles.label}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 16, fontWeight: '600', color: colors.ink, marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: 10 },
  mark: {
    width: 22, height: 22, borderWidth: 2, borderColor: colors.line, borderRadius: 5,
    alignItems: 'center', justifyContent: 'center',
  },
  markActive: { borderColor: colors.accent },
  round: { borderRadius: 11 },
  dot: { width: 12, height: 12, borderRadius: 2, backgroundColor: colors.accent },
  label: { flex: 1, fontSize: 16, color: colors.ink },
});
