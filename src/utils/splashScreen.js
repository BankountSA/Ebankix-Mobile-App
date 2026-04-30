import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import LottieView from 'lottie-react-native'; // 1. Import LottieView
import { useTheme } from '../context/ThemeProvider';


const SplashScreen = ({ setSplashVisible }) => {
  const { theme, isLightTheme } = useTheme();
  const systemTheme = useColorScheme();

  const splashAnimation = isLightTheme 
    ? require('../../assets/splashScreenJSON/eBankixsplash-dark.json')
    : require('../../assets/splashScreenJSON/eBankixsplash-light.json');


  return (
    <View style={[styles.splashContainer, { backgroundColor: theme.background }]}>
      <LottieView
        source={splashAnimation}
        autoPlay
        loop={false} // Ensures the animation plays only once
        style={styles.splashImage}
        resizeMode="contain"
        onAnimationFinish={() => {
      //    setSplashVisible(false);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    splashContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    splashImage: {
        width: 250,
        height: 250,
    },
});

export default SplashScreen;