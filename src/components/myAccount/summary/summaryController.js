import { ServerException, UnauthorisedException, NotFoundException } from '../../../utils/exception';
import { ActivityListAPI, UserDetailsAPI } from '../../../api_service/service';
import { UserDetailSummary } from '../../../model/myAccount/summary/summaryModel';
import { ActivityList } from '../../../model/activityLog/activityLogModel';

export const handleUserDetails = async (setLoading, setData, toastRef) => {

    console.log('handleUserDetails called with:');
    setLoading(true);
    try {
        const response = await UserDetailsAPI.summary();

        console.log('UserDetailsAPI response:', response);  // Check the structure of the response

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = UserDetailSummary.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            setData(parsedResponse.summary);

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



export const activityLog = async ( setLoading, setLogData, toastRef) => {
    console.log('handleTicketList called with:');
    setLoading(true);

    try {
        const response = await ActivityListAPI.activityList();

        console.log('SecurityQuestionListAPI response:', response);  // Check the structure of the response

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            setLoading(false);

            const parsedResponse = ActivityList.fromJson(response.data);
            console.log('Parsed ResponseSecurityQuestionListAPI:', parsedResponse);
            setLogData(parsedResponse.data);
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