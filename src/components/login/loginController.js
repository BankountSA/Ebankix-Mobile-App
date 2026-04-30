import { Platform } from 'react-native';
import {
  BiometricAuthAPI,
  LoginAPI,
  LoginTwoFAGoogleVerifyAPI,
  LoginTwoFAVerifyEmailAPI,
} from '../../api_service/service';
import { getUserData, setUserData } from '../../utils/storage';
import { LoginErrorResponse } from '../../model/login/loginErrorModel';
import { LoginResponse } from '../../model/login/loginModel';
import { LoginTfaVerifyResponse } from '../../model/login/verify2FA/verifyTfaModel';
import {
  UnauthorisedException,
  NotFoundException,
  ServerException,
  BadRequestException,
} from '../../utils/exception';
import { GoogleOtpVerificationResponse } from '../../model/login/verify2FA/google/verifyTfaGoogleModel';
import { BiometricResponse } from '../../model/biometricModel';
import { ensureBiometricAvailability, authenticateWithBiometrics } from '../../utils/biometric';
import { registerForPushNotificationsAsync } from '../../utils/notifications';

const getDeviceInfo = () => {
  const deviceId = `${Math.random().toString(36).substring(2, 15)}-${Math.random()
    .toString(36)
    .substring(2, 15)}`;
   const deviceType = Platform.OS === 'ios' ? 'ios' : 'android';
  //const deviceType = 'ios'; // always send ios

  return { deviceId, deviceType };
};

const getDeviceToken = async () => {
  try {
    const expoToken = await registerForPushNotificationsAsync();
    return expoToken;
  } catch (err) {
    console.log('Error getting Expo push token:', err);
    return null;
  }
};

export const handleLogin = async (
  values,
  resetForm,
  setLoading,
  navigation,
  toastRef,
  setShowOtp,
  setAskBiometric,
) => {
  const { deviceType, deviceId } = getDeviceInfo();
  try {
    setLoading(true);

    const deviceToken = await getDeviceToken();

    console.log('Device token for login:', deviceToken);

    const response = await LoginAPI.login(values.email, values.password, deviceToken, deviceId, deviceType);
    console.log('response:', response);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = LoginResponse.fromJson(response.data);

      await setUserData({
        id: parsedResponse.user.id,
        token: parsedResponse.token,
        username: parsedResponse.user.name,
        email: parsedResponse.user.email,
        twoFA: parsedResponse.user.tfa,
        name: parsedResponse.user.name,
        profileImage: parsedResponse.user.profileImage,
        kycStatus: parsedResponse.user.kycVerified,
        biometricStatus: parsedResponse.user.fingerprintEnabled,
        biometricActivation:
          parsedResponse.user.fingerprintEnabled === '1' ? 'enabled' : 'null',
      });

      console.log('User data saved successfully');
      const updatedUserData = await getUserData();
      console.log('After setUserData, fetched userData:', updatedUserData);
      toastRef.current?.show(parsedResponse.message, 'success', 400);

      if (parsedResponse.user.tfa) {
        setTimeout(() => {
          setShowOtp(true);
        }, 1000);
      } else {
        if (
          parsedResponse.user.fingerprintEnabled === '0' &&
          updatedUserData.biometricActivation !== 'enabled' &&
          updatedUserData.biometricActivation !== 'skipped'
        ) {
          setTimeout(() => {
            console.log('Prompting for biometric enablement');
            setAskBiometric(true);
          }, 2000);
          return;
        }

        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainPage' }],
          });
        }, 500);
      }

      resetForm();
    } else if (response.data.success === false) {
      setLoading(false);

      const parsedErrorResponse = LoginErrorResponse.fromJson(response.data);
      const errorMessage = parsedErrorResponse.data?.error;
      console.log('Login error', errorMessage);

      if (errorMessage) {
        toastRef.current?.show(errorMessage, 'error', 400);
      } else {
        toastRef.current?.show('An unknown error occurred.', 'error', 400);
      }
    }
  } catch (error) {
    setLoading(false);
    if (error instanceof UnauthorisedException) {
      return;
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      const errorMessage = error.response?.data?.data?.error;
      console.log('Login unexpected error', errorMessage ?? error);
      toastRef.current?.show(errorMessage ?? 'Something went wrong', 'error', 400);
    }
  }
};

export const handleEnableBiometric = async (
  { type },
  setLoading,
  toastRef,
  navigation,
  setConfirmBiometric,
) => {
  console.log('handleEnableBiometric called with:', type);
  setLoading(true);

  try {
    const { available } = await ensureBiometricAvailability();
    setLoading(false);

    if (!available) {
      toastRef.current?.show('Biometric not supported', 'error', 400);
      return;
    }

    const { success } = await authenticateWithBiometrics('Authenticate to enable biometric login');

    if (!success) {
      toastRef.current?.show('Authentication failed or cancelled', 'error', 400);
      return;
    }

    const response = await BiometricAuthAPI.biometric(type);
    console.log('biometric API response:', response);

    if (response.data.success === true) {
      const parsedResponse = BiometricResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);

      const existingUserData = await getUserData();

      await setUserData({
        ...existingUserData,
        biometricStatus: '1',
        biometricActivation: 'enabled',
      });

      console.log('User data saved successfully');
      const updatedUserData = await getUserData();
      console.log('After setUserData, fetched userData:', updatedUserData);

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        setConfirmBiometric(true);
      }, 2000);
    }
  } catch (error) {
    setLoading(false);

    if (error.name === 'UnauthorisedException') {
      return;
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};

export const handleLoginEmailTwoFA = async (
  values,
  resetForm,
  setLoading,
  navigation,
  toastRef,
  setShowOtp,
  setAskBiometric,
) => {
  console.log('handleLoginEmailTwoFA called with:', values);

  try {
    setLoading(true);

    const response = await LoginTwoFAVerifyEmailAPI.verifyLoginEmailOTP(values.code);
    console.log('response:', response);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = LoginTfaVerifyResponse.fromJson(response.data);
      console.log('Email 2FA response:', parsedResponse);

      setShowOtp(false);

      const updatedUserData = await getUserData();
      console.log('After setUserData, fetched userData:', updatedUserData);

      const shouldAskBiometric =
        updatedUserData.biometricActivation !== 'enabled' &&
        updatedUserData.biometricActivation !== 'skipped';

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        if (shouldAskBiometric) {
          console.log('Prompting biometric after email 2FA');
          setAskBiometric(true);
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainPage' }],
          });
        }
      }, 1500);

      resetForm();
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error || error.message;
      console.log('Email 2FA error:', errorMessage);
      toastRef.current?.show(errorMessage, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message || 'Something went wrong', 'error', 400);
    }
  }
};

export const handleLoginGoogleTwoFA = async (
  values,
  resetForm,
  setLoading,
  navigation,
  toastRef,
  setShowOtp,
  setAskBiometric,
) => {
  console.log('handleLoginGoogleTwoFA called with:', values);

  try {
    setLoading(true);

    const response = await LoginTwoFAGoogleVerifyAPI.verifyLoginGoogleOTP(values.code);
    console.log('response:', response);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = GoogleOtpVerificationResponse.fromJson(response.data);
      console.log('Google 2FA response:', parsedResponse);

      setShowOtp(false);

      const updatedUserData = await getUserData();
      console.log('After setUserData, fetched userData:', updatedUserData);

      const shouldAskBiometric =
        updatedUserData.biometricActivation !== 'enabled' &&
        updatedUserData.biometricActivation !== 'skipped';

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        if (shouldAskBiometric) {
          console.log('Prompting biometric after Google 2FA');
          setAskBiometric(true);
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainPage' }],
          });
        }
      }, 2000);

      resetForm();
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error || error.message;
      console.log('Google 2FA error:', errorMessage);
      toastRef.current?.show(errorMessage, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message || 'Something went wrong', 'error', 400);
    }
  }
};
