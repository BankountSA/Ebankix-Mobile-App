import { ViewAllTransactionAPI } from "../../../api_service/service";
import { TransactionResponse } from "../../../model/reports/viewAllTransactionModel";
import { OwtTransactionResponse } from "../../../model/reports/viewAllTransactionOwtModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";

export const handleViewAllTransaction = async ({ txnId }, setData, handleShowOwtDetail, setLoading, toastRef) => {
    console.log('handleViewAllTransaction called with:', txnId);

    try {
        setLoading(true);

        const response = await ViewAllTransactionAPI.viewAllTransaction(txnId);
        console.log('View all Transaction API response:', response);

        if (response.data.success === true) {
            if (response.data?.data?.[0]?.transaction?.subject === 'Outgoing Wire Transfer') {
                setLoading(false);
                const parsedResponse = OwtTransactionResponse.fromJson(response.data);
                console.log('Parsed Response:', parsedResponse);
                setData(parsedResponse.data);
                setTimeout(() => {
                    handleShowOwtDetail();
                }, 400);
            }
            else {
                setLoading(false);
                const parsedResponse = TransactionResponse.fromJson(response.data);
                console.log('Parsed Response:', parsedResponse);
                setData(parsedResponse.data);
            }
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