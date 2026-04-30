import * as SecureStore from 'expo-secure-store';

const STORAGE_KEY = 'userData';

export const setUserData = async (data) => {
  try {
    if (!data) {
      await SecureStore.deleteItemAsync(STORAGE_KEY);
      return;
    }
    await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(data));
    console.log('User data saved successfully:', data);
  } catch (error) {
    console.log('Error saving user data:', error?.message || error);
  }
};

export const getUserData = async () => {
  try {
    const userData = await SecureStore.getItemAsync(STORAGE_KEY);
    if (userData) {
      return JSON.parse(userData);
    }
    console.log('No user data found');
    return null;
  } catch (error) {
    console.log('Error retrieving user data:', error);
    return null;
  }
};

export const clearUserData = async () => {
  try {
    await SecureStore.deleteItemAsync(STORAGE_KEY);
    console.log('User data cleared successfully');
  } catch (error) {
    console.log('Error clearing user data:', error);
  }
};
