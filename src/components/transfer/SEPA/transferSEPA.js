import { View, Text, Modal, StatusBar, SafeAreaView, Image, Button, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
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
import { handleGetAccountDetails } from '../TBA/transferBAController';
import { Formik } from 'formik';
import { TBAValidationSchema } from '../../../utils/validate';
import UploadIcon from '../../../styles/commonSVG/kyc/upload';
import { handleCountryList } from '../../KYC/kycController';
import CheckIcon from '../../../styles/commonSVG/register/check';
import DarkCheckIcon from '../../../styles/commonSVG/register/darkCheck';
import UncheckIcon from '../../../styles/commonSVG/register/uncheck';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;


export default function SEPAView() {



    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);
    const [accData, setAccData] = useState([]);
    const [otherData, setOtherData] = useState([]);
    const toastRef = useRef(null);
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [isOtherAccDropdownVisible, setIsOtherAccDropdownVisible] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [fieldToUpdate, setFieldToUpdate] = useState(null);
    const [countryData, setCountryData] = useState([]);
    const [isSelected, setSelection] = useState(false);

    const [isCountryDropdownVisible, setIsCountryDropdownVisible] = useState(false);


    useFocusEffect(
        useCallback(() => {
            handleGetAccountDetails(setIsLoading, setAccData, setOtherData, toastRef);
        }, [])
    );
    const handleCountryDropdownToggle = () => {
        setIsCountryDropdownVisible(!isCountryDropdownVisible);
    };

    const toggleCheckbox = (currentValue) => {
        setSelection(!isSelected); // Toggle the checkbox state
    };


    useFocusEffect(
        useCallback(() => {
            const fetchData = async () => {
                setIsLoading(true);
                handleCountryList(setIsLoading, setCountryData);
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


    const countryOption = countryData.map((item) => ({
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
                    <Text style={TextStyle(theme).title}>Outgoing SEPA Transfer </Text>
                </View>
                <View style={styles.spaceVerticalSmall}></View>
                <Formik
                    initialValues={{ debitAccount: '', creditAccount: '', amountToTransfer: '', description: '' }}
                    validationSchema={TBAValidationSchema}
                    onSubmit={(values, { resetForm }) => {

                        console.log("Submitting with values:", values);
                        handleTBA(values, resetForm, setIsLoading, toastRef);
                        console.log("Submitting with values...............");

                    }}                >
                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
                        <ScrollView showsVerticalScrollIndicator={false}>

                            <View style={{ justifyContent: 'center', alignItems: 'flex-start' }}>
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
                            <Text style={TextStyle(theme).editProfileText}>Country</Text>
                            <TextInput
                                style={TextStyle(theme).input}
                                onChangeText={handleChange('amountToTransfer')}
                                onBlur={handleBlur('amountToTransfer')}
                                value={values.amountToTransfer}
                                selectionColor="#1d1d1d" />
                            {touched.amountToTransfer && errors.amountToTransfer && (
                                <Text style={TextStyle(theme).error}>{errors.amountToTransfer}</Text>
                            )}

                            <Text style={TextStyle(theme).editProfileText}>IBAN</Text>
                            <TextInput
                                style={TextStyle(theme).input}
                                onChangeText={handleChange('amountToTransfer')}
                                onBlur={handleBlur('amountToTransfer')}
                                value={values.amountToTransfer}
                                selectionColor="#1d1d1d" />
                            {touched.amountToTransfer && errors.amountToTransfer && (
                                <Text style={TextStyle(theme).error}>{errors.amountToTransfer}</Text>
                            )}

                            <Text style={TextStyle(theme).editProfileText}>BIC</Text>
                            <TextInput
                                style={TextStyle(theme).input}
                                onChangeText={handleChange('amountToTransfer')}
                                onBlur={handleBlur('amountToTransfer')}
                                value={values.amountToTransfer}
                                selectionColor="#1d1d1d" />
                            {touched.amountToTransfer && errors.amountToTransfer && (
                                <Text style={TextStyle(theme).error}>{errors.amountToTransfer}</Text>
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
                                onChangeText={handleChange('amountToTransfer')}
                                onBlur={handleBlur('amountToTransfer')}
                                value={values.amountToTransfer}
                                selectionColor="#1d1d1d" />
                            {touched.amountToTransfer && errors.amountToTransfer && (
                                <Text style={TextStyle(theme).error}>{errors.amountToTransfer}</Text>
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
                                onChangeText={handleChange('amountToTransfer')}
                                onBlur={handleBlur('amountToTransfer')}
                                value={values.amountToTransfer}
                                selectionColor="#1d1d1d" />
                            {touched.amountToTransfer && errors.amountToTransfer && (
                                <Text style={TextStyle(theme).error}>{errors.amountToTransfer}</Text>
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
                                onChangeText={handleChange('amountToTransfer')}
                                onBlur={handleBlur('amountToTransfer')}
                                value={values.amountToTransfer}
                                selectionColor="#1d1d1d" />
                            {touched.amountToTransfer && errors.amountToTransfer && (
                                <Text style={TextStyle(theme).error}>{errors.amountToTransfer}</Text>
                            )}

                            <Text style={TextStyle(theme).editProfileText}>Amount to transfer</Text>
                            <TextInput
                                style={TextStyle(theme).input}
                                onChangeText={handleChange('amountToTransfer')}
                                onBlur={handleBlur('amountToTransfer')}
                                value={values.amountToTransfer}
                                selectionColor="#1d1d1d" />
                            {touched.amountToTransfer && errors.amountToTransfer && (
                                <Text style={TextStyle(theme).error}>{errors.amountToTransfer}</Text>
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
                                        console.log("📌 Upload Button Pressed");
                                        setSelectedFieldName("proof_image");
                                        setSheetVisible(true);
                                    }}
                                >
                                    {values.proof_image ? (
                                        <TouchableOpacity onPress={() => handleOpenModal(values.proof_image.uri)}>
                                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                                <Text
                                                    style={[TextStyle(theme).startText, { justifyContent: "center", alignItems: 'center' }]}>
                                                    Tap to preview the Document!
                                                </Text>
                                            </View>
                                            <ProofImageModal
                                                isVisible={isModalVisible}
                                                onClose={handleCloseModal}
                                                proofImageUrl={selectedProofImage}
                                            />
                                        </TouchableOpacity>


                                    ) : (
                                        <View
                                            style={{
                                                flexDirection: "row",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <UploadIcon />
                                            <View style={styles.space}></View>
                                            <Text style={TextStyle(theme).startText}>
                                                Try to upload more files to see them here
                                            </Text>
                                        </View>
                                    )}
                                </TouchableOpacity>

                                {/* <FilePickerBottomSheet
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
                                /> */}


                            </View>

                            <View style={styles.spaceVerticalSmall} />
                            <Text style={TextStyle(theme).startText}>(Allowed file extensions: pdf, jpeg, png, csv, doc. Maximum filesize: 5 MB)</Text>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowButton}>

                                <CancelButton
                                    // onPress={handleBack}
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



                            {/* Account Selection Modal */}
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
                    )}
                </Formik>
            </View>
            {!isLoading && (
                <View></View>
            )}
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
        left: 6,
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
        padding: 20,
        borderRadius: 15,
        borderColor: '#848484',
        borderWidth: 1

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

    // dropdown: (theme) => ({
    //     minHeight: 58, maxHeight: 150,
    //     borderColor: theme.contentBox,
    //     backgroundColor: theme.inputBox,
    //     borderWidth: 1,
    //     borderRadius: 5,
    //     justifyContent: 'center',
    //     paddingHorizontal: 10,
    //     marginBottom: 10,
    //     fontFamily: 'DMSans-Regular',

    // }),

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