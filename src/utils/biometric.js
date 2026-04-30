import * as LocalAuthentication from 'expo-local-authentication';

export const getSupportedBiometryLabel = async () => {
  try {
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();

    if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      return 'FaceID';
    }

    if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
      return 'Biometrics';
    }

    if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) {
      return 'Biometrics';
    }

    return null;
  } catch (error) {
    console.log('Error retrieving biometrics support:', error);
    return null;
  }
};

export const ensureBiometricAvailability = async () => {
  try {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    const biometryLabel = await getSupportedBiometryLabel();

    return {
      available: Boolean(hasHardware && isEnrolled && biometryLabel),
      biometryLabel,
    };
  } catch (error) {
    console.log('Error checking biometric availability:', error);
    return {
      available: false,
      biometryLabel: null,
    };
  }
};

export const authenticateWithBiometrics = async (promptMessage) => {
  try {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage,
      fallbackLabel: 'Use Passcode',
      disableDeviceFallback: false,
    });
    return result;
  } catch (error) {
    console.log('Biometric authentication failed:', error);
    return { success: false, error };
  }
};
