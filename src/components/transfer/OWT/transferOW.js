import { View, Text, Modal, StatusBar, Image, Button, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import TextStyle from '../../../styles/TextStyle/textStyle';
import { useTheme } from '../../../context/ThemeProvider';
import LightBackIcon from '../../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../../styles/commonSVG/dark/darkBack';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Import navigation
import { CancelButton, SubmitButton } from '../../../styles/button';
import Loader from '../../../utils/loader';
import ToastNotification from '../../../utils/toast/toastNotification';
import moment from 'moment';
import DropdownIcon from '../../../styles/commonSVG/dropdown/dropdownIcon';
import { Formik } from 'formik';
import { OWTValidationSchema, TBAValidationSchema } from '../../../utils/validate';
import UploadIcon from '../../../styles/commonSVG/kyc/upload';
import { handleCountryList } from '../../KYC/kycController';
import CheckIcon from '../../../styles/commonSVG/register/check';
import DarkCheckIcon from '../../../styles/commonSVG/register/darkCheck';
import UncheckIcon from '../../../styles/commonSVG/register/uncheck';
import FilePickerBottomSheet from '../../../utils/fileUpload';
import { fetchTransactionFeeDebounced, fetchTransactionFeeDebouncedOWT, handleGetDebitAccountDetail, handleOWtRequest, handleOtpRequest, handleSendOWT } from './owtController';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function OWTView({ route }) {
    const { isPickingMedia } = route.params; // Extract isPickingMedia from params

    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);
    const [accData, setAccData] = useState([]);
    const toastRef = useRef(null);
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [isOtherAccDropdownVisible, setIsOtherAccDropdownVisible] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [fieldToUpdate, setFieldToUpdate] = useState(null);
    const [countryData, setCountryData] = useState([]);
    const [isSelected, setSelection] = useState(false);
    const [isSheetVisible, setSheetVisible] = useState(false);
    const [selectedFieldName, setSelectedFieldName] = useState(null);
    const [isImageModalVisible, setImageModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isBankCountryDropdownVisible, setIsBankCountryDropdownVisible] = useState(false);
    const [isCustomerCountryDropdownVisible, setIsCustomerCountryDropdownVisible] = useState(false);
    const [isIntermediarybankCountryDropdownVisible, setisIntermediarybankCountryDropdownVisible] = useState(false);

    const [transactionFee, setTransactionFee] = useState(null);
    const [convertedAmount, setConvertedAmount] = useState(null);
    const [feeError, setFeeError] = useState(null);
    const [otpField, setOtpField] = useState(false);

    const [currencyOne, setCurrencyOne] = useState(null);
    const [currencyTwo, setCurrencyTwo] = useState(null);
    const [exchangeRate, setExchangeRate] = useState(null);

    useFocusEffect(
        useCallback(() => {
            let isActive = true;

            const fetchData = async () => {
                if (!isActive) return;

                await handleGetDebitAccountDetail(setIsLoading, setAccData, toastRef);

                await handleOtpRequest(setIsLoading, toastRef, setOtpField);
            };

            fetchData();

            return () => {
                isActive = false;
            };
        }, [])
    );

    const handleBankCountryDropdownToggle = () => {
        setIsBankCountryDropdownVisible(!isBankCountryDropdownVisible);
    };

    const handleCustomerCountryDropdownToggle = () => {
        setIsCustomerCountryDropdownVisible(!isCustomerCountryDropdownVisible);
    };

    const handleIntermediarybankCountryDropdownToggle = () => {
        setisIntermediarybankCountryDropdownVisible(!isIntermediarybankCountryDropdownVisible);
    };

    const openImageModal = (imageUri) => {
        console.log("Opening Image Modal with URI:", imageUri);

        if (!imageUri) {
            return;
        }
        const formattedUri = imageUri.startsWith("http") ? { uri: imageUri } : { uri: `file://${imageUri}` };

        setSelectedImage(formattedUri);
        setImageModalVisible(true);
    };

    useFocusEffect(
        useCallback(() => {
            const fetchData = async () => {
                setIsLoading(true);
                handleCountryList(setIsLoading, setCountryData);
                console.log('Country loading...........');
            };
            fetchData();
        }, [])
    );

    const accDebitOptions = accData.length
        ? accData.map((item) => ({
            id: item.id,
            label: item.accountNumber,
            initialBalance: item.initialBalance,
            currency: item.currency,
            accType: item.corporateAccType ? item.corporateAccType : item.accountType
        }))
        : [{ id: '0', label: 'No accounts found' }];

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, [navigation]);

    const countryBankOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));

    const countryCustomerOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));

    const countryIntermediaryOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />

            <ToastNotification ref={toastRef} />

            <View style={styles.fullPadding}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}>
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>Outgoing Wire Transfer </Text>
                </View>
            </View>

            <View style={styles.spaceVerticalSmall}></View>
            <Formik
                initialValues={{
                    debitAccount: '',
                    bankSwiftCode: '',
                    bankName: '',
                    bankAddress: '',
                    bankLocation: '',
                    bankCountry: '',
                    bankCountryId: '',
                    bankARSCode: '',
                    customerName: '',
                    customerAddressOne: '',
                    customerAddressTwo: '',
                    customerCity: '',
                    customerState: '',
                    customerCountry: '',
                    customerCountryId: '',
                    accIBAN: '',
                    refMessage: '',
                    isIntermediarybank: false,
                    intermediarybankSwiftcode: '',
                    intermediarybankName: '',
                    intermediarybankAddress: '',
                    intermediarybankLocation: '',
                    intermediarybankCountry: '',
                    intermediarybankCountryId: '',
                    intermediarybankARSCode: '',
                    intermediarybankAccIBAN: '',
                    description: '',
                    support_doc: '',
                    amount: '',
                    currency: '',
                    otp: ''

                }}

                validationSchema={OWTValidationSchema}
                onSubmit={(values, { resetForm }) => {
                    console.log("Submitting with values:", values);

                    // Force conversion of isIntermediarybank to "Yes" or "No"
                    const formattedValues = {
                        ...values,
                        isIntermediarybank: values.isIntermediarybank ? "Yes" : "No", // Convert before submission
                    };

                    // If "No", remove intermediary bank fields
                    if (formattedValues.isIntermediarybank === "No") {
                        [
                            "intermediarybankSwiftcode",
                            "intermediarybankName",
                            "intermediarybankAddress",
                            "intermediarybankLocation",
                            "intermediarybankCountry",
                            "intermediarybankCountryId",
                            "intermediarybankARSCode",
                            "intermediarybankAccIBAN"
                        ].forEach(field => delete formattedValues[field]);
                    }

                    console.log("Final Payload for API:", formattedValues);

                    handleOWtRequest(formattedValues, resetForm, setIsLoading, navigation, toastRef);
                }}>
                {({ handleChange, handleBlur, handleSubmit, resetForm, values, errors, touched, setFieldValue }) => {

                    const toggleCheckbox = () => {

                        setFieldValue('isIntermediarybank', !values.isIntermediarybank);

                    };
                    return (
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            style={{ flex: 1 }}
                            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}

                        >

                            <ScrollView

                                showsVerticalScrollIndicator={false}
                                keyboardShouldPersistTaps="handled"
                                contentContainerStyle={{ paddingBottom: 50, paddingHorizontal: 20 }}
                            >
                                <View style={{ justifyContent: 'center', alignItems: 'flex-start' }}>
                                    {console.log("Formik Errors:", errors)}
                                    <Text style={TextStyle(theme).editProfileText}>Select Debit Account</Text>
                                    <TouchableOpacity
                                        style={styles.dropdown(theme)}
                                        onPress={() => {
                                            if (accData.length) {
                                                setFieldToUpdate('debitAccount');
                                                setIsDropdownVisible(true);
                                            }
                                        }}
                                    >
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                            <View style={{ flexDirection: 'column' }}>
                                                <Text style={TextStyle(theme).editProfileText}>Debit From</Text>
                                                <Text style={TextStyle(theme).dropdownText}>{values.debitAccount || 'No Account'}</Text>
                                            </View>
                                            <DropdownIcon />
                                        </View>
                                    </TouchableOpacity>
                                    {touched.debitAccount && errors.debitAccount && (
                                        <Text style={TextStyle(theme).error}>{errors.debitAccount}</Text>
                                    )}
                                </View>
                                <View style={styles.sideMenuRowStyle}>
                                    <View style={styles.spaceVerticalSmall} />
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Beneficiary Bank</Text>
                                    </View>
                                </View>

                                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                                <Text style={TextStyle(theme).editProfileText}>Swift/BIC</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('bankSwiftCode')}
                                    onBlur={handleBlur('bankSwiftCode')}
                                    value={values.bankSwiftCode}
                                    selectionColor="#1d1d1d" />
                                {touched.bankSwiftCode && errors.bankSwiftCode && (
                                    <Text style={TextStyle(theme).error}>{errors.bankSwiftCode}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Name</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('bankName')}
                                    onBlur={handleBlur('bankName')}
                                    value={values.bankName}
                                    selectionColor="#1d1d1d" />
                                {touched.bankName && errors.bankName && (
                                    <Text style={TextStyle(theme).error}>{errors.bankName}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Location</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('bankLocation')}
                                    onBlur={handleBlur('bankLocation')}
                                    value={values.bankLocation}
                                    selectionColor="#1d1d1d" />
                                {touched.bankLocation && errors.bankLocation && (
                                    <Text style={TextStyle(theme).error}>{errors.bankLocation}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Country</Text>
                                <TouchableOpacity
                                    style={styles.dropdownCountry(theme)}
                                    onPress={handleBankCountryDropdownToggle}
                                >
                                    <Text style={TextStyle(theme).dropdownText}>
                                        {values.bankCountry || "Select Country"}
                                    </Text>
                                </TouchableOpacity>
                                {touched.bankCountry && errors.bankCountry && (
                                    <Text style={TextStyle(theme).error}>{errors.bankCountry}</Text>
                                )}

                                <Modal
                                    visible={isBankCountryDropdownVisible}
                                    transparent
                                    animationType="fade"
                                >
                                    <TouchableOpacity
                                        style={styles.modalOverlay}
                                        onPress={handleBankCountryDropdownToggle}
                                    >
                                        <View style={styles.modalContent}>
                                            <FlatList
                                                data={countryBankOption}
                                                keyExtractor={(item) => item.id.toString()}
                                                renderItem={({ item }) => (
                                                    <TouchableOpacity
                                                        style={styles.modalItem}
                                                        onPress={() => {
                                                            setFieldValue("bankCountry", item.label);
                                                            setFieldValue("bankCountryId", item.id);

                                                            handleBankCountryDropdownToggle();
                                                        }}
                                                    >
                                                        <Text style={styles.modalText}>{item.label}</Text>
                                                    </TouchableOpacity>
                                                )}
                                            />

                                        </View>
                                    </TouchableOpacity>
                                </Modal>
                                <View style={styles.spaceVerticalVerySmall} />

                                <Text style={TextStyle(theme).editProfileText}>ABA/RTN/Sort code</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('bankARSCode')}
                                    onBlur={handleBlur('bankARSCode')}
                                    value={values.bankARSCode}
                                    selectionColor="#1d1d1d" />

                                {/* {touched.intermediarybankARSCode && errors.intermediarybankARSCode && (
                                    <Text style={TextStyle(theme).error}>{errors.intermediarybankARSCode}</Text>
                                )} */}

                                {/* <Text style={TextStyle(theme).editProfileText}>Acc#/IBAN</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('bankAccIBAN')}
                                    onBlur={handleBlur('bankAccIBAN')}
                                    value={values.bankAccIBAN}
                                    selectionColor="#1d1d1d" />
                                {touched.bankAccIBAN && errors.bankAccIBAN && (
                                    <Text style={TextStyle(theme).error}>{errors.bankAccIBAN}</Text>
                                )} */}

                                <Text style={TextStyle(theme).editProfileText}>Address</Text>
                                <TextInput
                                    style={[TextStyle(theme).input, { minHeight: 80, maxHeight: 150, textAlignVertical: 'top' }]}
                                    onChangeText={handleChange('bankAddress')}
                                    onBlur={handleBlur('bankAddress')}
                                    value={values.bankAddress}
                                    multiline={true}
                                    numberOfLines={5}
                                    selectionColor="#ffdd55"
                                />
                                {touched.bankAddress && errors.bankAddress && (
                                    <Text style={TextStyle(theme).error}>{errors.bankAddress}</Text>
                                )}

                                <View style={styles.sideMenuRowStyle}>
                                    <View style={styles.spaceVerticalSmall} />
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Beneficiary Customer</Text>
                                    </View>
                                </View>

                                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                                <Text style={TextStyle(theme).editProfileText}>Name</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('customerName')}
                                    onBlur={handleBlur('customerName')}
                                    value={values.customerName}
                                    selectionColor="#1d1d1d" />
                                {touched.customerName && errors.customerName && (
                                    <Text style={TextStyle(theme).error}>{errors.customerName}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Address Line 1</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('customerAddressOne')}
                                    onBlur={handleBlur('customerAddressOne')}
                                    value={values.customerAddressOne}
                                    selectionColor="#1d1d1d" />
                                {touched.customerAddressOne && errors.customerAddressOne && (
                                    <Text style={TextStyle(theme).error}>{errors.customerAddressOne}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Address Line 2</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('customerAddressTwo')}
                                    onBlur={handleBlur('customerAddressTwo')}
                                    value={values.customerAddressTwo}
                                    selectionColor="#1d1d1d"
                                />

                                <Text style={TextStyle(theme).editProfileText}>City</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('customerCity')}
                                    onBlur={handleBlur('customerCity')}
                                    value={values.customerCity}
                                    selectionColor="#1d1d1d" />
                                {touched.customerCity && errors.customerCity && (
                                    <Text style={TextStyle(theme).error}>{errors.customerCity}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>State/Province/Region</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('customerState')}
                                    onBlur={handleBlur('customerState')}
                                    value={values.customerState}
                                    selectionColor="#1d1d1d" />
                                {touched.customerState && errors.customerState && (
                                    <Text style={TextStyle(theme).error}>{errors.customerState}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Country</Text>
                                <TouchableOpacity
                                    style={styles.dropdownCountry(theme)}
                                    onPress={handleCustomerCountryDropdownToggle}
                                >
                                    <Text style={TextStyle(theme).dropdownText}>
                                        {values.customerCountry || "Select Country"}
                                    </Text>
                                </TouchableOpacity>
                                {touched.customerCountry && errors.customerCountry && (
                                    <Text style={TextStyle(theme).error}>{errors.customerCountry}</Text>
                                )}

                                <Modal
                                    visible={isCustomerCountryDropdownVisible}
                                    transparent
                                    animationType="fade"
                                >
                                    <TouchableOpacity
                                        style={styles.modalOverlay}
                                        onPress={handleCustomerCountryDropdownToggle}
                                    >
                                        <View style={styles.modalContent}>
                                            <FlatList
                                                data={countryCustomerOption}
                                                keyExtractor={(item) => item.id.toString()}
                                                renderItem={({ item }) => (
                                                    <TouchableOpacity
                                                        style={styles.modalItem}
                                                        onPress={() => {
                                                            setFieldValue("customerCountry", item.label);
                                                            setFieldValue("customerCountryId", item.id);

                                                            handleCustomerCountryDropdownToggle();
                                                        }}
                                                    >
                                                        <Text style={styles.modalText}>{item.label}</Text>
                                                    </TouchableOpacity>
                                                )}
                                            />

                                        </View>
                                    </TouchableOpacity>
                                </Modal>

                                <View style={styles.spaceVerticalVerySmall} />
                                <Text style={TextStyle(theme).editProfileText}>Acc#/IBAN</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('accIBAN')}
                                    onBlur={handleBlur('accIBAN')}
                                    value={values.accIBAN}
                                    selectionColor="#1d1d1d" />
                                {touched.accIBAN && errors.accIBAN && (
                                    <Text style={TextStyle(theme).error}>{errors.accIBAN}</Text>
                                )}

                                <View style={styles.sideMenuRowStyle}>
                                    <View style={styles.spaceVerticalSmall} />
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Additional Information</Text>
                                    </View>
                                </View>

                                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                                <Text style={TextStyle(theme).editProfileText}>Ref message</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('refMessage')}
                                    onBlur={handleBlur('refMessage')}
                                    value={values.refMessage}
                                    selectionColor="#1d1d1d" />
                                {touched.refMessage && errors.refMessage && (
                                    <Text style={TextStyle(theme).error}>{errors.refMessage}</Text>
                                )}

                                <View style={styles.check}>
                                    <TouchableOpacity
                                        onPress={() => toggleCheckbox()

                                        }
                                    >
                                        {values.isIntermediarybank ? (isLightTheme ? <CheckIcon /> : <DarkCheckIcon />) : <UncheckIcon />}
                                    </TouchableOpacity>
                                    <View style={styles.space} />

                                    <Text style={TextStyle(theme).checkBoxText}>Intermediary Bank</Text>
                                </View>
                                <View style={styles.spaceVerticalSmall} />

                                {values.isIntermediarybank && (
                                    <>
                                        <Text style={TextStyle(theme).editProfileText}>SWIFT/BIC</Text>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            onChangeText={handleChange('intermediarybankSwiftcode')}
                                            onBlur={handleBlur('intermediarybankSwiftcode')}
                                            value={values.intermediarybankSwiftcode}
                                            selectionColor="#1d1d1d" />
                                        {touched.intermediarybankSwiftcode && errors.intermediarybankSwiftcode && (
                                            <Text style={TextStyle(theme).error}>{errors.intermediarybankSwiftcode}</Text>
                                        )}

                                        <Text style={TextStyle(theme).editProfileText}>Name</Text>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            onChangeText={handleChange('intermediarybankName')}
                                            onBlur={handleBlur('intermediarybankName')}
                                            value={values.intermediarybankName}
                                            selectionColor="#1d1d1d" />
                                        {touched.intermediarybankName && errors.intermediarybankName && (
                                            <Text style={TextStyle(theme).error}>{errors.intermediarybankName}</Text>
                                        )}

                                        <Text style={TextStyle(theme).editProfileText}>Location</Text>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            onChangeText={handleChange('intermediarybankLocation')}
                                            onBlur={handleBlur('intermediarybankLocation')}
                                            value={values.intermediarybankLocation}
                                            selectionColor="#1d1d1d" />
                                        {touched.intermediarybankLocation && errors.intermediarybankLocation && (
                                            <Text style={TextStyle(theme).error}>{errors.intermediarybankLocation}</Text>
                                        )}

                                        <Text style={TextStyle(theme).editProfileText}>Country</Text>
                                        <TouchableOpacity
                                            style={styles.dropdownCountry(theme)}
                                            onPress={handleIntermediarybankCountryDropdownToggle}
                                        >
                                            <Text style={TextStyle(theme).dropdownText}>
                                                {values.intermediarybankCountry || "Select Country"}
                                            </Text>
                                        </TouchableOpacity>
                                        {touched.intermediarybankCountry && errors.intermediarybankCountry && (
                                            <Text style={TextStyle(theme).error}>{errors.intermediarybankCountry}</Text>
                                        )}

                                        <Modal
                                            visible={isIntermediarybankCountryDropdownVisible}
                                            transparent
                                            animationType="fade"
                                        >
                                            <TouchableOpacity
                                                style={styles.modalOverlay}
                                                onPress={handleIntermediarybankCountryDropdownToggle}
                                            >
                                                <View style={styles.modalContent}>
                                                    <FlatList
                                                        data={countryIntermediaryOption}
                                                        keyExtractor={(item) => item.id.toString()}
                                                        renderItem={({ item }) => (
                                                            <TouchableOpacity
                                                                style={styles.modalItem}
                                                                onPress={() => {
                                                                    setFieldValue("intermediarybankCountry", item.label);
                                                                    setFieldValue("intermediarybankCountryId", item.id);

                                                                    handleIntermediarybankCountryDropdownToggle();
                                                                }}
                                                            >
                                                                <Text style={styles.modalText}>{item.label}</Text>
                                                            </TouchableOpacity>
                                                        )}
                                                    />

                                                </View>
                                            </TouchableOpacity>
                                        </Modal>
                                        <Text style={TextStyle(theme).editProfileText}>ABA/RTN/Sort code</Text>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            onChangeText={handleChange('intermediarybankARSCode')}
                                            onBlur={handleBlur('intermediarybankARSCode')}
                                            value={values.intermediarybankARSCode}
                                            selectionColor="#1d1d1d" />
                                        {/* {touched.intermediarybankARSCode && errors.intermediarybankARSCode && (
                                            <Text style={TextStyle(theme).error}>{errors.intermediarybankARSCode}</Text>
                                        )} */}

                                        <Text style={TextStyle(theme).editProfileText}>Acc#/IBAN</Text>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            onChangeText={handleChange('intermediarybankAccIBAN')}
                                            onBlur={handleBlur('intermediarybankAccIBAN')}
                                            value={values.intermediarybankAccIBAN}
                                            selectionColor="#1d1d1d" />
                                        {touched.intermediarybankAccIBAN && errors.intermediarybankAccIBAN && (
                                            <Text style={TextStyle(theme).error}>{errors.intermediarybankAccIBAN}</Text>
                                        )}

                                        <Text style={TextStyle(theme).editProfileText}>Address</Text>
                                        <TextInput
                                            style={[TextStyle(theme).input, { minHeight: 80, maxHeight: 150, textAlignVertical: 'top' }]}
                                            onChangeText={handleChange('intermediarybankAddress')}
                                            onBlur={handleBlur('intermediarybankAddress')}
                                            value={values.intermediarybankAddress}
                                            multiline={true}
                                            numberOfLines={5}
                                            selectionColor="#ffdd55"
                                        />
                                        {touched.intermediarybankAddress && errors.intermediarybankAddress && (
                                            <Text style={TextStyle(theme).error}>{errors.intermediarybankAddress}</Text>
                                        )}
                                    </>
                                )}

                                <View style={styles.sideMenuRowStyle}>
                                    <View style={styles.spaceVerticalSmall} />
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Transfer Details</Text>
                                    </View>
                                </View>

                                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                                <Text style={TextStyle(theme).editProfileText}>Currency</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    onChangeText={handleChange('currency')}
                                    onBlur={handleBlur('currency')}
                                    value={values.currency}
                                    selectionColor="#1d1d1d" />
                                {touched.currency && errors.currency && (
                                    <Text style={TextStyle(theme).error}>{errors.currency}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Amount to transfer</Text>
                                <TextInput
                                    style={TextStyle(theme).input}
                                    keyboardType='numeric'
                                    onChangeText={(text) => {
                                        handleChange('amount')(text);
                                        if (text.trim() === '') return;

                                        setTransactionFee(null);
                                        setConvertedAmount(null);
                                        setFeeError(null);
                                        if (values.debitAccount && values.currency && text) {
                                            fetchTransactionFeeDebouncedOWT(values.debitAccount, values.currency, text, setTransactionFee, setConvertedAmount, setExchangeRate, setCurrencyOne, setCurrencyTwo, setFeeError);
                                        }
                                    }}
                                    onBlur={handleBlur('amount')}
                                    value={values.amount}
                                    selectionColor="#fd5"
                                />

                                {touched.amount && errors.amount && (
                                    <Text style={TextStyle(theme).error}>{errors.amount}</Text>
                                )}

                                {values.amount !== '' && (
                                    <View style={{ flexDirection: 'column' }}>

                                        {transactionFee !== 0 && transactionFee !== null && (

                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={[TextStyle(theme).infoText, { color: 'green' }]}>
                                                    Transaction Fee: {transactionFee}
                                                </Text>
                                                <View style={{ width: 5 }} />
                                                <Text style={[TextStyle(theme).infoText, { color: 'green' }]}>
                                                    {currencyOne || ''}
                                                </Text>
                                            </View>
                                        )}

                                        {convertedAmount !== 0 && convertedAmount !== null && (

                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={[TextStyle(theme).infoText, { color: 'green' }]}>
                                                    Converted Amount: {convertedAmount}
                                                </Text>
                                                <View style={{ width: 5 }} />
                                                <Text style={[TextStyle(theme).infoText, { color: 'green' }]}>
                                                    {currencyTwo || ''}
                                                </Text>

                                            </View>
                                        )}

                                        {exchangeRate !== 0 && exchangeRate !== null && (

                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={[TextStyle(theme).infoText, { color: 'green' }]}>
                                                    Exchange Rate: {exchangeRate ? exchangeRate : ''}
                                                </Text>
                                                <View style={{ width: 5 }} />
                                                <Text style={[TextStyle(theme).infoText, { color: 'green' }]}>
                                                    {currencyTwo || ''}
                                                </Text>

                                            </View>)}

                                        <View style={styles.spaceVerticalSmall}></View>

                                    </View>
                                )}

                                {feeError && (
                                    <Text style={[TextStyle(theme).error]}>{feeError}</Text>
                                )}

                                <Text style={TextStyle(theme).editProfileText}>Description</Text>
                                <TextInput
                                    style={[TextStyle(theme).input, { minHeight: 80, maxHeight: 150, textAlignVertical: 'top' }]}
                                    onChangeText={handleChange('description')}
                                    onBlur={handleBlur('description')}
                                    value={values.description}
                                    multiline={true}
                                    numberOfLines={5}
                                    selectionColor="#ffdd55"
                                />

                                <Text style={TextStyle(theme).editProfileText}>Upload Supporting Documentation</Text>
                                <View style={styles.spaceVerticalVerySmall} />

                                <View style={[
                                    styles.cardContainer,
                                    { backgroundColor: isLightTheme ? '#FFFFFF' : '#1D1D1D' },
                                ]}>
                                    <TouchableOpacity
                                        onPress={() => {
                                            setSelectedFieldName("support_doc");
                                            setSheetVisible(true);
                                        }}
                                    >
                                        {values.support_doc ? (
                                            <Text
                                                style={TextStyle(theme).startText}
                                                onPress={() => {
                                                    if (values.support_doc?.uri) {
                                                        console.log("Opening Image Modal with URI:", values.support_doc.uri);
                                                        openImageModal(values.support_doc.uri);
                                                    } else {
                                                        console.log("❌ Error: Invalid file object", values.support_doc);
                                                    }
                                                }}
                                            >
                                                View Document
                                            </Text>
                                        ) : (
                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                <UploadIcon />
                                                <View style={styles.space}></View>
                                                <Text style={TextStyle(theme).startText}>Upload here</Text>
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                    <FilePickerBottomSheet
                                        isPickingMedia={isPickingMedia}
                                        isVisible={isSheetVisible}
                                        onClose={() => setSheetVisible(false)}
                                        onFileSelect={(fileUri) => {
                                            if (!fileUri) return;

                                            const fileExtension = fileUri.split(".").pop().toLowerCase();
                                            const fileType =
                                                fileExtension === "pdf" ? "application/pdf" : `image/${fileExtension}`;

                                            const fileObject = {
                                                uri: fileUri,
                                                type: fileType,
                                                name: `document_${Date.now()}.${fileExtension}`,
                                            };

                                            setFieldValue(selectedFieldName, fileObject);
                                            setSheetVisible(false);
                                        }}
                                        setFieldValue={setFieldValue}
                                        fieldName={selectedFieldName}
                                    />
                                </View>
                                <View style={styles.spaceVerticalSmall} />
                                <Text style={TextStyle(theme).startText}>(Allowed file extensions: pdf, jpeg, png, csv, doc. Maximum filesize: 5 MB)</Text>
                                <View style={styles.spaceVerticalSmall} />

                                {otpField ?
                                    <>
                                        <SubmitButton
                                            onPress={

                                                () => {
                                                    console.log('Submit button pressed!');
                                                    handleSendOWT(setIsLoading, toastRef)
                                                    console.log('pressing!!!');
                                                }

                                            } title="Send OTP" />
                                        <View style={styles.spaceVerticalSmall}></View>
                                        <Text style={TextStyle(theme).editProfileText}>Verification Code</Text>

                                        <TextInput
                                            style={[TextStyle(theme).input]}
                                            onChangeText={(text) => {
                                                const cleaned = text.replace(/[^0-9]/g, '').slice(0, 6);
                                                handleChange('otp')(cleaned);
                                            }}
                                            placeholder='Enter the Code'
                                            keyboardType='numeric'
                                            onBlur={handleBlur('otp')}
                                            value={values.otp}
                                            selectionColor="#ffdd55"
                                        />
                                    </> : null
                                }

                                <View style={styles.rowButton}>
                                    <CancelButton
                                        onPress={() => {
                                            resetForm();
                                        }}
                                        title="Cancel" />
                                    <View style={styles.space} />
                                    <View style={styles.space} />

                                    <SubmitButton
                                        onPress={

                                            () => {
                                                console.log('Submit button pressed!'); // ✅ Check if button press is detected
                                                handleSubmit();
                                                console.log('pressing!!!');
                                            }

                                        } title="Submit" />

                                </View>

                                <View style={styles.spaceVerticalLarge} />
                                <View style={styles.spaceVerticalLarge} />

                                <Modal visible={isDropdownVisible} transparent animationType="fade">
                                    <TouchableOpacity style={styles.modalOverlay} onPress={() => setIsDropdownVisible(false)}>
                                        <View style={styles.modalContent}>
                                            <FlatList
                                                data={accDebitOptions}
                                                keyExtractor={(item) => item.id.toString()}
                                                renderItem={({ item }) => (
                                                    <TouchableOpacity
                                                        style={styles.modalItem}
                                                        onPress={() => {
                                                            if (item.id !== '0') setFieldValue(fieldToUpdate, item.label);
                                                            setIsDropdownVisible(false);
                                                        }}
                                                    >
                                                        <View style={{ flexDirection: 'column' }}>
                                                            <Text style={styles.modalText}>{item.label}</Text>
                                                            <View style={{ flexDirection: 'row' }}>
                                                                <Text style={styles.modalTextSmall}>{item.initialBalance}</Text>
                                                                <Text style={styles.modalTextSmall}>{item.currency}</Text>
                                                            </View>
                                                            <Text style={styles.modalTextSmall}>{item.accType}</Text>
                                                        </View>
                                                    </TouchableOpacity>
                                                )}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                </Modal>

                            </ScrollView>
                        </KeyboardAvoidingView>

                    );
                }}
            </Formik>

            {isImageModalVisible && selectedImage && (
                <Modal visible={isImageModalVisible} transparent animationType="fade">
                    <View style={styles.modalOverlay}>
                        <TouchableOpacity onPress={() => setImageModalVisible(false)} style={styles.closeButton}>
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>
                        {selectedImage.uri ? (
                            <Image
                                source={selectedImage}
                                style={styles.fullSizeImage}
                                resizeMode="contain"
                            //   onError={(error) => console.log("Image Load Error:", error)}
                            />
                        ) : (
                            <Text style={styles.errorText}>Error loading image</Text>
                        )}
                    </View>
                </Modal>
            )}

            {
                !isLoading && (
                    <View></View>
                )
            }
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 50,
        position: 'relative',
    },
    backIcon: {
        position: 'absolute',
        left: 0,
        zIndex: 100,
    },
    uploadText: { color: "blue", fontSize: 16, textAlign: "center", marginTop: 20 },
    sheetContent: { padding: 20, alignItems: "center" },
    option: { fontSize: 18, marginVertical: 10 },
    selectedFile: { textAlign: "center", marginTop: 10, color: "green" },
    changeRoute: {
        flexDirection: 'row',
        paddingBottom: 10,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    form: {
        paddingTop: 5,
        paddingBottom: 10,
    },

    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    fullPadding: {
        padding: 15
    },

    endRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        alignContent: 'flex-end'
    },
    startRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        alignContent: 'flex-start'
    },
    absoluteBg: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-end',
        alignContent: 'flex-end',
    },
    elipseStyle: {
        position: 'absolute', height: 250, width: 500,
    },

    label: {
        margin: 8,
        color: '#000'
    },
    check: {
        flexDirection: "row",
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    statusBg: {
        backgroundColor: '#40BF6A1A',
        borderColor: '#00C48D',
        borderRadius: 5,
        paddingLeft: 10,
        paddingEnd: 10,
        paddingTop: 2,
        paddingBottom: 2,
        borderWidth: 1,

    },

    actionBg: {
        backgroundColor: '#FFDD55',
        borderColor: '#FFDD55',
        borderRadius: 5,
        paddingLeft: 10,
        paddingEnd: 10,
        paddingTop: 2,
        paddingBottom: 2,
        borderWidth: 1
    },

    horizontalCardcontainer: {
        width: screenWidth * 0.92,
        padding: 15,
        borderRadius: 15,
    },
    hrLight: {
        width: '100%',
        height: 0.8,
        backgroundColor: '#CDCDCD',
        marginVertical: 10,
        alignItems: 'center',
    },
    hrDark: {
        width: '100%',
        height: 0.8,
        backgroundColor: '#444444',
        marginVertical: 10,
        alignItems: 'center',
    },
    subTitleBg: {
        width: screenWidth * 0.45,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 2,
        elevation: 8

    },

    columnStyle: {
        flexDirection: 'column',

    },
    sideMenuRowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
    },

    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: 90
    },
    rowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    rowStyleHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'

    },
    normalText: {
        color: '#000',
        fontWeight: '300',
        fontSize: 12,
        fontFamily: 'DMSans-Regular'
    },
    redirectRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginLeft: 10,
        marginRight: 10,

    },
    redirectBg: {
        width: 80,
        height: 80,
        backgroundColor: '#F5F5F5',
        borderRadius: 20,
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
    },
    boldText: {
        color: '#000',
        fontWeight: '900',
        fontFamily: 'DMSans-Regular'
    },
    semiBoldText: {
        color: '#000',
        fontWeight: '700',
        fontFamily: 'DMSans-Light'
    },
    subTitle: {
        color: '#000',
        fontWeight: '700',
        fontFamily: 'DMSans-Regular',
        fontSize: 17
    },
    balanceText: {
        color: '#000',
        fontWeight: '300',
        fontFamily: 'DMSans-Regular',
        fontSize: 18,
        paddingTop: 10
    },
    amountText: {
        color: '#000',
        fontWeight: '600',
        fontFamily: 'DMSans-Regular',
        fontSize: 25
    },
    iconStyle: {
        width: 50,
        height: 50,
        backgroundColor: '#FFDD55',
        borderRadius: 50
    },
    redirectImg: {
        width: 22,
        height: 22,

    },
    selectedContainer: {
        paddingBottom: 5,
        paddingTop: 5,
        backgroundColor: '#dfdfdf',
        borderRadius: 15,
    },
    row: {
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between', // Space between items
        alignItems: 'center', // Align items vertically in the center
    },
    row: {
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between', // Space between items
        alignItems: 'center', // Align items vertically in the center
    },
    column: {
        flexDirection: 'column', // Align items horizontally
        justifyContent: 'space-between', // Space between items
    },
    selectedIconStyle: {
        width: 25,
        height: 25
    },
    menuIconStyle: {
        width: 40,
        height: 40,
        alignContent: 'flex-end',
        alignItems: 'flex-end',
        alignSelf: 'flex-end'
    },
    space: {
        width: 10
    },
    spaceDouble: {
        width: 40
    },
    spaceVertical: {
        height: 25
    },
    spaceVerticalSmall: {
        height: 12
    },
    spaceVerticalLarge: {
        height: 52
    },
    spaceVerticalVerySmall: {
        height: 5
    },
    cardContainer: {
        width: screenWidth * 0.90,
        height: 55,
        padding: 5,
        borderRadius: 10,
        borderColor: '#848484',
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    spaceBwText: {
        height: 5
    },
    selectedText: {
        color: '#000',
        fontWeight: '900',
        fontFamily: 'DMSans-Regular',
        fontSize: 10
    },
    profileImgBg: {
        height: 50,
        width: 50,
        borderRadius: 50
    },
    backgroundImage: {

        width: screenWidth,
        justifyContent: 'center',
        paddingStart: 30,
        paddingBottom: 15,

    },
    walletStyle: {
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between', // Space between items
        // alignItems: 'center', // Align items vertically in the center
    },
    towerStyle: {
        borderRadius: 15,
        height: 130,
        width: 50,
        marginTop: '12%',
        alignItems: 'center',
        alignContent: 'center',
        backgroundColor: '#FFDD55',
        justifyContent: 'center',
    },
    inputContainer: {
        justifyContent: 'center',
        // backgroundColor: '#F5F5F5',
        // borderColor: '#CDCDCD',
        borderRadius: 10,
        width: '50%',
    },
    input: {
        height: 50,
        padding: 10
    },
    icon: {
        position: 'absolute',
        right: 10,
    },
    assetInfoContainer: {
        padding: 10,
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between', // Space between items
        alignItems: 'center', // Align items vertically in the center
        borderRadius: 10
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 10,
        width: '80%',
        padding: 10,
    },
    dropdown: (theme) => ({
        minHeight: 80, maxHeight: 150,
        width: screenWidth * 0.90,

        borderColor: theme.contentBox,
        backgroundColor: theme.inputBox,
        borderWidth: 1,
        borderRadius: 5,
        justifyContent: 'center',
        paddingHorizontal: 10,
        marginBottom: 10,
        fontFamily: 'DMSans-Regular',

    }),
    modalItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    modalText: {
        fontSize: 15, color: '#000', fontFamily: 'DMSans-Regular',
    },
    modalTextSmall: {
        fontSize: 14, color: '#000', fontFamily: 'DMSans-Regular',
    },

    dropdownCountry: (theme) => ({
        minHeight: 55, maxHeight: 150,
        width: screenWidth * 0.90,
        borderColor: theme.contentBox,
        backgroundColor: theme.inputBox,
        borderWidth: 1,
        borderRadius: 5,
        justifyContent: 'center',
        paddingHorizontal: 10,
        marginBottom: 10,
        fontFamily: 'DMSans-Regular',

    }),

    previewImage: {
        width: 80,   // Set a reasonable width inside the container
        height: 80,  // Set a reasonable height inside the container
        borderRadius: 10,
    },
    fullSizeImage: {
        width: "90%",
        height: "80%",
        borderRadius: 10,
    },
    closeButton: {
        position: "absolute",
        top: 40,
        right: 20,
        backgroundColor: "#fff",
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10,
    },
    closeText: {
        fontSize: 20,
        color: "#000",
        fontWeight: "bold",
    },

});