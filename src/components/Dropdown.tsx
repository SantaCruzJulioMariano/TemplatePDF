import React, { ReactNode, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './theme';

export type DropdownProps = {
  title: string;
  /** Texto del valor actual; si está vacío se muestra el placeholder */
  display: string;
  placeholder?: string;
  /** Contenido del panel. Recibe `close` para cerrar el menú desde adentro */
  children: (close: () => void) => ReactNode;
};

export default function Dropdown({ title, display, placeholder = 'Seleccionar', children }: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      <Pressable
        style={[styles.trigger, open && styles.triggerOpen]}
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ expanded: open }}
      >
        <Text style={[styles.value, !display && styles.placeholder]} numberOfLines={1}>
          {display || placeholder}
        </Text>
        <Text style={styles.chevron}>{open ? '▴' : '▾'}</Text>
      </Pressable>
      {open && <View style={styles.panel}>{children(() => setOpen(false))}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 16, fontWeight: '600', color: colors.ink, marginBottom: 6 },
  trigger: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8,
    borderWidth: 1.5, borderColor: colors.line, borderRadius: 8, paddingHorizontal: 12, minHeight: 46,
  },
  triggerOpen: { borderColor: colors.accent },
  value: { flex: 1, fontSize: 16, color: colors.ink },
  placeholder: { color: colors.muted },
  chevron: { fontSize: 14, color: colors.muted },
  panel: { marginTop: 6, borderWidth: 1.5, borderColor: colors.line, borderRadius: 8, overflow: 'hidden' },
});
