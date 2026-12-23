import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Dropdown from './Dropdown';
import type { Option } from './MultipleChoice';
import { colors } from './theme';

export type MultipleChoiceDropdownProps = {
  title: string;
  options: Option[];
  selected: string[];
  onChange: (selected: string[]) => void;
  /** true permite marcar varias opciones y mantiene el menú abierto */
  multiple?: boolean;
  placeholder?: string;
};

export default function MultipleChoiceDropdown({
  title, options, selected, onChange, multiple = false, placeholder,
}: MultipleChoiceDropdownProps) {
  const display = options.filter((o) => selected.includes(o.id)).map((o) => o.label).join(', ');

  return (
    <Dropdown title={title} display={display} placeholder={placeholder}>
      {(close) => (
        <ScrollView style={styles.list} nestedScrollEnabled>
          {options.map((option) => {
            const active = selected.includes(option.id);
            return (
              <Pressable
                key={option.id}
                style={styles.row}
                onPress={() => {
                  if (!multiple) {
                    onChange([option.id]);
                    close();
                  } else {
                    onChange(active ? selected.filter((s) => s !== option.id) : [...selected, option.id]);
                  }
                }}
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
        </ScrollView>
      )}
    </Dropdown>
  );
}

const styles = StyleSheet.create({
  list: { maxHeight: 240 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, paddingHorizontal: 12 },
  mark: {
    width: 22, height: 22, borderWidth: 2, borderColor: colors.line, borderRadius: 5,
    alignItems: 'center', justifyContent: 'center',
  },
  markActive: { borderColor: colors.accent },
  round: { borderRadius: 11 },
  dot: { width: 12, height: 12, borderRadius: 2, backgroundColor: colors.accent },
  label: { flex: 1, fontSize: 16, color: colors.ink },
});
