import { TwoFaEmailEnableAPI, ResendEmailOTPAPI } from '../../api_service/service';
import { ResendOtpCodeResponse } from '../../model/email2FA/resendOtpCodeModel';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException, BadRequestException } from '../../utils/exception';
import { getUserData, setUserData } from '../../utils/storage';
import { EnableEmailResponse } from '../../model/email2FA/enableEmailModel';


export const handleEnableEMail2FA = async (values, resetForm, setLoading, navigation, toastRef) => {

  console.log('handleEnableEMail2FA called with:', values);

  try {
    setLoading(true);

    const response = await TwoFaEmailEnableAPI.enableEmail(values.code);

    if (response.data.success === true) {

      setLoading(false);

      console.log('TwoFaEmailEnableAPI response:', response);  // Check the structure of the response

      console.log('Response Data:', response.data);

      const parsedResponse = EnableEmailResponse.fromJson(response.data);

      console.log('parsedResponse message', parsedResponse.message);

      const existingUserData = await getUserData();

      await setUserData({
        ...existingUserData,
        twoFA: 'email',
      });

      console.log('User data updated successfully');


      toastRef.current?.show(parsedResponse.message, 'success', 400);


      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Security' }],
        });
      }, 2000);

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




export const handleResendEmailOTP = async (setLoading, toastRef) => {

  console.log('handleResendEmailOTP called with:');

  try {
    setLoading(true);

    const response = await ResendEmailOTPAPI.resendEmailOTP();

    if (response.data.success === true) {

      setLoading(false);

      console.log('ResendEmailOTPAPI response:', response);  // Check the structure of the response

      console.log('Response Data:', response.data);

      const parsedResponse = ResendOtpCodeResponse.fromJson(response.data);

      console.log('parsedResponse message', parsedResponse.message);

      toastRef.current?.show(parsedResponse.message, 'success', 400);

    }


  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;

      //  toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};