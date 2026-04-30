import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

const Loader = ({ visible }) => {
  const [isVisible, setIsVisible] = useState(visible);

  useEffect(() => {
    setIsVisible(Boolean(visible));
  }, [visible]);

  if (!isVisible) return null;

  return (
    <Modal transparent animationType="fade" visible={isVisible}>
      <View style={styles.container}>
        <Image
          source={require('../../assets/loader/loaderCheck.gif')}
          style={styles.gif}
          contentFit="contain"
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  gif: {
    width: 80,
    height: 80,
  },
});

export default Loader;
