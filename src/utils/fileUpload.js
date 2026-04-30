import React, { useRef, useEffect } from 'react';
import { View, Text, Modal, Animated, TouchableOpacity, Platform, AppState } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import TextStyle from '../styles/TextStyle/textStyle';
import { useTheme } from '../context/ThemeProvider';

const ensureFileUri = async (uri) => {
  if (!uri) return null;
  if (uri.startsWith('file://')) {
    return uri;
  }

  try {
    const extension = uri.includes('.') ? uri.split('.').pop() : 'jpg';
    const sanitizedExtension = extension?.split('?')[0] ?? 'jpg';
    const destination = `${FileSystem.cacheDirectory}upload_${Date.now()}.${sanitizedExtension}`;
    await FileSystem.copyAsync({ from: uri, to: destination });
    return destination;
  } catch (error) {
    console.log('Failed to normalize file uri:', error);
    return uri;
  }
};

const requestCameraPermission = async () => {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  return status === 'granted';
};

const requestMediaLibraryPermission = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  return status === 'granted';
};

const FilePickerBottomSheet = ({ isVisible, onClose, onFileSelect, setFieldValue, fieldName, isPickingMedia }) => {
  const { theme } = useTheme();
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (isVisible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [isVisible, slideAnim]);

  const resetPickingFlagWhenActive = () => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        isPickingMedia.current = false;
        subscription.remove();
      }
    });
  };

  const handleFileSelection = async (type) => {
    console.log(`Handling selection for: ${type}`);
    isPickingMedia.current = true;
    let selectedUri = null;

    try {
      onClose();

      if (type === 'camera') {
        const permissionGranted = await requestCameraPermission();
        if (!permissionGranted) {
          console.log('Camera permission denied.');
          return;
        }

        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          quality: 1,
        });

        if (!result.canceled && result.assets?.length) {
          selectedUri = await ensureFileUri(result.assets[0].uri);
        }
      }

      if (type === 'gallery') {
        const permissionGranted = await requestMediaLibraryPermission();
        if (!permissionGranted) {
          console.log('Media library permission denied.');
          return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          quality: 1,
        });

        if (!result.canceled && result.assets?.length) {
          selectedUri = await ensureFileUri(result.assets[0].uri);
        }
      }

      if (type === 'document') {
        const result = await DocumentPicker.getDocumentAsync({
          copyToCacheDirectory: true,
          multiple: false,
          type: ['image/*', 'application/pdf'],
        });

        const documentAsset = Array.isArray(result.assets) ? result.assets[0] : result;

        if (documentAsset && documentAsset.uri && documentAsset.type !== 'cancel') {
          selectedUri = await ensureFileUri(documentAsset.uri);
        }
      }

      if (selectedUri) {
        console.log('File selected:', selectedUri);
        onFileSelect?.(selectedUri);
      }
    } catch (error) {
      console.log('Error selecting media:', error);
    } finally {
      resetPickingFlagWhenActive();
      if (Platform.OS !== 'android') {
        // iOS does not always trigger background/active transitions
        isPickingMedia.current = false;
      }
    }
  };

  return (
    <Modal visible={isVisible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <TouchableOpacity activeOpacity={1} onPress={(e) => e.stopPropagation()}>
          <Animated.View
            style={[
              styles.bottomSheet,
              { transform: [{ translateY: slideAnim }], backgroundColor: theme.background },
            ]}
          >
            <Text style={TextStyle(theme).LogoutText}>Choose a File</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={() => handleFileSelection('camera')} style={styles.button}>
                <Text style={styles.buttonText}>Take Photo</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleFileSelection('gallery')} style={styles.button}>
                <Text style={styles.buttonText}>From Gallery</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => handleFileSelection('document')} style={[styles.button, styles.fullWidth]}>
              <Text style={styles.buttonText}>Choose Document</Text>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = {
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#FD5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  fullWidth: {
    marginTop: 10,
    width: '95%',
    alignSelf: 'center',
    flex: 0,
    marginHorizontal: 0,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'DMSans-Medium',
    textAlign: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
  },
};

export default FilePickerBottomSheet;
