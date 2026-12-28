import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import MultipleChoice from '../components/MultipleChoice';
import { colors } from '../components/theme';
import { deleteCustomTemplate } from '../utils/templateStorage';
import { useTemplates } from '../utils/useTemplates';

export default function TemplatePage() {
  const router = useRouter();
  const { templates, reload } = useTemplates();
  const [selected, setSelected] = useState<string[]>([]);

  const templateId = selected[0];
  const current = templates.find((t) => t.id === templateId);

  const goToBillboard = () => {
    if (!current) return;
    router.push({ pathname: '/', params: { template: current.id } });
  };

  const confirmDelete = () => {
    if (!current?.custom) return;
    console.log("pre alerta");
    Alert.alert('Eliminar plantilla', `¿Querés eliminar "${current.label}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar', style: 'destructive',
        onPress: async () => {
          await deleteCustomTemplate(current.id);
          setSelected([]);
          reload();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <MultipleChoice
            title="¿Qué formulario querés completar?"
            options={templates.map(({ id, label, custom }) => ({ id, label: custom ? `${label} (propia)` : label }))}
            selected={selected}
            onChange={setSelected}
          />

          <Pressable
            style={[styles.button, !current && styles.buttonDisabled]}
            onPress={goToBillboard}
            disabled={!current}
            accessibilityRole="button"
            accessibilityState={{ disabled: !current }}
          >
            <Text style={styles.buttonText}>Continuar</Text>
          </Pressable>

          <Pressable style={styles.outline} onPress={() => router.push('/create_template')} accessibilityRole="button">
            <Text style={styles.outlineText}>+ Crear plantilla nueva</Text>
          </Pressable>

          {current?.custom && (
            <Pressable style={styles.delete} onPress={confirmDelete} accessibilityRole="button">
              <Text style={styles.deleteText}>Eliminar esta plantilla</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  card: { backgroundColor: colors.surface, borderRadius: 14, padding: 20, gap: 16 },
  button: { backgroundColor: colors.accent, borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  buttonDisabled: { backgroundColor: colors.line },
  buttonText: { color: colors.surface, fontSize: 16, fontWeight: '600' },
  outline: { borderWidth: 1.5, borderColor: colors.accent, borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  outlineText: { color: colors.accent, fontSize: 16, fontWeight: '600' },
  delete: { alignItems: 'center', paddingVertical: 8 },
  deleteText: { color: '#B3261E', fontSize: 15, fontWeight: '600' },
});