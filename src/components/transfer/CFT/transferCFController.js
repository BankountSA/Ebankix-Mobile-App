import { AllAccountListAPI } from "../../../api_service/service";
import { AccountResponse } from "../../../model/accountList/accountListModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";

export const handleGetAccountDetails = async (setLoading, setAccData, setOtherData, toastRef ) => {

    console.log('handleGetAccountNum called with:');
    setLoading(true);
  
    try {
      const response = await AllAccountListAPI.allAccList();
      console.log('Response Data:', response.data);
      console.log('Success here is:', response.data.success);
      setLoading(false);
  
      if (response.data.success === true) {
        const parsedResponse = AccountResponse.fromJson(response.data);
        console.log('Parsed Response?>>>>:', parsedResponse);
        console.log('user account data>>',parsedResponse.userAccounts)
        setAccData(parsedResponse.userAccounts ?? []);
        setOtherData(parsedResponse.othersAccounts ?? []);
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
        toastRef.current?.show(error.message, 'error', 400);
      }
    }
  };
  

  // export const handleLogin = async (values, resetForm, setLoading, navigation, toastRef, setShowOtp) => {
  //   console.log('handleLogin called with:', values);
  //   const { deviceId, deviceType } = getDeviceInfo();
  //   try {
  //     setLoading(true);
  
  //     const response = await LoginAPI.login(values.email, values.password, deviceId, deviceType);
  //     console.log('response:', response);
  
  //     if (response.data.success === true) {
  //       setLoading(false);
  
  //       const parsedResponse = LoginResponse.fromJson(response.data);
  //       console.log('entering 1');
  
  //       await setUserData({
  //         token: parsedResponse.token,
  //         username: parsedResponse.user.name,
  //         email: parsedResponse.user.email,
  //         twoFA: parsedResponse.user.tfa,
  //         name: parsedResponse.user.name
  //       });
  
  //       console.log('User data saved successfully');
  //       const updatedUserData = await getUserData();
  //       console.log('After setUserData, fetched userData:', updatedUserData);
  
  //       toastRef.current?.show(parsedResponse.message, 'success', 400);
  
  //       if (parsedResponse.user.tfa) {
  //         setTimeout(() => {
  //           setShowOtp(true);
  //         }, 500);
  //       } else {
  //         setTimeout(() => {
  //           navigation.reset({
  //             index: 0,
  //             routes: [{ name: 'MainPage' }],
  //           });
  //         }, 500);
  //       }
  
  //       resetForm();
  //     } else if (response.data.success === false) {
  //       setLoading(false);
  
  //       const parsedErrorResponse = LoginErrorResponse.fromJson(response.data);
  //       const errorMessage = parsedErrorResponse.data?.error; // Ensure this error exists
  //       console.log('error', errorMessage);
  
  //       if (errorMessage) {
  //         toastRef.current?.show(errorMessage, 'error', 400);
  //       } else {
  //         toastRef.current?.show("An unknown error occurred.", 'error', 400);
  //       }
  //     }
  //   } catch (error) {
  //     setLoading(false);
  //     if (error instanceof UnauthorisedException) {
  //       toastRef.current?.show(error.message, 'error', 400);
  //     } else if (error instanceof NotFoundException) {
  //       toastRef.current?.show(error.message, 'error', 400);
  //     } else if (error instanceof ServerException) {
  //       toastRef.current?.show(error.message, 'error', 400);
  //     } else {
  
  //       const errorMessage = error.response?.data?.data.error;
  //       console.log('errorrrrrrr122r', errorMessage);
  
  //       toastRef.current?.show(errorMessage, 'error', 400);
  //     }
  //   }
  // };