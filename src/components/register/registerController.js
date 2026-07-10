import { RegisterAPI } from '../../api_service/service';
import { RegisterErrorResponse } from '../../model/register/registerErrorModel';
import { RegisterResponse } from '../../model/register/registerModel';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException, BadRequestException } from '../../utils/exception';



export const handleRegister = async (values, resetForm, setLoading, navigation, toastRef) => {

  try {
    setLoading(true); 
    const response = await RegisterAPI.register(values.profileType, values.name, values.firstname, values.lastname, values.email, values.confirm_email, values.password, values.confirm_password, values.questionType, values.answer, values.agreeTerms);
    console.log('Registered Successful:', response);



    if (response.data.success === true) {
      setLoading(false);

      const parsedResponse = RegisterResponse.fromJson(response.data);
      console.log('entering 1');

   

      toastRef.current?.show(parsedResponse.message, 'success', 400);

      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }, 2000);

      resetForm();
    } 

  } catch (error) {
    setLoading(false);
    if (error instanceof UnauthorisedException) {
      return;
      //toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof BadRequestException) {
      const errorMessage = error.getFirstErrorMessage() || error.message || 'Bad Request';
      toastRef.current?.show(errorMessage, 'error', 400);
    }
    
    else if (error instanceof NotFoundException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else if (error instanceof ServerException) {
      toastRef.current?.show(error.message, 'error', 400);
    } else {
      const errorMessage = error.response?.data?.message || error.message || 'Something went wrong';
      console.log('error', errorMessage);

      toastRef.current?.show(errorMessage, 'error', 400);
    }
  }
};
