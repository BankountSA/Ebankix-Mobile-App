import { TransferReqPermitAPI, TransferRequestAPI, TransferRequestFilterAPI } from "../../api_service/service";
import { TransactionListResponse } from "../../model/transferRequest/transferReqDetailsModel";
import { PermissionCheckResponse } from "../../model/transferRequest/transferReqPermitModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../utils/exception";

export const handleTransferRequestPermit = async (setData, toastRef) => {

    console.log('handle Transfer Request Permit called with:');

    try {
        const response = await TransferReqPermitAPI.reqPermit();

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            const parsedResponse = PermissionCheckResponse.fromJson(response.data);

            console.log('Parsed Permission Check Response:', parsedResponse.data);
            if (parsedResponse.data === true) {
                setData(true);
            }
        }

    } catch (error) {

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




export const handleTransferDetails = async (setLoading, setTransferData, toastRef) => {

    console.log('handleTransferDetails called with:');
    setLoading(true);
    try {
      console.log('two called with:');
  
      const response = await TransferRequestAPI.transferReq();
  
      console.log('handleTransferDetails response:', response);
  
      console.log('Response Data:', response.data);
      console.log('Success here is:', response.data.success);
      setLoading(false);
  
  
      if (response.data.success === true) {
  
        const parsedResponse = TransactionListResponse.fromJson(response.data);
        setTransferData(parsedResponse.data);
  
  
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


  export const handleTransferFilter = async (fromDate, toDate, selectedType, currencyType, statusType, setLoading, setTransferData, toastRef) => {

    console.log('handleTransferFilter called with:');
    setLoading(true);
    try {
      console.log('handleTransferFilter ........... called with:', fromDate, toDate, selectedType, currencyType, statusType);
  
      const response = await TransferRequestFilterAPI.transferReqFilter(fromDate, toDate, selectedType, currencyType, statusType);
  
      console.log('handleTransferFilter response:', response);  
  
      console.log('Response Data:', response.data);
      console.log('Success here is:', response.data.success);
      setLoading(false);
  
  
      if (response.data.success === true) {
  
        const parsedResponse = TransactionListResponse.fromJson(response.data);
        setTransferData(parsedResponse.data);
  
  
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