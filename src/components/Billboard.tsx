import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CheckBox, { CheckBoxProps } from './CheckBox';
import DatePicker, { DatePickerProps } from './DatePicker';
import InputBox, { InputBoxProps } from './InputBox';
import MultipleChoice, { MultipleChoiceProps } from './MultipleChoice';
import MultipleChoiceDropdown, { MultipleChoiceDropdownProps } from './MultipleChoiceDropdown';
import NumberStepper, { NumberStepperProps } from './NumberStepper';
import TimePicker, { TimePickerProps } from './TimePicker';
import { colors } from './theme';

export type BillboardItem =
  | ({ type: 'input'; id: string } & Omit<InputBoxProps, 'value' | 'onChangeText'>)
  | ({ type: 'choice'; id: string } & Omit<MultipleChoiceProps, 'selected' | 'onChange'>)
  | ({ type: 'check'; id: string } & Omit<CheckBoxProps, 'checked' | 'onChange'>)
  | ({ type: 'number'; id: string } & Omit<NumberStepperProps, 'value' | 'onChange'>)
  | ({ type: 'date'; id: string } & Omit<DatePickerProps, 'value' | 'onChange'>)
  | ({ type: 'time'; id: string } & Omit<TimePickerProps, 'value' | 'onChange'>)
  | ({ type: 'dropdown'; id: string } & Omit<MultipleChoiceDropdownProps, 'selected' | 'onChange'>);

export type BillboardValue = string | string[] | boolean | number | Date | null;
export type BillboardValues = Record<string, BillboardValue>;

export type BillboardProps = {
  title?: string;
  items: BillboardItem[];
  values: BillboardValues;
  onChange: (id: string, value: BillboardValue) => void;
};

export default function Billboard({ title, items, values, onChange }: BillboardProps) {
  const renderItem = (item: BillboardItem) => {
    const value = values[item.id];
    switch (item.type) {
      case 'input': {
        const { type, id, ...props } = item;
        return (
          <InputBox {...props} value={typeof value === 'string' ? value : ''}
            onChangeText={(v) => onChange(id, v)} />
        );
      }
      case 'choice': {
        const { type, id, ...props } = item;
        return (
          <MultipleChoice {...props} selected={Array.isArray(value) ? value : []}
            onChange={(v) => onChange(id, v)} />
        );
      }
      case 'check': {
        const { type, id, ...props } = item;
        return <CheckBox {...props} checked={value === true} onChange={(v) => onChange(id, v)} />;
      }
      case 'number': {
        const { type, id, ...props } = item;
        return (
          <NumberStepper {...props} value={typeof value === 'number' ? value : props.min ?? 0}
            onChange={(v) => onChange(id, v)} />
        );
      }
      case 'date': {
        const { type, id, ...props } = item;
        return (
          <DatePicker {...props} value={value instanceof Date ? value : null}
            onChange={(v) => onChange(id, v)} />
        );
      }
      case 'time': {
        const { type, id, ...props } = item;
        return (
          <TimePicker {...props} value={typeof value === 'string' ? value : null}
            onChange={(v) => onChange(id, v)} />
        );
      }
      case 'dropdown': {
        const { type, id, ...props } = item;
        return (
          <MultipleChoiceDropdown {...props} selected={Array.isArray(value) ? value : []}
            onChange={(v) => onChange(id, v)} />
        );
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.board}>
        {title && <Text style={styles.title}>{title}</Text>}
        {items.map((item) => (
          <View key={item.id}>{renderItem(item)}</View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  board: { backgroundColor: colors.surface, borderRadius: 14, padding: 20, gap: 22 },
  title: { fontSize: 22, fontWeight: '700', color: colors.ink },
});
