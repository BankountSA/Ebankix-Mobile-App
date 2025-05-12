import { ViewTransactionAPI } from "../../../api_service/service";
import { OwtTransactionResponse } from "../../../model/reports/viewAllTransactionOwtModel";
import { TransactionResponse } from "../../../model/reports/viewTransactionModel";
import { BadRequestException, NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";

export const handleViewTransaction = async ({ requestId, subject }, setData, handleShowOwtDetail, setLoading, toastRef) => {
    console.log('handleSendMessage called with:', requestId, 'subject:', subject);

    try {
        setLoading(true);

        const response = await ViewTransactionAPI.viewTransaction(requestId, subject);
        console.log('ViewTransactionAPI response:', response);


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
            //toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof NotFoundException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof BadRequestException) {
            const errorMessage ='Oops! Something went wrong.';
            toastRef.current?.show(errorMessage, 'error', 400);
        }

        else if (error instanceof ServerException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else {
            const errorMessage = 'Oops! Something went wrong.';

            toastRef.current?.show(errorMessage, 'error', 400);
        }
    }
};