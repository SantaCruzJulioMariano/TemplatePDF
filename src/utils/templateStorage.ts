import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Template } from '../constants/templates';

const KEY = 'custom_templates_v1';

export async function loadCustomTemplates(): Promise<Template[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Template[]) : [];
  } catch {
    return [];
  }
}

export async function saveCustomTemplate(template: Template): Promise<void> {
  const list = await loadCustomTemplates();
  await AsyncStorage.setItem(KEY, JSON.stringify([...list, { ...template, custom: true }]));
}

export async function deleteCustomTemplate(id: string): Promise<void> {
  console.log("Se activa deleteTemplate");
  const list = await loadCustomTemplates();
  await AsyncStorage.setItem(KEY, JSON.stringify(list.filter((t) => t.id !== id)));
}
