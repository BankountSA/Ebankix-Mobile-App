import { BackHandler } from "react-native";
import { DeleteUserAPI, DeleteUserSendOTPAPI } from "../../api_service/service";
import { DeleteUserOTPVerifyResponse } from "../../model/deleteUser/deleteUserOTPsuccessModel";
import { SentDeleteUserOTP } from "../../model/deleteUser/deleteUserSendOTPModel";
import { BadRequestException, NotFoundException, ServerException, UnauthorisedException } from "../../utils/exception";
import { clearUserData } from "../../utils/storage";
import { navigationRef } from "../../App";
import { StackActions } from '@react-navigation/native';


export const handleDeleteUser = async ({ email, reason, agreeterms }, setOtpConfirm, setLoading, toastRef) => {
    console.log('handleDeleteUser called with:', email, reason, agreeterms);

    try {
        const response = await DeleteUserAPI.deleteUser(email, reason, agreeterms);
        console.log('Delete User API response:', response);
        if (response.data.status) {
            const parsedResponse = SentDeleteUserOTP.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            toastRef.current?.show(parsedResponse.message, 'success', 400);

            setTimeout(() => {
                setOtpConfirm(true);
            }, 3000);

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



export const handleDeleteUserOTP = async (values, setLoading, setOtpConfirm, toastRef) => {
    console.log('handleDeleteUserOTP called with:', values.email, values.code);

    try {
        const response = await DeleteUserSendOTPAPI.deleteUserSendOTP(values.email, values.code);
        console.log('Delete User API response:', response);
        setOtpConfirm(false);

        if (response.data.status) {
            const parsedResponse = DeleteUserOTPVerifyResponse.fromJson(response.data);

            toastRef.current?.show(parsedResponse.message, 'success', 400);

            setTimeout(async () => {
                await clearUserData();
                if (navigationRef.isReady()) {
                    navigationRef.dispatch(StackActions.replace('Login'));
                }
            }, 1500);



        }
    } catch (error) {
        setLoading(false);
        if (error instanceof UnauthorisedException) {
            return;
            //toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof BadRequestException) {
            const errorMessage = error.data?.error;
            console.log('Final Error Message filedetails:', errorMessage);
            toastRef.current?.show(errorMessage, 'error', 400);
        } else if (error instanceof NotFoundException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof ServerException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else {
            toastRef.current?.show(error.message, 'error', 400);
        }
    }
};
