import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Dropdown from '../components/Dropdown';
import InputBox from '../components/InputBox';
import ItemEditor from '../components/ItemEditor';
import { colors } from '../components/theme';
import { DraftItem, ITEM_TYPES, draftToItem, newDraft, validateTemplate } from '../utils/templateBuilder';
import { saveCustomTemplate } from '../utils/templateStorage';

export default function CreateTemplate() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [drafts, setDrafts] = useState<DraftItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const update = (key: string, patch: Partial<DraftItem>) =>
    setDrafts((prev) => prev.map((d) => (d.key === key ? { ...d, ...patch } : d)));

  const remove = (key: string) => setDrafts((prev) => prev.filter((d) => d.key !== key));

  const move = (index: number, direction: -1 | 1) =>
    setDrafts((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  const save = async () => {
    const problem = validateTemplate(name, drafts);
    setError(problem);
    if (problem) return;

    setSaving(true);
    try {
      const title = name.trim();
      await saveCustomTemplate({
        id: `custom_${Date.now()}`,
        label: title,
        title,
        items: drafts.map(draftToItem),
      });
      router.back();
    } catch {
      setError('No se pudo guardar la plantilla. Intentá de nuevo.');
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Pressable
            style={styles.button}
            onPress={() => { router.push('/') }}>
            <Text>Return</Text>
          </Pressable>
          <View style={styles.card}>
            <Text style={styles.title}>Nueva plantilla</Text>
            <InputBox subtitle="Ingresá el nombre de la plantilla" value={name} onChangeText={setName}
              placeholder="Ej: Control de visitas" />

            {drafts.map((draft, index) => (
              <ItemEditor
                key={draft.key}
                draft={draft}
                index={index}
                total={drafts.length}
                onChange={(patch) => update(draft.key, patch)}
                onRemove={() => remove(draft.key)}
                onMove={(dir) => move(index, dir)}
              />
            ))}

            <Dropdown title="Agregar componente" display="" placeholder="Elegir tipo de componente">
              {(close) => (
                <View>
                  {ITEM_TYPES.map(({ type, label }) => (
                    <Pressable
                      key={type}
                      style={styles.typeRow}
                      onPress={() => { setDrafts((prev) => [...prev, newDraft(type)]); close(); }}
                    >
                      <Text style={styles.typeText}>{label}</Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </Dropdown>

            {error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}

            <Pressable
              style={[styles.button, saving && styles.buttonDisabled]}
              onPress={save}
              disabled={saving}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Guardar plantilla</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { padding: 16 },
  card: { backgroundColor: colors.surface, borderRadius: 14, padding: 20, gap: 20 },
  title: { fontSize: 22, fontWeight: '700', color: colors.ink },
  typeRow: { minHeight: 46, paddingHorizontal: 12, justifyContent: 'center' },
  typeText: { fontSize: 16, color: colors.ink },
  error: { fontSize: 14, color: '#B3261E' },
  button: { backgroundColor: colors.accent, borderRadius: 8, paddingVertical: 14, alignItems: 'center' },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: colors.surface, fontSize: 16, fontWeight: '600' },
});
