import { RegisterAPI } from '../../api_service/service';
import { RegisterResponse } from '../../model/register/registerModel';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException } from '../../utils/exception';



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
    } else if (response.data.success === false) {
      setLoading(false);

      const parsedErrorResponse = RegisterResponse.fromJson(response.data);
      const errorMessage = parsedErrorResponse.data?.error; // Ensure this error exists
      console.log('errorrrrrrrr', errorMessage);

      if (errorMessage) {
        toastRef.current?.show(errorMessage, 'error', 400);
      } else {
        toastRef.current?.show("An unknown error occurred.", 'error', 400);
      }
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
      console.log('error', errorMessage);

      const errorMessage = error.response.data.message;
      toastRef.current?.show(errorMessage, 'error', 400);
    }
  }
};
