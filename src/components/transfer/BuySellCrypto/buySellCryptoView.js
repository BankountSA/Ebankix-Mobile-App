import { useFocusEffect, useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, BackHandler } from 'react-native';
import { WebView } from 'react-native-webview';
import { getUserData } from '../../../utils/storage';

const Exchange = () => {
  const [userData, setUserData] = useState({ id: '' });
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        const data = await getUserData();
        if (data) {
          setUserData(data);
        }
        setLoading(false);
      };

      fetchData();
    }, [])
  );

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

    return () => backHandler.remove();
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!userData.id) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  let base64UserId = '';
  try {
    base64UserId = btoa(userData.id);
  } catch (e) {
    console.error("Error encoding user id to base64:", userData.id, e);
  }

  const SwapURL = 'http://134.209.154.74/ebankix/widget';
  const encodedUserId = base64UserId;
  const fullUri = `${SwapURL}?userid=${encodedUserId}`;

  console.log("User ID:", userData.id);
  console.log("Base64 User ID:", base64UserId);
  console.log("Full WebView URI:", fullUri);

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: fullUri }}
        userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        incognito={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.error("WebView Error:", nativeEvent);
          alert(`Error loading page: ${nativeEvent.description}`);
        }}

        onHttpError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.error("HTTP Error:", nativeEvent.statusCode);
          alert(`HTTP error: ${nativeEvent.statusCode}`);
        }}

      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default Exchange;
