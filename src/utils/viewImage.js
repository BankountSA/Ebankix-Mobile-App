import React, { useState } from 'react';
import { Modal, View, TouchableOpacity, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';

const ProofImageModal = ({ isVisible, onClose, proofImageUrl }) => {
  const [error, setError] = useState(false);

  const getFileType = (url) => {
    const extension = url.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png'].includes(extension)) {
      return 'image';
    } else if (extension === 'pdf') {
      return 'pdf';
    }
    return 'unknown';
  };

  const fileType = getFileType(proofImageUrl);

  return (
    <Modal visible={isVisible} transparent={true} animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <View style={styles.contentContainer}>
          {fileType === 'image' && !error && (
            <Image
              source={{ uri: proofImageUrl }}
              style={styles.fullSizeImage}
              resizeMode="contain"
              onError={() => setError(true)}
            />
          )}
          {fileType === 'pdf' && !error && (
            <WebView
              source={{ uri: proofImageUrl }}
              style={styles.pdfViewer}
              originWhitelist={["*"]}
              onError={() => setError(true)}
              allowFileAccess
            />
          )}
          {error && <Text style={styles.errorText}>Error loading file</Text>}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
  },
  closeText: {
    color: '#fff',
    fontSize: 24,
  },
  contentContainer: {
    width: '90%',
    height: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fullSizeImage: {
    width: '100%',
    height: '100%',
  },
  pdfViewer: {
    flex: 1,
    width: Dimensions.get('window').width * 0.9,
  },
  errorText: {
    color: '#f00',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default ProofImageModal;
