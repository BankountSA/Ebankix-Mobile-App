import { AllAccountListAPI, TbaRequestAPI, fetchTransactionFee } from "../../../api_service/service";
import { AccountResponse } from "../../../model/accountList/accountListModel";
import { debounce } from 'lodash';
import { TBAResponse } from "../../../model/tba/tbaModel";
import { BadRequestException, NotFoundException, ServerException, UnauthorisedException } from "../../../utils/exception";


export const handleGetAccountDetails = async (setLoading, setAccData, setOtherData, toastRef) => {

  console.log('handleGetAccountNum called with:');
  setLoading(true);

  try {
    const response = await AllAccountListAPI.allAccList();
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);

    if (response.data.success === true) {
      const parsedResponse = AccountResponse.fromJson(response.data);
      console.log('Parsed Response?>>>>:', parsedResponse);
      console.log('user account data>>', parsedResponse.userAccounts)
      setAccData(parsedResponse.userAccounts ?? []);
      setOtherData(parsedResponse.othersAccounts ?? []);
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

export const fetchTransactionFeeDebounced = debounce((from_account, to_account, amount, setTransactionFee, setConvertedAmount, setFeeError) => {
  fetchTransactionFee(from_account, to_account, amount)
    .then((data) => {
      setTransactionFee(data.fee);
      setConvertedAmount(data.converted_amount);
    })
    .catch((error) => {
      setFeeError(error.data.error);
    });
}, 500);



export const handleTbaRequest = async (values, resetForm, setLoading, navigation, toastRef) => {
  console.log('handleTbaRequest called with:', values.debitAccount, values.creditAccount, values.amountToTransfer, values.description);

  try {
    setLoading(true);

    const response = await TbaRequestAPI.tbaRequest(values.debitAccount, values.creditAccount, values.amountToTransfer, values.description);
    console.log('TbaRequestAPI response:', response);

    if (response.data.success === true) {
      setLoading(false);
      const parsedResponse = TBAResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);


      toastRef.current?.show(parsedResponse.message, 'success', 400);


      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainPage' }],
        });
      }, 2000);

      resetForm();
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
      toastRef.current?.show(errorMessage, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};