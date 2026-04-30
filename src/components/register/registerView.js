import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  ScrollView,
  FlatList,
  BackHandler,
} from 'react-native';
import {Formik} from 'formik';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  ScaledSheet,
  scale,
  moderateScale,
  verticalScale,
} from 'react-native-size-matters';
import EyeIcon from '../../styles/commonSVG/login/eye';
import EyeOffIcon from '../../styles/commonSVG/login/eyeOff';
import {SafeAreaView} from 'react-native-safe-area-context';

import TextStyle from '../../styles/TextStyle/textStyle';
import {BouncingButton} from '../../styles/button';
import {registerValidationSchema} from '../../utils/validate';
import Loader from '../../utils/loader'; // Import the loader
import TestMenu from '../../styles/info';
import CheckIcon from '../../styles/commonSVG/register/check';
import UncheckIcon from '../../styles/commonSVG/register/uncheck';
import {handleRegister} from './registerController';
import {useTheme} from '../../context/ThemeProvider';
import SideMenu from '../../utils/drawer';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkCheckIcon from '../../styles/commonSVG/register/darkCheck';
import ToastNotification from '../../utils/toast/toastNotification';
import {handleToSendQuestionList} from '../securityQuestion/securityQuestionController';
import {useNavigation} from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const Register = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isProfileDropdownVisible, setIsProfileDropdownVisible] =
    useState(false);
  const [isQuestionDropdownVisible, setIsQuestionDropdownVisible] =
    useState(false);
  const {theme, isLightTheme} = useTheme();
  const [menuVisible, setMenuVisible] = useState(false);
  const [data, setData] = useState([]);

  const navigation = useNavigation();

  const toastRef = useRef(null);

  const questionOptions = data.map(item => ({
    id: item.id,
    label: item.questionText,
    value: item.questionText,
  }));

  const profileOptions = [
    {label: 'Personal', value: 'Personal'},
    {label: 'Corporate', value: 'Corporate'},
  ];

  useEffect(() => {
    const backAction = () => {
      navigation.replace('Login');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const toggleConfirmPasswordVisibility = () => {
    setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
  };

  const handleProfileDropdownToggle = () => {
    setIsProfileDropdownVisible(!isProfileDropdownVisible);
  };

  const handleQuestionDropdownToggle = () => {
    setIsQuestionDropdownVisible(!isQuestionDropdownVisible);
  };

  useEffect(() => {
    handleToSendQuestionList(setData, setIsLoading, toastRef);
  }, []);

  const toggleCheckbox = (setFieldValue, currentValue) => {
    const newValue = !currentValue;
    setFieldValue('agreeTerms', newValue);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: theme.background}}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={isLightTheme ? 'dark-content' : 'light-content'}
      />
      <Loader visible={isLoading} />
      <ToastNotification ref={toastRef} />

      <View style={styles.RegisterContainer}>
        <Animatable.View animation="flipInX" duration={500} delay={300}>
          <View style={styles.RegisterHeader}>
            <TouchableOpacity
              style={styles.backIcon}
              onPress={() =>
                navigation.reset({
                  index: 0,
                  routes: [{name: 'Login'}],
                })
              }>
              {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
            </TouchableOpacity>
            <Text style={TextStyle(theme).title}>Create an Account</Text>

            <TouchableOpacity
              onPress={() => setMenuVisible(true)}
              style={styles.menuIcon}>
              {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
            </TouchableOpacity>
          </View>
          <View style={styles.hint}>
            <Text style={TextStyle(theme).hint}>
              Join now to access eBANKIX quickly!
            </Text>
          </View>
        </Animatable.View>

        <KeyboardAwareScrollView
          enableOnAndroid
          extraScrollHeight={40}
          keyboardOpeningTime={0}
          contentContainerStyle={{flexGrow: 1}}
          showsVerticalScrollIndicator={false}>
          <View style={styles.form}>
            <Formik
              initialValues={{
                profileType: '',
                name: '',
                firstname: '',
                lastname: '',
                email: '',
                confirm_email: '',
                password: '',
                confirm_password: '',
                questionType: '',
                answer: '',
                agreeTerms: false,
              }}
              validationSchema={registerValidationSchema}
              onSubmit={
                (values, {resetForm}) =>
                  handleRegister(
                    values,
                    resetForm,
                    setIsLoading,
                    navigation,
                    toastRef,
                  ) // Pass setIsLoading to handle the loading state
              }>
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue,
                values,
                errors,
                touched,
              }) => {
                return (
                  <View style={styles.form}>
                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={500}>
                      <Text style={TextStyle(theme).subtitle}>
                        Profile Type
                      </Text>
                      <TouchableOpacity
                        style={styles.dropdown(theme)}
                        onPress={handleProfileDropdownToggle}>
                        <Text style={TextStyle(theme).dropdownText}>
                          {values.profileType
                            ? profileOptions.find(
                                opt => opt.value === values.profileType,
                              )?.label
                            : 'Select Profile Type'}
                        </Text>
                      </TouchableOpacity>
                    </Animatable.View>
                    {touched.profileType && errors.profileType && (
                      <Text style={TextStyle(theme).error}>
                        {errors.profileType}
                      </Text>
                    )}

                    <Modal
                      visible={isProfileDropdownVisible}
                      transparent
                      animationType="fade">
                      <TouchableOpacity
                        style={styles.modalOverlay}
                        onPress={handleProfileDropdownToggle}>
                        <View style={styles.modalContent}>
                          <FlatList
                            data={profileOptions}
                            keyExtractor={item => item.value}
                            renderItem={({item}) => (
                              <TouchableOpacity
                                style={styles.modalItem}
                                onPress={() => {
                                  setFieldValue('profileType', item.value);
                                  handleProfileDropdownToggle();
                                }}>
                                <Text style={styles.modalText}>
                                  {item.label}
                                </Text>
                              </TouchableOpacity>
                            )}
                          />
                        </View>
                      </TouchableOpacity>
                    </Modal>

                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={700}>
                      <Text style={TextStyle(theme).subtitle}>First Name</Text>
                      <TextInput
                        style={TextStyle(theme).input}
                        onChangeText={handleChange('firstname')}
                        onBlur={handleBlur('firstname')}
                        value={values.firstname}
                        selectionColor="#ffdd55"
                      />
                    </Animatable.View>

                    {touched.firstname && errors.firstname && (
                      <Text style={TextStyle(theme).error}>
                        {errors.firstname}
                      </Text>
                    )}
                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={900}>
                      <Text style={TextStyle(theme).subtitle}>Last Name</Text>
                      <TextInput
                        style={TextStyle(theme).input}
                        onChangeText={handleChange('lastname')}
                        onBlur={handleBlur('lastname')}
                        value={values.lastname}
                        selectionColor="#ffdd55"
                      />
                    </Animatable.View>

                    {touched.lastname && errors.lastname && (
                      <Text style={TextStyle(theme).error}>
                        {errors.lastname}
                      </Text>
                    )}

                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={1100}>
                      <Text style={TextStyle(theme).subtitle}>Username</Text>
                      <TextInput
                        style={TextStyle(theme).input}
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                        value={values.name}
                        selectionColor="#ffdd55"
                      />
                    </Animatable.View>

                    {touched.name && errors.name && (
                      <Text style={TextStyle(theme).error}>{errors.name}</Text>
                    )}

                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={1300}>
                      <Text style={TextStyle(theme).subtitle}>Email</Text>
                      <TextInput
                        style={TextStyle(theme).input}
                        onChangeText={handleChange('email')}
                        onBlur={handleBlur('email')}
                        value={values.email}
                        selectionColor="#1d1d1d"
                      />
                    </Animatable.View>

                    {touched.email && errors.email && (
                      <Text style={TextStyle(theme).error}>{errors.email}</Text>
                    )}

                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={1500}>
                      <Text style={TextStyle(theme).subtitle}>
                        Confirm Email
                      </Text>
                      <TextInput
                        style={TextStyle(theme).input}
                        onChangeText={handleChange('confirm_email')}
                        onBlur={handleBlur('confirm_email')}
                        value={values.confirm_email}
                        selectionColor="#ffdd55"
                      />
                    </Animatable.View>

                    {touched.confirm_email && errors.confirm_email && (
                      <Text style={TextStyle(theme).error}>
                        {errors.confirm_email}
                      </Text>
                    )}

                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={1700}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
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
                          style={styles.eyeIcon}>
                          {isPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
                        </TouchableOpacity>
                      </View>
                    </Animatable.View>

                    {touched.password && errors.password && (
                      <Text style={TextStyle(theme).error}>
                        {errors.password}
                      </Text>
                    )}

                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={1900}>
                      <Text style={TextStyle(theme).subtitle}>
                        Confirm Password
                      </Text>
                      <View style={styles.passwordContainer}>
                        <TextInput
                          style={TextStyle(theme).input}
                          secureTextEntry={!isConfirmPasswordVisible}
                          onChangeText={handleChange('confirm_password')}
                          onBlur={handleBlur('confirm_password')}
                          value={values.confirm_password}
                          selectionColor="#ffdd55"
                        />
                        <TouchableOpacity
                          onPress={toggleConfirmPasswordVisibility}
                          style={styles.eyeIcon}>
                          {isConfirmPasswordVisible ? (
                            <EyeIcon />
                          ) : (
                            <EyeOffIcon />
                          )}
                        </TouchableOpacity>
                      </View>
                    </Animatable.View>
                    {touched.confirm_password && errors.confirm_password && (
                      <Text style={TextStyle(theme).error}>
                        {errors.confirm_password}
                      </Text>
                    )}
                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={2100}>
                      <Text style={TextStyle(theme).subtitle}>Question</Text>

                      <TouchableOpacity
                        style={styles.dropdown(theme)}
                        onPress={handleQuestionDropdownToggle}>
                        <Text style={TextStyle(theme).dropdownText}>
                          {values.questionType
                            ? questionOptions.find(
                                opt => opt.id === values.questionType,
                              )?.label
                            : 'Select a Question'}
                        </Text>
                      </TouchableOpacity>
                    </Animatable.View>

                    {touched.questionType && errors.questionType && (
                      <Text style={TextStyle(theme).error}>
                        {errors.questionType}
                      </Text>
                    )}

                    <Modal
                      visible={isQuestionDropdownVisible}
                      transparent
                      animationType="fade">
                      <TouchableOpacity
                        style={styles.modalOverlay}
                        onPress={handleQuestionDropdownToggle}>
                        <View style={styles.modalContent}>
                          <FlatList
                            data={questionOptions}
                            keyExtractor={item => item.id.toString()}
                            renderItem={({item}) => (
                              <TouchableOpacity
                                style={styles.modalItem}
                                onPress={() => {
                                  setFieldValue('questionType', item.id); // Store the id
                                  handleQuestionDropdownToggle();
                                }}>
                                <Text style={styles.modalText}>
                                  {item.label}
                                </Text>
                              </TouchableOpacity>
                            )}
                          />
                        </View>
                      </TouchableOpacity>
                    </Modal>
                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={2300}>
                      <Text style={TextStyle(theme).subtitle}>Answer</Text>
                      <TextInput
                        style={TextStyle(theme).input}
                        onChangeText={handleChange('answer')}
                        onBlur={handleBlur('answer')}
                        value={values.answer}
                        selectionColor="#ffdd55"
                      />
                    </Animatable.View>

                    {touched.answer && errors.answer && (
                      <Text style={TextStyle(theme).error}>
                        {errors.answer}
                      </Text>
                    )}

                    <Animatable.View
                      animation="bounceIn"
                      duration={500}
                      delay={2500}>
                      <View style={styles.check}>
                        <TouchableOpacity
                          onPress={() =>
                            toggleCheckbox(setFieldValue, values.agreeTerms)
                          } // Updates Formik's agreeTerms
                        >
                          {values.agreeTerms ? (
                            isLightTheme ? (
                              <CheckIcon />
                            ) : (
                              <DarkCheckIcon />
                            )
                          ) : (
                            <UncheckIcon />
                          )}
                        </TouchableOpacity>
                        <Text style={TextStyle(theme).hint}>
                          {' '}
                          I have read and agree to the
                        </Text>
                        <TouchableOpacity onPress={() => {}}>
                          <Text style={TextStyle(theme).routeHint}>
                            Terms & Conditions
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </Animatable.View>

                    {touched.agreeTerms && errors.agreeTerms && (
                      <Text style={TextStyle(theme).error}>
                        {errors.agreeTerms}
                      </Text>
                    )}

                    <Animatable.View
                      animation="zoomIn"
                      duration={500}
                      delay={2700}>
                      <View style={styles.changeRoute}>
                        <Text style={TextStyle(theme).hint}>
                          We will contact you prior to full account activation
                          to request any additional information that might be
                          required.
                        </Text>
                      </View>
                    </Animatable.View>

                    <Animatable.View
                      animation="zoomIn"
                      duration={500}
                      delay={2900}>
                      <BouncingButton onPress={handleSubmit} title="Sign up" />
                    </Animatable.View>

                    <Animatable.View
                      animation="flipInX"
                      duration={500}
                      delay={3100}>
                      <View style={styles.changeRoute}>
                        <Text style={TextStyle(theme).hint}>
                          Already have an account?
                        </Text>
                        <TouchableOpacity
                          onPress={() =>
                            navigation.reset({
                              index: 0,
                              routes: [{name: 'Login'}],
                            })
                          }>
                          <Text style={TextStyle(theme).routeHint}>
                            {' '}
                            Sign In
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </Animatable.View>

                    <View style={styles.spaceVerticalSmall} />
                  </View>
                );
              }}
            </Formik>
          </View>

          {/* </ScrollView> */}
        </KeyboardAwareScrollView>
        <SideMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
      </View>

      {!isLoading && <View></View>}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  spaceVertical: {
    height: 25,
  },
  spaceVerticalSmall: {
    height: 5,
  },

  RegisterContainer: {
    justifyContent: 'flex-start',
    paddingHorizontal: wp('5%'),
    paddingVertical: wp('4%'),
    flex: 1,
  },
  RegisterHeader: {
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
    right: 0, // Ensures icon is always at the left
  },
  hint: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },

  form: {
    paddingTop: 8,
    paddingBottom: 10,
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
    paddingTop: 15,
    paddingBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  },
  check: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  dropdown: theme => ({
    height: 50,
    borderColor: theme.contentBox,
    backgroundColor: theme.inputBox,
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginBottom: 10,
    fontFamily: 'DMSans-Regular',
  }),

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: wp('80%'),
    padding: 10,
  },
  modalItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  modalText: {
    fontSize: wp('3.5%'),
    color: '#000',
    fontFamily: 'DMSans-Regular',
  },
});

export default Register;
