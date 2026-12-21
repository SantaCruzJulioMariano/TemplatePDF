import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CheckBox, { CheckBoxProps } from './CheckBox';
import InputBox, { InputBoxProps } from './InputBox';
import MultipleChoice, { MultipleChoiceProps } from './MultipleChoice';
import { colors } from './theme';

export type BillboardItem =
  | ({ type: 'input'; id: string } & Omit<InputBoxProps, 'value' | 'onChangeText'>)
  | ({ type: 'choice'; id: string } & Omit<MultipleChoiceProps, 'selected' | 'onChange'>)
  | ({ type: 'check'; id: string } & Omit<CheckBoxProps, 'checked' | 'onChange'>);

export type BillboardValues = Record<string, string | string[] | boolean>;

export type BillboardProps = {
  title?: string;
  items: BillboardItem[];
  values: BillboardValues;
  onChange: (id: string, value: BillboardValues[string]) => void;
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
