import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  Animated,
  Easing,
  Button,
  BackHandler,
  TouchableWithoutFeedback,
  Platform

} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import { getUserData } from '../../utils/storage';
import { Formik } from 'formik';
import EyeIcon from '../../styles/commonSVG/login/eye';
import EyeOffIcon from '../../styles/commonSVG/login/eyeOff';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import TextStyle from '../../styles/TextStyle/textStyle';
import { BouncingButton, CancelButton, FingerPrintButton, SubmitButton } from '../../styles/button';
import { login2FAValidationSchema, loginValidationSchema } from '../../utils/validate';
import { handleLogin, handleLoginEmailTwoFA, handleLoginGoogleTwoFA, handleLoginTwoFA } from './loginController';
import Loader from '../../utils/loader'; // Import the loader
import TestMenu from '../../styles/info';
import SideMenu from '../../utils/drawer';
import { useTheme } from '../../context/ThemeProvider';
import Toast from '../../utils/toast/customToast';
import ToastNotification from '../../utils/toast/toastNotification';
import { User } from '../../model/login/loginModel';
import { useFocusEffect } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import * as Animatable from 'react-native-animatable';
import FingerprintSenceIcon from '../../styles/commonSVG/biometric/fingerprintSenceIcon';
import ReactNativeBiometrics from 'react-native-biometrics';

const Login = ({ navigation, route }) => {




  const rnBiometrics = new ReactNativeBiometrics();

  const checkBiometricSupport = async () => {
    try {
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();

      if (!available) {
        toastRef.current?.show('Biometric authentication not available', 'error', 400);
        return { isSupported: false };
      }

      console.log('Biometry type:', biometryType);
      return { isSupported: true, biometryType };
    } catch (err) {
      console.warn('Biometric check failed', err);
      toastRef.current?.show('Unable to check biometric availability', 'error', 400);
      return { isSupported: false };
    }
  };

  const handleBiometricAuth = async () => {
    const { isSupported, biometryType } = await checkBiometricSupport();
    if (!isSupported) return;

    let promptMsg = 'Authenticate';

    if (biometryType === ReactNativeBiometrics.TouchID) {
      promptMsg = 'Authenticate with Fingerprint';
    } else if (biometryType === ReactNativeBiometrics.FaceID) {
      promptMsg = 'Authenticate with Face ID';
    } else if (biometryType === ReactNativeBiometrics.Biometrics) {
      promptMsg = Platform.OS === 'android'
        ? 'Authenticate with biometrics'
        : 'Authenticate using Face ID / Touch ID';
    }

    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: promptMsg,
      });

      if (success) {
        toastRef.current?.show('Biometric recognized!', 'success', 400);
        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainPage' }],
          });
        }, 1000);
      } else {
        toastRef.current?.show('Authentication cancelled', 'error', 400);
      }
    } catch (e) {
      console.warn(e);
      toastRef.current?.show('Biometric authentication failed!', 'error', 400);
    }
  };


  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { theme, isLightTheme } = useTheme();
  const [menuVisible, setMenuVisible] = useState(false);
  const toastRef = useRef(null);
  const [showOtp, setShowOtp] = useState(false);
  const [showFingerprint, setShowFingerprint] = useState(false);

  const [slideAnim] = useState(new Animated.Value(-300)); // Drawer animation


  const [userData, setUserData] = useState({ email: '', twoFA: '', biometricStatus: '', token: '' });

  const codeMessage = userData.twoFA === 'google'
    ? 'Google Authentication'
    : 'Email Verification';

  const codeMessageSecond = userData.twoFA === 'google'
    ? `Please enter the 6-digit authentication code from your app`
    : `Please enter the 6-digit verification code that was sent to ${userData.email}`;

  const codeText = userData.twoFA === 'google'
    ? `Authentication Code`
    : `Verification Code`;


  useFocusEffect(
    React.useCallback(() => {
      const fetchData = async () => {
        const data = await getUserData();
        if (data) {
          console.log('Fetched userData in focus effect:', data);
          setUserData({ ...data });
        }
      };
      fetchData();
    }, [showOtp])
  );

  useEffect(() => {
    if (route.params?.sessionExpired) {
      toastRef.current?.show('Session Expired! Please login again', 'error', 400);
    }
  }, [route.params]);
  

  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (showFingerprint) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [showFingerprint]);


  useEffect(() => {
    if (showOtp) {
      Animated.timing(slideAnim, {
        toValue: 0, // Move the bottom sheet to visible position
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300, // Move it off-screen
        duration: 300,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  }, [showOtp]);



  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={isLightTheme ? 'dark-content' : 'light-content'}
      />
      <Loader visible={isLoading} />
      <ToastNotification ref={toastRef} />

      <View style={styles.LoginContainer}>
        <Animatable.View
          animation="flipInX"
          duration={500}
          delay={300}
        >
          <View style={styles.LoginHeader} pointerEvents="auto" >

            <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuIcon}
            >
              {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
            </TouchableOpacity>
            <Text style={TextStyle(theme).title}>Login</Text>

            <TouchableOpacity

              onPress={() => {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'IntroSlider' }],
                });
              }}
              style={[styles.backIcon]}
            >
              {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
            </TouchableOpacity>

          </View>
          <View style={styles.hint}>

            <Text style={TextStyle(theme).hint}>Join now to access eBANKIX quickly!</Text>

          </View>
        </Animatable.View>
        <View style={styles.form}>
          <Formik
          //  initialValues={{ email: 'testpixel@mailinator.com', password: 'Pixel@123' }}
            // initialValues={{ email: 'sai@mailinator.com', password: 'Sai@1234' }}
          //   initialValues={{ email: 'ramky@mailinator.com', password: 'Ram@1234' }}

          initialValues={{ email: '', password: '' }}

            validationSchema={loginValidationSchema}
            onSubmit={(values, { resetForm }) => {
              console.log('Formik onSubmit called with:', values); // Debug log
              handleLogin(values, resetForm, setIsLoading, navigation, toastRef, setShowOtp);
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => {
              console.log("Formik Errors:", errors);
              return (
                <View style={styles.form}>
                  <Animatable.View
                    animation="fadeIn"
                    duration={500}
                    delay={500}
                  >
                    <Text style={TextStyle(theme).subtitle}>Username (or) Email Address</Text>
                    <TextInput
                      style={TextStyle(theme).input}
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      value={values.email}
                      selectionColor="#ffdd55"
                    />
                  </Animatable.View>
                  {touched.email && errors.email && (
                    <Text style={TextStyle(theme).error}>{errors.email}</Text>
                  )}
                  <Animatable.View
                    animation="fadeIn"
                    duration={500}
                    delay={700}
                  >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                      <Text style={TextStyle(theme).subtitle}>Password</Text>
                      <TestMenu />

                    </View>
                    <View style={styles.passwordContainer}>
                      <TextInput
                        style={TextStyle(theme).input}
                        secureTextEntry={!isPasswordVisible}
                        onChangeText={handleChange('password')}
                        onBlur={handleBlur('password')}
                        value={values.password}
                        selectionColor="#ffdd55"
                      />
                      <TouchableOpacity
                        onPress={togglePasswordVisibility}
                        style={styles.eyeIcon}
                      >
                        {isPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
                      </TouchableOpacity>
                    </View>
                  </Animatable.View>

                  {touched.password && errors.password && (
                    <Text style={TextStyle(theme).error}>{errors.password}</Text>
                  )}


                  <TouchableOpacity
                    onPress={() => navigation.reset({
                      index: 0,
                      routes: [{ name: 'PasswordReset' }],
                    })}

                  >
                    <View style={{ justifyContent: 'center', alignItems: 'center', paddingBottom: scale(10) }}>
                      <Animatable.View
                        animation="flipInY"
                        duration={500}
                        delay={900}
                      >
                        <Text style={TextStyle(theme).question}>Forgot your password ?</Text>
                      </Animatable.View>
                    </View>
                  </TouchableOpacity>


                  <Animatable.View
                    animation="zoomIn"
                    duration={500}
                    delay={1100}
                  >
                    <BouncingButton
                      onPress={() => {
                        console.log('Handle Submit Pressed'); // Debug log
                        handleSubmit();
                      }} title="Login"
                    />

                  </Animatable.View>

                  {userData?.biometricStatus === '1' && !!userData?.token ? (
                    <Animatable.View
                      animation="zoomIn"
                      duration={500}
                      delay={1300}
                    >
                      <FingerPrintButton
                        onPress={handleBiometricAuth}
                        title="Use Fingerprint"
                      />
                    </Animatable.View>
                  ) : null}


                  <Animatable.View
                    animation="flipInX"
                    duration={500}
                    delay={1500}
                  >
                    <View style={styles.changeRoute}>
                      <Text style={TextStyle(theme).hint}>Don't have an account?</Text>
                      <TouchableOpacity
                        onPress={() => navigation.reset({
                          index: 0,
                          routes: [{ name: 'Register' }],
                        })}
                      >
                        <Text style={TextStyle(theme).routeHint}>  Sign Up</Text>
                      </TouchableOpacity>
                    </View>
                  </Animatable.View>
                </View>

              );
            }}
          </Formik>
        </View>

        <SideMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />

      </View>

      <Modal visible={showOtp} transparent={true} animationType="fade">
        <View style={styles.overlay}>
          <Animated.View
            style={[
              styles.bottomSheet,
              { transform: [{ translateY: slideAnim }], backgroundColor: theme.background },
            ]}
          >
            <Text style={TextStyle(theme).LogoutText}>
              {codeMessage}
            </Text>
            <Text style={TextStyle(theme).LogoutTextTwo}>
              {codeMessageSecond}
            </Text>

            <View style={styles.form}>
              <Formik
                initialValues={{ code: '', email: userData.email }}
                validationSchema={login2FAValidationSchema}
                onSubmit={(values, { resetForm }) => {
                  console.log('Formik onSubmit called with:', values);
                  if (userData.twoFA === 'email') {
                    handleLoginEmailTwoFA(values, resetForm, setIsLoading, navigation, toastRef, setShowOtp);
                  } else if (userData.twoFA === 'google') {
                    handleLoginGoogleTwoFA(values, resetForm, setIsLoading, navigation, toastRef, setShowOtp);
                  }
                }


                }
              >
                {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                  <View style={styles.form}>
                    <Text style={TextStyle(theme).startText}>{codeText}</Text>
                    <View style={styles.space} />
                    <TextInput
                      style={TextStyle(theme).input}
                      onChangeText={handleChange('code')}
                      onBlur={handleBlur('code')}
                      value={values.code}
                      selectionColor="#ffdd55"
                      keyboardType='numeric'

                    />
                    {touched.code && errors.code && (
                      <Text style={TextStyle(theme).error}>{errors.code}</Text>
                    )}

                    <View style={styles.rowButton}>
                      <CancelButton
                        onPress={() => setShowOtp(false)}
                        title="Close"
                      />

                      <View style={styles.spaceBtw} />
                      <View style={styles.spaceBtw} />

                      <SubmitButton
                        onPress={() => {
                          handleSubmit();
                        }}
                        title="Submit"
                      />
                    </View>
                  </View>
                )}
              </Formik>
            </View>
          </Animated.View>
        </View>
      </Modal>

      <Modal visible={showFingerprint} transparent={true} animationType="fade">
        <TouchableWithoutFeedback onPress={() => { /* do nothing here */ }}>

          <View style={styles.overlay}>
            <Animated.View
              style={[
                styles.bottomSheet,
                { transform: [{ translateY: slideAnim }], backgroundColor: theme.background },
              ]}
            >
              <View style={styles.form}>
                <Text style={TextStyle(theme).subtitle}>Login</Text>
                <Text style={TextStyle(theme).subFingerprintHeading}>In order to use the Fingerprint sensor we need your
                  authorization first</Text>
                <View style={{ height: 12 }}></View>

                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                  <FingerprintSenceIcon />
                </View>
                <View style={{ height: 12 }}></View>

                <Text style={[TextStyle(theme).hint, { textAlign: 'center' }]}>
                  Touch the fingerprint sensor
                </Text>
                <View style={{ height: 25 }}></View>
                <TouchableOpacity onPress={() => { setShowFingerprint(false) }}>
                  <Text style={TextStyle(theme).fingerprintCancel}>
                    Cancel
                  </Text>

                </TouchableOpacity>



              </View>
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {!isLoading && (
        <View></View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  rowButton: {
    flexDirection: 'row',
    justifyContent: 'center'
  },

  bottomSheet: {
    position: 'absolute',
    bottom: 0, // Ensures it stays at the bottom
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  safeArea: {
    flex: 1,
  },
  space: {
    height: 5,
  },
  spaceBtw: {
    width: 10,
  },
  bottomSheetStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  LoginContainer: {
    justifyContent: 'flex-start',
    paddingHorizontal: wp('5%'),
    paddingVertical: wp('4%'),
    flex: 1,
  },
  LoginHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40, // Set fixed height
    position: 'relative',
  },

  backIcon: {
    position: 'absolute',
    left: 6,
    zIndex: 100,
  },

  menuIcon: {
    position: 'absolute',
    right: 0,  // Ensures icon is always at the left
  },

  sideMenu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },

  hint: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10, // Ensures it appears above other components
  },
  form: {
    paddingTop: wp('2%'),
    paddingBottom: wp('1%'),
  },
  passwordContainer: {
    position: 'relative',
    width: '100%',
  },
  eyeIcon: {
    position: 'absolute',
    right: 20,
    top: 12,
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  changeRoute: {
    flexDirection: 'row',
    paddingTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  text: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    textAlign: 'center',
  },
  closeButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#007BFF',
    borderRadius: 5,
  },
  popupText: {
    fontSize: 10,
    color: '#000',
  },
  menuOptions: {
    padding: 5,
    width: 100,
    borderRadius: 5,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10, // Ensure it appears above other components
  },
});

export default Login;
