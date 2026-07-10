import Toast from 'react-native-toast-message';
import { ForgetPasswordAPI, ResetPasswordAPI } from '../../api_service/service';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException, BadRequestException } from '../../utils/exception';
import { ForgotPasswordResponse } from '../../model/forgotPassword/forgotPasswordModel';
import { ResetPasswordResponse } from '../../model/forgotPassword/resetPasswordModel';



export const handleForgetPassword = async (values, setLoading, handleResetFormStep, toastRef, setUserData) => {
  console.log('handleForgetPassword called with:', values);

  try {

    setLoading(true);

    await setUserData({
      email: values.email,
    });
    const response = await ForgetPasswordAPI.forgetPassword(values.email);

 

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = ForgotPasswordResponse.fromJson(response.data);


      toastRef.current?.show(parsedResponse.message, 'success', 400);


      setTimeout(() => {
        handleResetFormStep();
      }, 2000);


    }




  } catch (error) {
    setLoading(false);
    if (error instanceof UnauthorisedException) {
      return;
      //toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {

      const errorMessage = error.response?.data?.message;
      console.log('catch error', errorMessage);

      toastRef.current?.show(errorMessage, 'error', 400);
    }
  }
};


export const handleResetPassword = async (values, resetForm, setLoading, navigation, toastRef) => {
  console.log('handleResetPassword called with:', values);

  try {
    resetForm();
    setLoading(true);

    const response = await ResetPasswordAPI.resetPassword(
      values.email,
      values.password,
      values.confirm_password,
      values.code
    );
    console.log('resetPassword Successful:', response);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = ResetPasswordResponse.fromJson(response.data);

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }, 2000);

      resetForm();

    }
  } catch (error) {
    setLoading(false);
    if (error instanceof UnauthorisedException) {
      return;
    //  toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error || error.message || 'Bad Request';
      console.log('Final Error Message:', errorMessage);
      toastRef.current?.show(errorMessage, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {

      const errorMessage = error.response?.data?.data?.error || error.response?.data?.message || 'Something went wrong';
      console.log('error', errorMessage);

      toastRef.current?.show(errorMessage, 'error', 400);
    }
  }
};
