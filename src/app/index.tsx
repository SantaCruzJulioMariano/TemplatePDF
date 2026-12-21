//import { StyleSheet, Text, View } from "react-native";

import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet } from 'react-native';
import Billboard, { BillboardItem, BillboardValues } from '../components/Billboard';
import { colors } from '../components/theme';

const items: BillboardItem[] = [
  { type: 'input', id: 'nombre', subtitle: 'Ingresá tu nombre completo', placeholder: 'Nombre y apellido' },
  {
    type: 'choice', id: 'turno', title: '¿Qué turno preferís?',
    options: [{ id: 'm', label: 'Mañana' }, { id: 't', label: 'Tarde' }, { id: 'n', label: 'Noche' }],
  },
  { type: 'check', id: 'avisos', label: 'Recibir avisos', subtitle: 'Marcá si querés recibir novedades por correo' },
];

export default function App() {
  const [values, setValues] = useState<BillboardValues>({});

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Billboard
          title="Inscripción"
          items={items}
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


/*
export default function Page() {
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.title}>Hola mundovich</Text>
        <Text style={styles.subtitle}>This is the first page of your app.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
});
*/
