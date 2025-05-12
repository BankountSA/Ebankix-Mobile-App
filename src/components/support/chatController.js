import { OutgoingMessageAPI, ViewTicketAPI } from "../../api_service/service";
import { SendMessageResponse } from "../../model/chat/sendMessageModel";
import { TicketChatResponse } from "../../model/support/viewTicketModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../utils/exception";

export const handleViewChat = async ( {ticketId}, setData, setLoading, toastRef) => {
    console.log('handleViewChat called with:', ticketId);
    setLoading(true);

    try {
        const response = await ViewTicketAPI.viewChat(ticketId);

        console.log('ViewTicketAPI response:', response); 

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            setLoading(false);

            const parsedResponse = TicketChatResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            setData(parsedResponse.chats);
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


export const handleSendMessage = async ({ ticketId, message }, setData, setLoading) => {
    console.log('handleSendMessage called with:', ticketId, 'Message:', message);

    try {
        const response = await OutgoingMessageAPI.sendMessage(ticketId, message);

        console.log('OutgoingMessageAPI response:', response); 

        if (response.data.success) {

            const parsedResponse = SendMessageResponse.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);

            setTimeout(async () => {
                try {
                    await handleViewChat({ ticketId }, setData, setLoading);
                } catch (error) {
                    console.log('Error in handleViewChat:', error);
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
            toastRef.current?.show(error.message, 'error', 400);
        }
    }
};