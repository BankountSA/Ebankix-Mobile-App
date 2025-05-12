import { View, Text, SafeAreaView, StatusBar, Animated, FlatList, Dimensions, StyleSheet, Image, BackHandler, TouchableOpacity, Platform, PermissionsAndroid } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { handleAccBalance } from './accBalanceController';
import TextStyle from '../../../styles/TextStyle/textStyle';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import DownloadIcon from '../../../styles/commonSVG/download/download';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import { ToastAndroid } from 'react-native';
import NoRecordIcon from '../../../styles/commonSVG/support/noRecord';
import ToastNotification from '../../../utils/toast/toastNotification';
import Loader from '../../../utils/loader';


const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.8;
const SPACING = 10;
const FULL_CARD_WIDTH = CARD_WIDTH + SPACING * 2;


const { width: screenWidth } = Dimensions.get('window');
const screenHeight = Dimensions.get('window').height;


const HorizontalScrollCards = ({ data, isLoading, isLightTheme, theme }) => {

    const formatAmount = (amount) => {
        return Number(amount).toFixed(2);
    };

    return (
        <FlatList
            data={data}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={true}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
                <>
                    <View style={[
                        styles.horizontalCardcontainer,
                        { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' }
                    ]}>
                        {isLoading ? (
                            <ShimmerPlaceholder style={styles.shimmerBox} />
                        ) : (
                            <View style={styles.sideMenuRowStyle}>
                                <Text style={TextStyle(theme).SideHeadingText}>{item.currency}</Text>
                            </View>
                        )}

                        <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                        {[
                            { label: 'Total Balance', value: formatAmount(item.totalBalance) },
                            { label: 'Total Pending Transactions', value: item.totalPendingTransaction },
                            { label: 'Future Balance', value: formatAmount(item.futureBalance) },

                        ].map((field, idx) => (
                            <View key={idx} style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>{field.label}</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{field.value}</Text>
                                    </View>
                                )}
                            </View>

                        ))}

                    </View>
                    <View style={{ width: 10 }} />

                </>




            )}
        />
    );
};

const Details = ({ data, isLoading, isLightTheme, theme }) => {

    const formatAmount = (amount) => {
        return Number(amount).toFixed(2);
    };


    return (

        <FlatList
            data={data}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={true}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
                <>
                    <View style={[
                        styles.horizontalCardcontainerTwo,
                        { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' }
                    ]}>

                        {[
                            { label: 'Account Type', value: item?.type || 'N/A' },
                            { label: 'Number of Account', value: item?.accountCount || 'N/A' },
                            { label: 'Currency', value: item?.currency || 'N/A' },
                            { label: 'Total Balance', value: formatAmount(item?.acctotalBalance) || 'N/A' }
                        ].map((field, idx) => (
                            <View key={idx} style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>{field.label}</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{field.value}</Text>
                                    </View>
                                )}
                            </View>
                        ))}
                    </View>
                    <View style={{ width: 10 }} />

                </>


            )}
        />


    );
};


const handleDownloadPDF = async (accSummary) => {
    try {
        if (!accSummary || accSummary.length === 0) {
            ToastAndroid.show("No data available to generate PDF.", ToastAndroid.SHORT);
            return;
        }

        const timestamp = new Date().getTime(); // Unique timestamp
        let filePath = `${RNFS.DownloadDirectoryPath}/All_Account_Balance_Report_${timestamp}.pdf`;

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

        const totalAccBalances = accSummary.map(item => `
            <tr>
                <td>${item.currency}</td>
                <td>${item.totalBalance}</td>
                <td>${item.totalPendingTransaction}</td>
                <td>${item.futureBalance}</td>  
   
            </tr>
        `).join('');

        const accTypes = accSummary.map(acc =>
            acc.accountTypes.map(item => `
                <tr>
                    <td>${item.type}</td>
                    <td>${item.accountCount}</td>
                    <td>${acc.currency}</td>  
                    <td>${item.acctotalBalance}</td>
                </tr>
            `).join('')
        ).join('');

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

                <h2>All Account Balances</h2>
                <table class="accounts-table">
                    <tr>
                        <th>Currency</th>
                        <th>Total Balance</th>
                        <th>Total Pending Transactions</th>
                        <th>Future Balance</th>

                    </tr>
                    ${totalAccBalances}
                </table>

                <table class="transactions-table">
                    <tr>
                        <th>Account Types</th>
                        <th>Number of Accounts</th>
                        <th>Currency</th>
                        <th>Total Balances</th>

                    </tr>
                    ${accTypes}
                </table>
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
        console.log("Error downloading PDF:", error);
        ToastAndroid.show(`Error: ${error.message}`, ToastAndroid.LONG);
    }
};

export default function AllAccountBalance() {
    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const toastRef = useRef(null);



    useFocusEffect(
        useCallback(() => {
            handleAccBalance(setIsLoading, setData, toastRef);
        }, [])
    );
    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };
        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, [navigation]);

    const accSummary = data.length
        ? data.map((item) => ({
            currency: item.currency,
            totalBalance: parseFloat(item.totalBalance) || 0,
            futureBalance: parseFloat(item.futureBalance) || 0,
            totalPendingTransaction: parseFloat(item.totalPendingTransaction) || 0,
            accountTypes: item.accountTypes
                ? item.accountTypes.map((acc) => ({
                    type: acc.type,
                    acctotalBalance: parseFloat(acc.totalBalance) || 0,
                    accountCount: parseInt(acc.accountCount, 10) || 0
                }))
                : []
        }))
        : [{ currency: '', totalBalance: 0, futureBalance: 0, totalPendingTransaction: 0, accountTypes: [] }];


    const flattenedData = data.flatMap(item =>
        item.accountTypes.map(acc => ({
            currency: item.currency,
            type: acc.type,
            acctotalBalance: parseFloat(acc.totalBalance) || 0,
            accountCount: parseInt(acc.accountCount, 10) || 0
        }))
    );




    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar backgroundColor={theme.background} barStyle={isLightTheme ? 'dark-content' : 'light-content'} />
            <Loader visible={isLoading} />
            <ToastNotification ref={toastRef} />

            <View style={{ padding: 5 }}>
                <View style={styles.spaceBwText} />



                {data.length ?
                    <>

                        <View style={{ justifyContent: "flex-end", alignItems: 'flex-end', paddingHorizontal: 8 }}>
                            <TouchableOpacity onPress={() => {
                                handleDownloadPDF(accSummary)
                            }}>
                                <View style={styles.button}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                                        <DownloadIcon />
                                        <View style={styles.spaceWidth} />
                                        <Text style={TextStyle(theme).viewButtonText}>Download</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.spaceVerticalHalf}></View>
                        <HorizontalScrollCards
                            data={data}
                            isLoading={isLoading}
                            isLightTheme={isLightTheme}
                            theme={theme}
                        />
                        <View style={styles.spaceVertical} />
                        <Details
                            data={flattenedData}
                            isLoading={isLoading}
                            isLightTheme={isLightTheme}
                            theme={theme}
                        />
                    </>

                    :

                    <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                        <NoRecordIcon width={30} height={30} />
                        <View style={styles.spaceVerticalSmall}></View>
                        <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                    </View>

                }

            </View>


        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    spaceVerticalSmall: {
        height: 5
    },
    noRecordContainer: {
        flex: 1,
        marginTop: 300,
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
        width: screenWidth * 0.29,
        height: screenHeight * 0.05,
        paddingHorizontal: 15,
        borderRadius: 5,
    },
    spaceVerticalHalf: {
        height: 12
    },
    horizontalCardcontainer: {
        width: screenWidth * 0.65,
        height: screenWidth * 0.55,
        padding: 15,
        borderRadius: 15,
    },
    horizontalCardcontainerTwo: {
        width: screenWidth * 0.70,
        height: screenWidth * 0.60,
        padding: 15,
        borderRadius: 15,
    },
    hrLight: {
        width: '100%',
        height: 0.8,
        backgroundColor: '#CDCDCD',
        marginVertical: 10,
    },
    hrDark: {
        width: '100%',
        height: 0.8,
        backgroundColor: '#444444',
        marginVertical: 10,
    },
    rowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 5
    },
    column: {
        flexDirection: 'column',
    },
    spaceBwText: {
        height: 5
    },
    spaceVertical: {
        height: 12
    },

    shimmerBox: {
        width: 120,
        height: 15,
        borderRadius: 5,
    },
    sideMenuRowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
    },
    card: {
        width: CARD_WIDTH,
        height: 200,
        marginHorizontal: SPACING,
        backgroundColor: '#FFF',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    cardText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
