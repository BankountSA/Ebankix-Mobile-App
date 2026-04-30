import { BiometricAuthAPI, BiometricAuthDisableAPI } from '../../api_service/service';
import { BiometricDisableResponse } from '../../model/biometricDisableModel';
import { BiometricResponse } from '../../model/biometricModel';
import { NotFoundException, ServerException, UnauthorisedException } from '../../utils/exception';
import { ensureBiometricAvailability, authenticateWithBiometrics } from '../../utils/biometric';
import { getUserData, setUserData } from '../../utils/storage';

export const handleEnableBiometric = async ({ type }, setLoading, toastRef, navigation) => {
  console.log('handleEnableBiometric called with:', type);
  setLoading(true);

  try {
    const { available } = await ensureBiometricAvailability();
    setLoading(false);

    if (!available) {
      toastRef.current?.show('Biometric not supported', 'error', 400);
      return;
    }

    const authenticationResult = await authenticateWithBiometrics('Authenticate to enable biometric login');

    if (!authenticationResult.success) {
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
      });

      console.log('User data saved successfully');
      const updatedUserData = await getUserData();
      console.log('After setUserData, fetched userData:', updatedUserData);

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Security' }],
        });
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

export const handleDisableBiometric = async ({ type }, setLoading, toastRef, navigation) => {
  console.log('handleDisableBiometric called with:', type);
  setLoading(true);

  try {
    const { available } = await ensureBiometricAvailability();
    setLoading(false);

    if (!available) {
      toastRef.current?.show('Biometric not available on this device', 'error', 400);
      return;
    }

    const authenticationResult = await authenticateWithBiometrics('Authenticate to disable biometric login');

    if (!authenticationResult.success) {
      toastRef.current?.show('Authentication failed or cancelled', 'error', 400);
      return;
    }

    const response = await BiometricAuthDisableAPI.disableBiometric(type);
    console.log('biometric API response:', response);

    if (response.data.success === true) {
      const parsedResponse = BiometricDisableResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);
      const existingUserData = await getUserData();

      await setUserData({
        ...existingUserData,
        biometricStatus: '0',
      });

      console.log('User data saved successfully');
      const updatedUserData = await getUserData();
      console.log('After setUserData, fetched userData:', updatedUserData);

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Security' }],
        });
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
