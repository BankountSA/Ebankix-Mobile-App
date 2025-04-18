import React, { useEffect, useRef, useState } from 'react';
import { AppState, View, StyleSheet, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider, useTheme } from './context/ThemeProvider';
import Navigation from './components/navigation';
import { MenuProvider } from 'react-native-popup-menu';
import NetInfo from '@react-native-community/netinfo';
import debounce from 'lodash.debounce';
import ToastNotification from './utils/toast/toastNotification';
import { handleLogoutCall } from './components/logout/logoutController';
import { createNavigationContainerRef } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Linking, Alert } from 'react-native';
import { KYC_Status_CheckAPI } from './api_service/service';
import { getUserData, setUserData } from './utils/storage';


export const navigationRef = createNavigationContainerRef();

const SplashScreen = ({ setSplashVisible }) => {
  const { theme } = useTheme(); // Get theme from context

  const systemTheme = useColorScheme(); // Detect system theme (light or dark)
  const splashImage = systemTheme === 'dark'
    ? require('../assets/splash/splashDark.gif')
    : require('../assets/splash/splashLight.gif'); // Use different GIFs based on theme

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashVisible(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.splashContainer, { backgroundColor: theme.background }]}>
      <FastImage
        source={splashImage}
        style={styles.splashImage}
        resizeMode={FastImage.resizeMode.contain}
      />
    </View>
  );
};

const AppContent = ({ navigation }) => {


  const { theme } = useTheme();
  const [appState, setAppState] = useState(AppState.currentState);
  const [isSplashVisible, setSplashVisible] = useState(true);
  const toastRef = useRef(null);
  const isPickingMedia = useRef(false);
  const logoutTimer = useRef(null);


  const handleAppStateChange = async (nextAppState) => {
    console.log(`App state changed: ${appState} → ${nextAppState}`);


    if (appState.match(/active/) && nextAppState === 'background') {
      console.log('App moved to background');
    }

    if (appState === 'background' && nextAppState === 'active') {
      console.log(`App returned to foreground. isPickingMedia: ${isPickingMedia.current}`);

      if (isPickingMedia.current) {
        return;
      }

      console.log('Waiting 1 minute before logging out...');
      if (logoutTimer.current) {
        clearTimeout(logoutTimer.current);
      }

      logoutTimer.current = setTimeout(() => {
        console.log('User was inactive for 5 minutes. Logging out...');
        handleLogoutCall(navigation);
      }, 750000);

      try {
        console.log('Checking KYC status after returning to app...');

        const existingUserData = await getUserData();
  
        if (!existingUserData?.token) {
          return; 
        }

        const response = await KYC_Status_CheckAPI.statusCheckKYC();
        const kycData = response?.data?.data;
      
        await setUserData({
          ...existingUserData,
          kycStatus: kycData?.status === 1 ? '1' : '0',
        });
      
      } catch (error) {
       return null;
      }

    }




    setAppState(nextAppState);
  };





  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, [appState]);

  useEffect(() => {
    const showToast = debounce((message, type) => {
      toastRef.current?.show(message, type, 400);
    }, 2000);

    const unsubscribe = NetInfo.addEventListener((state) => {
      if (!state.isConnected) {
        showToast('Unable to connect to the internet.', 'error');
      }
    });

    return () => {
      unsubscribe();
      showToast.cancel();
    };
  }, []);

  return (
    <MenuProvider>
      <NavigationContainer ref={navigationRef}>
        {isSplashVisible ? (
          <SplashScreen setSplashVisible={setSplashVisible} />
        ) : (
          <View style={{ flex: 1, backgroundColor: theme.background }}>
            <Navigation isPickingMedia={isPickingMedia} />
          </View>
        )}
      </NavigationContainer>
      <ToastNotification ref={toastRef} />
    </MenuProvider>
  );
};

const App = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  </GestureHandlerRootView>

);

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

export default App;
