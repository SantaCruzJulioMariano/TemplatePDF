import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Template, TEMPLATES } from '../constants/templates';
import { loadCustomTemplates } from './templateStorage';

/** Plantillas predefinidas + las creadas por el usuario. Se recarga cada vez que la pantalla gana foco. */
export function useTemplates() {
  const [custom, setCustom] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setCustom(await loadCustomTemplates());
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  return { templates: [...TEMPLATES, ...custom], loading, reload };
}
