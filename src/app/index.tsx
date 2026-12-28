import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Billboard, { BillboardValues } from '../components/Billboard';
import ExportPdfButton from '../components/ExportPdfButton';
import { colors } from '../components/theme';
import { useTemplates } from '../utils/useTemplates';

export default function Index() {
  const router = useRouter();
  const { template } = useLocalSearchParams<{ template?: string }>();
  const { templates, loading } = useTemplates();
  const [values, setValues] = useState<BillboardValues>({});

  // Espera a cargar las plantillas guardadas antes de decidir si redirigir
  if (loading) return null;

  const selected = templates.find((t) => t.id === template);

  // Sin valor elegido (o inválido), se vuelve a la selección
  if (!selected) return <Redirect href="/template_page" />;

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Pressable
        style={styles.button}
        onPress={() => { router.push('/') }}>
        <Text>Return</Text>
      </Pressable>
      <Billboard
        title={selected.title}
        items={selected.items}
        values={values}
        onChange={(id, value) => setValues((prev) => ({ ...prev, [id]: value }))}
      />
      <View style={styles.footer}>
        <ExportPdfButton title={selected.title} items={selected.items} values={values} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  button: { backgroundColor: colors.background, borderRadius: 8, paddingVertical: 30, alignItems: 'center' },
  footer: { paddingHorizontal: 16, paddingBottom: 16 },
});

