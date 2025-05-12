import { ActivityListAPI } from '../../api_service/service';
import { ActivityList } from '../../model/activityLog/activityLogModel';

export const activityLog = async (setData, setLoading, toastRef) => {
    setLoading(true);

    try {
        const response = await ActivityListAPI.activityList();

        console.log('SecurityQuestionListAPI response:', response);  // Check the structure of the response

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            setLoading(false);

            const parsedResponse = ActivityList.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            setData(parsedResponse.data);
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