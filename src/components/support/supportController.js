import { SupportTicketListAPI } from "../../api_service/service";
import { TicketList } from "../../model/support/ticketList";
import { NotFoundException, ServerException, UnauthorisedException } from "../../utils/exception";

export const handleTicketList = async (type, setData, setFilteredData, setLoading, toastRef, setTicketIds) => {
    console.log('handleTicketList called with:', type);
    setLoading(true);

    try {
        const response = await SupportTicketListAPI.ticketList(type);

        console.log('SecurityQuestionListAPI response:', response); 

        console.log('Response Data:', response.data);
        console.log('Success here is:', response.data.success);

        if (response.data.success === true) {
            setLoading(false);

            const parsedResponse = TicketList.fromJson(response.data);
            console.log('Parsed Response:', parsedResponse);
            setData(parsedResponse.data || []);

            if (Array.isArray(parsedResponse.data)) {
                const ticketIds = parsedResponse.data.map(ticket => ticket.ticketId);
                setTicketIds(ticketIds);      
              }
            setFilteredData(parsedResponse.data || []);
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

