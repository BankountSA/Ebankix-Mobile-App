import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';

const Loader = ({ visible }) => {
  const [isVisible, setIsVisible] = useState(visible);

  useEffect(() => {
    if (visible) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [visible]);

  if (!isVisible) return null;

  return (
    <Modal transparent animationType="fade" visible={isVisible}>
      <View style={styles.container}>
        <FastImage
          source={require('../../assets/loader/loaderCheck.gif')} 
          style={styles.gif}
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
