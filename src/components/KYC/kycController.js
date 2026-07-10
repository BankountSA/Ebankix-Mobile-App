import { ServerException, UnauthorisedException, NotFoundException, BadRequestException } from '../../utils/exception';
import { CountryListAPI, KycDetailsAPI, KycSubmit, OndatoKYCAPI } from '../../api_service/service';
import { KycResponse } from '../../model/kyc/kycDetailsModel';
import { CountryListResponse } from '../../model/countryListModel';
import { KycUpdateResponse } from '../../model/kyc/kycUpdateModel';
import { OndatoKycVerificationResponse } from '../../model/kycOndata/ondatoKYCModel';
import { Linking } from 'react-native';

// export const handleKYCDetails = async (setLoading, setData) => {

//   console.log('handleKYCDetails called with:');
//   setLoading(true);
//   try {
//     console.log('two called with:');

//     const response = await KycDetailsAPI.kycDetail();

//     console.log('handleKYCDetails response:', response);  // Check the structure of the response

//     console.log('Response Data:', response.data);
//     console.log('Success here is:', response.data.status);
//     setLoading(false);


//     if (response.data.status === true) {


//       const parsedResponse = KycResponse.fromJson(response.data);
//       const KycDetail = parsedResponse.user;


//       if (!KycDetail) {
//         console.log("No KYC records found.");
//         setData(null);
//       }

//       else {
//         setData(KycDetail);
//         console.log('KycDetail--->', KycDetail);
//       }

//     }



//   } catch (error) {
//     setLoading(false);

//     if (error instanceof UnauthorisedException) {
//       toastRef.current?.show(error.message, 'error', 400);
//     } else if (error instanceof NotFoundException) {
//       toastRef.current?.show(error.message, 'error', 400);
//     } else if (error instanceof ServerException) {
//       toastRef.current?.show(error.message, 'error', 400);
//     } else {
//       toastRef.current?.show(error.message, 'error', 400);
//     }
//   }
// };

export const handleCountryList = async (setLoading, setCountryData) => {

  console.log('handleCountryList called with:');
  setLoading(true);

  try {
    const response = await CountryListAPI.getCountryList();


    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.status);
    setLoading(false);



    if (response?.data?.status === true) {
      const parsedResponse = CountryListResponse.fromJson(response.data);
      console.log('Parsed Response:', parsedResponse);
      setCountryData(parsedResponse.data);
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

export const handleKYCSubmission = async (values, resetForm, setLoading, navigation, toastRef) => {
  console.log("KYC Submission Started...");

  try {
    setLoading(true);
    const formData = new FormData();

    formData.append("firstname", values.firstname);
    formData.append("lastname", values.lastname);
    formData.append("date_of_birth", values.dob);
    formData.append("country", values.countryType);
    formData.append("address", values.address);
    formData.append("document_type", values.docType);
    formData.append("document_number", values.docNum);
    formData.append("document_expiry_date", values.expiryDate);

    // ✅ Attach documents correctly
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



    // ✅ Attach documents correctly
    appendFileToFormData("id_front_document", values.frontDocument);
    appendFileToFormData("id_back_document", values.backDocument);
    appendFileToFormData("address_proof", values.addressDocument);

    console.log("📤 Final FormData:");


    const response = await KycSubmit.updateKYC(formData);

    console.log('KycSubmit Successful:', response);



    if (response.data.status === true) {
      setLoading(false);

      console.log('entering 1');
      const parsedResponse = KycUpdateResponse.fromJson(response.data);

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainPage', params: { tab: '0' } }], // Pass tab 0 as a param
        });
      }, 4000);


      resetForm();
    }
  } catch (error) {
    setLoading(false);
    if (error instanceof UnauthorisedException) {
      return;
    //  toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      const errorMessage = error.response.data.data.id_front_document;
      console.log('error', errorMessage);

      toastRef.current?.show(errorMessage, 'error', 400);
    }
  }
};

export const handleKYC = async (setLoading, toastRef) => {

  console.log('handleKYCDetails called with:');
  setLoading(true);
  try {
    console.log('two called with:');

    const response = await OndatoKYCAPI.kyc();

    console.log('handleKYCDetails response:', response);
    console.log('Response Data:', response.data);
    console.log('Success here is:', response.data.status);
    setLoading(false);


    if (response.data.status === true) {


      const parsedResponse = OndatoKycVerificationResponse.fromJson(response.data);
      const redirectURL = parsedResponse.data?.redirectUrl;
      if (redirectURL) {
        try {
          await Linking.openURL(redirectURL);
        } catch (e) {
          toastRef.current?.show("Unable to open verification link", "error", 400);
        }
      } else {
        toastRef.current?.show("Verification link unavailable", "error", 400);
      }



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
    } else if (error instanceof BadRequestException) {
      toastRef.current?.show(error.getFirstErrorMessage?.() || "KYC verification is temporarily unavailable", "error", 400);
    } else {
      toastRef.current?.show(error.message, 'error', 400);
    }
  }
};