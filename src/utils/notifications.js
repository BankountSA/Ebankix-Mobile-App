import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

export const configureNotificationHandler = () => {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
};

const getProjectId = () => {
  const expoConfig = Constants?.expoConfig ?? {};
  const easProjectId = expoConfig?.extra?.eas?.projectId ?? expoConfig?.extra?.projectId;
  return easProjectId ?? Constants?.easConfig?.projectId ?? undefined;
};

export const registerForPushNotificationsAsync = async () => {
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Default',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    if (!Device.isDevice) {
      console.log('Push notifications require a physical device.');
      return null;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Push notification permission not granted.');
      return null;
    }

    const projectId = getProjectId();
    const tokenData = await Notifications.getExpoPushTokenAsync(
      projectId ? { projectId } : undefined,
    );
    console.log('Push token:', tokenData.data);
    
    return tokenData.data;
  } catch (error) {
    console.log('Error registering for push notifications:', error);
    return null;
  }
};

export const addNotificationListeners = ({ onReceive, onResponse }) => {
  const receiveSub = Notifications.addNotificationReceivedListener((notification) => {
    onReceive?.(notification);
  });

  const responseSub = Notifications.addNotificationResponseReceivedListener((response) => {
    onResponse?.(response);
  });

  return () => {
    receiveSub.remove();
    responseSub.remove();
  };
};





/**
 * Dummy notification helpers used while push notifications are disabled.
 * These stubs keep the call sites intact without requiring expo-notifications.
 */

// export const configureNotificationHandler = () => {
//   console.log('[notifications] configureNotificationHandler noop');
// };

// export const registerForPushNotificationsAsync = async () => {
//   console.log('[notifications] registerForPushNotificationsAsync noop');
//   return null; // no push token available while notifications are disabled
// };

// export const addNotificationListeners = () => {
//   console.log('[notifications] addNotificationListeners noop');
//   // return a remover function to keep the same API shape as the real implementation
//   return () => {
//     console.log('[notifications] removeNotificationListeners noop');
//   };
// };
