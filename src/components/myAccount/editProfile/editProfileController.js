import { ServerException, UnauthorisedException, NotFoundException, BadRequestException } from '../../../utils/exception';
import { ProfileImageUploadAPI, ProfileUpdateAPI } from '../../../api_service/service';
import { ProfileImageUploadResponse } from '../../../model/myAccount/profileImageUpload/imageUploadModel';
import { handleUserDetails } from '../summary/summaryController';
import { ProfileUpdateResponse } from '../../../model/myAccount/updateProfile/updateProfileModel';

import { getUserData, setUserData } from '../../../utils/storage';

export const handleProfileUpdate = async (formValues, toastRef, setLoading, navigation) => {

    console.log('handleProfileUpdate called with here 1..2..3:', formValues);
    try {
        setLoading(true);

        const details = {
            firstname: formValues.firstname,
            lastname: formValues.lastname,
            companyname: formValues.companyName,
            date_of_birth: formValues.dob,
            phone_no: formValues.phoneNum,
            id_type: formValues.idType,
            id_number: formValues.idNum,
            country_residence: formValues.countryResidenceType,
            country_citizenship: formValues.countryCitizenshipType,
            home_phone: formValues.homePhone,
            office_phone: formValues.officePhone,
            fax: formValues.fax,
            owner_fullname: formValues.ownerFullname,
            owner_dob: formValues.ownerDob,
            owner_id_type: formValues.ownerIdtype,
            owner_id_number: formValues.ownerIdNum,
            owner_relationship: formValues.ownerRelationship,
            owner_phone_no: formValues.ownerPhoneNum,
            owner_address: formValues.ownerAddress,

            address1: formValues.addressOne,
            address2: formValues.addressTwo,
            city: formValues.city,
            state: formValues.state,
            zipcode: formValues.zipcode,
            country: formValues.countryType,
            mailing_name: formValues.mailingName,
            mailing_phone_no: formValues.mailingPhoneNum,
            mailing_address1: formValues.mailingAddressOne,
            mailing_address2: formValues.mailingAddressTwo,
            mailing_city: formValues.mailingCity,
            mailing_zipcode: formValues.mailingZipcode,
            mailing_country: formValues.mailingCountryType,
            mailing_state: formValues.mailingState,
        };
        console.log("📤 Sending API request with details:", details);

        const response = await ProfileUpdateAPI.updateProfile(details);

        console.log('handle Profile Update response:', response);  // Check the structure of the response

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            setLoading(false);

            const parsedResponse = ProfileUpdateResponse.fromJson(response.data);
            toastRef.current.show(parsedResponse.message, 'success', 400);


            setTimeout(() => {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'MainPage', params: { tab: '0' } }], // Pass tab 0 as a param
                });
            }, 3000);
        }



    } catch (error) {
        setLoading(false);

        if (error instanceof UnauthorisedException) {
            return;
            //  toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof BadRequestException) {
            const errorMessage = error.data;
            console.log('Final Error Message:', errorMessage);
            toastRef.current?.show(errorMessage, 'error', 400);
        }
        else if (error instanceof NotFoundException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else if (error instanceof ServerException) {
            toastRef.current?.show(error.message, 'error', 400);
        } else {
            toastRef.current?.show(error.message, 'error', 400);
        }
    }
};



export const handleProfileImageUpload = async (values, resetForm, setLoading, navigation, toastRef, setData) => {
    console.log("handleProfileImageUpload Submission Started...");

    try {
        setLoading(true);
        const formData = new FormData();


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


        appendFileToFormData("profile_image", values.profile_image);
        console.log("📤 Final FormData:");
        const response = await ProfileImageUploadAPI.uploadProfileImage(formData);
        console.log('ProfileImageUploadAPI Successful:', response);

        if (response.data.success === true) {
            setLoading(false);
            console.log('entering 1');

            const parsedResponse = ProfileImageUploadResponse.fromJson(response.data);
            const newProfileImage = parsedResponse.upload?.profileImage;

            if (newProfileImage) {
                console.log("✔ New Profile Image Found:", newProfileImage);

                const existingUserData = await getUserData();
                console.log("👤 Existing User Data:", existingUserData);

                const updatedUserData = { ...existingUserData, profileImage: newProfileImage };


                await setUserData(updatedUserData);

                setData(updatedUserData); 
                
                console.log("✔ Updated User Data Saved:", updatedUserData);

                toastRef.current.show(parsedResponse.message, 'success', 400);

                setTimeout(async () => {
                    try {
                        await handleUserDetails(setLoading, setData, toastRef);
                        resetForm();
                    } catch (error) {
                        console.log('❌ Error in handleUserDetails:', error);
                    }
                }, 2000);
            } else {
                console.warn("⚠ Profile image not found in response");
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
            const errorMessage = error.response.data.data.profile_image;
            console.log('error', errorMessage);
            toastRef.current?.show(errorMessage, 'error', 400);
        }
    }
};