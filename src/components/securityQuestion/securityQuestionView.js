import { View, Text, Modal, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import { CancelButton, SaveChangesButton, SubmitButton } from '../../styles/button';
import Loader from '../../utils/loader';
import { Formik } from 'formik';
import { securityQuestionSchema } from '../../utils/validate';
import { handleToSendQuestionList, handleCreateQuestion } from './securityQuestionController';
import ToastNotification from '../../utils/toast/toastNotification';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function SecurityQuestion() {

    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);
    const [isQuestionDropdownVisible, setIsQuestionDropdownVisible] = useState(false);

    const toastRef = useRef(null);

    useEffect(() => {
        console.log("Toast Ref:", toastRef.current);
    }, []);

    const questionOptions = data.map((item) => ({
        id: item.id,
        label: item.questionText,
        value: item.questionText
    }));

    const handleQuestionDropdownToggle = () => {
        setIsQuestionDropdownVisible(!isQuestionDropdownVisible);
    };

    useEffect(() => {
        handleToSendQuestionList(setData, setIsLoading, toastRef);
    }, []);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, [navigation]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <ToastNotification ref={toastRef} />

            <Loader visible={isLoading} />

            <View style={styles.fullPadding}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.reset({
                            index: 0,
                            routes: [{ name: 'Security' }],
                        })}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>Security Question</Text>
                </View>
                <View style={styles.spaceVerticalSmall}></View>
                <Text style={TextStyle(theme).sideText}>Update security question</Text>

                <ScrollView showsVerticalScrollIndicator={false}>

                    <View style={styles.spaceVerticalSmall}></View>

                    <View style={styles.form}>
                        <Formik
                            initialValues={{

                                questionType: '',
                                answer: '',

                            }}
                            validationSchema={securityQuestionSchema}
                            onSubmit={(values, { resetForm }) =>
                                handleCreateQuestion(values, resetForm, setIsLoading, toastRef) // Pass setIsLoading to handle the loading state
                            }
                        >
                            {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {
                                return (
                                    <View style={styles.form}>

                                        <Text style={TextStyle(theme).editProfileText}>Question</Text>

                                        <TouchableOpacity
                                            style={styles.dropdown(theme)}
                                            onPress={handleQuestionDropdownToggle}
                                        >
                                            <Text style={TextStyle(theme).dropdownText}>
                                                {values.questionType
                                                    ? questionOptions.find((opt) => opt.id === values.questionType)?.label
                                                    : 'Select a Question'}
                                            </Text>

                                        </TouchableOpacity>
                                        {touched.questionType && errors.questionType && (
                                            <Text style={TextStyle(theme).error}>{errors.questionType}</Text>
                                        )}

                                        <Modal
                                            visible={isQuestionDropdownVisible}
                                            transparent
                                            animationType="fade"
                                        >
                                            <TouchableOpacity
                                                style={styles.modalOverlay}
                                                onPress={handleQuestionDropdownToggle}
                                            >
                                                <View style={styles.modalContent}>
                                                    <FlatList
                                                        data={questionOptions}
                                                        keyExtractor={(item) => item.id.toString()}
                                                        renderItem={({ item }) => (
                                                            <TouchableOpacity
                                                                style={styles.modalItem}
                                                                onPress={() => {
                                                                    setFieldValue('questionType', item.id); // Store the id
                                                                    handleQuestionDropdownToggle();
                                                                }}
                                                            >
                                                                <Text style={styles.modalText}>{item.label}</Text>
                                                            </TouchableOpacity>
                                                        )}
                                                    />
                                                </View>
                                            </TouchableOpacity>
                                        </Modal>

                                        <Text style={TextStyle(theme).editProfileText}>Answer</Text>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            onChangeText={handleChange('answer')}
                                            onBlur={handleBlur('answer')}
                                            value={values.answer}
                                            selectionColor="#ffdd55" />
                                        {touched.answer && errors.answer && (
                                            <Text style={TextStyle(theme).error}>{errors.answer}</Text>
                                        )}

                                        <View style={styles.rowButton}>

                                            <CancelButton
                                                onPress={() => { resetForm(); }}
                                                title="Cancel" />

                                            <View style={styles.space} />
                                            <View style={styles.space} />

                                            <SaveChangesButton
                                                onPress={() => { handleSubmit(); }}
                                                title="Save Changes" />

                                        </View>

                                    </View>
                                );
                            }}
                        </Formik>
                    </View>

                </ScrollView>
            </View>
            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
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
    sideMenuRowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
    },

    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: 50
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
    cardContainer: {
        width: screenWidth * 0.92,
        height: 60,
        padding: 20,
        borderRadius: 10,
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

});