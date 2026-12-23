import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';
import type { BillboardItem, BillboardValues } from '../components/Billboard';
import { billboardToHtml } from './billboardToHtml';

export type ExportResult = 'saved' | 'shared' | 'cancelled';

const pad = (n: number) => String(n).padStart(2, '0');

function buildFileName(title: string): string {
  const slug = title
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'documento';
  const now = new Date();
  return `${slug}_${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
}

/**
 * Intenta copiar el PDF temporal a un archivo con nombre legible dentro de la carpeta
 * de caché de la app. Si el sistema no lo permite (p. ej. en Expo Go), devuelve la
 * ruta original: el nombre es solo estético y no debe impedir la exportación.
 */
async function withReadableName(tempUri: string, baseName: string): Promise<string> {
  try {
    const namedUri = `${FileSystem.cacheDirectory}${baseName}.pdf`;
    await FileSystem.deleteAsync(namedUri, { idempotent: true });
    await FileSystem.copyAsync({ from: tempUri, to: namedUri });
    return namedUri;
  } catch {
    return tempUri;
  }
}

/**
 * Genera el PDF del Billboard y lo entrega al usuario:
 * - Android: guarda el archivo en la carpeta que el usuario elija (Storage Access Framework).
 * - iOS: abre la hoja de compartir, donde puede elegir "Guardar en Archivos".
 */
export async function exportBillboardPdf(
  title: string,
  items: BillboardItem[],
  values: BillboardValues,
): Promise<ExportResult> {
  const html = billboardToHtml(title, items, values);
  const baseName = buildFileName(title);

  if (Platform.OS === 'android') {
    const SAF = FileSystem.StorageAccessFramework;
    const permission = await SAF.requestDirectoryPermissionsAsync();
    if (!permission.granted) return 'cancelled';

    // base64: true devuelve el contenido del PDF directamente,
    // sin tener que leer ni mover el archivo temporal del disco.
    const { base64 } = await Print.printToFileAsync({ html, base64: true });
    if (!base64) throw new Error('No se pudo generar el contenido del PDF.');

    // Sin extensión: Android la agrega según el tipo MIME
    const destUri = await SAF.createFileAsync(permission.directoryUri, baseName, 'application/pdf');
    await FileSystem.writeAsStringAsync(destUri, base64, { encoding: FileSystem.EncodingType.Base64 });
    return 'saved';
  }

  const { uri: tempUri } = await Print.printToFileAsync({ html });
  const shareUri = await withReadableName(tempUri, baseName);

  if (!(await Sharing.isAvailableAsync())) {
    throw new Error('Este dispositivo no permite compartir archivos.');
  }
  await Sharing.shareAsync(shareUri, {
    mimeType: 'application/pdf',
    UTI: 'com.adobe.pdf',
    dialogTitle: title,
  });
  return 'shared';
}
