import { View, Text, Modal, StatusBar, SafeAreaView, Image, Button, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import { CancelButton, SubmitButton } from '../../styles/button';
import Loader from '../../utils/loader';
import { Formik } from 'formik';
import { kycValidationSchema } from '../../utils/validate';
import { handleCountryList, handleKYCDetails, handleKYCSubmission } from './kycController';
import FilePickerBottomSheet from '../../utils/fileUpload';
import ToastNotification from '../../utils/toast/toastNotification';
import SimpleDatePicker from '../../utils/simpleDatePicker';
import moment from 'moment';
import UploadIcon from '../../styles/commonSVG/kyc/upload';
import DocumentPicker from "react-native-document-picker";
import ImagePicker from "react-native-image-picker";
import { request, PERMISSIONS, RESULTS } from "react-native-permissions";

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;


export default function Kyc({ route }) {
    const [fileUri, setFileUri] = useState(null);
    const { isPickingMedia } = route.params; // Extract isPickingMedia from params


    const docOption = [
        { label: 'Driving License', value: 'driving_license' },
        { label: 'Passport', value: 'passport' },
        { label: 'Government ID', value: 'government_id' },

    ];


    const [countryData, setCountryData] = useState([]);
    const [isSheetVisible, setSheetVisible] = useState(false);
    const [selectedFieldName, setSelectedFieldName] = useState(null);

    const [isImageModalVisible, setImageModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isDocTypeDropdownVisible, setIsDocTypeDropdownVisible] = useState(false);
    const [activeField, setActiveField] = useState(null);

    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);
    const [isCountryDropdownVisible, setIsCountryDropdownVisible] = useState(false);

    const [kycData, setKycData] = useState(null);


    const handleDoBSelection = (date, setFieldValue) => {
        if (date) {
            const formattedDate = moment(date).format('YYYY-MM-DD'); // Store in valid format
            setFieldValue('dob', formattedDate);
            console.log("Formatted Date of Birth:", formattedDate);
        }
    };

    const handleExpirySelection = (date, setFieldValue) => {
        if (date) {
            const formattedDate = moment(date).format('YYYY-MM-DD'); // Store in valid format
            setFieldValue('expiryDate', formattedDate);
            console.log("Formatted Date of Birth:", formattedDate);
        }

    };




    const handleCountryDropdownToggle = () => {
        setIsCountryDropdownVisible(!isCountryDropdownVisible);
    };

    const toastRef = useRef(null);



    const countryOption = countryData.map((item) => ({
        id: item.id,
        label: item.name,
        value: item.name
    }));



    const openImageModal = (imageUri) => {
        console.log("Opening Image Modal with URI:", imageUri);

        if (!imageUri) {
            console.error("Error: No image URI provided.");
            return;
        }
        const formattedUri = imageUri.startsWith("http") ? { uri: imageUri } : { uri: `file://${imageUri}` };

        setSelectedImage(formattedUri);
        setImageModalVisible(true);
    };


    const handleDocTypeDropdownToggle = () => {
        setIsDocTypeDropdownVisible(!isDocTypeDropdownVisible);
    };

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);

            await handleCountryList(setIsLoading, setCountryData);

            await handleKYCDetails(setIsLoading, setKycData);
        };

        fetchData();
    }, []);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, [navigation]);



    useEffect(() => {
        if (!kycData || !kycData.country || countryData.length === 0) return;


        console.log("KYC Country ID:", kycData.country);
        console.log("Available Country IDs:", countryData.map(c => c.id));

        const matchedCountry = countryData.find(
            (c) => String(c.id) === String(kycData.country)
        );

        if (matchedCountry) {
            setKycData(prev => ({
                ...prev,
                countryName: matchedCountry.name, // ✅ Ensure UI displays name
            }));

            //   setFieldValue("countryType", matchedCountry.id); // ✅ Ensure Formik stores the ID
        }
    }, [kycData?.country, countryData]);






    const renderForm = () => {
        if (!kycData) {
            return (
                <View style={styles.form}>
                    <Formik
                        initialValues={{
                            firstname: '',
                            lastname: '',
                            dob: '',
                            countryType: '',
                            countryName: '',

                            address: '',
                            docType: '',
                            docNum: '',
                            expiryDate: '',
                            frontDocument: null,
                            backDocument: null,
                            addressDocument: null,



                        }}
                        validationSchema={kycValidationSchema}
                        onSubmit={(values, { resetForm }) => {

                            console.log("Submitting with values:", values);

                            handleKYCSubmission(values, resetForm, setIsLoading, navigation, toastRef)
                            console.log("Submitting with values...............");

                        }}
                    >
                        {
                            ({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {

                                useEffect(() => {
                                    if (!kycData || !kycData.country || countryData.length === 0) return;

                                    console.log("KYC Country ID:", kycData.country);
                                    console.log("Available Country IDs:", countryData.map(c => c.id));

                                    const matchedCountry = countryData.find(c => String(c.id) === String(kycData.country));

                                    if (matchedCountry) {
                                        setFieldValue("countryType", matchedCountry.id);  // ✅ Store country ID
                                        setFieldValue("countryName", matchedCountry.name); // ✅ Store country name
                                    }
                                }, [kycData?.country, countryData, setFieldValue]);
                                return (
                                    <View style={styles.form}>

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

                                        <Text style={TextStyle(theme).editProfileText}>Date of Birth</Text>
                                        <View style={{ flex: 1, justifyContent: "center", }}>
                                            <SimpleDatePicker
                                                label="Choose your birth date"
                                                onSelectDate={(date) => handleDoBSelection(date, setFieldValue)
                                                }
                                            />
                                        </View>
                                        {touched.dob && errors.dob && (
                                            <Text style={TextStyle(theme).error}>{errors.dob}</Text>
                                        )}

                                        <Text style={TextStyle(theme).editProfileText}>Country</Text>
                                        <TouchableOpacity
                                            style={styles.dropdown(theme)}
                                            onPress={handleCountryDropdownToggle}
                                        >
                                            <Text style={TextStyle(theme).dropdownText}>
                                                {values.countryName || "Select Country"}
                                            </Text>
                                        </TouchableOpacity>
                                        {touched.countryType && errors.countryType && (
                                            <Text style={TextStyle(theme).error}>{errors.countryType}</Text>
                                        )}


                                        <Modal
                                            visible={isCountryDropdownVisible}
                                            transparent
                                            animationType="fade"
                                        >
                                            <TouchableOpacity
                                                style={styles.modalOverlay}
                                                onPress={handleCountryDropdownToggle}
                                            >
                                                <View style={styles.modalContent}>
                                                    <FlatList
                                                        data={countryOption}
                                                        keyExtractor={(item) => item.id.toString()}
                                                        renderItem={({ item }) => (
                                                            <TouchableOpacity
                                                                style={styles.modalItem}
                                                                onPress={() => {
                                                                    setFieldValue("countryType", item.id);
                                                                    setFieldValue("countryName", item.label);

                                                                    handleCountryDropdownToggle();
                                                                }}
                                                            >
                                                                <Text style={styles.modalText}>{item.label}</Text>
                                                            </TouchableOpacity>
                                                        )}
                                                    />


                                                </View>
                                            </TouchableOpacity>
                                        </Modal>

                                        <Text style={TextStyle(theme).editProfileText}>Address</Text>
                                        <TextInput
                                            style={[TextStyle(theme).input, { minHeight: 60, maxHeight: 150, textAlignVertical: 'top' }]}
                                            onChangeText={handleChange('address')}
                                            onBlur={handleBlur('address')}
                                            value={values.address}
                                            multiline={true}  // Enables multiple lines
                                            numberOfLines={3}
                                            selectionColor="#ffdd55" />
                                        {touched.address && errors.address && (
                                            <Text style={TextStyle(theme).error}>{errors.address}</Text>
                                        )}



                                        <Text style={TextStyle(theme).editProfileText}>ID Document type</Text>
                                        <TouchableOpacity
                                            style={styles.dropdown(theme)}
                                            onPress={handleDocTypeDropdownToggle}
                                        >
                                            <Text style={TextStyle(theme).dropdownText}>
                                                {values.docType
                                                    ? docOption.find((opt) => opt.value === values.docType)?.label
                                                    : 'Select Document Type'}
                                            </Text>
                                        </TouchableOpacity>
                                        {touched.docType && errors.docType && (
                                            <Text style={TextStyle(theme).error}>{errors.docType}</Text>
                                        )}

                                        {/* Dropdown Modal */}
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
                                                                    setFieldValue('docType', item.value); handleDocTypeDropdownToggle();
                                                                }}
                                                            >
                                                                <Text style={styles.modalText}>{item.label}</Text>
                                                            </TouchableOpacity>
                                                        )}
                                                    />
                                                </View>
                                            </TouchableOpacity>
                                        </Modal>

                                        <Text style={TextStyle(theme).editProfileText}>ID Document Number</Text>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            onChangeText={handleChange('docNum')}
                                            onBlur={handleBlur('docNum')}
                                            value={values.docNum}
                                            selectionColor="#1d1d1d" />
                                        {touched.docNum && errors.docNum && (
                                            <Text style={TextStyle(theme).error}>{errors.docNum}</Text>
                                        )}
                                        <Text style={TextStyle(theme).editProfileText}>Expiry Date</Text>
                                        <SimpleDatePicker
                                            label="Choose the expiry date"
                                            onSelectDate={(date) => handleExpirySelection(date, setFieldValue)
                                            }
                                        />
                                        {touched.expiryDate && errors.expiryDate && (

                                            <Text style={TextStyle(theme).error}>{errors.expiryDate}</Text>
                                        )}
                                        <Text style={TextStyle(theme).editProfileText}>ID Front Document</Text>
                                        <View style={styles.cardContainer}>
                                            <View style={styles.rowStyle}>
                                                <View style={styles.space} />

                                                <TouchableOpacity
                                                    onPress={() => {
                                                        setSelectedFieldName("frontDocument");
                                                        setSheetVisible(true);
                                                    }}
                                                >
                                                    {values.frontDocument ? (
                                                        <Text
                                                            style={TextStyle(theme).startText}
                                                            onPress={() => {
                                                                if (values.frontDocument?.uri) {
                                                                    console.log("Opening Image Modal with URI:", values.frontDocument.uri);
                                                                    openImageModal(values.frontDocument.uri);
                                                                } else {
                                                                    console.error("❌ Error: Invalid file object", values.frontDocument);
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
                                            </View>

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
                                        <Text style={TextStyle(theme).editProfileText}>ID Back Document</Text>

                                        <View style={styles.cardContainer}>
                                            <View style={styles.rowStyle}>
                                                <View style={styles.space} />

                                                <TouchableOpacity
                                                    onPress={() => {
                                                        setSelectedFieldName("backDocument");
                                                        setSheetVisible(true);
                                                    }}
                                                >
                                                    {values.backDocument ? (
                                                        <Text
                                                            style={TextStyle(theme).startText}
                                                            onPress={() => {
                                                                if (values.backDocument?.uri) {
                                                                    console.log("Opening Image Modal with URI:", values.backDocument.uri);
                                                                    openImageModal(values.backDocument.uri);
                                                                } else {
                                                                    console.error("❌ Error: Invalid file object", values.backDocument);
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
                                            </View>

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

                                                    setFieldValue(selectedFieldName, fileObject); // ✅ Store as object
                                                    setSheetVisible(false); // ✅ Close modal instantly
                                                }}
                                                setFieldValue={setFieldValue}
                                                fieldName={selectedFieldName}
                                            />

                                        </View>


                                        <View style={styles.spaceVerticalSmall} />

                                        <Text style={TextStyle(theme).editProfileText}>Address Proof</Text>
                                        <View style={styles.cardContainer}>
                                            <View style={styles.rowStyle}>
                                                <View style={styles.space} />

                                                {/* ✅ Upload or View File */}
                                                <TouchableOpacity
                                                    onPress={() => {
                                                        setSelectedFieldName("addressDocument");
                                                        setSheetVisible(true);
                                                    }}
                                                >
                                                    {values.addressDocument ? (
                                                        <Text
                                                            style={TextStyle(theme).startText}
                                                            onPress={() => {
                                                                if (values.addressDocument?.uri) {
                                                                    console.log("Opening Image Modal with URI:", values.addressDocument.uri);
                                                                    openImageModal(values.addressDocument.uri); // ✅ Pass only URI
                                                                } else {
                                                                    console.error("❌ Error: Invalid file object", values.addressDocument);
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
                                            </View>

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

                                                    setFieldValue(selectedFieldName, fileObject); // ✅ Store as object
                                                    setSheetVisible(false); // ✅ Close modal instantly
                                                }}
                                                setFieldValue={setFieldValue}
                                                fieldName={selectedFieldName}
                                            />

                                        </View>


                                        <View style={styles.spaceVertical} />


                                        <View style={styles.rowButton}>
                                            <SubmitButton
                                                onPress={

                                                    () => {
                                                        console.log('Submit button pressed!'); // ✅ Check if button press is detected
                                                        handleSubmit();
                                                        console.log('pressing!!!');
                                                    }

                                                }
                                                title="Submit" />
                                        </View>
                                        <View style={styles.spaceVertical} />

                                    </View>
                                );
                            }
                        }
                    </Formik>
                </View>
            );
        }
        switch (kycData?.status) {
            case 1:
                return (
                    <View style={styles.form}>

                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D", elevation: 12 },
                            ]}
                        >
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={TextStyle(theme).startTextEnable}>KYC Approved by Admin</Text>
                            </View>
                        </View>
                        <View style={styles.spaceVertical} />

                        <Text style={TextStyle(theme).editProfileText}>First Name</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.firstName || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Last Name</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.lastName || ''}
                            editable={false}


                        />

                        <Text style={TextStyle(theme).editProfileText}>Date of Birth</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.dateOfBirth || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Country</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.countryName || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Address</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.address || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>ID Document type</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.documentType || ''}
                            editable={false}

                        />


                        <Text style={TextStyle(theme).editProfileText}>ID Document Number</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.documentNumber || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Expiry Date</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.documentExpiryDate || ''}
                            editable={false}

                        />

                        <View style={styles.spaceVerticalSmall}></View>

                        <Text style={TextStyle(theme).editProfileText}>ID Front Document</Text>
                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D" },
                            ]}
                        >

                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                <TouchableOpacity onPress={() => {
                                    openImageModal(kycData?.idFrontDocument)
                                }}>
                                    <Text style={TextStyle(theme).startText}>View Document</Text>
                                </TouchableOpacity>
                            </View>

                        </View>



                        <View style={styles.spaceVerticalSmall} />

                        <Text style={TextStyle(theme).editProfileText}>ID Back Document</Text>

                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D" },
                            ]}
                        >
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                <TouchableOpacity onPress={() => {
                                    openImageModal(kycData?.idBackDocument)
                                }}>
                                    <Text style={TextStyle(theme).startText}>View Document</Text>
                                </TouchableOpacity>
                            </View>

                        </View>


                        <View style={styles.spaceVerticalSmall} />

                        <Text style={TextStyle(theme).editProfileText}>Address Proof</Text>

                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D" },
                            ]}
                        >
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                <TouchableOpacity onPress={() => {
                                    openImageModal(kycData?.addressProof)
                                }}>
                                    <Text style={TextStyle(theme).startText}>View Document</Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                        <View style={styles.spaceVerticalLarge} />
                        <View style={styles.spaceVerticalLarge} />

                    </View>
                );

            case 0:
                return (
                    <View style={styles.form}>
                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D", elevation: 12 },
                            ]}
                        >
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={TextStyle(theme).startTextEnable}>KYC under Admin Approval</Text>
                            </View>
                        </View>
                        <View style={styles.spaceVertical} />

                        <Text style={TextStyle(theme).editProfileText}>First Name</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.firstName || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Last Name</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.lastName || ''}
                            editable={false}


                        />

                        <Text style={TextStyle(theme).editProfileText}>Date of Birth</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.dateOfBirth || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Country</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.countryName || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Address</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.address || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>ID Document type</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.documentType || ''}
                            editable={false}

                        />


                        <Text style={TextStyle(theme).editProfileText}>ID Document Number</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.documentNumber || ''}
                            editable={false}

                        />

                        <Text style={TextStyle(theme).editProfileText}>Expiry Date</Text>
                        <TextInput
                            style={TextStyle(theme).input}
                            value={kycData?.documentExpiryDate || ''}
                            editable={false}

                        />

                        <View style={styles.spaceVerticalSmall}></View>

                        <Text style={TextStyle(theme).editProfileText}>ID Front Document</Text>
                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D" },
                            ]}
                        >

                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                <TouchableOpacity onPress={() => {
                                    openImageModal(kycData?.idFrontDocument)
                                }}>
                                    <Text style={TextStyle(theme).startText}>View Document</Text>
                                </TouchableOpacity>
                            </View>

                        </View>



                        <View style={styles.spaceVerticalSmall} />

                        <Text style={TextStyle(theme).editProfileText}>ID Back Document</Text>

                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D" },
                            ]}
                        >
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                <TouchableOpacity onPress={() => {
                                    openImageModal(kycData?.idBackDocument)
                                }}>
                                    <Text style={TextStyle(theme).startText}>View Document</Text>
                                </TouchableOpacity>
                            </View>

                        </View>


                        <View style={styles.spaceVerticalSmall} />

                        <Text style={TextStyle(theme).editProfileText}>Address Proof</Text>

                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D" },
                            ]}
                        >
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                    <TouchableOpacity onPress={() => {
                                        openImageModal(kycData?.addressProof)
                                    }}>
                                        <Text style={TextStyle(theme).startText}>View Document</Text>
                                    </TouchableOpacity>
                                </View>

                            </View>

                        </View>

                        <View style={styles.spaceVerticalLarge} />
                        <View style={styles.spaceVerticalLarge} />

                    </View>
                );

            case 2:
                return (

                    <View style={styles.form}>
                        <View
                            style={[
                                styles.cardContainer,
                                { backgroundColor: isLightTheme ? "#FFFFFF" : "#1D1D1D", elevation: 12 },
                            ]}
                        >
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={TextStyle(theme).startTextDisable}>Your KYC was not approved. Please resubmit your details.</Text>
                            </View>
                        </View>
                        <View style={styles.spaceVertical} />
                        <Formik
                            initialValues={{
                                firstname: '',
                                lastname: '',
                                dob: '',
                                countryType: '',
                                countryName: '',

                                address: '',
                                docType: '',
                                docNum: '',
                                expiryDate: '',
                                frontDocument: null,
                                backDocument: null,
                                addressDocument: null,



                            }}
                            validationSchema={kycValidationSchema}
                            onSubmit={(values, { resetForm }) => {

                                console.log("Submitting with values:", values);

                                handleKYCSubmission(values, resetForm, setIsLoading, navigation, toastRef)
                                console.log("Submitting with values...............");

                            }}
                        >
                            {
                                ({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {

                                    useEffect(() => {
                                        if (!kycData || !kycData.country || countryData.length === 0) return;

                                        console.log("KYC Country ID:", kycData.country);
                                        console.log("Available Country IDs:", countryData.map(c => c.id));

                                        const matchedCountry = countryData.find(c => String(c.id) === String(kycData.country));

                                        if (matchedCountry) {
                                            setFieldValue("countryType", matchedCountry.id);  // ✅ Store country ID
                                            setFieldValue("countryName", matchedCountry.name); // ✅ Store country name
                                        }
                                    }, [kycData?.country, countryData, setFieldValue]);
                                    return (
                                        <View style={styles.form}>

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

                                            <Text style={TextStyle(theme).editProfileText}>Date of Birth</Text>
                                            <View style={{ flex: 1, justifyContent: "center", }}>
                                                <SimpleDatePicker
                                                    label="Choose your birth date"
                                                    onSelectDate={(date) => handleDoBSelection(date, setFieldValue)
                                                    }
                                                />
                                            </View>
                                            {touched.dob && errors.dob && (
                                                <Text style={TextStyle(theme).error}>{errors.dob}</Text>
                                            )}

                                            <Text style={TextStyle(theme).editProfileText}>Country</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleCountryDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.countryName || "Select Country"} {/* ✅ Show country name instead of ID */}
                                                </Text>
                                            </TouchableOpacity>
                                            {touched.countryType && errors.countryType && (
                                                <Text style={TextStyle(theme).error}>{errors.countryType}</Text>
                                            )}


                                            <Modal
                                                visible={isCountryDropdownVisible}
                                                transparent
                                                animationType="fade"
                                            >
                                                <TouchableOpacity
                                                    style={styles.modalOverlay}
                                                    onPress={handleCountryDropdownToggle}
                                                >
                                                    <View style={styles.modalContent}>
                                                        <FlatList
                                                            data={countryOption}
                                                            keyExtractor={(item) => item.id.toString()}
                                                            renderItem={({ item }) => (
                                                                <TouchableOpacity
                                                                    style={styles.modalItem}
                                                                    onPress={() => {
                                                                        setFieldValue("countryType", item.id);
                                                                        setFieldValue("countryName", item.label);

                                                                        handleCountryDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />


                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>

                                            <Text style={TextStyle(theme).editProfileText}>Address</Text>
                                            <TextInput
                                                style={[TextStyle(theme).input, { minHeight: 60, maxHeight: 150, textAlignVertical: 'top' }]}
                                                onChangeText={handleChange('address')}
                                                onBlur={handleBlur('address')}
                                                value={values.address}
                                                multiline={true}  // Enables multiple lines
                                                numberOfLines={3}
                                                selectionColor="#ffdd55" />
                                            {touched.address && errors.address && (
                                                <Text style={TextStyle(theme).error}>{errors.address}</Text>
                                            )}



                                            <Text style={TextStyle(theme).editProfileText}>ID Document type</Text>
                                            <TouchableOpacity
                                                style={styles.dropdown(theme)}
                                                onPress={handleDocTypeDropdownToggle}
                                            >
                                                <Text style={TextStyle(theme).dropdownText}>
                                                    {values.docType
                                                        ? docOption.find((opt) => opt.value === values.docType)?.label
                                                        : 'Select Document Type'}
                                                </Text>
                                            </TouchableOpacity>
                                            {touched.docType && errors.docType && (
                                                <Text style={TextStyle(theme).error}>{errors.docType}</Text>
                                            )}

                                            {/* Dropdown Modal */}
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
                                                                        setFieldValue('docType', item.value); handleDocTypeDropdownToggle();
                                                                    }}
                                                                >
                                                                    <Text style={styles.modalText}>{item.label}</Text>
                                                                </TouchableOpacity>
                                                            )}
                                                        />
                                                    </View>
                                                </TouchableOpacity>
                                            </Modal>

                                            <Text style={TextStyle(theme).editProfileText}>ID Document Number</Text>
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('docNum')}
                                                onBlur={handleBlur('docNum')}
                                                value={values.docNum}
                                                selectionColor="#1d1d1d" />
                                            {touched.docNum && errors.docNum && (
                                                <Text style={TextStyle(theme).error}>{errors.docNum}</Text>
                                            )}
                                            <Text style={TextStyle(theme).editProfileText}>Expiry Date</Text>
                                            <SimpleDatePicker
                                                label="Choose the expiry date"
                                                onSelectDate={(date) => handleExpirySelection(date, setFieldValue)
                                                }
                                            />
                                            {touched.expiryDate && errors.expiryDate && (

                                                <Text style={TextStyle(theme).error}>{errors.expiryDate}</Text>
                                            )}
                                            <Text style={TextStyle(theme).editProfileText}>ID Front Document</Text>
                                            <View style={styles.cardContainer}>
                                                <View style={styles.rowStyle}>
                                                    <View style={styles.space} />

                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            setSelectedFieldName("frontDocument");
                                                            setSheetVisible(true);
                                                        }}
                                                    >
                                                        {values.frontDocument ? (
                                                            <Text
                                                                style={TextStyle(theme).startText}
                                                                onPress={() => {
                                                                    if (values.frontDocument?.uri) {
                                                                        console.log("Opening Image Modal with URI:", values.frontDocument.uri);
                                                                        openImageModal(values.frontDocument.uri);
                                                                    } else {
                                                                        console.error("❌ Error: Invalid file object", values.frontDocument);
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
                                                </View>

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
                                            <Text style={TextStyle(theme).editProfileText}>ID Back Document</Text>

                                            <View style={styles.cardContainer}>
                                                <View style={styles.rowStyle}>
                                                    <View style={styles.space} />

                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            setSelectedFieldName("backDocument");
                                                            setSheetVisible(true);
                                                        }}
                                                    >
                                                        {values.backDocument ? (
                                                            <Text
                                                                style={TextStyle(theme).startText}
                                                                onPress={() => {
                                                                    if (values.backDocument?.uri) {
                                                                        console.log("Opening Image Modal with URI:", values.backDocument.uri);
                                                                        openImageModal(values.backDocument.uri);
                                                                    } else {
                                                                        console.error("❌ Error: Invalid file object", values.backDocument);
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
                                                </View>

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

                                                        setFieldValue(selectedFieldName, fileObject); // ✅ Store as object
                                                        setSheetVisible(false); // ✅ Close modal instantly
                                                    }}
                                                    setFieldValue={setFieldValue}
                                                    fieldName={selectedFieldName}
                                                />

                                            </View>


                                            <View style={styles.spaceVerticalSmall} />

                                            <Text style={TextStyle(theme).editProfileText}>Address Proof</Text>
                                            <View style={styles.cardContainer}>
                                                <View style={styles.rowStyle}>
                                                    <View style={styles.space} />

                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            setSelectedFieldName("addressDocument");
                                                            setSheetVisible(true);
                                                        }}
                                                    >
                                                        {values.addressDocument ? (
                                                            <Text
                                                                style={TextStyle(theme).startText}
                                                                onPress={() => {
                                                                    if (values.addressDocument?.uri) {
                                                                        console.log("Opening Image Modal with URI:", values.addressDocument.uri);
                                                                        openImageModal(values.addressDocument.uri); // ✅ Pass only URI
                                                                    } else {
                                                                        console.error("❌ Error: Invalid file object", values.addressDocument);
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
                                                </View>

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

                                                        setFieldValue(selectedFieldName, fileObject); // ✅ Store as object
                                                        setSheetVisible(false); // ✅ Close modal instantly
                                                    }}
                                                    setFieldValue={setFieldValue}
                                                    fieldName={selectedFieldName}
                                                />

                                            </View>


                                            <View style={styles.spaceVertical} />


                                            <View style={styles.rowButton}>
                                                <SubmitButton
                                                    onPress={

                                                        () => {
                                                            console.log('Submit button pressed!');
                                                            handleSubmit();
                                                            console.log('pressing!!!');
                                                        }

                                                    }
                                                    title="Submit" />
                                            </View>
                                            <View style={styles.spaceVertical} />

                                        </View>
                                    );
                                }
                            }
                        </Formik>
                    </View>
                );
            default:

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

            <View style={styles.fullPadding}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>

                    <Text style={TextStyle(theme).title}>Verify Your KYC</Text>
                </View>
                <View style={styles.spaceVerticalSmall}></View>

                <Text style={TextStyle(theme).hint}>Click Verify Now to complete your verification and gain access to more features.</Text>

                <ScrollView showsVerticalScrollIndicator={false}>

                    <View style={styles.spaceVerticalSmall}></View>
                    {renderForm()}

                </ScrollView>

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
                                    onError={(error) => console.error("Image Load Error:", error)}
                                />
                            ) : (
                                <Text style={styles.errorText}>Error loading image</Text>
                            )}
                        </View>
                    </Modal>
                )}

            </View>
            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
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
    header: {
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
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 10,
        justifyContent: 'center'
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
    modalItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    modalText: {
        fontSize: 15, color: '#000', fontFamily: 'DMSans-Regular',
    },
    dropdown: (theme) => ({
        height: 50,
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