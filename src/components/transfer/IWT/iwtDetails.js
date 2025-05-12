import { Alert, PermissionsAndroid, Platform, View, Text, StatusBar, SafeAreaView, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler, ToastAndroid } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Loader from '../../../utils/loader';
import { useRoute } from "@react-navigation/native";

import TextStyle from '../../../styles/TextStyle/textStyle';
import { activityLog, handleUserDetails } from './summaryController';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import ToastNotification from '../../../utils/toast/toastNotification';
import { handleGetAccBank } from './iwtController';
import LightBackIcon from '../../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../../styles/commonSVG/dark/darkBack';
import DownloadIcon from '../../../styles/commonSVG/download/download';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import ImageBase64 from 'react-native-image-base64';



const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;


const handleDownloadPDF = async (data, bankData, paymentRef) => {
    try {
        if (!data || Object.keys(data).length === 0) {
            ToastAndroid.show("No data available to generate PDF.", ToastAndroid.SHORT);
            return;
        }
        const hasBankData = bankData && typeof bankData.bankName === 'string' && bankData.bankName.trim().length > 0;

        const timestamp = new Date().getTime();
        let filePath = `${RNFS.DownloadDirectoryPath}/User_Accounts_Transaction_Report_${timestamp}.pdf`;

        const base64Image = "data:image/png;base64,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";


        if (Platform.OS === 'android' && Platform.Version < 29) {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                {
                    title: "Storage Permission",
                    message: "App needs access to storage to save the PDF",
                    buttonNeutral: "Ask Me Later",
                    buttonNegative: "Cancel",
                    buttonPositive: "OK",
                }
            );

            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                ToastAndroid.show("Permission Denied: Cannot save the file.", ToastAndroid.LONG);
                return;
            }
        }


        const options = {
            html: `
            <html>
            <head>
            <style>
            @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400&display=swap');
        
            /* Ensure padding & margin apply to all pages */
            @page {
                size: A4;  /* Adjust for different paper sizes */
                margin: 20px; /* Applies margin to all PDF pages */
            }
        
            body { 
                font-family: 'DM Sans', sans-serif; 
                padding: 20px; /* Padding for content */
                margin: 0 auto;  /* Centers the content */
                max-width: 800px; /* Restrict width for better readability */
                text-align: center; 
            }
        
            h2 { margin-bottom: 10px; }
            table { width: 100%; border-collapse: collapse; margin: 20px auto; }
            th, td { border: 1px solid black; padding: 8px; text-align: left; }
        
            .accounts-table th { background-color: #007bff; color: white; }
            .transactions-table th { background-color: #28a745; color: white; }
            .logo { width: 150px; height: auto; margin-bottom: 10px; }
        </style>
            </head>
            <body>

            <img src="${base64Image}" class="logo" alt="eBankix Logo"/>

                <h1>Incoming Wire Transfer</h1>
                <h3>Please fund your account using the following bank instructions:</h3>

                ${hasBankData
                    ? 
                  `
                <h3>User Details:</h3>
                <table>
                    <tr><th>Beneficiary Name</th><td>${data.username}</td></tr>
                    <tr><th>IBAN</th><td>${data.accountNumber}</td></tr>
                    <tr><th>Bank Name</th><td>${bankData.bankName}</td></tr>
                    <tr><th>Bank Address</th><td>${bankData.bankAddress}</td></tr>
                    <tr><th>BIC/SWIFT</th><td>${bankData.bankSwiftCode}</td></tr>
                    <tr><th>Amount</th><td>[User-defined]</td></tr>
                    <tr><th>Currency</th><td>${bankData.currency}</td></tr>

                </table>

                <h3>No payment reference is required. Make sure the Beneficiary Name matches your account name.</h3>
`
                    :`
                <h3>Beneficiary Bank Details:</h3>
                <table>
                    <tr><th>Beneficiary Name</th><td>${data.custAccName}</td></tr>
                    <tr><th>SWIFT / BIC</th><td>${data.bankSwiftCode}</td></tr>
                    <tr><th>Bank Name</th><td>${data.bankName}</td></tr>
                    <tr><th>Address</th><td>${data.bankAddress}</td></tr>
                    <tr><th>Location</th><td>${data.bankLocation}</td></tr>
                    <tr><th>Country</th><td>${data.bankCountry}</td></tr>
                    <tr><th>ABA/RTN/Sort Code</th><td>${data.bankSortCode ? data.bankSortCode : '---'}</td></tr>
                    <tr><th>Currency</th><td>${data.currency}</td></tr>
                    <tr><th>IBAN</th><td>${data.custIban}</td></tr>
                    <tr><th>Payment Reference</th><td>${paymentRef}</td></tr>
                    <tr><th>Amount</th><td>[User-defined]</td></tr>
                </table>

                <h3>Make sure to insert the Payment Reference exactly as shown. If missing or incorrect, the top-up may be delayed or rejected.</h3>
`

                }


       
            </body>
        </html>
        `,
            fileName: `Accounts_${timestamp}`, // Unique filename
            directory: 'Documents',
        };

        const file = await RNHTMLtoPDF.convert(options);

        if (file.filePath) {
            await RNFS.moveFile(file.filePath, filePath);
            ToastAndroid.show(`Download Complete. File saved at: ${filePath}`, ToastAndroid.SHORT);
            console.log("PDF saved at:", filePath);
        } else {
            ToastAndroid.show("Failed to save the PDF.", ToastAndroid.LONG);
        }
    } catch (error) {
        ToastAndroid.show(`Error: ${error.message}`, ToastAndroid.LONG);
    }
};


export default function IwtDetails() {


    const route = useRoute();
    const [errorMessage, setErrorMessage] = useState('');
    const [paymentRef, setPaymentRef] = useState('');

    const [isBenefial, setIsBeneficial] = useState(false);



    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const toastRef = useRef(null);
    const { account, id } = route.params || {};

    if (!account || !id) {
        //  console.log("Error: Missing account or ID in route params.");
        return null;
    }

    console.log("Received account num and ID .......:", account, id);


    const [data, setData] = useState([]);
    const [bankData, setBankData] = useState([]);






    useEffect(() => {
        if (account && id) {
            handleGetAccBank({ account, id }, setIsLoading, toastRef, setData, setErrorMessage, setIsBeneficial, setPaymentRef, setBankData);
        }
    }, [account, id]);



    const handleDownloadPress = useCallback(() => {
        if (!data || Object.keys(data).length === 0) {
            ToastAndroid.show("No Data found or Data is still loading....", ToastAndroid.SHORT);
            return;
        }
        handleDownloadPDF(data, bankData, paymentRef); // ✅ all values passed
    }, [data, bankData, paymentRef]);





    const handleBackToMainPage = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'MainPage', params: { tab: '0' } }],
        });
    };

    useEffect(() => {
        const backAction = () => {
            handleBackToMainPage();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, []);


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />

            <ToastNotification ref={toastRef} />

            <View style={styles.fullPadding}>

                <View style={styles.header}>

                    <TouchableOpacity onPress={() => handleBackToMainPage()} style={styles.backIcon}>
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>


                    <Text style={TextStyle(theme).title}>Incoming Wire Transfer</Text>
                </View>
                <View style={{ justifyContent: "flex-end", alignItems: 'flex-end', paddingHorizontal: 8 }}>
                    <TouchableOpacity onPress={handleDownloadPress}>
                        <View style={styles.button}>
                            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                                <DownloadIcon />
                                <View style={styles.spaceWidth} />
                                <Text style={TextStyle(theme).viewButtonText}>Download</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>



                <View style={styles.spaceVerticalSmall}></View>

                {errorMessage ?

                    <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                        <View style={styles.spaceVerticalSmall}></View>
                        <Text style={TextStyle(theme).noRecord}>{errorMessage}</Text>
                        <View style={styles.spaceVerticalSmall}></View>
                    </View>
                    :


                    <ScrollView style={{ height: screenHeight * 0.85 }} showsVerticalScrollIndicator={false}>

                        <View style={styles.spaceVerticalSmall}></View>
                        {isBenefial && (

                            <View style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                            ]}>


                                <View style={styles.sideMenuRowStyle}>
                                    <View style={styles.spaceVerticalSmall} />
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Beneficiary Bank Details</Text>
                                    </View>
                                </View>

                                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                                <View style={[styles.columnStyle, { justifyContent: 'center', alignContent: 'center' }]}>
                                    <View>
                                        <Text style={[TextStyle(theme).startText,]}>Please fund your account using the following bank instructions</Text>
                                    </View>
                                </View>

                                <View style={styles.spaceVerticalSmall} />

                                <View style={styles.rowStyle}>
                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.column}>
                                            <Text style={TextStyle(theme).startText}>Beneficiary Name</Text>
                                            <View style={styles.spaceBwText} />

                                            <Text style={TextStyle(theme).endboldText}>{data.custAccName}</Text>
                                        </View>

                                    )}

                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (

                                        <View style={styles.endColumn}>
                                            <Text style={TextStyle(theme).startText}>SWIFT / BIC</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{data.bankSwiftCode}</Text>
                                        </View>
                                    )}


                                </View>

                                <View style={styles.spaceVerticalSmall} />

                                <View style={styles.rowStyle}>
                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.column}>
                                            <Text style={TextStyle(theme).startText}>Bank Name</Text>
                                            <View style={styles.spaceBwText} />

                                            <Text style={TextStyle(theme).endboldText}>{data.bankName}</Text>
                                        </View>

                                    )}

                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (

                                        <View style={styles.endColumn}>
                                            <Text style={TextStyle(theme).startText}></Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}></Text>
                                        </View>
                                    )}


                                </View>

                                <View style={styles.spaceVerticalSmall} />

                                <View style={styles.rowStyle}>
                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.column}>
                                            <Text style={TextStyle(theme).startText}>Address</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{data.bankAddress}</Text>
                                        </View>
                                    )}

                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.endColumn}>
                                            <Text style={TextStyle(theme).startText}></Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}></Text>
                                        </View>
                                    )}


                                </View>


                                <View style={styles.spaceVerticalSmall} />

                                <View style={styles.rowStyle}>
                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.column}>
                                            <Text style={TextStyle(theme).startText}>Location</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{data.bankLocation}</Text>
                                        </View>
                                    )}

                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.endColumn}>
                                            <Text style={TextStyle(theme).startText}>Currency</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{data.currency}</Text>
                                        </View>
                                    )}


                                </View>
                                <View style={styles.spaceVerticalSmall} />

                                <View style={styles.rowStyle}>
                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.column}>
                                            <Text style={TextStyle(theme).startText}>Country</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{data.bankCountry}</Text>
                                        </View>
                                    )}

                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.endColumn}>
                                            <Text style={TextStyle(theme).startText}></Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}></Text>
                                        </View>
                                    )}


                                </View>
                                <View style={styles.spaceVerticalSmall} />

                                <View style={styles.rowStyle}>
                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.column}>
                                            <Text style={TextStyle(theme).startText}>IBAN</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{data.custIban}</Text>
                                        </View>
                                    )}

                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.endColumn}>
                                            <Text style={TextStyle(theme).startText}>ABA/RTN/Sort Code</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{data.bankSortCode ? data.bankSortCode : '---'}</Text>
                                        </View>
                                    )}


                                </View>
                                <View style={styles.spaceVerticalSmall} />

                                <View style={styles.rowStyle}>
                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.column}>
                                            <Text style={TextStyle(theme).startText}>Payment Reference</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>{paymentRef}</Text>
                                        </View>
                                    )}

                                    {isLoading ? (
                                        <ShimmerPlaceholder style={styles.shimmerBox} />
                                    ) : (
                                        <View style={styles.endColumn}>
                                            <Text style={TextStyle(theme).startText}>Amount</Text>
                                            <View style={styles.spaceBwText} />
                                            <Text style={TextStyle(theme).endboldText}>[User-defined]</Text>
                                        </View>
                                    )}


                                </View>
                                <View style={styles.spaceVerticalSmall} />

                                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                                <View style={[styles.columnStyle, { justifyContent: 'center', alignContent: 'center' }]}>
                                    <View>
                                        <Text style={[TextStyle(theme).startText,]}>Make sure to insert the Payment Reference exactly as shown. If missing or incorrect, the top-up may be delayed or rejected.</Text>
                                    </View>
                                </View>

                            </View>
                        )}


                        {!isBenefial && (
                            <>

                                <View style={[
                                    styles.horizontalCardcontainer,
                                    { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                ]}>
                                    <View style={styles.sideMenuRowStyle}>
                                        <View style={styles.spaceVerticalSmall} />
                                        <View>
                                            <Text style={TextStyle(theme).SideHeadingText}>User Details</Text>
                                        </View>
                                    </View>
                                    <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                                    <View style={[styles.columnStyle, { justifyContent: 'center', alignContent: 'center' }]}>
                                        <View>
                                            <Text style={[TextStyle(theme).startText,]}>Please fund your account using the following bank instructions</Text>
                                        </View>
                                    </View>
                                    <View style={styles.spaceVerticalSmall} />
                                    <View style={styles.rowStyle}>
                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.column}>
                                                <Text style={TextStyle(theme).startText}>Beneficiary Name</Text>
                                                <View style={styles.spaceBwText} />

                                                <Text style={TextStyle(theme).endboldText}>{data.username}</Text>
                                            </View>

                                        )}

                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (

                                            <View style={styles.endColumn}>
                                                <Text style={TextStyle(theme).startText}>IBAN</Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}>{data.accountNumber}</Text>
                                            </View>
                                        )}


                                    </View>

                                    <View style={styles.spaceVerticalSmall} />

                                    <View style={styles.rowStyle}>
                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.column}>
                                                <Text style={TextStyle(theme).startText}>Bank Name</Text>
                                                <View style={styles.spaceBwText} />

                                                <Text style={TextStyle(theme).endboldText}>{bankData.bankName}</Text>
                                            </View>

                                        )}

                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (

                                            <View style={styles.endColumn}>
                                                <Text style={TextStyle(theme).startText}></Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}></Text>
                                            </View>
                                        )}


                                    </View>

                                    <View style={styles.spaceVerticalSmall} />

                                    <View style={styles.rowStyle}>
                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.column}>
                                                <Text style={TextStyle(theme).startText}>Bank Address</Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}>{bankData.bankAddress}</Text>
                                            </View>
                                        )}

                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.endColumn}>
                                                <Text style={TextStyle(theme).startText}></Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}></Text>
                                            </View>
                                        )}


                                    </View>

                                    <View style={styles.spaceVerticalSmall} />

                                    <View style={styles.rowStyle}>
                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.column}>
                                                <Text style={TextStyle(theme).startText}>BIC/SWIFT</Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}>{bankData.bankSwiftCode}</Text>
                                            </View>
                                        )}

                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.endColumn}>
                                                <Text style={TextStyle(theme).startText}></Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}></Text>
                                            </View>
                                        )}


                                    </View>
                                    <View style={styles.spaceVerticalSmall} />

                                    <View style={styles.rowStyle}>
                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.column}>
                                                <Text style={TextStyle(theme).startText}>Amount</Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}>[User-defined]</Text>
                                            </View>
                                        )}

                                        {isLoading ? (
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        ) : (
                                            <View style={styles.endColumn}>
                                                <Text style={TextStyle(theme).startText}>Currency</Text>
                                                <View style={styles.spaceBwText} />
                                                <Text style={TextStyle(theme).endboldText}>{bankData.currency}</Text>
                                            </View>
                                        )}


                                    </View>
                                    <View style={styles.spaceVerticalSmall} />

                                    <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                                    <View style={[styles.columnStyle, { justifyContent: 'center', alignContent: 'center' }]}>
                                        <View>
                                            <Text style={[TextStyle(theme).startText,]}>No payment reference is required. Make sure the Beneficiary Name matches your account name.

                                            </Text>
                                        </View>
                                    </View>


                                </View>
                            </>


                        )}







                        <View style={styles.spaceVerticalSmall} />
                        <View style={styles.spaceVerticalSmall} />
                        <View style={styles.spaceVertical} />
                    </ScrollView>

                }



            </View>


        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    noRecordContainer: {
        flex: 1,
        marginTop: 260,
        height: 150,
        width: '95%',
        borderRadius: 15,
        zIndex: 0,
        position: 'absolute',
        backgroundColor: '#F5F5F5', // Adjust based on theme
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5
    },
    spaceWidth: {
        width: 5
    },
    button: {
        backgroundColor: '#FFDD55',
        borderColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
        width: 120,
        paddingHorizontal: 15,
        height: 40,
        borderRadius: 5,
    },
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
        paddingRight: 10,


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
    horizontalCardContainerLog: {
        width: screenWidth * 0.60,
        height: screenHeight * 0.28,
        padding: 20,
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
        justifyContent: 'center'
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
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between', // Space between items
        alignItems: 'center', // Align items vertically in the center
    },
    column: {
        flexDirection: 'column', // Align items horizontally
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
    shimmerBox: {
        width: 120,
        height: 15,
        borderRadius: 5,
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
        padding: 10,
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between', // Space between items
        alignItems: 'center', // Align items vertically in the center
        borderRadius: 10
    }
});