import { AllAccountListAPI, IwtAccBankAPI, IwtAccountListAPI, IwtBankDetailAPI } from "../../../api_service/service";
import { AccountResponse } from "../../../model/accountList/accountListModel";
import { IWTAccountBankResponse } from "../../../model/iwt/iwtAccBankModel";
import { IwtAccountResponse } from "../../../model/iwt/iwtAccModel";
import { IWTBankResponse } from "../../../model/iwt/iwtBankModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";

export const handleGetIwtAccountDetail = async (setLoading, setAccData ) => {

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
        console.log('user account data>>',parsedResponse.userAccounts)
        setAccData(parsedResponse.userAccounts ?? []);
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
  


export const handleGetIwtBankDetail = async ( { currency }, resetForm, setLoading, toastRef, setBankData , handleBankStep) => {
 // handleGetIwtBankDetail(item.currency, resetForm, setIsLoading, toastRef, setBankData, handleBankStep);

  console.log('handleGetIwtBankDetail called with:', {currency});
  setLoading(true);

  try {
    const response = await IwtBankDetailAPI.getIwtBank(currency);
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);

    if (response.data.success === true) {
      const parsedResponse = IWTBankResponse.fromJson(response.data);
      console.log('Parsed Response?>>>>:', parsedResponse);
      console.log('user account data>>',parsedResponse.banks)
      setBankData(parsedResponse.banks ?? []);
      setTimeout(() => {
        handleBankStep();
      }, 500);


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

export const handleGetAccBank = async ({account, id} , setLoading, toastRef, setData) => {
  console.log('handleGetAccBank called with:', account, 'bankId:', id);

  try {
      setLoading(true);

      const response = await IwtAccBankAPI.accBankAPI(account, id);
      console.log('IwtAccBankAPI response:', response); 
          if (response.data.success === true) {
              setLoading(false);
  
              const parsedResponse = IWTAccountBankResponse.fromJson(response.data);
              console.log(' IwtAccBankAPI .......Parsed Response:', parsedResponse);
              setData(parsedResponse.bank);
             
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