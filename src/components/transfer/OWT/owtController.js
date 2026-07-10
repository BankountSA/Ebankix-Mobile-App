import { AllAccountListAPI, OwtRequestAPI, RequestOtpAPI, SendOtpOwtAPI, fetchTransactionFeeOWT } from "../../../api_service/service";
import { AccountResponse } from "../../../model/accountList/accountListModel";
import { debounce } from 'lodash';
import { TBUResponse } from "../../../model/tbu/tbuSuccessModel";
import { UnauthorisedException, NotFoundException, ServerException, BadRequestException } from "../../../utils/exception";
import { OwtResponse } from "../../../model/owt/owtModel";
import { OtpSettingsResponse } from "../../../model/transferRequestOtp/RequestOtpModel";
import { OwtSendOtp } from "../../../model/owt/owtSendOtpModel";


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


export const handleOWtRequest = async (values, resetForm, setLoading, navigation, toastRef) => {
    console.log("handleOWtRequest Submission Started...", values);

    try {
        setLoading(true);
        const formData = new FormData();

        formData.append("from_account", values.debitAccount);
        formData.append("bank_swift_code", values.bankSwiftCode);
        formData.append("bank_name", values.bankName);
        formData.append("bank_address", values.bankAddress);
        formData.append("bank_location", values.bankLocation);
        formData.append("bank_country", values.bankCountryId);
        formData.append("bank_aba_rtn_sort_code", values.bankARSCode);

        formData.append("customer_name", values.customerName);
        formData.append("customer_address1", values.customerAddressOne);
        formData.append("customer_address2", values.customerAddressTwo);
        formData.append("customer_city", values.customerCity);
        formData.append("customer_state", values.customerState);
        formData.append("customer_country", values.customerCountryId);
        formData.append("acc_iban", values.accIBAN);

        formData.append("ref_message", values.refMessage);
        formData.append("otp", values.otp);



        if (values.isIntermediarybank === "Yes") {
            formData.append("intermediarybank_swiftcode", values.intermediarybankSwiftcode);
            formData.append("intermediarybank_name", values.intermediarybankName);
            formData.append("intermediarybank_address", values.intermediarybankAddress);
            formData.append("intermediarybank_location", values.intermediarybankLocation);
            formData.append("intermediarybank_country", values.intermediarybankCountryId);
            formData.append("intermediarybank_aba_rtn_sort_code", values.intermediarybankARSCode);
            formData.append("intermediarybank_acc_iban", values.intermediarybankAccIBAN);
        }

        formData.append("description", values.description);
        formData.append("amount", values.amount);
        formData.append("currency", values.currency);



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
            appendFileToFormData("support_document", values.support_doc);
        }
        console.log("📤 Final FormData:", formData);


        const response = await OwtRequestAPI.owtRequest(formData);

        console.log('Successful:', response);


        if (response.data.success === true) {
            setLoading(false);

            console.log('entering 1');
            const parsedResponse = OwtResponse.fromJson(response.data);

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
            //  toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof NotFoundException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof ServerException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof BadRequestException) {
            console.log("📌 Bad Request Error Data:", error.data);
            toastMessage = Object.values(error.data || {}).filter(Boolean).join("\n") || error.message || "Bad Request";
            toastRef.current?.show(toastMessage, 'error', 400);

        } else {
            toastRef.current?.show(error.message, 'error', 400);
        }
    }

};

export const fetchTransactionFeeDebouncedOWT = debounce((from_account, currency, amount, setTransactionFee, setConvertedAmount, setExchangeRate, setCurrencyOne, setCurrencyTwo, setFeeError) => {
    fetchTransactionFeeOWT(from_account, currency, amount)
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

    console.log('handle Otp Request OWT called with:');
    setLoading(true);

    try {
        const response = await RequestOtpAPI.reqOtp();
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = OtpSettingsResponse.fromJson(response.data);
            console.log('Parsed Response >>>>', parsedResponse);
            if (parsedResponse.data.otpRequiredWire === 'yes') {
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




export const handleSendOWT = async (setLoading, toastRef) => {
 
    console.log('handleSendOWT called with:');
    setLoading(true);

    try {
        const response = await SendOtpOwtAPI.sendOtpOWT();
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = OwtSendOtp.fromJson(response.data);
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



