import { NewsAPI, SwapHistoryAPI, SwapHistoryFilterAPI } from "../../api_service/service";
import { SwapHistoryResponse } from "../../model/swapHistory/swapHistoryModel";
import { ServerException, UnauthorisedException, NotFoundException } from "../../utils/exception";


export const handleSwapHistory = async (setLoading, setData, toastRef) => {

  console.log('handleSwapHistory called with:');
  setLoading(true);
  try {
    console.log('two called with:');

    const response = await SwapHistoryAPI.swap();

    console.log('handleSwapHistory response:', response);  // Check the structure of the response

    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);


    if (response.data.success === true) {

      const parsedResponse = SwapHistoryResponse.fromJson(response.data);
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

export const handleSwapHistoryFilter = async (fromDate, toDate, type, setLoading, setData, toastRef) => {

  console.log('handleSwapHistoryFilter called with:');
  setLoading(true);
  try {
    console.log('handleSwapHistoryFilter ........... called with:');

    const response = await SwapHistoryFilterAPI.swapFilter(fromDate, toDate, type);

    console.log('handleSwapHistoryFilter response:', response);  

    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.success);
    setLoading(false);


    if (response.data.success === true) {

      const parsedResponse = SwapHistoryResponse.fromJson(response.data);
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
