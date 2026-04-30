import { AllAccountTransactionAPI, SpecificTransactionFilterAPI, SpecificTransactionStatementAPI } from '../../../api_service/service';
import { AllAccTransactionResponse } from '../../../model/reports/allAccTransModel';
import { SpecificUserTransResponse } from '../../../model/reports/getUserTransModel';
import { ServerException, UnauthorisedException, NotFoundException, BadRequestException } from '../../../utils/exception';


export const handleGetAccountNum = async (setLoading, setData, toastRef) => {

  console.log('handleGetAccountNum called with:');
  setLoading(true);

  try {
    const response = await AllAccountTransactionAPI.allAccountTrans();
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = AllAccTransactionResponse.fromJson(response.data);
      console.log('Parsed Response?>>>>:', parsedResponse);
      console.log('user account data>>', parsedResponse.userAccounts)
      setData(parsedResponse.userAccounts ?? []);
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
      // toastRef.current?.show(error.message, 'error', 400);
    }

    else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error;
      console.log('Final Error Message gen acc num:', errorMessage);
      toastRef.current?.show(errorMessage, 'error', 400);
    }


    else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};


export const handleGetUserTransactionwithFilterReport = async (accNum, fromDate, toDate, setLoading, setUserAccounts, setCompletedTransactions, toastRef) => {

  console.log('handleGetUserTransaction with filter called with:');
  setLoading(true);

  try {
    const response = await SpecificTransactionFilterAPI.specificTransactionFilter(accNum, fromDate, toDate);
    console.log('SpecificTransactionStatementAPI Response Data:', response.data);
    console.log('Success here is:', response.data.success);

    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = SpecificUserTransResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);
      console.log('userAccounts:', parsedResponse.userAccounts);

      console.log('completedTransactions:', parsedResponse.completedTransactions);


      setUserAccounts(parsedResponse.userAccounts ?? []);
      setCompletedTransactions(parsedResponse.completedTransactions ?? []);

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

export const handleGetUserTransactionReport = async (accNum, setLoading, setUserAccounts, setCompletedTransactions, toastRef) => {

  console.log('handleGetUserTransaction called with:');
  setLoading(true);

  try {
    const response = await SpecificTransactionStatementAPI.specificTransactionStatement(accNum);
    console.log('SpecificTransactionStatementAPI Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);

    if (response.data.success === true) {
      const parsedResponse = SpecificUserTransResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);
      console.log('userAccounts:', parsedResponse.userAccounts);

      console.log('completedTransactions:', parsedResponse.completedTransactions);


      setUserAccounts(parsedResponse.userAccounts ?? []);
      setCompletedTransactions(parsedResponse.completedTransactions ?? []);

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

