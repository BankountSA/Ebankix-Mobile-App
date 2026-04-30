import { DashboardAPI } from "../../api_service/service";
import { DashboardResponse } from "../../model/dashboard/dashboardModel";
import { NotFoundException, ServerException, UnauthorisedException } from "../../utils/exception";

export const handleDashboardDetails = async (setLoading, setDashboardData, toastRef) => {

    console.log('handleDashboardDetails called with:');
    setLoading(true);
  
    try {
      const response = await DashboardAPI.dashboard();
  
  
      console.log('Response Data:', response.data);
      console.log('Success here is:', response.data.success);
      setLoading(false);
  
  
  
      if (response?.data?.success === true) {
        const parsedResponse = DashboardResponse.fromJson(response.data);
        
        console.log('Parsed recentTransactions:', parsedResponse.recentTransactions); // Log parsed transactions
        
        setDashboardData(parsedResponse.recentTransactions || []); // Ensure it's always an array
    } else {
        console.log('No success flag, setting empty dashboardData.');
        setDashboardData([]); // Explicitly set empty array if API response is invalid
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