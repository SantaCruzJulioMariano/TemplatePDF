import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import Dropdown from './Dropdown';
import { colors } from './theme';

export type TimePickerProps = {
  title: string;
  /** Formato "HH:mm" */
  value: string | null;
  onChange: (time: string) => void;
  startHour?: number;
  endHour?: number;
  intervalMinutes?: number;
};

const pad = (n: number) => String(n).padStart(2, '0');

export default function TimePicker({
  title, value, onChange, startHour = 8, endHour = 20, intervalMinutes = 30,
}: TimePickerProps) {
  const times = useMemo(() => {
    const list: string[] = [];
    for (let m = startHour * 60; m <= endHour * 60; m += intervalMinutes) {
      list.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
    }
    return list;
  }, [startHour, endHour, intervalMinutes]);

  return (
    <Dropdown title={title} display={value ?? ''} placeholder="Seleccionar horario">
      {(close) => (
        <ScrollView style={styles.list} nestedScrollEnabled>
          {times.map((time) => {
            const active = time === value;
            return (
              <Pressable
                key={time}
                style={[styles.row, active && styles.rowActive]}
                onPress={() => { onChange(time); close(); }}
                accessibilityState={{ selected: active }}
              >
                <Text style={[styles.text, active && styles.textActive]}>{time}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </Dropdown>
  );
}

const styles = StyleSheet.create({
  list: { maxHeight: 220 },
  row: { minHeight: 44, paddingHorizontal: 12, justifyContent: 'center' },
  rowActive: { backgroundColor: colors.background },
  text: { fontSize: 16, color: colors.ink },
  textActive: { color: colors.accent, fontWeight: '600' },
});
