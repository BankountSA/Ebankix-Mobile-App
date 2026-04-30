
import { ServerException, UnauthorisedException, NotFoundException, BadRequestException } from '../../../utils/exception';
import { AllAccountTransactionAPI, AllAccountTransactionWithFilterAPI } from '../../../api_service/service';
import { AllAccTransactionResponse } from '../../../model/reports/allAccTransModel';


export const handleAllAccTransaction = async (setLoading, setData, toastRef) => {

  console.log('handAllAccTransaction called with:');
  setLoading(true);

  try {
    const response = await AllAccountTransactionAPI.allAccountTrans();
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.status);
    setLoading(false);

    if (response.data.success === true) {
      const parsedResponse = AllAccTransactionResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);
      setData(parsedResponse.completedTransactions);
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
      //toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error;
      console.log('Final Error Message filedetails:', errorMessage);
      toastRef.current?.show(errorMessage, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};



export const handleAllAccTransactionwithFilter = async (fromDate, toDate, setLoading, setData, toastRef) => {

  console.log('handAllAccTransaction filter called with:');
  setLoading(true);

  try {
    const response = await AllAccountTransactionWithFilterAPI.allAccountTransFilter(fromDate, toDate);
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.status);
    setLoading(false);

    if (response.data.success === true) {
      const parsedResponse = AllAccTransactionResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);
      setData(parsedResponse.completedTransactions);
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
