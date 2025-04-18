import { ViewTransactionAPI } from "../../../api_service/service";
import { TransactionResponse } from "../../../model/reports/viewTransactionModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";

export const handleViewTransaction = async ({ requestId, subject }, setData, setLoading, toastRef) => {
    console.log('handleSendMessage called with:', requestId, 'subject:', subject);

    try {
        setLoading(true);

        const response = await ViewTransactionAPI.viewTransaction(requestId, subject);
        console.log('ViewTransactionAPI response:', response); 
            if (response.data.success === true) {
                setLoading(false);
    
                const parsedResponse = TransactionResponse.fromJson(response.data);
                console.log('Parsed Response:', parsedResponse);
                setData(parsedResponse.data);
            }
        

        
    } catch (error) {
        setLoading(false);

        if (error instanceof UnauthorisedException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof NotFoundException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof ServerException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else {
            toastRef.current?.show(error.message, 'error', 400);
        }
    }
};