import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

const CustomToast = ({ text1, text2, type }) => {
  const slideAnim = useRef(new Animated.Value(-200)).current; // Initial position off-screen (slide in from left)
  const scaleAnim = useRef(new Animated.Value(0.8)).current; // Initial scale (zoomed out)
  const swipeAnim = useRef(new Animated.Value(0)).current; // For swipe-out effect

  useEffect(() => {
    // Slide in and zoom in
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();

    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // After 2 seconds, swipe out (move the toast off the screen to the right)
    const timer = setTimeout(() => {
      Animated.timing(swipeAnim, {
        toValue: 500, // Move the toast completely off the screen to the right
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 2000);
    
    return () => {
      clearTimeout(timer);
      Animated.timing(slideAnim).stop();
      Animated.timing(scaleAnim).stop();
      Animated.timing(swipeAnim).stop();
    };
  }, []);

  return (
    <Animated.View
      style={[
        styles.toastContainer,
        type === 'success' ? styles.successToast : styles.errorToast,
        {
          transform: [
            { translateX: slideAnim }, // Apply slide animation
            { scale: scaleAnim }, // Apply zoom animation
          ],
        },
      ]}
    >
      <Text style={[type === 'success' ? styles.toastTextSuccess : styles.toastTextError]}>{text1}</Text>
      {text2 && <Text style={[type === 'success' ? styles.toastDescriptionSuccess : styles.toastDescriptionError]}>{text2}</Text>}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    maxWidth: '90%',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successToast: {
    backgroundColor: '#0eb36f',
  },
  errorToast: {
    backgroundColor: '#b92f2c',
  },
  toastTextSuccess: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    textAlign:'center'
  },
  toastTextError: {
    textAlign:'center',

    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  toastDescriptionSuccess: {
    textAlign:'center',
    fontSize: 14,
    color: '#000',
  },
  toastDescriptionError: {
    textAlign:'center',

    fontSize: 14,
    color: '#000',
  },
});

export default CustomToast;
