import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Platform, ToastAndroid, Alert } from 'react-native';

const sanitizeFileName = (name) => name.replace(/[^a-zA-Z0-9-_]/g, '_');

export const generatePdfFromHtml = async ({ html, fileName }) => {
  const safeFileName = sanitizeFileName(fileName || `document_${Date.now()}`);

  const { uri } = await Print.printToFileAsync({ html });
  const directory = FileSystem.documentDirectory ?? FileSystem.cacheDirectory;
  const targetPath = `${directory}${safeFileName}.pdf`;

  await FileSystem.moveAsync({ from: uri, to: targetPath });

  const message = `PDF saved to ${targetPath}`;
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.LONG);
  } else {
    Alert.alert('PDF Generated', message);
  }

  try {
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(targetPath, { UTI: 'com.adobe.pdf', mimeType: 'application/pdf' });
    }
  } catch (shareError) {
    console.log('Failed to open share dialog:', shareError);
  }

  return targetPath;
};
