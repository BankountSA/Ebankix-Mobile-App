import { View, Text, StatusBar, Animated, Easing, SafeAreaView, Modal, Image, TouchableOpacity, StyleSheet, ImageBackground, Dimensions, ScrollView, TextInput, BackHandler, Platform, PermissionsAndroid } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import Dropdown from '../../../utils/dropdown';
import SearchBar from '../../../utils/search';
import CustomDatePicker from '../../../utils/datePicker';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { FlatList } from 'react-native-gesture-handler';

import ToastNotification from '../../../utils/toast/toastNotification';
import NoRecordIcon from '../../../styles/commonSVG/support/noRecord';
import { handleAllAccTransaction, handleAllAccTransactionwithFilter } from './allAccTransController';
import DownloadIcon from '../../../styles/commonSVG/download/download';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import { ToastAndroid } from 'react-native';
import { debounce } from "lodash";


const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;



const ListItem = ({ item, isVisible }) => {

    const { theme, isLightTheme } = useTheme();

    const date = new Date(item.createdAt);
    const formattedDate = date.toLocaleString();
    const navigation = useNavigation(); // Initialize navigation

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    const maxLength = 20;

    const formatAmount = (amount) => {
        return Number(amount).toFixed(2);
      };
      
    return (
        <Animated.View style={[styles.horizontalCardContainer, rStyle, { backgroundColor: theme.contentBox }]}>
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Date/Time</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                </View>
                <View style={styles.spaceBwText} />

                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}></Text>
                        <Text style={TextStyle(theme).endboldText}></Text>
                    </View>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Account</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText]}>{item.accNumber}</Text>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />

            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Transaction ID</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText]}>
                        {item.txnId.length > maxLength ? item.txnId.substring(0, maxLength) + "..." : item.txnId}
                    </Text>
                </View>
            </View>

            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Description</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText]}>{item.description}</Text>
                </View>
            </View>

            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Current Balance</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{formatAmount(item.balance)}</Text>
                </View>
                <View style={styles.spaceBwText} />

                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Debit/Credit</Text>
                        <Text style={TextStyle(theme).endboldText}>{formatAmount(item.debitCreditAmt)}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}></Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText]}></Text>
                </View>
                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Action</Text>
                        <View style={styles.spaceBwText} />
                        <TouchableOpacity onPress={() => {
                            navigation.navigate('ViewTransaction', {
                                requestId: item.requestId,
                                subject: item.subject
                            });

                        }}>
                            <View style={styles.actionBg}><Text style={TextStyle(theme).viewButtonText}> View </Text></View>

                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Animated.View>


    );
};

const handleDownloadPDF = async (allAccTransaction) => {
    try {
        if (!allAccTransaction || allAccTransaction.length === 0) {
            ToastAndroid.show("No data available to generate PDF.", ToastAndroid.SHORT);
            return;
        }

        const timestamp = new Date().getTime();
        let filePath = `${RNFS.DownloadDirectoryPath}/All_Account_Transactions_Report_${timestamp}.pdf`;


        const base64Image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPkAAAAyCAYAAACeYH3nAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAoLSURBVHgB7Z09cBRHFsef5D2MJShxdXf2neuqJKW+AAjsVFJ6l0DVORak5wAIuFRSehcAiVMgvgAIzg6B2AFQZTtzSbhcpgx2CdnGGIy1nt+M28zM9td8bq/Uv6otm9XuTG93/7tfv379ZmqYID78+InIzociTz8W2f1BeuPVBZFDyyKzb4sM/iSRSKQSK1NeIt/+X/YaJwj8jfOZ6CORiC8r086PhCBwePFI5MGGyLMtiUQi/thFjrBCELhi94nIN1clEon4M7D+9ekno+/N/V3ktb8lw8OMdA5r/8cfZP4ABf9PuShDJBJxYhf5863ivw8mwvrDKemVg2+JfP5e0dn3/H4UeSTiid1cL3vRfzcG7/b0bOJsWyy+h9keiUS8cDvexg1+gWebxfcQfiQS8aJorjNzf3crWfd+mnmxd78vfpr3+nTEMWM/+WjUooimeiTizUuRI+Cv/pvNnCZYo5fX6X0z847IgXmJRCJ+ZCJH4A/W+41kq8PgdZE/rkokEvEnW5Mzg0+CwN9ci6GtkUhFBukavGyi49giVtyXnx5JZ+DRpywz/uW5cuWKjJuFhQVZXl4uvHf9+nV5/PixdMWRI0fk2LFj6b2rYCvXiRMn0uu2yd27d9NXHu7BvVzl0tVrHW7duiVbW1vOz3Gvcn36lst2D93vrYOuLkfuMfxyfTj87N2Xr/vvDYc/PRxOMsnvG/srafCRcs3Pz/dy70Tow2Sg860ua7m41vb29rBN1tfXR+6TiMSrXLp6beP+5VcikOGFCxe039eV69SpUyOf29zcTH+X6R6Uowl37txJy2m6/rVr1/jY8vTI9tTv/xlN4gmHkT3pdLK4uOg1W7mutbKy0qkF0hf8luPHj0siLuvnmJETAcnZs2elCczuN2/eNFpWlOPSpUtSB9r15MmTxnZJBqjfLIXpkbX4K3EPeq9AR0DoV682i/ffC0JHTAjcZNoC5i3isAmzKlwnmVGNSx4GkqrtQ7vSHqYBfG1trTBATY/M2vGUVyu0vY5tArM668MmTKrQlSBcs3Jbs7cO/CQI3QT3tA0+eXwEXrZUBnJgoeh4I9gFxxsHUfYQVHRXwqOByp2f+/mAANuYNbg/5TCJGdMuWSM2qgMldGa6kAYxE8zedHjbwMTvKM98XcAgcvnyZTl9+vTI3ygf9cogY+sLfI52NAl8dXVVuxQZpGL+4aPiu99cyV7jhpNuxK0fWhI5vCxNYCRtywTLo0ziMkePHvX5etowbXiL8+XRjfR0EDo9HboJkyB0fjticlkvDMQIz3dAbgoDOmXb2NgY+ZsSum2pwG8yzfj0IdOu0nQaIlphe6pX8BdwrPTR+9lJtBcdbtXVxLSealO4VaCDMCPoOu7Fixe9zW1mNlPnD9l0V2tvl8AZ7Ez11CXMtKaB1maKnzt3Lt260+FaDmTBMK//S1KzPWQQ+Bf/DkroNIbOPGLEHucsx711jY4ob9y44XOJ9BrMKpMi9Pza21YmNQi6POxdwr1NywOd15yZnwFah8uxB5nIWYP/9T/J9tm7EjQcWHn4voSA6lQ6mprEbWAKGvF18MCkCN139j5z5sxYZm8dePFZqumgXhE6IHDTgOTaolMUT6Ehcta+HEKp62Vv88z5z4m5vvNBMns/fPleAJlhbA6dthxpbYDIyx2/qiCV0BGzboAY5xpdOaJc4qY9WHuPawllgtn53r172nrlN9m2/FS7+PS10cwwbKnxCmWdTkjrF+eLsfU4CnsWOTM3pi7rIlOnosJDmMXbJkSh0w44onwGLYJCQhM4qHpFzLp1eBsCh/CTRjDgzL5TfO/F11IVPOBTU1O1X3yfdZRJ4FUrftIIxXRXs7ct2qsMM2bdyLKuqdNvMPWrLDnCFzn8/MT+7zGz1wWuCEHo3MPkZbZRJ7KsL3zX1oDAWRJWYSChg2+gvI//6ryEhK3ju2BN1hVN49Z1hLxGV8sltpt0Aw1CJ34hBMdbGcqOxWE7mcbf6gTt2NM/+fLKTLt517gWgTBsl+nSQs8G4i/4FUzHujN515FWXRCi0PFUIxJ1P1NkWZO26hIGZFdfYKlI3VYdpKqlfzLxQvqD9E8Hw8rxprbT9oPJrghF6Fwbz3l+BrRFloXYVq5w1fznfMJfy+yb9E9NGpXKV4EkpkQAKohhUuK628DHO9yl0BE2AtddW+0tm4QeUlvZwlXL+IS/lpmc9E/M3g3SP1EhdV9sv6gOReWatsloqFC9uF3hcjp24YxTR0JdkV4I3RZwojPp+8YWrmqqU9dJtDLm9E88uaR8thyvdleDwa7m2ukBlQWRw0vBmOhUPJ2H/+o6iepY+8VsB+UdNnW8Nmf0Kp5osAWcIC5ExoAxDlzhqvxOJg3dZ6pYIwP5/nbpnZgw0Qe1jaETOg3j23Gq7nlWgS2jvvLdVRF60/tUGUBdSwrlrOs7iMk3XJX+sb29rd3+U+Gvzjodbq4Wc7x9e3M46Ygm3xX5trqA3F6iyQ+my4umyw2WNNCwK3S5zHS5yHTlqpt/zJXXjJxxiRe59xxvrnI1zYmnq1cTycBizS1X7qv0JerN9B3HvZeng3je2QSjmwFUAof9iMucpl5MJmqXLDhOa7WRPccHlgimrTKTf8Pl98Ba0zkYFYN03ZsX+tNPg9uiagNM6K48qVy37Fi6fft2kPHSfeAy3ceFOndtOj2I6Vt1e6oKLmefbemW37LU1aky/XWTzkAOLBaf/82pL5xue+x5Y33PHiF17nEQqtAZeBETDrcydbanfNnyyK7qCld11SlCZzDgSG2eQeq5zoscL/eDjcyrXY5i6/IhCiZYPpD+iUMqWB0Twn4XOYQqdJVYwhYsw4zeluVXNbuqDbXsMG1Lch3Knd86HKTnx5m9yw8yDCVrK2fJCW0lweQb57PBJzIxhCp0Zr2dnR3j9pQSelPqZFd14Vp2lGP0s2CYP5/Pts5Chr18LIwA87xF7FTd2+4LTGST36SNYJm62VV9UNlfTffNDyxZWCt74uyNf7lRzMISGir905v2Pc2qR/G6INlmGXmPqDlmjzxdhlUympfrYmlpSXzK5Ztt1hcldJMXWFcPunLp6rUJzIiUybRW1h0I0ZVLV6946/muzpk2NzfX2E9E21Ju00lG9taxFKbYSCv8hWOdmMfP7mezZl70OOMOL0lv6NI/wV/W9pxjMBLpiJXR8+QzuSeIkgr5u5zAmPEPLUuvMKiQjjm/zff8fhR5JOJJ+Jlh8PDzgIU8u2FlholEQsYu8vKWFTNo37BkKD95tc0EFZHIHsee/qm8XYXYMOFfe0t6IV2T/3/0dFo01SMRb+wiZ21eDnvlaCqvcUHI7YF2PayRyF7GYa7PhvVUFfbyeaRTJBLxxu14m/tHGEKP59wjkVqM7pObwAFGaCnhrn2mikofrvB29vimCYpdj0QCYeUXzrQrqExag8oAAAAASUVORK5CYII=";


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


        const allAccTransactions = allAccTransaction.map(item => `
            <tr>
                <td>${item.createdAt}</td>
                <td>${item.txnId}</td>
                <td>${item.accNumber}</td>
                <td>${item.description}</td>  
                <td>${item.currency}</td> 
                <td>${item.debitCreditAmt}</td> 
                <td>${item.balance}</td> 

   
            </tr>
        `).join('');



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
                <table class="transactions-table">
                    <tr>
                        <th>Date</th>
                        <th>Transaction ID </th>
                        <th>Account Number</th>
                        <th>Description</th>
                        <th>Currency</th>
                        <th>Debit/Credit</th>
                        <th>Current Balance</th>
                    </tr>
                    ${allAccTransactions}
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
        ToastAndroid.show(`Error: ${error.message}`, ToastAndroid.LONG);
    }
};


const useDebounce = (value, delay = 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
};


export default function AllAccountTransaction() {


    const [viewableItems, setViewableItems] = useState([]);
    const toastRef = useRef(null);
    const [data, setData] = useState([]);
    const [selectedFilter, setSelectedFilter] = useState(null);
    const [createTicket, setCreateTicket] = useState(false);
    const [slideAnim] = useState(new Animated.Value(-300));
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const debouncedFromDate = useDebounce(fromDate, 500);
    const debouncedToDate = useDebounce(toDate, 500);


    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };


    useFocusEffect(
        useCallback(() => {
            setFromDate("");
            setToDate("");
            handleAllAccTransaction(setIsLoading, setData, toastRef);
        }, [])
    );



    const handleDateSelection = (selectedDate, type) => {
        console.log("Selected Date:", selectedDate);

        if (type === "from") {
            if (toDate && selectedDate > toDate) {
                toastRef.current?.show("From Date cannot be greater than To Date", "error", 400);
                return;
            }
            setFromDate(selectedDate);
        } else {
            if (fromDate && selectedDate < fromDate) {
                toastRef.current?.show("To Date must be greater than From Date", "error", 400);
                return;
            }
            setToDate(selectedDate);
        }
    };


    useEffect(() => {
        if (debouncedFromDate && !debouncedToDate) {
            console.log("Calling API with From Date:", debouncedFromDate);
            handleAllAccTransactionwithFilter(debouncedFromDate, null, setIsLoading, setData);
        } else if (!debouncedFromDate && debouncedToDate) {
            console.log("Calling API with To Date:", debouncedToDate);
            handleAllAccTransactionwithFilter(null, debouncedToDate, setIsLoading, setData);
        } else if (debouncedFromDate && debouncedToDate) {
            console.log("Calling API with Both Dates:", debouncedFromDate, debouncedToDate);
            handleAllAccTransactionwithFilter(debouncedFromDate, debouncedToDate, setIsLoading, setData);
        }
    }, [debouncedFromDate, debouncedToDate]);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };
        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, [navigation]);


    useEffect(() => {
        if (createTicket) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: 300,
                duration: 300,
                easing: Easing.in(Easing.ease),
                useNativeDriver: true,
            }).start();
        }
    }, [createTicket]);

    const allAccTransaction = data.length
        ? data.map((item) => ({
            createdAt: item.createdAt
                ? new Date(item.createdAt.replace("Z", "")).toLocaleString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true,
                })
                : "Invalid Date",
            txnId: item.txnId,
            accNumber: item.accNumber,
            description: item.description,
            currency: item.currency,
            debitCreditAmt: parseFloat(item.debitCreditAmt) || 0,
            balance: parseFloat(item.balance) || 0,
        }))
        : [{ createdAt: '', txnId: '', accNumber: '', description: '', currency: '', debitCreditAmt: 0, balance: 0 }];


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />
            <ToastNotification ref={toastRef} />

            <View style={styles.container}>
                <View style={styles.spaceVerticalSmall}></View>

                <View style={styles.fullPadding}>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.spaceVerticalSmall} />

                    {data.length > 0 ? (
                        <>

                            <View style={{ justifyContent: "flex-end", alignItems: 'flex-end', paddingHorizontal: 8 }}>
                                <TouchableOpacity onPress={() => {
                                    handleDownloadPDF(allAccTransaction)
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
                            <View style={{ flexDirection: 'row' }}>

                                <View style={{ flex: 1, justifyContent: "center", }}>
                                    <CustomDatePicker
                                        label="Date From"
                                        selectedDate={fromDate}
                                        onSelectDate={(date) => handleDateSelection(date, "from")} />
                                </View>
                                <View style={styles.spaceBwText} />
                                <View style={{ flex: 1, justifyContent: "center", }}>
                                    <CustomDatePicker
                                        label="Date To"
                                        selectedDate={toDate}
                                        onSelectDate={(date) => handleDateSelection(date, "to")} />
                                </View>
                            </View>
                            <View style={styles.spaceVerticalHalf}></View>


                            <View style={styles.flatListContainer}>

                                <FlatList
                                    data={data}
                                    renderItem={({ item }) => (
                                        <ListItem item={item} isVisible={viewableItems.includes(item.id)} />
                                    )}
                                    keyExtractor={(item) => item.id}
                                    onViewableItemsChanged={onViewableItemsChanged}
                                    viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                                    nestedScrollEnabled={true}
                                    showsVerticalScrollIndicator={false}
                                />
                            </View>
                            <View style={styles.spaceVerticalSmall}></View>

                        </>


                    ) : (
                        <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                            <NoRecordIcon width={30} height={30} />
                            <View style={styles.spaceVerticalSmall}></View>
                            <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                        </View>
                    )}

                </View>

            </View>


            {
                !isLoading && (
                    <View></View>
                )
            }
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({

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
    rowButton: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    bottomSheet: {
        position: 'absolute',
        bottom: 0,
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
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    flatListContainer: {
        height: screenHeight * 0.65
    },
    horizontalCardContainer: {
        width: '100%',
        padding: 15,
        height: screenHeight * 0.39,

        borderRadius: 15,
        backgroundColor: '#F5F5F5',
        alignSelf: 'center',
        marginTop: 20,
    },

    container: {
        flex: 1,
    },
    fullPadding: {
        padding: 6
    },

    endRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        alignContent: 'flex-end'
    },
    endColumn: {
        flexDirection: 'column',
        alignItems: 'flex-end',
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
    noRecordContainer: {
        flex: 1,
        marginTop: 300,
        height: 150,
        width: '95%',
        borderRadius: 15,
        zIndex: 0,
        position: 'absolute',
        backgroundColor: '#F5F5F5',
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5
    },

    startText: {
        color: '#000',
        fontWeight: '300',
        fontSize: 11,

        fontFamily: 'DMSans-Regular',
        textAlign: 'left'
    },



    statusBg: {
        backgroundColor: '#40BF6A1A',
        borderColor: '#40BF6A',
        borderRadius: 5,
        paddingLeft: 10,
        paddingEnd: 10,
        paddingTop: 2,
        paddingBottom: 2,
        borderWidth: 1
    },

    actionBg: {
        backgroundColor: '#FFDD55',
        borderColor: '#FFDD55',
        borderRadius: 5,
        paddingHorizontal: 6,
        paddingVertical: 5,
        borderWidth: 1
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

    rowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'

    },

    redirectRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginLeft: 10,
        marginRight: 10,
    },
    redirectRowOne: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginLeft: 15,
        marginRight: 40,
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
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    column: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingLeft: 30,
        paddingTop: 50
    },
    filterMainContainer: {
        flexDirection: 'row',
        padding: 10,
        height: 75,
        justifyContent: 'space-between',


    },
    filterContainer: {
        paddingVertical: 7,
        borderWidth: 2,
        padding: 9,
        justifyContent: 'center', elevation: 3,
        borderColor: "#FFDD55"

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
    minorSpace: {
        width: 5
    },
    spaceVertical: {
        height: 25
    },
    spaceVerticalSmall: {
        height: 5
    },
    spaceVerticalHalf: {
        height: 12
    },
    box: {
        flex: 1,
        justifyContent: 'center',
        resizeMode: 'cover',
    },
    spaceBwText: {
        height: 5
    },
    spaceWidth: {
        width: 5
    },
    profileImgBg: {
        height: 50,
        width: 50,
        borderRadius: 50
    },
    svgBackground: {
        flex: 1,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,  // Ensures the background is behind the content
    },
    subBgBackground: {
        ...StyleSheet.absoluteFillObject, // Makes the SVG cover the entire container
        zIndex: 0,
    },
    cardContainer: {

        aspectRatio: 1, // Ensures a square layout for the card
        position: 'relative', // Enables layering for background and content
    },
    content: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        marginHorizontal: 20,
        zIndex: 1, // Ensures content is above the background
        paddingVertical: 20,
    },


    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
