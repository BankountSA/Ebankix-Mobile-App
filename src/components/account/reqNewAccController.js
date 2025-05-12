import { DetailsForReqAccAPI, reqAccCorporateAPI, reqAccPersonalAPI } from "../../api_service/service";
import { CorporateAccountRequestResponse } from "../../model/reqNewAccount/reqCorpAccModel";
import { AccountDetailsResponse } from "../../model/reqNewAccount/reqNewAccModel";
import { PersonalAccountRequestResponse } from "../../model/reqNewAccount/reqPersonalAccModel";
import { NotFoundException, ServerException } from "../../utils/exception";

export const handleAccountDetail = async (setLoading, setAccTypeData, setCompanyNameData, setCorpAccTypeData, toastRef) => {

    console.log('handleAccountDetail called with:');
    setLoading(true);

    try {
        const response = await DetailsForReqAccAPI.accDetails();
        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = AccountDetailsResponse.fromJson(response.data);
            console.log('Parsed Response?>>>>:', parsedResponse);
            console.log(' account type data>>', parsedResponse.accountTypes);
            console.log(' company Name data>>', parsedResponse.corpProfiles);
            console.log(' corp account type data>>', parsedResponse.corpAccountTypes);


            setAccTypeData(parsedResponse.accountTypes ?? []);
            setCompanyNameData(parsedResponse.corpProfiles ?? []);
            setCorpAccTypeData(parsedResponse.corpAccountTypes ?? []);

        }
    } catch (error) {
        setLoading(false);

        if (error.name === 'UnauthorisedException') {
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




export const handleReqAccountPersonal = async (values, resetForm, setLoading, navigation, toastRef) => {
    console.log('handleReqAccountPersonal called with:', values.corporateAcc, values.accountType);

    try {
        setLoading(true);

        const response = await reqAccPersonalAPI.personalAcc(values.corporateAcc, values.accountType);
        console.log('handleReqAccountPersonal response:', response);

        if (response.data.success === true) {
            setLoading(false);
            const parsedResponse = PersonalAccountRequestResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            toastRef.current?.show(parsedResponse.message, 'success', 400);


            setTimeout(() => {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'MainPage', params: { tab: '0' } }], // Pass tab 0 as a param
                });
              }, 2000);

        }



    } catch (error) {
        setLoading(false);

        if (error.name === 'UnauthorisedException') {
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

export const handleReqAccountCorporate = async (values, resetForm, setLoading, navigation, toastRef) => {
    console.log('handleReqAccountCorporate called with:', values.corporateAcc, values.companyName, values.corpAccType);
    try {
        setLoading(true);

        const response = await reqAccCorporateAPI.corporateAcc(values.corporateAcc, values.companyName, values.corpAccType);
        console.log('handleReqAccountCorporate response:', response);

        if (response.data.success === true) {
            setLoading(false);
            const parsedResponse = CorporateAccountRequestResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            toastRef.current?.show(parsedResponse.message, 'success', 400);


            setTimeout(() => {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'MainPage', params: { tab: '0' } }], // Pass tab 0 as a param
                });
              }, 2000);


        }



    } catch (error) {
        setLoading(false);

        if (error.name === 'UnauthorisedException') {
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