import { ServerException, UnauthorisedException, NotFoundException } from '../../../utils/exception';
import { ChangePasswordAPI } from '../../../api_service/service';
import { ChangePswdResponse } from '../../../model/myAccount/changePassword/changePasswordModel';

export const handleChangePassword = async (values, resetForm, setLoading, toastRef) => {

    console.log('handleChangePassword called with:');
    setLoading(true);
    try {
        const response = await ChangePasswordAPI.pswdChange(values.current_password, values.password, values.confirm_password);

        console.log('ChangePasswordAPI response:', response);  
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = ChangePswdResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            toastRef.current?.show(parsedResponse.message, 'success', 400);

        }

        resetForm();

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
