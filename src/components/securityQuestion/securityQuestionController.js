import { UnauthorisedException, NotFoundException, ServerException, FetchDataException } from '../../utils/exception';

import { SecurityQuestionListAPI, SecurityQuestionCreateAPI } from '../../api_service/service';
import { QuestionResponse } from '../../model/securityQuestion/sendListModel';
import { QuestionCreateResponse } from '../../model/securityQuestion/questionCreateModel';

export const handleToSendQuestionList = async (setData, setLoading,  toastRef) => {
    console.log('handleToSendQuestionList called with:');
    setLoading(true);

    try {
        const response = await SecurityQuestionListAPI.sendList();

        console.log('SecurityQuestionListAPI response:', response);  
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            setLoading(false);

            const parsedResponse = QuestionResponse.fromJson(response.data);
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

export const handleCreateQuestion = async (values, resetForm, setLoading, toastRef) => {
    console.log('handleCreateQuestion called with:');
    setLoading(true);

    try {

        const response = await SecurityQuestionCreateAPI.createQuestion(values.questionType, values.answer);

        setLoading(false);

        console.log('SecurityQuestionCreateAPI response:', response);  // Check the structure of the response

        console.log('Response Data:', response.data);

        const parsedResponse = QuestionCreateResponse.fromJson(response.data);

        console.log('parsedResponse message', parsedResponse.message);

        toastRef.current?.show(parsedResponse.message, 'success', 400);
        
        resetForm();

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