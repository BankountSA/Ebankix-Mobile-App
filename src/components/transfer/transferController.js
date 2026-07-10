import { FileDeleteConfig } from "../../api_service/service";
import { AppSettingsResponse } from "../../model/myAccount/file/filedeleteConfigModel";
import { UnauthorisedException, NotFoundException, ServerException } from "../../utils/exception";

export const handleFileConfig = async (setIsShow, setLoading, toastRef) => {
    setLoading(true);
    try {
        console.log('handleFileConfig called with: two');

        const response = await FileDeleteConfig.fileDelete();
        setLoading(false);


        console.log('FileDeleteConfig response:', response);

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            const parsedResponse = AppSettingsResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            setIsShow(parsedResponse.data.userTransferType);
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
