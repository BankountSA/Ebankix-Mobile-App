import { View, Text, StatusBar, SafeAreaView, Modal, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';


import BeneficialSelectIcon from '../../../styles/commonSVG/editProfile/active/select/beneficialSelect';
import MailingSelectIcon from '../../../styles/commonSVG/editProfile/active/select/mailingSelect';
import MailingUnselectIcon from '../../../styles/commonSVG/editProfile/active/unselect/mailingUnselect';
import PhysicalUnselectIcon from '../../../styles/commonSVG/editProfile/active/unselect/physicalUnselect';
import ProfileUnselectIcon from '../../../styles/commonSVG/editProfile/active/unselect/profileUnselect';
import BeneficialIconLight from '../../../styles/commonSVG/editProfile/inactiveLight/beneficialLight';
import BeneficialIconDark from '../../../styles/commonSVG/editProfile/inactiveDark/beneficialDark';
import MailingIconLight from '../../../styles/commonSVG/editProfile/inactiveLight/mailingLight';
import MailingIconDark from '../../../styles/commonSVG/editProfile/inactiveDark/mailingDark';
import PhysicalIconLight from '../../../styles/commonSVG/editProfile/inactiveLight/physicalLight';
import PhysicalIconDark from '../../../styles/commonSVG/editProfile/inactiveDark/physicalDark';
import ProfileIconLight from '../../../styles/commonSVG/editProfile/inactiveLight/profileLight';
import ProfileIconDark from '../../../styles/commonSVG/editProfile/inactiveDark/profileDark';
import PhysicalSelectIcon from '../../../styles/commonSVG/editProfile/active/select/physicalSelect';
import ProfileSelectIcon from '../../../styles/commonSVG/editProfile/active/select/profileSelect';
import BeneficialUnselectIcon from '../../../styles/commonSVG/editProfile/active/unselect/beneficialUnselect';
import { Formik } from 'formik';
import { profileValidationSchemaStepFour, profileValidationSchemaStepOne, profileValidationSchemaStepThree, profileValidationSchemaStepTwo, registerValidationSchema } from '../../../utils/validate';
import { BouncingButton, CancelButton, SubmitButton } from '../../../styles/button';
import { handleUserDetails } from '../summary/summaryController';
import SimpleDatePicker from '../../../utils/simpleDatePicker';
import moment from 'moment';
import { handleCountryList } from '../../KYC/kycController';
import { handleProfileImageUpload, handleProfileUpdate } from './editProfileController';
import { getUserData } from '../../../utils/storage';
import FilePickerBottomSheet from '../../../utils/fileUpload';
import ToastNotification from '../../../utils/toast/toastNotification';
import RemoteProfileImage from '../../../styles/remoteProfileImage';


const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const totalSteps = 4;


export default function EditProfile() {

    const isPickingMedia = useRef(false);  // ✅ Define it inside Profile

    const [formValues, setFormValues] = useState({});
    const [data, setData] = useState([]);
    const [userData, setUserData] = useState({ username: '', email: '' });
    const [selectedFieldName, setSelectedFieldName] = useState("profile_image");
    const [isSheetVisible, setSheetVisible] = useState(false);

    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState(1);
    const [isDocTypeDropdownVisible, setIsDocTypeDropdownVisible] = useState(false);
    const [isOwnerDocTypeDropdownVisible, setIsOwnerDocTypeDropdownVisible] = useState(false);
    const [isCountryResidenceDropdownVisible, setIsCountryResidenceDropdownVisible] = useState(false);
    const [isCountryCitizenDropdownVisible, setIsCountryCitizenDropdownVisible] = useState(false);
    const [isCountryOwnerDropdownVisible, setIsCountryOwnerDropdownVisible] = useState(false);
    const [isCountryMailingDropdownVisible, setIsCountryMailingDropdownVisible] = useState(false);
    const [countryData, setCountryData] = useState([]);
    const toastRef = useRef(null);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getUserData();
            if (data) {
                setUserData(data); // Update state with retrieved data
            }
        };

        fetchData();
    }, []);


    const docOption = [
        { label: 'Driving License', value: 'driving_license' },
        { label: 'Passport', value: 'passport' },
        { label: 'Government ID', value: 'government_id' },

    ];

    const countryResidenceOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));

    const countryOwnerOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));


    const countryCitizenshipOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));

    const countryMailingOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));


    const handleCountryResidenceDropdownToggle = () => {
        setIsCountryResidenceDropdownVisible(!isCountryResidenceDropdownVisible);
    };

    const handleCountryCitizenDropdownToggle = () => {
        setIsCountryCitizenDropdownVisible(!isCountryCitizenDropdownVisible);
    };

    const handleCountryOwnerDropdownToggle = () => {
        setIsCountryOwnerDropdownVisible(!isCountryOwnerDropdownVisible);
    };


    const handleCountryMailingDropdownToggle = () => {
        setIsCountryMailingDropdownVisible(!isCountryMailingDropdownVisible);
    };


    useFocusEffect(
        useCallback(() => {
            const fetchData = async () => {
                setIsLoading(true);
                await handleCountryList(setIsLoading, setCountryData);
                await handleUserDetails(setIsLoading, setData, toastRef);
            };

            fetchData();
        }, [])
    );





    useEffect(() => {
        console.log("Updated Data:", data);
    }, [data]);


    const handleDoBSelection = (date, setFieldValue, values) => {
        if (date) {
            const formattedDate = moment(date).format('YYYY-MM-DD');

            setFieldValue('dob', formattedDate);

            setFormValues((prev) => ({
                ...prev,
                ...values,
                dob: formattedDate,
            }));

            console.log("Updated FormValues (DoB):", formValues);
        }
    };


    useEffect(() => {
        console.log("Updated formValues:", formValues);
    }, [formValues]);


    const handleOwnerDoBSelection = (date, setFieldValue, values) => {
        if (date) {
            const formattedDate = moment(date).format('YYYY-MM-DD');

            setFieldValue('ownerDob', formattedDate);

            setFormValues((prev) => ({
                ...prev,
                ...values,
                ownerDob: formattedDate,
            }));

            console.log("Updated FormValues (Owner DoB):", formValues);
        }
    };


    const handleDocTypeDropdownToggle = () => {
        setIsDocTypeDropdownVisible(!isDocTypeDropdownVisible);
    };

    const handleOwnerDocTypeDropdownToggle = () => {
        setIsOwnerDocTypeDropdownVisible(!isOwnerDocTypeDropdownVisible);
    };
    const stepIconsLight = [
        ProfileIconLight,
        BeneficialIconLight,
        PhysicalIconLight,
        MailingIconLight,
    ];

    const stepIconsDark = [
        ProfileIconDark,
        BeneficialIconDark,
        PhysicalIconDark,
        MailingIconDark,
    ];


    const stepActive = [
        ProfileSelectIcon,
        BeneficialSelectIcon,
        PhysicalSelectIcon,
        MailingSelectIcon,
    ];

    const stepCompleted = [
        ProfileUnselectIcon,
        BeneficialUnselectIcon,
        PhysicalUnselectIcon,
        MailingUnselectIcon,
    ];

    const textCompleted = [
        'Profile Details',
        'Beneficial Owner',
        'Physical Address',
        'Mailing Address',
    ];

    const textInactive = [
        'Profile Details',
        'Beneficial Owner',
        'Physical Address',
        'Mailing Address',
    ];



    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };



    const handleNext = (values, isFinalStep = false) => {
        console.log("Entering handleNext...");
        console.log("Current Step:", step);
        console.log("Final Step Reached?", isFinalStep);
        console.log("Values being saved:", values);

        setFormValues((prev) => {
            const updatedValues = { ...prev, ...values };
            console.log("Updated Form Values (Before API Call):", updatedValues);

            if (isFinalStep) {
                console.log("Final step reached, submitting...");
                handleProfileUpdate(updatedValues, toastRef, setIsLoading, navigation);
            }

            return updatedValues;
        });

        if (!isFinalStep) {
            setStep((prevStep) => prevStep + 1);
        }
    };





    const renderContent = () => {
        switch (step) {
            case 1:
                return (
                    <View style={[styles.column, { paddingHorizontal: 5 }]}>


                        <View style={styles.form}>
                            <Formik
                                initialValues={{
                                    profileType: formValues.profileType || data.profileType || '',
                                    companyName: formValues.companyName ?? data.companyName ?? '',
                                    name: formValues.name || data.name || '',
                                    firstname: formValues.firstname ?? data.firstName ?? '',
                                    lastname: formValues.lastname ?? data.lastName ?? '',
                                    email: formValues.email || data.email || '',
                                    status: formValues.status || (data.blocked ? 'Inactive' : 'Active'),
                                    dob: formValues.dob ?? data.dateOfBirth ?? '',
                                    phoneNum: formValues.phoneNum ?? data.phoneNo ?? '',
                                    idType: formValues.idType ?? data.idType ?? '',
                                    idNum: formValues.idNum ?? data.idNumber ?? '',
                                    countryResidence: formValues.countryResidence ?? '',
                                    countryResidenceType: formValues.countryResidenceType ?? data.countryResidence ?? '',
                                    countryCitizenship: formValues.countryCitizenship ?? '',
                                    countryCitizenshipType: formValues.countryCitizenshipType ?? data.countryCitizenship ?? '',
                                    homePhone: formValues.homePhone ?? data.homePhone ?? '',
                                    officePhone: formValues.officePhone ?? data.officePhone ?? '',
                                    fax: formValues.fax ?? data.fax ?? ''

                                }}
                                validationSchema={profileValidationSchemaStepOne}
                                enableReinitialize={true}
                                onSubmit={(values) => handleNext(values)} // ✅ Pass 'values' to handleNext

                            >
                                {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {
                                    return (
                                        <View style={styles.form}>
                                            <Text style={TextStyle(theme).editProfileText}>Profile Type</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('profileType')}
                                                onBlur={handleBlur('profileType')}
                                                value={values.profileType}
                                                editable={false}
                                            />

                                            {
                                                data.profileType === 'Corporate' && (
                                                    <>
                                                        <Text style={TextStyle(theme).editProfileText}>Company Name</Text>
                                                        <TextInput
                                                            style={TextStyle(theme).input}
                                                            onChangeText={handleChange('companyName')}
                                                            onBlur={handleBlur('companyName')}
                                                            value={values.companyName}
                                                            selectionColor="#ffdd55"
                                                        />
                                                    </>
                                                )
                                            }

                                            <Text style={TextStyle(theme).editProfileText}>Username</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('name')}
                                                onBlur={handleBlur('name')}
                                                value={values.name}
                                                editable={false}
                                            />


                                            <Text style={TextStyle(theme).editProfileText}>First Name</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('firstname')}
                                                onBlur={handleBlur('firstname')}
                                                value={values.firstname}
                                                selectionColor="#ffdd55" />

                                            {touched.firstname && errors.firstname && (
                                                <Text style={TextStyle(theme).error}>{errors.firstname}</Text>
                                            )}

                                            <Text style={TextStyle(theme).editProfileText}>Last Name</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('lastname')}
                                                onBlur={handleBlur('lastname')}
                                                value={values.lastname}
                                                selectionColor="#ffdd55" />
                                            {touched.lastname && errors.lastname && (
                                                <Text style={TextStyle(theme).error}>{errors.lastname}</Text>
                                            )}



                                            <Text style={TextStyle(theme).editProfileText}>E-mail Address</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('email')}
                                                onBlur={handleBlur('email')}
                                                value={values.email}
                                                editable={false}


                                            />
                                            {touched.email && errors.email && (
                                                <Text style={TextStyle(theme).error}>{errors.email}</Text>
                                            )}


                                            <Text style={TextStyle(theme).editProfileText}>Confirm E-mail Address</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('email')}
                                                onBlur={handleBlur('email')}
                                                value={values.email}
                                                editable={false}
                                            />



                                            <Text style={TextStyle(theme).editProfileText}>Status</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('status')}
                                                onBlur={handleBlur('status')}
                                                value={values.status}
                                                editable={false}
                                            />


                                            <Text style={TextStyle(theme).editProfileText}>Date of Birth</Text>
                                            <View style={{ flex: 1, justifyContent: "center", }}>
                                                <SimpleDatePicker
                                                    label="Choose your birth date"
                                                    selectedDate={values.dob}
                                                    fieldName="dob"
                                                    setFieldValue={setFieldValue}
                                                    onSelectDate={(date) => handleDoBSelection(date, setFieldValue, values)}
                                                />
                                            </View>
                                            {touched.dob && errors.dob && (
                                                <Text style={TextStyle(theme).error}>{errors.dob}</Text>
                                            )}



                                            <Text style={TextStyle(theme).editProfileText}>Phone Number</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onBlur={handleBlur('phoneNum')}
                                                value={values.phoneNum}
                                                onChangeText={(text) => {
                                                    const formattedText = text.replace(/[^0-9]/g, '');
                                                    setFieldValue('phoneNum', formattedText);
                                                }}
                                                keyboardType="numeric"
                                                maxLength={15}
                                                selectionColor="#ffdd55"
                                            />
                                            {touched.phoneNum && errors.phoneNum && (
                                                <Text style={TextStyle(theme).error}>{errors.phoneNum}</Text>
                                            )}

                                            <Text style={TextStyle(theme).editProfileText}>ID type</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleDocTypeDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.idType
                                                        ? docOption.find((opt) => opt.value === values.idType)?.label
                                                        : 'Select Document Type'}
                                                </Text>
                                            </TouchableOpacity>
                                            {touched.idType && errors.idType && (
                                                <Text style={TextStyle(theme).error}>{errors.idType}</Text>
                                            )}

                                            <Modal
                                                visible={isDocTypeDropdownVisible}
                                                transparent
                                                animationType="fade"
                                            >
                                                <TouchableOpacity
                                                    style={styles.modalOverlay}
                                                    onPress={handleDocTypeDropdownToggle}
                                                >
                                                    <View style={styles.modalContent}>
                                                        <FlatList
                                                            data={docOption}
                                                            keyExtractor={(item) => item.value}
                                                            renderItem={({ item }) => (
                                                                <TouchableOpacity
                                                                    style={styles.modalItem}
                                                                    onPress={() => {
                                                                        setFieldValue('idType', item.value); handleDocTypeDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />
                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>

                                            <Text style={TextStyle(theme).editProfileText}>ID Number</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('idNum')}
                                                onBlur={handleBlur('idNum')}
                                                value={values.idNum}
                                                selectionColor="#ffdd55" />
                                            {touched.idNum && errors.idNum && (
                                                <Text style={TextStyle(theme).error}>{errors.idNum}</Text>
                                            )}



                                            <Text style={TextStyle(theme).editProfileText}>Country of Residence</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleCountryResidenceDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.countryResidence || "Select Country"}
                                                </Text>
                                            </TouchableOpacity>
                                            {touched.countryResidence && errors.countryResidence && (
                                                <Text style={TextStyle(theme).error}>{errors.countryResidence}</Text>
                                            )}


                                            <Modal
                                                visible={isCountryResidenceDropdownVisible}
                                                transparent
                                                animationType="fade"
                                            >
                                                <TouchableOpacity
                                                    style={styles.modalOverlay}
                                                    onPress={handleCountryResidenceDropdownToggle}
                                                >
                                                    <View style={styles.modalContent}>
                                                        <FlatList
                                                            data={countryResidenceOption}
                                                            keyExtractor={(item) => item.id.toString()}
                                                            renderItem={({ item }) => (
                                                                <TouchableOpacity
                                                                    style={styles.modalItem}
                                                                    onPress={() => {
                                                                        setFieldValue("countryResidenceType", item.id);
                                                                        setFieldValue("countryResidence", item.label);

                                                                        handleCountryResidenceDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />


                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>

                                            <Text style={TextStyle(theme).editProfileText}>Country of Citizenship</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleCountryCitizenDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.countryCitizenship || "Select Country"}
                                                </Text>
                                            </TouchableOpacity>
                                            {touched.countryCitizenship && errors.countryCitizenship && (
                                                <Text style={TextStyle(theme).error}>{errors.countryCitizenship}</Text>
                                            )}


                                            <Modal
                                                visible={isCountryCitizenDropdownVisible}
                                                transparent
                                                animationType="fade"
                                            >
                                                <TouchableOpacity
                                                    style={styles.modalOverlay}
                                                    onPress={handleCountryCitizenDropdownToggle}
                                                >
                                                    <View style={styles.modalContent}>
                                                        <FlatList
                                                            data={countryCitizenshipOption}
                                                            keyExtractor={(item) => item.id.toString()}
                                                            renderItem={({ item }) => (
                                                                <TouchableOpacity
                                                                    style={styles.modalItem}
                                                                    onPress={() => {
                                                                        setFieldValue("countryCitizenType", item.id);
                                                                        setFieldValue("countryCitizenship", item.label);

                                                                        handleCountryCitizenDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />


                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>

                                            <Text style={TextStyle(theme).editProfileText}>Home Phone</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onBlur={handleBlur('homePhone')}
                                                value={values.homePhone}
                                                onChangeText={(text) => {
                                                    const formattedText = text.replace(/[^0-9]/g, '');
                                                    setFieldValue('homePhone', formattedText);
                                                }}
                                                keyboardType="numeric"
                                                maxLength={15}
                                                selectionColor="#ffdd55"
                                            />
                                            {touched.phoneNum && errors.phoneNum && (
                                                <Text style={TextStyle(theme).error}>{errors.phoneNum}</Text>
                                            )}

                                            <Text style={TextStyle(theme).editProfileText}>Office Phone</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onBlur={handleBlur('officePhone')}
                                                onChangeText={(text) => {
                                                    const formattedText = text.replace(/[^0-9]/g, '');
                                                    setFieldValue('officePhone', formattedText);
                                                }}
                                                keyboardType="numeric"
                                                maxLength={15}
                                                selectionColor="#ffdd55"
                                            />
                                            {touched.phoneNum && errors.phoneNum && (
                                                <Text style={TextStyle(theme).error}>{errors.phoneNum}</Text>
                                            )}


                                            <Text style={TextStyle(theme).editProfileText}>Fax</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('fax')}
                                                onBlur={handleBlur('fax')}
                                                value={values.fax}
                                                selectionColor="#ffdd55" />

                                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                <SubmitButton
                                                    onPress={handleSubmit}
                                                    title="Continue" />
                                            </View>

                                        </View>
                                    );
                                }}
                            </Formik>
                        </View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>

                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                    </View>
                );
            case 2:
                return (
                    <View>
                        <View style={styles.sideMenuRowStyle}>
                            <View style={styles.spaceVerticalSmall} />

                            <View>
                                <Text style={TextStyle(theme).SideHeadingText}>Beneficial Owner</Text>
                            </View>
                        </View><View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                        <View style={styles.form}>
                            <Formik
                                initialValues={{
                                    ownerFullname: formValues.ownerFullname ?? data.ownerFullname ?? '',
                                    ownerDob: formValues.ownerDob ?? data.ownerDob ?? '',
                                    ownerIdtype: formValues.ownerIdtype ?? data.ownerIdType ?? '',
                                    ownerIdNum: formValues.ownerIdNum ?? data.ownerIdNumber ?? '',
                                    ownerRelationship: formValues.ownerRelationship ?? data.ownerRelationship ?? '',
                                    ownerPhoneNum: formValues.ownerPhoneNum ?? data.ownerPhoneNo ?? '',
                                    ownerAddress: formValues.ownerAddress ?? data.ownerAddress ?? '',
                                }}
                                validationSchema={profileValidationSchemaStepTwo}
                                enableReinitialize={true}
                                onSubmit={(values) => handleNext(values)}
                            >
                                {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {
                                    return (
                                        <View style={styles.form}>
                                            <Text style={TextStyle(theme).editProfileText}>Full Name</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('ownerFullname')}
                                                onBlur={handleBlur('ownerFullname')}
                                                value={values.ownerFullname}
                                                selectionColor="#ffdd55" />

                                            {touched.ownerFullname && errors.ownerFullname && (
                                                <Text style={TextStyle(theme).error}>{errors.ownerFullname}</Text>
                                            )}


                                            <Text style={TextStyle(theme).editProfileText}>Date of Birth</Text>
                                            <View style={{ flex: 1, justifyContent: "center", }}>
                                                <SimpleDatePicker
                                                    label="Choose your birth date"
                                                    selectedDate={values.ownerDob}
                                                    fieldName="ownerDob"
                                                    setFieldValue={setFieldValue}
                                                    onSelectDate={(date) => handleOwnerDoBSelection(date, setFieldValue, values)}
                                                />
                                            </View>
                                            {touched.ownerDob && errors.ownerDob && (
                                                <Text style={TextStyle(theme).error}>{errors.ownerDob}</Text>
                                            )}


                                            <Text style={TextStyle(theme).editProfileText}>ID Type</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleOwnerDocTypeDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.ownerIdtype
                                                        ? docOption.find((opt) => opt.value === values.ownerIdtype)?.label
                                                        : 'Select Document Type'}
                                                </Text>
                                            </TouchableOpacity>
                                            {touched.ownerIdtype && errors.ownerIdtype && (
                                                <Text style={TextStyle(theme).error}>{errors.ownerIdtype}</Text>
                                            )}

                                            <Modal
                                                visible={isOwnerDocTypeDropdownVisible}
                                                transparent
                                                animationType="fade"
                                            >
                                                <TouchableOpacity
                                                    style={styles.modalOverlay}
                                                    onPress={handleOwnerDocTypeDropdownToggle}
                                                >
                                                    <View style={styles.modalContent}>
                                                        <FlatList
                                                            data={docOption}
                                                            keyExtractor={(item) => item.value}
                                                            renderItem={({ item }) => (
                                                                <TouchableOpacity
                                                                    style={styles.modalItem}
                                                                    onPress={() => {
                                                                        setFieldValue('ownerIdtype', item.value); handleOwnerDocTypeDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />
                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>

                                            <Text style={TextStyle(theme).editProfileText}>ID Number</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('ownerIdNum')}
                                                onBlur={handleBlur('ownerIdNum')}
                                                value={values.ownerIdNum}
                                                selectionColor="#ffdd55" />
                                            {touched.ownerIdNum && errors.ownerIdNum && (
                                                <Text style={TextStyle(theme).error}>{errors.ownerIdNum}</Text>
                                            )}

                                            <Text style={TextStyle(theme).editProfileText}>Relationship</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('ownerRelationship')}
                                                onBlur={handleBlur('ownerRelationship')}
                                                value={values.ownerRelationship}
                                                selectionColor="#ffdd55" />
                                            {touched.ownerRelationship && errors.ownerRelationship && (
                                                <Text style={TextStyle(theme).error}>{errors.ownerRelationship}</Text>
                                            )}



                                            <Text style={TextStyle(theme).editProfileText}>Phone Number</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onBlur={handleBlur('ownerPhoneNum')}
                                                value={values.ownerPhoneNum}
                                                onChangeText={(text) => {
                                                    const formattedText = text.replace(/[^0-9]/g, '');
                                                    setFieldValue('ownerPhoneNum', formattedText);
                                                }}
                                                keyboardType="numeric"
                                                maxLength={15}
                                                selectionColor="#ffdd55"
                                            />
                                            {touched.ownerPhoneNum && errors.ownerPhoneNum && (
                                                <Text style={TextStyle(theme).error}>{errors.ownerPhoneNum}</Text>
                                            )}



                                            <Text style={TextStyle(theme).editProfileText}>Address</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('ownerAddress')}
                                                onBlur={handleBlur('ownerAddress')}
                                                value={values.ownerAddress}
                                                selectionColor="#ffdd55" />
                                            {touched.ownerAddress && errors.ownerAddress && (
                                                <Text style={TextStyle(theme).error}>{errors.ownerAddress}</Text>
                                            )}

                                            <View style={styles.rowButton}>

                                                <CancelButton
                                                    onPress={handleBack}
                                                    title="Back" />
                                                <View style={styles.space} />
                                                <View style={styles.space} />


                                                <SubmitButton
                                                    onPress={handleSubmit}
                                                    title="Continue" />

                                            </View>

                                        </View>
                                    );
                                }}
                            </Formik>
                        </View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                    </View>
                );
            case 3:
                return (
                    <View>
                        <View style={styles.sideMenuRowStyle}>
                            <View style={styles.spaceVerticalSmall} />

                            <View>
                                <Text style={TextStyle(theme).SideHeadingText}>Physical Address</Text>
                            </View>
                        </View><View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                        <View style={styles.form}>
                            <Formik
                                initialValues={{
                                    addressOne: formValues.addressOne ?? data.address1 ?? '',
                                    addressTwo: formValues.addressTwo ?? data.address2 ?? '',
                                    city: formValues.city ?? data.city ?? '',
                                    state: formValues.state ?? data.state ?? '',
                                    zipcode: formValues.zipcode ?? data.zipcode ?? '',
                                    country: formValues.country ?? data.countryName ?? '',
                                    countryType: formValues.countryType ?? '',


                                }}
                                validationSchema={profileValidationSchemaStepThree}
                                enableReinitialize={true}
                                onSubmit={(values) => handleNext(values)}

                            >
                                {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {
                                    return (
                                        <View style={styles.form}>
                                            <Text style={TextStyle(theme).editProfileText}>Address Line 1</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('addressOne')}
                                                onBlur={handleBlur('addressOne')}
                                                value={values.addressOne}
                                                selectionColor="#ffdd55" />

                                            {touched.addressOne && errors.addressOne && (
                                                <Text style={TextStyle(theme).error}>{errors.addressOne}</Text>
                                            )}


                                            <Text style={TextStyle(theme).editProfileText}>Address Line 2</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('addressTwo')}
                                                onBlur={handleBlur('addressTwo')}
                                                value={values.addressTwo}
                                                selectionColor="#ffdd55" />


                                            <Text style={TextStyle(theme).editProfileText}>City</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('city')}
                                                onBlur={handleBlur('city')}
                                                value={values.city}
                                                selectionColor="#ffdd55" />
                                            {touched.city && errors.city && (
                                                <Text style={TextStyle(theme).error}>{errors.city}</Text>
                                            )}

                                            <Text style={TextStyle(theme).editProfileText}>State/Province/Region</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('state')}
                                                onBlur={handleBlur('state')}
                                                value={values.state}
                                                selectionColor="#ffdd55" />
                                            {touched.state && errors.state && (
                                                <Text style={TextStyle(theme).error}>{errors.state}</Text>
                                            )}

                                            <Text style={TextStyle(theme).editProfileText}>Zip/Postal Code</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('zipcode')}
                                                onBlur={handleBlur('zipcode')}
                                                value={values.zipcode}
                                                keyboardType="numeric"

                                                selectionColor="#ffdd55" />
                                            {touched.zipcode && errors.zipcode && (
                                                <Text style={TextStyle(theme).error}>{errors.zipcode}</Text>
                                            )}



                                            <Text style={TextStyle(theme).editProfileText}>Country</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleCountryOwnerDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.country || "Select Country"}
                                                </Text>
                                            </TouchableOpacity>
                                            {touched.country && errors.country && (
                                                <Text style={TextStyle(theme).error}>{errors.country}</Text>
                                            )}


                                            <Modal
                                                visible={isCountryOwnerDropdownVisible}
                                                transparent
                                                animationType="fade"
                                            >
                                                <TouchableOpacity
                                                    style={styles.modalOverlay}
                                                    onPress={handleCountryOwnerDropdownToggle}
                                                >
                                                    <View style={styles.modalContent}>
                                                        <FlatList
                                                            data={countryOwnerOption}
                                                            keyExtractor={(item) => item.id.toString()}
                                                            renderItem={({ item }) => (
                                                                <TouchableOpacity
                                                                    style={styles.modalItem}
                                                                    onPress={() => {
                                                                        setFieldValue("countryType", item.id);
                                                                        setFieldValue("country", item.label);

                                                                        handleCountryOwnerDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />


                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>


                                            <View style={styles.rowButton}>

                                                <CancelButton
                                                    onPress={handleBack}
                                                    title="Back" />
                                                <View style={styles.space} />
                                                <View style={styles.space} />


                                                <SubmitButton
                                                    onPress={handleSubmit}
                                                    title="Continue" />

                                            </View>

                                        </View>
                                    );
                                }}
                            </Formik>
                        </View>

                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                    </View>
                );
            case 4:
                return (
                    <View>
                        <View style={styles.sideMenuRowStyle}>
                            <View style={styles.spaceVerticalSmall} />

                            <View>
                                <Text style={TextStyle(theme).SideHeadingText}>Mailing Address</Text>
                            </View>
                        </View><View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                        <View style={styles.form}>
                            <Formik
                                initialValues={{
                                    mailingName: formValues.mailingName ?? data.mailingName ?? '',
                                    mailingPhoneNum: formValues.mailingPhoneNum ?? data.mailingPhoneNo ?? '',
                                    mailingAddressOne: formValues.mailingAddressOne ?? data.mailingAddress1 ?? '',
                                    mailingAddressTwo: formValues.mailingAddressTwo ?? data.mailingAddress2 ?? '',
                                    mailingCity: formValues.mailingCity ?? data.mailingCity ?? '',
                                    mailingState: formValues.mailingState ?? data.mailingState ?? '',
                                    mailingZipcode: formValues.mailingZipcode ?? data.mailingZipcode ?? '',
                                    mailingCountry: formValues.mailingCountry ?? '',
                                    mailingCountryType: formValues.mailingCountryType ?? data.mailingCountry ?? '',

                                }}
                                validationSchema={profileValidationSchemaStepFour}
                                enableReinitialize={true}
                                onSubmit={(values) => {
                                    console.log("📌 Step 4 onSubmit Triggered!");
                                    console.log("Submitting Final Step with Values:", values);
                                    handleNext(values, true);
                                }}

                            >
                                {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {
                                    return (


                                        < View style={styles.form}>
                                            {/* {Object.keys(errors).length > 0 && (
                                                <View style={{ padding: 10, marginBottom: 10 }}>
                                                    <Text style={{ color: "red", fontWeight: "bold" }}>⚠️ Fix these errors:</Text>
                                                    {Object.keys(errors).map((key) => (
                                                        <Text key={key} style={{ color: "red" }}>
                                                            {errors[key]}
                                                        </Text>
                                                    ))}
                                                </View>
                                            )} */}
                                            <Text style={TextStyle(theme).editProfileText}>Name</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('mailingName')}
                                                onBlur={handleBlur('mailingName')}
                                                value={values.mailingName}
                                                selectionColor="#ffdd55" />

                                            {
                                                touched.mailingName && errors.mailingName && (
                                                    <Text style={TextStyle(theme).error}>{errors.mailingName}</Text>
                                                )
                                            }


                                            <Text style={TextStyle(theme).editProfileText}>Phone Number</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('mailingPhoneNum')}
                                                onBlur={handleBlur('mailingPhoneNum')}
                                                value={values.mailingPhoneNum}
                                                keyboardType="numeric"

                                                selectionColor="#ffdd55" />
                                            {
                                                touched.mailingPhoneNum && errors.mailingPhoneNum && (
                                                    <Text style={TextStyle(theme).error}>{errors.mailingPhoneNum}</Text>
                                                )
                                            }

                                            <Text style={TextStyle(theme).editProfileText}>Address Line 1</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('mailingAddressOne')}
                                                onBlur={handleBlur('mailingAddressOne')}
                                                value={values.mailingAddressOne}
                                                selectionColor="#ffdd55" />
                                            {
                                                touched.mailingAddressOne && errors.mailingAddressOne && (
                                                    <Text style={TextStyle(theme).error}>{errors.mailingAddressOne}</Text>
                                                )
                                            }

                                            <Text style={TextStyle(theme).editProfileText}>Address Line 2</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('mailingAddressTwo')}
                                                onBlur={handleBlur('mailingAddressTwo')}
                                                value={values.mailingAddressTwo}
                                                selectionColor="#ffdd55" />


                                            <Text style={TextStyle(theme).editProfileText}>City</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('mailingCity')}
                                                onBlur={handleBlur('mailingCity')}
                                                value={values.mailingCity}
                                                selectionColor="#ffdd55" />
                                            {
                                                touched.mailingCity && errors.mailingCity && (
                                                    <Text style={TextStyle(theme).error}>{errors.mailingCity}</Text>
                                                )
                                            }



                                            <Text style={TextStyle(theme).editProfileText}>State/Province/Region</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('mailingState')}
                                                onBlur={handleBlur('mailingState')}
                                                value={values.mailingState}
                                                selectionColor="#1d1d1d" />
                                            {
                                                touched.mailingState && errors.mailingState && (
                                                    <Text style={TextStyle(theme).error}>{errors.mailingState}</Text>
                                                )
                                            }


                                            <Text style={TextStyle(theme).editProfileText}>Zip/Postal Code</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('mailingZipcode')}
                                                onBlur={handleBlur('mailingZipcode')}
                                                value={values.mailingZipcode}
                                                keyboardType="numeric"

                                                selectionColor="#1d1d1d" />
                                            {
                                                touched.mailingZipcode && errors.mailingZipcode && (
                                                    <Text style={TextStyle(theme).error}>{errors.mailingZipcode}</Text>
                                                )
                                            }

                                            <Text style={TextStyle(theme).editProfileText}>Country</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleCountryMailingDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.mailingCountry || "Select Country"}
                                                </Text>
                                            </TouchableOpacity>
                                            {
                                                touched.mailingCountry && errors.mailingCountry && (
                                                    <Text style={TextStyle(theme).error}>{errors.mailingCountry}</Text>
                                                )
                                            }


                                            <Modal
                                                visible={isCountryMailingDropdownVisible}
                                                transparent
                                                animationType="fade"
                                            >
                                                <TouchableOpacity
                                                    style={styles.modalOverlay}
                                                    onPress={handleCountryMailingDropdownToggle}
                                                >
                                                    <View style={styles.modalContent}>
                                                        <FlatList
                                                            data={countryMailingOption}
                                                            keyExtractor={(item) => item.id.toString()}
                                                            renderItem={({ item }) => (
                                                                <TouchableOpacity
                                                                    style={styles.modalItem}
                                                                    onPress={() => {
                                                                        setFieldValue("mailingCountryType", item.id);
                                                                        setFieldValue("mailingCountry", item.label);

                                                                        handleCountryMailingDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />


                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>

                                            <View style={styles.rowButton}>

                                                <CancelButton
                                                    onPress={handleBack}
                                                    title="Back" />
                                                <View style={styles.space} />
                                                <View style={styles.space} />


                                                <SubmitButton
                                                    onPress={() => handleSubmit()}
                                                    title="Submit" />

                                            </View>

                                        </View>
                                    );
                                }}
                            </Formik>
                        </View>

                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>

                    </View>
                );
            default:
                return <View></View>;

        }

    };


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />


            <ToastNotification ref={toastRef} />

            <View style={styles.container}>
                <View style={styles.stepContainer}>
                    {[1, 2, 3, 4].map((num, index) => {
                        const IconComponent =
                            step > num  // If step is already completed
                                ? stepCompleted[index]
                                : step === num  // If step is active
                                    ? stepActive[index]
                                    : (isLightTheme ? stepIconsLight[index] : stepIconsDark[index]); return (
                                        <React.Fragment key={num}>
                                            <IconComponent />
                                            {index < totalSteps - 1 && (
                                                <View style={[styles.line, { backgroundColor: num < step ? "#FFDD55" : "#848484" }]} />
                                            )}
                                        </React.Fragment>
                                    );
                    })}
                </View>

                <View style={styles.stepContainerTwo}>
                    {[1, 2, 3, 4].map((num, index) => {

                        return (
                            <View key={num} style={{ width: 88, justifyContent: 'center', alignItems: 'center', paddingLeft: 5, paddingRight: 5 }} >
                                <Text style={[
                                    TextStyle(theme).tabTextProfile,
                                    step > num
                                        ? TextStyle(theme).tabTextProfile
                                        : step === num
                                            ? styles.tabTextProfile
                                            : styles.startText
                                ]}>
                                    {textInactive[index]}
                                </Text>
                            </View>
                        );
                    })}
                </View>

                <Formik
                    initialValues={{ profile_image: null }}
                    onSubmit={(values) => console.log("✅ Form Submitted", values)}
                >
                    {({ setFieldValue, values }) => (
                        <View style={[styles.assetInfoContainer, { backgroundColor: theme.accountContainer }]}>
                            <View style={styles.row}>
                                <RemoteProfileImage imageUrl={userData.profileImage} style={styles.iconStyle} />
                                <View style={styles.spaceImage}></View>

                                <View>
                                    <Text style={TextStyle(theme).nameTitle}>
                                        {userData.username || "Guest"}
                                    </Text>
                                    <View style={styles.spaceBwText}></View>
                                    <Text style={[TextStyle(theme).sideMenuHint, { width: 180, color: theme.text.subHeading }]}>
                                        Upload your image like jpg, jpeg, png (max: 1MB)
                                    </Text>
                                </View>

                                <View style={{ justifyContent: "center", alignItems: "center" }}>
                                    <TouchableOpacity onPress={() => {
                                        console.log("📌 Upload Button Pressed");
                                        setSelectedFieldName("profile_image");
                                        setSheetVisible(true);
                                    }}>
                                        <View style={styles.actionBg}>
                                            <Text style={TextStyle(theme).viewButtonText}> Upload </Text>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                                <FilePickerBottomSheet
                                    isVisible={isSheetVisible}
                                    onClose={() => setSheetVisible(false)}
                                    onFileSelect={(file) => {
                                        if (!file) return;

                                        const fileExtension = file.split(".").pop().toLowerCase();
                                        const fileType = `image/${fileExtension}`;

                                        const fileObject = {
                                            uri: file,
                                            type: fileType,
                                            name: `document_${Date.now()}.${fileExtension}`,
                                            fileSize: file.fileSize, // Add fileSize for validation
                                        };

                                        if (fileObject.fileSize > 1048576) {
                                            toastRef.current?.show("File size must be less than 1MB", 'error', 400);
                                            return;
                                        }

                                        setFieldValue(selectedFieldName, fileObject);

                                        handleProfileImageUpload(
                                            { profile_image: fileObject },
                                            () => console.log("Form Reset"),
                                            setIsLoading,
                                            navigation,
                                            toastRef,
                                            setData
                                        );

                                        setSheetVisible(false);
                                    }}
                                    setFieldValue={setFieldValue}
                                    fieldName={selectedFieldName}
                                    isPickingMedia={isPickingMedia}
                                />


                            </View>
                        </View>
                    )}
                </Formik>


                <View style={{ height: 10 }}></View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {
                        renderContent()
                    }
                </ScrollView>
                {
                    !isLoading && (
                        <View></View>
                    )
                }

            </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    dropdown: (theme) => ({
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
        width: '80%',
        padding: 10,
    },
    modalItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    modalText: {
        fontSize: 15, color: '#000', fontFamily: 'DMSans-Regular',
    },

    container: { width: screenWidth * 0.92, paddingTop: 15, justifyContent: 'center', },
    stepContainer: { flexDirection: "row", alignItems: "center", justifyContent: 'center', marginBottom: 5 },
    stepContainerTwo: { flexDirection: "row", alignItems: "center", justifyContent: 'center', marginBottom: 20, },
    stepText: { fontSize: 18 },
    line: { width: 50, height: 4, },
    button: { marginTop: 30, backgroundColor: "blue", paddingVertical: 10, paddingHorizontal: 30, borderRadius: 5 },
    buttonText: { color: "white", fontSize: 16 },
    changeRoute: {
        flexDirection: 'row',
        paddingBottom: 10,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    iconWithText: {
        alignItems: "center",
        justifyContent: "center",

    },
    form: {
        paddingTop: 5,
        paddingBottom: 10,
    },
    header: {
        flexDirection: 'row',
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
    endColumn: {
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',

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
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 10,
        justifyContent: 'center'
    },

    startText: {
        color: '#000',
        fontWeight: '300',
        fontSize: 11,

        fontFamily: 'DMSans-Regular',
        textAlign: 'left'
    },

    endText: {
        color: '#000',
        fontWeight: '300',
        fontSize: 11,
        fontFamily: 'DMSans-Regular',
        textAlign: 'right'
    },
    startBoldText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 12,
        fontFamily: 'DMSans-Regular',
        textAlign: 'left'
    },
    endBoldText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 12,
        fontFamily: 'DMSans-Regular',
        textAlign: 'right'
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
    statusText: {
        color: '#00C48D',
        fontFamily: 'DMSans-Regular',
        fontWeight: 'bold',
        fontSize: 12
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


    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center', paddingBottom: 70
    },
    rowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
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
        flexDirection: 'row',

    },
    column: {
        flexDirection: 'column',
        paddingHorizontal: 50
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
    spaceImage:{
        width: 25

    },
    spaceVertical: {
        height: 25
    },
    spaceVerticalSmall: {
        height: 12
    },
    spaceBwText: {
        height: 5
    },
    sideMenuRowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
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
        // flexDirection:'column',
        // justifyContent:'space-between',
        // flex: 1,
        // alignSelf: 'auto',
        // // width: null,
        // width: 'auto',
        // height:'50%',
        width: screenWidth,
        justifyContent: 'center',
        // alignItems: 'center',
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
        padding: 15,
        borderRadius: 10,
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'center', // Space between items
        alignItems: 'center', // Align items vertically in the center
    },

});