import { ServerException, UnauthorisedException, NotFoundException } from '../../../utils/exception';
import { DownloadFileAPI, FileDetailsAPI, ProofImageUploadAPI } from '../../../api_service/service';
import { FileDetailResponse } from '../../../model/myAccount/file/fileDetailsModel';
import { FileUploadResponse } from '../../../model/myAccount/file/uploadFileModel';
import { Platform, ToastAndroid, Alert } from 'react-native';
import { downloadFile } from 'react-native-fs';


export const handleFileDetails = async (setLoading, setData, toastRef) => {

    console.log('handleFileDetails called with:');
    setLoading(true);
    try {
        console.log('handleFileDetails called with: two');

        const response = await FileDetailsAPI.fileDetail();

        console.log('FileDetailsAPI response:', response);  // Check the structure of the response

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {
            const parsedResponse = FileDetailResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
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


export const handleProofUpload = async (values, resetForm, setLoading, navigation, toastRef, setData) => {
    console.log("handleProofUpload Submission Started...");

    try {
        setLoading(true);
        const formData = new FormData();

        const getMimeType = (fileExtension) => {
            const map = {
                pdf: "application/pdf",
                doc: "application/msword",
                docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                jpg: "image/jpeg",
                jpeg: "image/jpeg",
                png: "image/png",
            };
            return map[fileExtension] || "application/octet-stream"; // fallback
        };
        
        const appendFileToFormData = (key, file) => {
            if (file && file.uri) {
                const fileExtension = file.uri.split(".").pop().toLowerCase();
                //const fileType = fileExtension === "pdf" ? "application/pdf" : `image/${fileExtension}`;
                const fileType = getMimeType(fileExtension);

                formData.append(key, {
                    uri: file.uri,
                    type: fileType,
                    name: file.name || `document_${Date.now()}.${fileExtension}`,
                });
            }
        };


        appendFileToFormData("proof_image", values.proof_image);
        console.log("Final FormData:");
        const response = await ProofImageUploadAPI.uploadProofImage(formData);
        console.log('ProfileImageUploadAPI Successful:', response);

        if (response.data.success === true) {
            setLoading(false);
            console.log('entering 1');
            const parsedResponse = FileUploadResponse.fromJson(response.data);
            toastRef.current.show(parsedResponse.message, 'success', 400);
            setTimeout(async () => {
                try {
                    await handleFileDetails(setLoading, setData);
                    resetForm();
                } catch (error) {
                    console.log('Error in handleFileDetails:', error);
                }
            }, 2000);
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
            const errorMessage = error.response.data.data.profile_image;
            console.log('error', errorMessage);
            toastRef.current?.show(errorMessage, 'error', 400);
        }
    }
};

export const handleDownloadFile = async ({ filename }, setLoading, toastRef) => {
    console.log('handleDownloadFile called with filename:', filename);
    setLoading(true);
  
    try {
      const filePath = await DownloadFileAPI(filename);
      setLoading(false);
  
      if (filePath) {
        const message = `File downloaded to ${filePath}`;
        if (Platform.OS === 'android') {
          ToastAndroid.show(message, ToastAndroid.LONG);
        } else {
          Alert.alert('Download Complete', message);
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
        toastRef.current?.show('An unexpected error occurred.', 'error', 400);
      }
    }
  };