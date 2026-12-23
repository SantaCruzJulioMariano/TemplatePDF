import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Dropdown from './Dropdown';
import { colors } from './theme';

export type DatePickerProps = {
  title: string;
  value: Date | null;
  onChange: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
};

const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();
const pad = (n: number) => String(n).padStart(2, '0');
const format = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;

export default function DatePicker({ title, value, onChange, minDate, maxDate }: DatePickerProps) {
  const today = new Date();
  const initial = value ?? today;
  const [year, setYear] = useState(initial.getFullYear());
  const [month, setMonth] = useState(initial.getMonth());

  const shiftMonth = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  };

  // Semana que empieza en lunes
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));

  const isDisabled = (date: Date) =>
    (minDate && date < startOfDay(minDate)) || (maxDate && date > startOfDay(maxDate)) || false;

  return (
    <Dropdown title={title} display={value ? format(value) : ''} placeholder="Seleccionar fecha">
      {(close) => (
        <View style={styles.calendar}>
          <View style={styles.header}>
            <Pressable style={styles.nav} onPress={() => shiftMonth(-1)} accessibilityLabel="Mes anterior">
              <Text style={styles.navText}>‹</Text>
            </Pressable>
            <Text style={styles.monthLabel}>{MONTHS[month]} {year}</Text>
            <Pressable style={styles.nav} onPress={() => shiftMonth(1)} accessibilityLabel="Mes siguiente">
              <Text style={styles.navText}>›</Text>
            </Pressable>
          </View>

          <View style={styles.week}>
            {WEEKDAYS.map((d, i) => (
              <Text key={i} style={styles.weekday}>{d}</Text>
            ))}
          </View>

          {weeks.map((week, wi) => (
            <View key={wi} style={styles.week}>
              {week.map((day, di) => {
                if (day === null) return <View key={di} style={styles.cell} />;
                const date = new Date(year, month, day);
                const selected = !!value && sameDay(value, date);
                const disabled = isDisabled(date);
                return (
                  <Pressable
                    key={di}
                    style={styles.cell}
                    disabled={disabled}
                    onPress={() => { onChange(date); close(); }}
                    accessibilityState={{ selected, disabled }}
                  >
                    <View style={[styles.day, selected && styles.daySelected]}>
                      <Text style={[
                        styles.dayText,
                        sameDay(date, today) && styles.dayToday,
                        selected && styles.dayTextSelected,
                        disabled && styles.dayDisabled,
                      ]}>{day}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      )}
    </Dropdown>
  );
}

const styles = StyleSheet.create({
  calendar: { padding: 10 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  nav: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 26, color: colors.accent },
  monthLabel: { fontSize: 16, fontWeight: '600', color: colors.ink },
  week: { flexDirection: 'row' },
  weekday: { flex: 1, textAlign: 'center', fontSize: 13, color: colors.muted, paddingVertical: 4 },
  cell: { flex: 1, aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  day: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  daySelected: { backgroundColor: colors.accent },
  dayText: { fontSize: 15, color: colors.ink },
  dayToday: { fontWeight: '700', color: colors.accent },
  dayTextSelected: { color: colors.surface },
  dayDisabled: { color: colors.line },
});
