// navigationService.js
import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export function navigateToLogin() {
  console.log('navigateToLogin called');

  const retryNavigate = () => {
    if (navigationRef.isReady()) {
      console.log('navigationRef is ready, navigating...');
      navigationRef.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } else {
      console.log('navigationRef is NOT ready, retrying...');
      setTimeout(retryNavigate, 100);  // Retry after 100ms
    }
  };

  retryNavigate();
}

