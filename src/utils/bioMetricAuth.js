import React from 'react';
import { View, Button, Alert, StyleSheet } from 'react-native';

const BiometricAuth = () => {


  return (
    <View style={styles.container}>
      <Button title="Login with Fingerprint" onPress={handleBiometricAuth} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 100,
    paddingHorizontal: 20,
  },
});

export default BiometricAuth;
