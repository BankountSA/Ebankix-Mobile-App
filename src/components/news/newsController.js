import { NewsAPI } from "../../api_service/service";
import { NewsResponse } from "../../model/news/getNewsModel";
import { ServerException,  UnauthorisedException, NotFoundException  } from "../../utils/exception";


export const handleNews = async (setLoading, setData, toastRef) => {

    console.log('handleNews called with:');
    setLoading(true);
    try {
      console.log('two called with:');
  
      const response = await NewsAPI.news();
  
      console.log('handleNews response:', response);  // Check the structure of the response
  
      console.log('Response Data:', response.data);
      console.log('Success here is:', response.data.status);
      setLoading(false);
  
  
      if (response.data.status === true) {
  
  
        const parsedResponse = NewsResponse.fromJson(response.data);
        const newsDetail = parsedResponse.data;
  
  
        if (!newsDetail) {
          console.log("No records found.");
          setData(null);
        }
  
        else {
          setData(newsDetail);
          console.log('newsDetail--->', newsDetail);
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
        toastRef.current?.show(error.message, 'error', 400);
      }
    }
  };
  