import { Platform } from 'react-native';
import { LoginAPI, LoginTwoFAGoogleVerifyAPI, LoginTwoFAVerifyEmailAPI } from '../../api_service/service';
import { getUserData, setUserData } from '../../utils/storage';
import { LoginErrorResponse } from '../../model/login/loginErrorModel';
import { LoginResponse } from '../../model/login/loginModel';
import { LoginTfaVerifyResponse } from '../../model/login/verify2FA/verifyTfaModel';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException, BadRequestException } from '../../utils/exception';
import { GoogleOtpVerificationResponse } from '../../model/login/verify2FA/google/verifyTfaGoogleModel';

const getDeviceInfo = () => {
  const deviceId = `${Math.random().toString(36).substring(2, 15)}-${Math.random()
    .toString(36)
    .substring(2, 15)}`;
  const deviceType = Platform.OS === 'ios' ? 'ios' : 'android';
  return { deviceId, deviceType };
};

export const handleLogin = async (values, resetForm, setLoading, navigation, toastRef, setShowOtp) => {
  console.log('handleLogin called with:', values);
  const { deviceId, deviceType } = getDeviceInfo();
  try {
    setLoading(true);

    const response = await LoginAPI.login(values.email, values.password, deviceId, deviceType);
    console.log('response:', response);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = LoginResponse.fromJson(response.data);

      console.log('entering 1');

      await setUserData({
        id: parsedResponse.user.id,
        token: parsedResponse.token,
        username: parsedResponse.user.name,
        email: parsedResponse.user.email,
        twoFA: parsedResponse.user.tfa,
        name: parsedResponse.user.name,
        profileImage: parsedResponse.user.profileImage,
        kycStatus:parsedResponse.user.kycVerified,
        biometricStatus: parsedResponse.user.fingerprintEnabled
      });

      console.log('User data saved successfully');
      const updatedUserData = await getUserData();
      console.log('After setUserData, fetched userData:', updatedUserData);

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      if (parsedResponse.user.tfa) {
        setTimeout(() => {
          setShowOtp(true);
        }, 500);
      } else {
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
      const errorMessage = parsedErrorResponse.data?.error; // Ensure this error exists
      console.log('error', errorMessage);

      if (errorMessage) {
        toastRef.current?.show(errorMessage, 'error', 400);
      } else {
        toastRef.current?.show("An unknown error occurred.", 'error', 400);
      }
    }
  } catch (error) {
    setLoading(false);
    if (error instanceof UnauthorisedException) {
      return;
     // toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {

      const errorMessage = error.response?.data?.data.error;
      console.log('errorrrrrrr122r', errorMessage);

      toastRef.current?.show(errorMessage, 'error', 400);
    }
  }
};



export const handleLoginEmailTwoFA = async (values, resetForm, setLoading, navigation, toastRef, setShowOtp) => {
  console.log('handleLoginEmailTwoFA called with:', values);

  try {
    setLoading(true);

    const response = await LoginTwoFAVerifyEmailAPI.verifyLoginEmailOTP(values.code);
    console.log('response:', response);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = LoginTfaVerifyResponse.fromJson(response.data);
      console.log('entering 1');


      setShowOtp(false); 

      setTimeout(() => {
        toastRef.current?.show(parsedResponse.message, 'success', 400);
      }, 2000);

      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainPage' }],
        });
      }, 4000);

      resetForm();
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
     // toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error || error.message || 'Bad Request';
      console.log('Final Error Message:', errorMessage);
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


export const handleLoginGoogleTwoFA = async (values, resetForm, setLoading, navigation, toastRef, setShowOtp) => {
  console.log('handleLoginGoogleTwoFA called with:', values);

  try {
    setLoading(true);

    const response = await LoginTwoFAGoogleVerifyAPI.verifyLoginGoogleOTP(values.code);
    console.log('response:', response);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = GoogleOtpVerificationResponse.fromJson(response.data);
      console.log('entering 1');


      setShowOtp(false);

      setTimeout(() => {
        toastRef.current?.show(parsedResponse.message, 'success', 400);
      }, 2000);

      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainPage' }],
        });
      }, 4000);

      resetForm();
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
     // toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error || error.message || 'Bad Request';
      console.log('Final Error Message:', errorMessage);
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