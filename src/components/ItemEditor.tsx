import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import CheckBox from './CheckBox';
import InputBox from './InputBox';
import { colors } from './theme';
import { DraftItem, typeLabel } from '../utils/templateBuilder';

export type ItemEditorProps = {
  draft: DraftItem;
  index: number;
  total: number;
  onChange: (patch: Partial<DraftItem>) => void;
  onRemove: () => void;
  onMove: (direction: -1 | 1) => void;
};

const TEXT_LABEL: Record<DraftItem['type'], string> = {
  input: 'Subtítulo: aclara qué se ingresa',
  choice: 'Título de la pregunta',
  check: 'Texto de la casilla',
  number: 'Subtítulo: aclara qué cantidad se ingresa',
  date: 'Título del selector de fecha',
  time: 'Título del selector de horario',
  dropdown: 'Título del menú',
};

const digits = (s: string) => s.replace(/[^0-9]/g, '');

export default function ItemEditor({ draft, index, total, onChange, onRemove, onMove }: ItemEditorProps) {
  const { type } = draft;
  const hasOptions = type === 'choice' || type === 'dropdown';

  const setOption = (i: number, value: string) =>
    onChange({ options: draft.options.map((o, j) => (j === i ? value : o)) });

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{index + 1}. {typeLabel(type)}</Text>
        <View style={styles.actions}>
          <IconButton label="▲" hint="Subir" disabled={index === 0} onPress={() => onMove(-1)} />
          <IconButton label="▼" hint="Bajar" disabled={index === total - 1} onPress={() => onMove(1)} />
          <IconButton label="✕" hint="Quitar componente" onPress={onRemove} />
        </View>
      </View>

      <InputBox subtitle={TEXT_LABEL[type]} value={draft.text} onChangeText={(text) => onChange({ text })} />

      {type === 'input' && (
        <>
          <InputBox subtitle="Texto de ejemplo dentro del campo (opcional)" value={draft.hint}
            onChangeText={(hint) => onChange({ hint })} />
          <CheckBox label="Varias líneas" subtitle="Marcá para permitir texto largo"
            checked={draft.multiline} onChange={(multiline) => onChange({ multiline })} />
        </>
      )}

      {type === 'check' && (
        <InputBox subtitle="Subtítulo que aclara qué se marca (opcional)" value={draft.hint}
          onChangeText={(hint) => onChange({ hint })} />
      )}

      {hasOptions && (
        <>
          {draft.options.map((option, i) => (
            <View key={i} style={styles.optionRow}>
              <View style={styles.flex}>
                <InputBox subtitle={`Opción ${i + 1}`} value={option} onChangeText={(v) => setOption(i, v)} />
              </View>
              {draft.options.length > 2 && (
                <IconButton label="✕" hint={`Quitar opción ${i + 1}`}
                  onPress={() => onChange({ options: draft.options.filter((_, j) => j !== i) })} />
              )}
            </View>
          ))}
          <Pressable style={styles.secondary} onPress={() => onChange({ options: [...draft.options, ''] })}>
            <Text style={styles.secondaryText}>+ Agregar opción</Text>
          </Pressable>
          <CheckBox label="Selección múltiple" subtitle="Marcá para permitir elegir varias opciones"
            checked={draft.multiple} onChange={(multiple) => onChange({ multiple })} />
        </>
      )}

      {type === 'number' && (
        <View style={styles.pair}>
          <View style={styles.flex}>
            <InputBox subtitle="Valor mínimo" value={draft.min} keyboardType="number-pad"
              onChangeText={(v) => onChange({ min: digits(v) })} />
          </View>
          <View style={styles.flex}>
            <InputBox subtitle="Valor máximo" value={draft.max} keyboardType="number-pad"
              onChangeText={(v) => onChange({ max: digits(v) })} />
          </View>
        </View>
      )}

      {type === 'time' && (
        <>
          <View style={styles.pair}>
            <View style={styles.flex}>
              <InputBox subtitle="Hora de inicio (0-23)" value={draft.min} keyboardType="number-pad"
                onChangeText={(v) => onChange({ min: digits(v) })} />
            </View>
            <View style={styles.flex}>
              <InputBox subtitle="Hora de fin (0-23)" value={draft.max} keyboardType="number-pad"
                onChangeText={(v) => onChange({ max: digits(v) })} />
            </View>
          </View>
          <InputBox subtitle="Intervalo en minutos" value={draft.interval} keyboardType="number-pad"
            onChangeText={(v) => onChange({ interval: digits(v) })} />
        </>
      )}
    </View>
  );
}

function IconButton({ label, hint, onPress, disabled }: { label: string; hint: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable
      style={[styles.icon, disabled && styles.iconDisabled]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={hint}
    >
      <Text style={styles.iconText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.background, borderRadius: 10, padding: 14, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerText: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.ink },
  actions: { flexDirection: 'row', gap: 4 },
  icon: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  iconDisabled: { opacity: 0.3 },
  iconText: { fontSize: 16, color: colors.accent },
  optionRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
  pair: { flexDirection: 'row', gap: 10 },
  flex: { flex: 1 },
  secondary: { alignSelf: 'flex-start', paddingVertical: 8 },
  secondaryText: { fontSize: 15, fontWeight: '600', color: colors.accent },
});
