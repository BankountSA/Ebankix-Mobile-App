import { ServerException, UnauthorisedException, NotFoundException } from '../../../utils/exception';
import { ActivityListAPI, CreateSettingsAPI, GetUserSettingsAPI, UserDetailsAPI } from '../../../api_service/service';
import { SettingsResponse } from '../../../model/myAccount/settings/settingsModel';

export const handleGetUserSettings = async (setLoading, setSettings, toastRef) => {

    console.log('handleGetUserSettings called with:');
    setLoading(true);

    try {

        const response = await GetUserSettingsAPI.getSettings();


        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);



        if (response.data.success === true) {
            const parsedResponse = SettingsResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            setSettings({
                executed: parsedResponse.settings.internalNotificationWhenExecuted === "yes",
                cancelled: parsedResponse.settings.internalNotificationWhenCancel === "yes",
                received: parsedResponse.settings.internalNotificationWhenReceivedTransfer === "yes",
                newsPublished: parsedResponse.settings.emailNotificationWhenNewsPublished === "yes",
                fundsAdded: parsedResponse.settings.emailNotificationWhenFundAdded === "yes",
                internalMessage: parsedResponse.settings.emailNotificationWhenInternalMessage === "yes",
                loginAttempt: parsedResponse.settings.emailNotificationWhenLoginFails === "yes",
            });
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



export const handleSaveSettings = async (settings, setLoading, toastRef, setState) => {

    console.log('handleSaveSettings called with:');
    setLoading(true);

    const payload = {
        internal_notification_when_executed: settings.executed ? "yes" : "no",
        internal_notification_when_cancel: settings.cancelled ? "yes" : "no",
        internal_notification_when_received_transfer: settings.received ? "yes" : "no",
        email_notification_when_news_published: settings.newsPublished ? "yes" : "no",
        email_notification_when_fund_added: settings.fundsAdded ? "yes" : "no",
        email_notification_when_internal_message: settings.internalMessage ? "yes" : "no",
        email_notification_when_login_fails: settings.loginAttempt ? "yes" : "no",
    };


    try {
        const response = await CreateSettingsAPI.createSettings(payload);

        console.log('handleSaveSettings response:', response);

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);
        setLoading(false);

        if (response.data.success === true) {

            const parsedResponse = SettingsResponse.fromJson(response.data);
            console.log('Parsed Response.....', parsedResponse.message);


            toastRef.current?.show("Settings updated Successfully!", 'success', 400);

          setState({
                executed: parsedResponse.settings.internalNotificationWhenExecuted === "yes",
                cancelled: parsedResponse.settings.internalNotificationWhenCancel === "yes",
                received: parsedResponse.settings.internalNotificationWhenReceivedTransfer === "yes",
                newsPublished: parsedResponse.settings.emailNotificationWhenNewsPublished === "yes",
                fundsAdded: parsedResponse.settings.emailNotificationWhenFundAdded === "yes",
                internalMessage: parsedResponse.settings.emailNotificationWhenInternalMessage === "yes",
                loginAttempt: parsedResponse.settings.emailNotificationWhenLoginFails === "yes",
            });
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
            toastRef.current?.show(error.message, 'error', 400);
        }
    }
};


