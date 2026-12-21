import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import MultipleChoice from '../components/MultipleChoice';
import { colors } from '../components/theme';
import { TEMPLATES } from '../constants/templates';

export default function TemplatePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);
  const templateId = selected[0];

  const goToBillboard = () => {
    if (!templateId) return;
    router.push({ pathname: '/', params: { template: templateId } });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <MultipleChoice
          title="¿Qué formulario querés completar?"
          options={TEMPLATES.map(({ id, label }) => ({ id, label }))}
          selected={selected}
          onChange={setSelected}
        />
        <Pressable
          style={[styles.button, !templateId && styles.buttonDisabled]}
          onPress={goToBillboard}
          disabled={!templateId}
          accessibilityRole="button"
          accessibilityState={{ disabled: !templateId }}
        >
          <Text style={styles.buttonText}>Continuar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: 16 },
  card: { backgroundColor: colors.surface, borderRadius: 14, padding: 20, gap: 20 },
  button: { backgroundColor: colors.accent, borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  buttonDisabled: { backgroundColor: colors.line },
  buttonText: { color: colors.surface, fontSize: 16, fontWeight: '600' },
});
