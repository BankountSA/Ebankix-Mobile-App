import NetInfo from '@react-native-community/netinfo';

export const safeApiCall = async (apiFunc) => {
  const netState = await NetInfo.fetch();
  if (!netState.isConnected) {
    throw new Error('No internet connection');
  }

  return apiFunc();
};
