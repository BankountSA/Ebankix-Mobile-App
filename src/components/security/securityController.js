import { DisableTfaEmailAPI, DisableTfaGoogleAPI, TwofaEMailSendOTPAPI } from '../../api_service/service';
import { SendOTPResponse } from '../../model/email2FA/sendOtpModel';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException } from '../../utils/exception';
import { getUserData, setUserData } from '../../utils/storage';
import { DisableEmailTFAResponse } from '../../model/email2FA/disableEmailTfaModel';
import { DisableGoogleTFAResponse } from '../../model/google2FA/disableGoogleTFA';


export const handleEmailSendOTP = async (navigation, toastRef, email) => {
    console.log('handleEmailSendOTP called with:');

    try {
        const response = await TwofaEMailSendOTPAPI.sendEmailOTP(email);

        console.log('TwofaEMailSendOTPAPI', response);


            const parsedResponse = SendOTPResponse.fromJson(response.data);

            console.log('parsedResponse message', parsedResponse.message);
 
            toastRef.current?.show(parsedResponse.message, 'success', 400);

            setTimeout(() => {
                navigation.navigate('EmailTwoFA'); 
            }, 3000);
        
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
            const errorMessage = error.message;
            console.log('errorMessage is ', errorMessage);

            toastRef.current?.show(errorMessage, 'error', 400);
        }
    }
};







export const handleDisableGoogle2FA = async (navigation, toastRef, twoFA) => {
    console.log('one called with:', twoFA);

    console.log('one called with:');

    try {
        console.log('two called with:');

        const response = await DisableTfaGoogleAPI.disableGoogleTFA(twoFA);

        console.log('handleDisableGoogle2FA', response);


            const parsedResponse = DisableGoogleTFAResponse.fromJson(response.data);

            console.log('parsedResponse message', parsedResponse.message);
         
            const existingUserData = await getUserData();

            await setUserData({
                ...existingUserData,  
                twoFA: '',  
            });
      
      
            toastRef.current?.show(parsedResponse.message, 'success', 400);
      
            setTimeout(() => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Security' }],
              });
            }, 2000);
      
        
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
            const errorMessage = error.message;
            console.log('errorMessage is ', errorMessage);

            toastRef.current?.show(errorMessage, 'error', 400);
        }
    }
};

export const handleDisableEmail2FA = async (navigation, toastRef, twoFA) => {
    console.log('handleDisableEmail2FA called with value of :', twoFA);

    try {
        const response = await DisableTfaEmailAPI.disableEmailTFA(twoFA);

        console.log('handleDisableGoogle2FA', response);


            const parsedResponse = DisableEmailTFAResponse.fromJson(response.data);

            console.log('parsedResponse message', parsedResponse.message);
 
        
            const existingUserData = await getUserData();
            await setUserData({
                ...existingUserData,  
                twoFA: '',  
            });
      
            toastRef.current?.show(parsedResponse.message, 'success', 400);
      
            setTimeout(() => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Security' }],
              });
            }, 2000);
      
        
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
            const errorMessage = error.message;
            console.log('errorMessage is ', errorMessage);

            toastRef.current?.show(errorMessage, 'error', 400);
        }
    }
};