import { SpecificTransactionFilterAPI, SpecificTransactionStatementAPI } from "../../api_service/service";
import { SpecificUserTransResponse } from "../../model/reports/getUserTransModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../utils/exception";



export const handleGetUserTransaction = async (accNum, setLoading, setUserAccounts, setCompletedTransactions , setPendingTransactions, toastRef) => {

  console.log('handleGetUserTransaction called with:');
  setLoading(true);

  try {
    const response = await SpecificTransactionStatementAPI.specificTransactionStatement(accNum);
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
      setPendingTransactions(parsedResponse.pendingTransactions ?? []);
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      // No need to return; it's handled by the interceptor
      console.log('Session expired. Handle logout in interceptor.');
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};



export const handleGetUserTransactionwithFilter = async (accNum, fromDate, toDate, setLoading, setUserAccounts, setCompletedTransactions , setPendingTransactions, toastRef) => {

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
      setPendingTransactions(parsedResponse.pendingTransactions ?? []);

    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      // No need to return; it's handled by the interceptor
      console.log('Session expired. Handle logout in interceptor.');
    }else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};