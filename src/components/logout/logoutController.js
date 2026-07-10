import { LogoutAPI } from '../../api_service/service';
import { LogoutResponse } from '../../model/logout/logoutModel';
import { UnauthorisedException, NotFoundException, ServerException, FetchDataException } from '../../utils/exception';
import { BackHandler, Platform } from 'react-native';
import { clearUserData } from '../../utils/storage';
import { StackActions } from '@react-navigation/native';
import { navigationRef } from '../../App';

export const handleLogoutCall = async (navigation) => {
  console.log('handleLogoutCall called with:');
  // if (isPickingMedia.current) {
  //   console.log("🚫 Logout skipped because media picker was open.");
  //   return;
  // }

  try {
    const response = await LogoutAPI.logout();

    if (response.data.success === true) {

      console.log('Logout response:', response);
      console.log('Logout Data:', response.data);

      const parsedResponse = LogoutResponse.fromJson(response.data);
      console.log('parsedResponse message', parsedResponse.message);

      console.log('Logout successful:', response);

      // clearUserData() + navigation handled in the finally block below.

      //navigation.reset({ index: 0, routes: [{ name: "Login" }] });
     //navigation.dispatch(StackActions.replace('Login'));

      // setTimeout(() => {
      //   navigation?.reset({ index: 0, routes: [{ name: "Login" }] });
      // }, 400);

    }
  } catch (error) {
    if (error instanceof UnauthorisedException) {
      console.log("Session expired. Logging out user.");
      // clearUserData() + navigation handled in the finally block below.
    }
    else if (error instanceof NotFoundException) {
      console.log('Logout NotFoundException:', error.message);
    } else if (error instanceof ServerException) {
      console.log('Logout ServerException:', error.message);
    } else {
      console.log('Logout error:', error.message);
    }
  } finally {
    // Ensure local user state is cleared regardless of API outcome.
    await clearUserData();
    if (navigationRef.isReady()) {
      navigationRef.dispatch(StackActions.replace('Login'));
    }
  }
};
