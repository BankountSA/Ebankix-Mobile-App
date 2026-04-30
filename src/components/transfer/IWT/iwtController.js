import { AllAccountListAPI, GenerateUniquePaymentAPI, IwtAccBankAPI, IwtAccountListAPI, IwtBankDetailAPI } from "../../../api_service/service";
import { AccountResponse } from "../../../model/accountList/accountListModel";
import { GenerateUniquePaymentResponse } from "../../../model/iwt/generateUniquePaymentModel";
import { IWTAccountBankResponse } from "../../../model/iwt/iwtAccBankModel";
import { IwtAccountResponse } from "../../../model/iwt/iwtAccModel";
import { IWTBankResponse } from "../../../model/iwt/iwtBankModel";
import { BadRequestException, NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";

export const handleGetIwtAccountDetail = async (setLoading, setAccData, toastRef) => {

  console.log('handleGetAccountNum called with:');
  setLoading(true);

  try {
    const response = await IwtAccountListAPI.getIwtAccList();
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);

    if (response.data.success === true) {
      const parsedResponse = IwtAccountResponse.fromJson(response.data);
      console.log('Parsed Response?>>>>:', parsedResponse);
      console.log('user account data>>', parsedResponse.userAccounts)
      setAccData(parsedResponse.userAccounts ?? []);
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException
    ) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};



export const handleGetIwtBankDetail = async ({ account_number }, resetForm, setLoading, toastRef, setBankData, setHide) => {
  // handleGetIwtBankDetail(item.currency, resetForm, setIsLoading, toastRef, setBankData, handleBankStep);

  console.log('handleGetIwtBankDetail called with:', { account_number });
  setLoading(true);

  try {
    const response = await IwtBankDetailAPI.getIwtBank(account_number);
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);

    if (response.data.success === true) {
      const parsedResponse = IWTBankResponse.fromJson(response.data);
      console.log('Parsed Response?>>>>:', parsedResponse);
      console.log('user account data>>', parsedResponse.banks)
      setBankData(parsedResponse.banks ?? []);
      setHide(false);

      // setTimeout(() => {
      //   handleBankStep();
      // }, 500);


    }

  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
      //toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.data?.error || error.message || 'Bad Request';
      console.log('Final Error Message:', errorMessage);
      setHide(true);
      toastRef.current?.show(errorMessage, 'error', 400);
    }
    else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};

export const handleGetAccBank = async ({ account, id }, setLoading, toastRef, setData, setErrorMessage, setIsBeneficial, setBankData,
  setIsBeneficiaryAlert, setIsNotBeneficiaryAlert) => {
  console.log('handleGetAccBank called with:', account, 'bankId:', id);


  try {
    setLoading(true);

    const response = await IwtAccBankAPI.accBankAPI(account, id);
    console.log('IwtAccBankAPI response:', response);
    if (response.data.success === true) {
      const parsedResponse = IWTAccountBankResponse.fromJson(response.data);
      console.log(' IwtAccBankAPI...Parsed Response:', parsedResponse);
      console.log(parsedResponse.account.isIban);
      if (parsedResponse.account.isIban === 'no') {
        setLoading(false);
        //  setPaymentRef(parsedResponse.account.paymentReference);
        setIsBeneficial(true);
        setIsBeneficiaryAlert(true);
        setIsNotBeneficiaryAlert(false);
        setData(parsedResponse.bank);
        // const generateResponse = await GenerateUniquePaymentAPI.generatePayment(account);
        // console.log('generate unique payment response:', response);
        // if (generateResponse.data.success === true) {
        //   console.log('Generate unique payment', generateResponse.data.data);
        // }
      }
      else {
        setLoading(false);
        setIsBeneficial(false);
        setIsBeneficiaryAlert(false);
        setIsNotBeneficiaryAlert(true);
        setData(parsedResponse.account);
        setBankData(parsedResponse.bank);
      }
    }
  } catch (error) {
    setLoading(false);

    if (error instanceof UnauthorisedException) {
      return;
      //  toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof BadRequestException) {
      console.log('Final Error Message:', error.message);
      toastRef.current?.show(error.message, 'error', 400);
      setErrorMessage(error.message);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};

