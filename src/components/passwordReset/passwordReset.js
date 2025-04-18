import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    SafeAreaView,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Alert,
    Modal,
    Animated,
    Easing,
    BackHandler,

} from 'react-native';
import { getUserData, setUserData } from '../../utils/storage';
import { Formik } from 'formik';
import EyeIcon from '../../styles/commonSVG/login/eye';
import EyeOffIcon from '../../styles/commonSVG/login/eyeOff';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import TextStyle from '../../styles/TextStyle/textStyle';
import { handleForgetPassword, handleResetPassword } from './passwordResetController';
import { BouncingButton } from '../../styles/button';
import { forgetPasswordValidationSchema } from '../../utils/validate';
import { resetPasswordValidationSchema } from '../../utils/validate';
import Loader from '../../utils/loader';
import TestMenu from '../../styles/info';
import { useTheme } from '../../context/ThemeProvider';
import ToastNotification from '../../utils/toast/toastNotification';
import { useFocusEffect } from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';


const PasswordReset = ({ navigation }) => {

    const [isLoading, setIsLoading] = useState(false);
    const { theme, isLightTheme } = useTheme();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

    const [isResetForm, setIsResetForm] = useState(false);


    const [userData, setUserData] = useState({ email: '' });



    useEffect(() => {

        const backAction = () => {
            navigation.replace("Login");
            return true; // Prevent default back behavior
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove(); // Cleanup listener on unmount
    }, []);



    useFocusEffect(
        React.useCallback(() => {
            const fetchData = async () => {
                const data = await getUserData();
                if (data) {
                    console.log('Fetched userData:', data);
                    setUserData(data);  // ✅ Ensure it updates state
                }
            };

            fetchData();
        }, [])
    );

    const toastRef = useRef(null);

    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };


    const toggleConfirmPasswordVisibility = () => {
        setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
    };


    const handleResetFormStep = () => {
        setIsResetForm(true);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />
            <ToastNotification ref={toastRef} />

            <View style={styles.ResetPasswordContainer}>

                {!isResetForm ? (
                    <>
                        <Animatable.View
                            animation="flipInX"
                            duration={500}
                            delay={300}
                        >
                            <View style={styles.ResetPasswordHeader}>
                                <TouchableOpacity
                                    onPress={() => navigation.reset({
                                        index: 0,
                                        routes: [{ name: 'Login' }],
                                    })}
                                    style={styles.backIcon}
                                >
                                    {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                                </TouchableOpacity>
                                <Text style={TextStyle(theme).title}>Forgot Password</Text>

                            </View>
                        </Animatable.View>
                        <ScrollView showsVerticalScrollIndicator={false} >
                            <View style={styles.form}>
                                <Formik
                                    initialValues={{ email: '' }}
                                    validationSchema={forgetPasswordValidationSchema}
                                    onSubmit={(values) => handleForgetPassword(values, setIsLoading, handleResetFormStep, toastRef, setUserData) // Pass setIsLoading to handle the loading state
                                    }
                                >
                                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                                        <View style={styles.form}>
                                            <Animatable.View
                                                animation="fadeIn"
                                                duration={500}
                                                delay={500}
                                            >
                                                <Text style={TextStyle(theme).subtitle}>Email Address</Text>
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
                                                animation="zoomIn"
                                                duration={500}
                                                delay={700}
                                            >

                                                <BouncingButton
                                                    onPress={handleSubmit}
                                                    title="Submit" />
                                            </Animatable.View>

                                        </View>
                                    )}
                                </Formik>
                            </View>
                        </ScrollView>

                    </>

                ) : (

                    <>
                        <Animatable.View
                            animation="flipInX"
                            duration={500}
                            delay={500}
                        >
                            <View style={styles.ResetPasswordHeader}>
                                <TouchableOpacity
                                    onPress={() => navigation.reset({
                                        index: 0,
                                        routes: [{ name: 'Login' }],
                                    })}
                                    style={styles.backIcon}
                                >
                                    {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                                </TouchableOpacity>
                                <Text style={TextStyle(theme).title}>Reset Password</Text>

                            </View>
                        </Animatable.View>
                        <ScrollView showsVerticalScrollIndicator={false} >

                            <View style={styles.form}>
                                <Formik
                                    initialValues={{
                                        email: userData.email,
                                        code: '',
                                        password: '',
                                        confirm_password: '',
                                    }}
                                    validationSchema={resetPasswordValidationSchema}
                                    onSubmit={(values, { resetForm }) =>
                                        handleResetPassword(values, resetForm, setIsLoading, navigation, toastRef)}
                                >
                                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => {

                                        return (
                                            <View style={styles.form}>
                                                <Animatable.View
                                                    animation="fadeIn"
                                                    duration={500}
                                                    delay={500}
                                                >
                                                    <Text style={TextStyle(theme).subtitle}>Email Address</Text>
                                                    <TextInput
                                                        style={TextStyle(theme).input}
                                                        onChangeText={handleChange('email')}
                                                        onBlur={handleBlur('email')}
                                                        value={values.email}
                                                        selectionColor="#ffdd55"
                                                        editable={false}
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
                                                    <Text style={TextStyle(theme).subtitle}>Verification Code</Text>
                                                    <TextInput
                                                        style={TextStyle(theme).input}
                                                        onChangeText={handleChange('code')}
                                                        onBlur={handleBlur('code')}
                                                        value={values.code}
                                                        selectionColor="#ffdd55"
                                                        keyboardType='numeric'

                                                    />
                                                </Animatable.View>
                                                {touched.code && errors.code && (
                                                    <Text style={TextStyle(theme).error}>{errors.code}</Text>
                                                )}

                                                <Animatable.View
                                                    animation="fadeIn"
                                                    duration={500}
                                                    delay={900}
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
                                                            selectionColor="#ffdd55" />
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
                                                <Animatable.View
                                                    animation="fadeIn"
                                                    duration={500}
                                                    delay={1100}
                                                >
                                                    <Text style={TextStyle(theme).subtitle}>Confirm Password</Text>
                                                    <View style={styles.passwordContainer}>
                                                        <TextInput
                                                            style={TextStyle(theme).input}
                                                            secureTextEntry={!isPasswordVisible}
                                                            onChangeText={handleChange('confirm_password')}
                                                            onBlur={handleBlur('confirm_password')}
                                                            value={values.confirm_password}
                                                            selectionColor="#ffdd55" />
                                                        <TouchableOpacity
                                                            onPress={toggleConfirmPasswordVisibility}
                                                            style={styles.eyeIcon}
                                                        >
                                                            {isConfirmPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
                                                        </TouchableOpacity>
                                                    </View>
                                                </Animatable.View>
                                                {touched.confirm_password && errors.confirm_password && (
                                                    <Text style={TextStyle(theme).error}>{errors.confirm_password}</Text>
                                                )}
                                                <Animatable.View
                                                    animation="zoomIn"
                                                    duration={500}
                                                    delay={1300}
                                                >
                                                    <BouncingButton
                                                        onPress={handleSubmit}
                                                        title="Submit" />
                                                </Animatable.View>
                                            </View>);


                                    }

                                    }
                                </Formik>
                            </View>

                        </ScrollView>
                    </>

                )}
            </View>

            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    ResetPasswordContainer: {
        justifyContent: 'flex-start',
        paddingHorizontal: 15,
        paddingVertical: 15,
        flex: 1,
    },
    ResetPasswordHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 40, // Set fixed height
        position: 'relative'
    },
    backIcon: {
        position: 'absolute',
        left: 6,
        zIndex: 100,  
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
        paddingLeft: 5,
        paddingBottom: 10,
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
        paddingTop: 7,
        paddingBottom: 10,
    },
    passwordContainer: {
        position: 'relative',
        width: '100%',
    },
    eyeIcon: {
        position: 'absolute',
        right: 20,
        top: 18,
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
        zIndex: 10,
    },
});

export default PasswordReset;
