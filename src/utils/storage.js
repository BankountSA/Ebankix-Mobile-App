import EncryptedStorage from 'react-native-encrypted-storage';

export const setUserData = async (data) => {
    try {
      await EncryptedStorage.setItem('userData', JSON.stringify(data));
      console.log('User data saved successfully:', data);
    } catch (error) {
      console.error('Error saving user data:', error.message || error);
    }
  };

export const getUserData = async () => {
    try {
      const userData = await EncryptedStorage.getItem('userData');
      if (userData) {
        return JSON.parse(userData);
      } else {
        console.log('No user data found');
        return null;
      }
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return null;
    }
  };
  
  export const clearUserData = async () => {
    try {
      await EncryptedStorage.removeItem('userData');
      console.log('User data cleared successfully');
    } catch (error) {
      console.error('Error clearing user data:', error);
    }
  };

