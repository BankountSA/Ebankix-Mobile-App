
import { BadRequestException, NotFoundException, ServerException, UnauthorisedException, } from "../../utils/exception";
import { CoinListAPI, RequestWalletAPI } from "../../api_service/service";
import { RequestWalletResponse } from "../../model/reqWallet/reqWalletModel";
import { CoinResponse } from "../../model/reqWallet/coinlistModel";

export const handleCoinList = async (setLoading, setData, toastRef) => {

    console.log('handleCoinList called with:');
    setLoading(true);

    try {
        const response = await CoinListAPI.coinList();
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = CoinResponse.fromJson(response.data);
            console.log('Parsed Response >>>:', parsedResponse);
            console.log('user account data>>', parsedResponse.data)
            setData(parsedResponse.data ?? []);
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



export const handleReqWallet = async (symbol, resetForm, setLoading, toastRef, navigation) => {

    console.log('handleReqWallet called with:', symbol);
    setLoading(true);

    try {
        const response = await RequestWalletAPI.reqWallet(symbol);
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = RequestWalletResponse.fromJson(response.data);
            toastRef.current?.show(parsedResponse.message, 'success', 400);


            setTimeout(() => {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'MainPage', params: { tab: '0' } }],
                });
            }, 2000);
        }
    } catch (error) {
        setLoading(false);

        if (error instanceof UnauthorisedException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof NotFoundException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof BadRequestException) {
            //const errorMessage = error.data;
            console.log('Final Error Message:', error.message);
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof ServerException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else {
            toastRef.current?.show(error.message, 'error', 400);
        }
    }
};
