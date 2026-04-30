import { ViewAllTransactionAPI } from "../../api_service/service";
import { TransactionResponse } from "../../model/reports/viewTransactionModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../utils/exception";

export const handleViewAllTransferTransaction = async ({ txnId }, setData, setLoading, toastRef) => {
    console.log('handle View All Transfer Transaction called with:', txnId);

    try {
        setLoading(true);

        const response = await ViewAllTransactionAPI.viewAllTransaction(txnId);
        console.log('View all Transaction API response:', response);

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