import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet } from 'react-native';
import { Redirect, useLocalSearchParams } from 'expo-router';
import Billboard, { BillboardValues } from '../components/Billboard';
import { colors } from '../components/theme';
import { TEMPLATES } from '../constants/templates';

export default function Index() {
  const { template } = useLocalSearchParams<{ template?: string }>();
  const [values, setValues] = useState<BillboardValues>({});

  const selected = TEMPLATES.find((t) => t.id === template);

  // Sin valor elegido (o inválido), se vuelve a la selección
  if (!selected) return <Redirect href="/template_page" />;

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Billboard
          title={selected.title}
          items={selected.items}
          values={values}
          onChange={(id, value) => setValues((prev) => ({ ...prev, [id]: value }))}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
});

