import { CreateTicketAPI, SupportTicketWithFilter, UnreadMessageAPI } from "../../../api_service/service";
import { AddTicketResponse } from "../../../model/support/addTicket";
import { TicketList } from "../../../model/support/ticketList";
import { UnreadMessageResponse } from "../../../model/support/unreadMessageModel";
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException, BadRequestException } from "../../../utils/exception";
import { handleTicketList } from "../supportController";

export const handleCreateTicket = async (values, resetForm, setLoading, navigation, toastRef, setCreateTicket, setData, setTicketIds) => {
    console.log('handleCreateTicket called with:', values);
  
    try {
      setLoading(true);
  
      const response = await CreateTicketAPI.addticket(values.subject, values.message);
      console.log('response:', response);
  
      if (response.data.success === true) {
        setLoading(false);
  
        const parsedResponse = AddTicketResponse.fromJson(response.data);
        console.log('entering ');
  
  
        setCreateTicket(false);
  
        setTimeout(() => {
          toastRef.current?.show(parsedResponse.message, 'success', 400);
        }, 500);
  
        setTimeout(() => {
          handleTicketList('incoming', setData, setLoading, toastRef, setTicketIds);
        }, 1500);
  
        resetForm();
      }
    } catch (error) {
      setLoading(false);
  
      if (error instanceof UnauthorisedException) {
        return;
        //toastRef.current?.show(error.message, 'error', 400);
      } else if (error instanceof BadRequestException) {
        const errorMessage = error.data?.error || error.message || 'Bad Request';
        console.log('Final Error Message:', errorMessage);
        toastRef.current?.show(errorMessage, 'error', 400);
      } else if (error instanceof NotFoundException) {
        toastRef.current?.show(error.message, 'error', 400);
      } else if (error instanceof ServerException) {
        toastRef.current?.show(error.message, 'error', 400);
      } else {
        toastRef.current?.show(error.message || 'Something went wrong', 'error', 400);
      }
    }
  };

  export const handleTicketListWithFilter = async (type, fromDate, toDate, setData, setFilteredData, setLoading, toastRef) => {
    console.log('handleTicketList with filter called with:', type,  fromDate, toDate);
    setLoading(true);
  
    try {
      const response = await SupportTicketWithFilter.filterTicket(type, fromDate, toDate);
  
      console.log('handleTicketListWithFilter response:', response);
  
      console.log('Response Data:', response.data);
  
      if (response.data.success === true) {
        setLoading(false);
        
        const parsedResponse = TicketList.fromJson(response.data);
        
        console.log('Parsed Response:', parsedResponse);
    
        if (!parsedResponse.data || parsedResponse.data.length === 0) {
            console.log('No tickets found in response'); 
            setData([]);  
            setFilteredData([]);
        } else {
            setData([...parsedResponse.data]);  
            setFilteredData([...parsedResponse.data]);
            console.log('Data Set:', parsedResponse.data);
        }
    }
    
  
  
    } catch (error) {
      setLoading(false);
  
      if (error instanceof UnauthorisedException) {
        return;
     //   toastRef.current?.show(error.message, 'error', 400);
      } else if (error instanceof NotFoundException) {
        toastRef.current?.show(error.message, 'error', 400);
      } else if (error instanceof ServerException) {
        toastRef.current?.show(error.message, 'error', 400);
      } else {
        toastRef.current?.show(error.message, 'error', 400);
      }
    }
  };




  export const handleUnreadMessage = async (ticketIds, setData, setFilteredData, toastRef, setLoading) => {
    console.log('handleTicketList with filter called with:', ticketIds);
    setLoading(true);
  
    try {
      const response = await UnreadMessageAPI.unreadmessage(ticketIds);
  
      console.log('UnreadMessageAPI response:', response);
  
      console.log('Response Data:', response.data);
  
      if (response.data.success === true) {
        setLoading(false);
        
        const parsedResponse = UnreadMessageResponse.fromJson(response.data);
        
        console.log('Parsed Response:', parsedResponse);
    
        if (!parsedResponse.data || parsedResponse.data.length === 0) {
            console.log('No tickets found in response'); 
            setData([]);  
            setFilteredData([]);
        } else {
            setData([...parsedResponse.data]);  
            setFilteredData([...parsedResponse.data]);
            console.log('Data Set:', parsedResponse.data);
        }
    }
    
  
  
    } catch (error) {
      setLoading(false);
  
      if (error instanceof UnauthorisedException) {
        return;
     //   toastRef.current?.show(error.message, 'error', 400);
      } else if (error instanceof NotFoundException) {
        toastRef.current?.show(error.message, 'error', 400);
      } else if (error instanceof ServerException) {
        toastRef.current?.show(error.message, 'error', 400);
      } else {
        toastRef.current?.show(error.message, 'error', 400);
      }
    }
  };

