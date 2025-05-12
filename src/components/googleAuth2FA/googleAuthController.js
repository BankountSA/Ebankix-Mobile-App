import { UnauthorisedException, NotFoundException, ServerException, BadRequestException } from '../../utils/exception';
import { TwoFAEnableGoogleAPI, GenerateSecretKeyAPI } from '../../api_service/service';
import { GoogleSecretKeyResponse } from '../../model/google2FA/secretKeyModel';
import { GoogleTfaVerifyResponse } from '../../model/google2FA/enableGoogle';
import { getUserData, setUserData } from '../../utils/storage';
import { EnableGoogleErrorResponse } from '../../model/google2FA/EnableGoogleErrorModel';

export const handleGoogleAuthKey = async (setData, setLoading,  toastRef) => {
    console.log('handleGoogleAuthKey called with:');
    setLoading(true);

    try {
        const response = await GenerateSecretKeyAPI.secretKey();

        console.log('GoogleAuthKey api response:', response); 

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            setLoading(false);
            const parsedResponse = GoogleSecretKeyResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            setData(parsedResponse.data);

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
            toastRef.current?.show(error.message, 'error', 400);
        }
    }
};

export const handleEnableGoogle2FA = async (values, resetForm, setLoading, navigation, toastRef) => {
    console.log('handleEnableEMail2FA called with:', values);
  
    try {
      resetForm();
      setLoading(true);
  
      const response = await TwoFAEnableGoogleAPI.enableGoogleTFA(values.code);
  
      if (response.data.success === true) {
  
        setLoading(false);
  
        console.log('TwoFAEnableGoogleAPI response:', response);  // Check the structure of the response
  
        console.log('Response Data:', response.data);
  
        const parsedResponse = GoogleTfaVerifyResponse.fromJson(response.data);
  
        console.log('parsedResponse message', parsedResponse.message);

        // await setUserData({
        //   twoFA: 'google',
        // });

      //  await setUserData(prev => ({ ...prev, twoFA: 'google' })); 

      const existingUserData = await getUserData();

      await setUserData({
          ...existingUserData,  
          twoFA: 'google',  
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
        //toastRef.current?.show(error.message, 'error', 400);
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