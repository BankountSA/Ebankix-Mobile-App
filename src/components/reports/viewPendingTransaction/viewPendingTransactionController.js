import { ViewPendingTransactionAPI, ViewTransactionAPI } from "../../../api_service/service";
import { TransactionResponse } from "../../../model/reports/viewPendingTransactionModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";

export const handlePendingViewTransaction = async ({ txnId }, setData, setLoading, toastRef) => {
    console.log('handlePendingViewTransaction called with: txnId', txnId);
    try {
        setLoading(true);
        const response = await ViewPendingTransactionAPI.viewPendingTransaction(txnId);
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