import React, { useEffect, useRef, useState } from 'react';
import { AppState, View, StyleSheet, useColorScheme, Dimensions, Linking } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { ThemeProvider, useTheme } from './context/ThemeProvider';
import Navigation from './components/navigation';
import { MenuProvider } from 'react-native-popup-menu';
import NetInfo from '@react-native-community/netinfo';
import debounce from 'lodash.debounce';
import ToastNotification from './utils/toast/toastNotification';
import { createNavigationContainerRef } from '@react-navigation/native';
import { Image } from 'expo-image';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { KYC_Status_CheckAPI } from './api_service/service';
import { getUserData, setUserData } from './utils/storage';
import { useSessionStore } from './utils/sessionStore';
import {
  configureNotificationHandler,
  registerForPushNotificationsAsync,
  addNotificationListeners,
} from './utils/notifications';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';

SplashScreen.preventAutoHideAsync();


configureNotificationHandler();

export const navigationRef = createNavigationContainerRef();
const { width, height } = Dimensions.get('window');

const AppSplash = ({ setSplashVisible }) => {
  const { theme } = useTheme();

  const systemTheme = useColorScheme();
  const splashImage = systemTheme === 'dark'
    ? require('../assets/splashScreenJSON/final.gif')
    : require('../assets/splashScreenJSON/eBankixfinalLight.gif');

  useEffect(() => {
    const splashDuration = 5900;
    const timer = setTimeout(() => {
      setSplashVisible(false);
    }, splashDuration);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.splashContainer, { backgroundColor: theme.background }]}>
      <Image source={splashImage} style={styles.splashImage} contentFit="contain" />
    </View>
  );
};

const SessionHandler = () => {
  const navigation = useNavigation();
  const sessionExpired = useSessionStore((state) => state.sessionExpired);

  useEffect(() => {
    if (sessionExpired) {
      console.log('Redirecting to Login due to session expiry');

      useSessionStore.getState().resetSession();
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login', params: { sessionExpired: true } }],
      });
    }
  }, [sessionExpired, navigation]);

  return null;
};

const AppContent = () => {
  const { theme } = useTheme();
  const [appState, setAppState] = useState(AppState.currentState);
  const [isSplashVisible, setSplashVisible] = useState(true);
  const toastRef = useRef(null);
  const isPickingMedia = useRef(false);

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

      try {
        console.log('Checking KYC status after returning to app...');

        const existingUserData = await getUserData();

        if (!existingUserData?.token) return;

        const response = await KYC_Status_CheckAPI.statusCheckKYC();
        const kycData = response?.data?.data;

        const updatedUserData = {
          ...existingUserData,
          kycStatus: kycData?.status === 1 ? '1' : '0',
        };

        await setUserData(updatedUserData);
        console.log('KYC status updated:', updatedUserData.kycStatus);
      } catch (error) {
        console.log('Error refreshing KYC status:', error);
      }
    }

    setAppState(nextAppState);
  };

  useEffect(() => {
    let isMounted = true;

    registerForPushNotificationsAsync().then((token) => {
      if (isMounted && token) {
        console.log('Expo push token registered:', token);
      }
    });

    const removeListeners = addNotificationListeners({
      onReceive: (notification) => {
        const { title, body } = notification.request.content;
        if (title || body) {
          toastRef.current?.show(body || title, 'info', 400);
        }
      },
      onResponse: (response) => {
        const deeplink = response.notification.request.content.data?.deeplink;
        if (deeplink) {
          Linking.openURL(deeplink).catch((err) => console.log('Failed to open deeplink:', err));
        }
      },
    });

    return () => {
      isMounted = false;
      removeListeners();
    };
  }, []);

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
          <AppSplash setSplashVisible={setSplashVisible} />
        ) : (
          <View style={{ flex: 1, backgroundColor: theme.background }}>
            <Navigation isPickingMedia={isPickingMedia} />
          </View>
        )}
        <SessionHandler />
      </NavigationContainer>
      <ToastNotification ref={toastRef} />
    </MenuProvider>
  );
};

const App = () => {

  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // 🟢 Load DM Sans fonts
        await Font.loadAsync({
          'DMSans-Bold': require('../assets/fonts/DMSans-Bold.ttf'),
          'DMSans-ExtraBold': require('../assets/fonts/DMSans-ExtraBold.ttf'),
          'DMSans-Light': require('../assets/fonts/DMSans-Light.ttf'),
          'DMSans-Medium': require('../assets/fonts/DMSans-Medium.ttf'),
          'DMSans-Regular': require('../assets/fonts/DMSans-Regular.ttf'),
          'DMSans-SemiBold': require('../assets/fonts/DMSans-SemiBold.ttf'),
        });
      } catch (e) {
        console.warn('Font loading error:', e);
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync(); // 🟢 Hide splash after font load
      }
    }

    prepare();
  }, []);

  if (!appIsReady) {
    return null; // 🟢 Keep splash visible until fonts are ready
  }
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <KeyboardProvider>
            <AppContent />
          </KeyboardProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashImage: {
    width,
    height,
  },
});

export default App;
