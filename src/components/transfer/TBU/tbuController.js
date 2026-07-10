
import { AllAccountListAPI, RequestOtpAPI, SendOtpTbuAPI, TbuRequestAPI, fetchTransactionFee, fetchTransactionFeeTBU } from "../../../api_service/service";
import { AccountResponse } from "../../../model/accountList/accountListModel";
import { debounce } from 'lodash';
import { TBUResponse } from "../../../model/tbu/tbuSuccessModel";
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException, BadRequestException } from "../../../utils/exception";
import { TBUErrorResponse } from "../../../model/tbu/tbuErrorModel";
import { OtpSettingsResponse } from "../../../model/transferRequestOtp/RequestOtpModel";
import { TbuSendOtp } from "../../../model/tbu/tbuSendOtpModel";


export const handleGetDebitAccountDetail = async (setLoading, setAccData, toastRef) => {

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


export const handleTbuRequest = async (values, resetForm, setLoading, navigation, toastRef) => {
    console.log("handleTbaRequest Submission Started...", values);

    try {
        setLoading(true);
        const formData = new FormData();

        formData.append("from_account", values.debitAccount);
        formData.append("to_account", values.creditAccount);
        formData.append("username", values.username);
        formData.append("amount", values.amountToTransfer);
        formData.append("description", values.description);
        formData.append("otp", values.otp);




        const appendFileToFormData = (key, file) => {
            if (file && file.uri) {
                const fileExtension = file.uri.split(".").pop().toLowerCase();
                const fileType = fileExtension === "pdf" ? "application/pdf" : `image/${fileExtension}`;

                formData.append(key, {
                    uri: file.uri,
                    type: fileType,
                    name: file.name || `document_${Date.now()}.${fileExtension}`,
                });
            }
        };
        if (values.support_doc && values.support_doc.uri) {
            appendFileToFormData("support_doc", values.support_doc);
        }
        console.log("📤 Final FormData:", formData);


        const response = await TbuRequestAPI.tbuRequest(formData);

        console.log('Successful:', response);


        if (response.data.success === true) {
            setLoading(false);

            console.log('entering 1');
            const parsedResponse = TBUResponse.fromJson(response.data);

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
        let toastMessage = 'error';

        if (error instanceof UnauthorisedException) {
            return;
            //toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof NotFoundException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof ServerException) {
            toastRef.current?.show(error.message, 'error', 400);
        }     else if (error instanceof BadRequestException) {
            console.log("📌 Bad Request Error Data:", error.data);

            const errorData = error.data;

            toastMessage =
                errorData?.error ||                          
                Object.values(errorData || {}).filter(Boolean).join("\n") ||
                error.message ||
                "Bad Request";
            //toastMessage = Object.values(error.data || {}).filter(Boolean).join("\n") || error.message || "Bad Request";
            toastRef.current?.show(toastMessage, 'error', 400);
        }
        
        
        else {
            toastRef.current?.show(error.message, 'error', 400);
        }
    }

};

export const fetchTransactionFeeDebounced = debounce((from_account, to_account, amount, setTransactionFee, setConvertedAmount, setExchangeRate, setCurrencyOne, setCurrencyTwo, setFeeError) => {
    fetchTransactionFeeTBU(from_account, to_account, amount)
        .then((data) => {
            setTransactionFee(data.fee);
            setConvertedAmount(data.converted_amount);
            setCurrencyOne(data.currency_one);
            setCurrencyTwo(data.currency_two);
            setExchangeRate(data.exchange_rate);

        })
        .catch((error) => {
            setFeeError(error?.response?.data?.data?.error || error?.message || 'Unable to fetch fee');
        });
}, 500);


export const handleOtpRequest = async (setLoading, toastRef, setOtpField) => {

    console.log('handleOtpRequest called with:');
    setLoading(true);

    try {
        const response = await RequestOtpAPI.reqOtp();
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = OtpSettingsResponse.fromJson(response.data);
            console.log('Parsed Response?>>>>:', parsedResponse);
            if (parsedResponse.data.otpRequiredUser === 'yes') {
                setOtpField(true);
            }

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



export const handleSendTBU = async (setLoading, toastRef) => {
 
    console.log('handleSendTBU called with:');
    setLoading(true);

    try {
        const response = await SendOtpTbuAPI.sendOtpTBU();
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = TbuSendOtp.fromJson(response.data);
            console.log('Parsed Response?>>>>:', parsedResponse);

            toastRef.current?.show(parsedResponse.message, 'success', 400);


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