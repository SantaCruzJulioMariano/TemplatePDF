import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors } from './theme';

export type InputBoxProps = Omit<TextInputProps, 'value' | 'onChangeText' | 'style'> & {
  subtitle: string;
  value: string;
  onChangeText: (text: string) => void;
};

export default function InputBox({ subtitle, value, onChangeText, onFocus, onBlur, ...rest }: InputBoxProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View>
      <TextInput
        {...rest}
        style={[styles.input, focused && styles.focused]}
        value={value}
        onChangeText={onChangeText}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        placeholderTextColor={colors.muted}
        accessibilityLabel={subtitle}
      />
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1.5, borderColor: colors.line, borderRadius: 8,
    paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: colors.ink,
  },
  focused: { borderColor: colors.accent },
  subtitle: { marginTop: 6, fontSize: 13, color: colors.muted },
});
