import React, { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text } from 'react-native';
import type { BillboardItem, BillboardValues } from './Billboard';
import { colors } from './theme';
import { exportBillboardPdf } from '../utils/exportPdf';

export type ExportPdfButtonProps = {
  title: string;
  items: BillboardItem[];
  values: BillboardValues;
  label?: string;
};

export default function ExportPdfButton({ title, items, values, label = 'Descargar PDF' }: ExportPdfButtonProps) {
  const [loading, setLoading] = useState(false);

  const handlePress = async () => {
    setLoading(true);
    try {
      const result = await exportBillboardPdf(title, items, values);
      if (result === 'saved') Alert.alert('Listo', 'El PDF se guardó en la carpeta elegida.');
    } catch (error) {
      Alert.alert('No se pudo generar el PDF', error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Pressable
      style={[styles.button, loading && styles.buttonDisabled]}
      onPress={handlePress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityState={{ busy: loading, disabled: loading }}
    >
      {loading ? <ActivityIndicator color={colors.surface} /> : <Text style={styles.text}>{label}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.accent, borderRadius: 8, paddingVertical: 14,
    alignItems: 'center', justifyContent: 'center', minHeight: 48,
  },
  buttonDisabled: { opacity: 0.6 },
  text: { color: colors.surface, fontSize: 16, fontWeight: '600' },
});
