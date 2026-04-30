import { View, Text, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import { activityLog, handleUserDetails } from '../../myAccount/summary/summaryController';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { handleViewTransaction } from './viewTransactionController';
import LightBackIcon from '../../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../../styles/commonSVG/dark/darkBack';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import ToastNotification from '../../../utils/toast/toastNotification';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function ViewTransaction({ route }) {

    const { requestId, subject } = route.params;

    const toastRef = useRef(null);

    const [data, setData] = useState([]);
    const [viewableItems, setViewableItems] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const [isOwtDetail, setIsOwtDetail] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                await Promise.all([
                    console.log('requestId==>', requestId),
                    console.log('subject==>', subject),

                    handleViewTransaction({ requestId, subject }, setData, handleShowOwtDetail, setIsLoading, toastRef),
                ]);
            } catch (error) {
                console.log("Error fetching data:", error);
            }

            setIsLoading(false);
        };

        fetchData();
    }, []);

    const handleShowOwtDetail = () => {
        setIsOwtDetail(true);
    };

    useEffect(() => {
        console.log("Updated Data:", data);
    }, [data]);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };
        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, [navigation]);

    const date = new Date(data[0]?.transaction?.createdAt);
    const formattedDate = date.toLocaleString();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <ToastNotification ref={toastRef} />

            <View style={styles.Container}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                    >

                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>

                    <View style={{ paddingLeft: moderateScale(60), top: moderateScale(5) }}>
                        <Text style={TextStyle(theme).title}>Transaction Details</Text>
                    </View>
                </View>

                {!isOwtDetail ? (
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.spaceVerticalSmall}></View>
                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Transaction</Text>
                                    </View>
                                )}

                            </View>

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Transaction ID</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.txnId}</Text>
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
                                        <Text style={TextStyle(theme).startText}>Date/Time</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Amount</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.amount}</Text>
                                    </View>
                                )}

                            </View>

                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Debit/Credit</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.debitCredit}</Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Description</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.description}</Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Request ID</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.id}</Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Supporting Documentation</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.supportDocument !== null ? 'Yes' : 'No'}</Text>

                                    </View>
                                )}
                            </View>

                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}></Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}></Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Status</Text>
                                        <View style={styles.spaceBwText} />
                                        {data[0]?.transaction?.status == 1 ? (
                                            <View style={styles.statusBg}>
                                                <Text style={TextStyle(theme).greenStatus}>Executed</Text>
                                            </View>
                                        ) : (
                                            <View style={styles.statusBgPending}>
                                                <Text style={TextStyle(theme).statusText}>Pending</Text>
                                            </View>
                                        )}

                                    </View>
                                )}
                            </View>
                        </View>
                        <View style={styles.spaceVerticalSmall}></View>
                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Sender Account</Text>
                                    </View>
                                )}

                            </View>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Account Number</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.fromAccount?.accountNumber}</Text>
                                    </View>
                                )}
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Account Type</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.fromAccount?.accountType}</Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Currency</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.fromAccount?.currency}</Text>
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
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVertical} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Profile</Text>
                                    </View>
                                )}

                            </View>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>First Name</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.fromUser?.firstName}</Text>
                                    </View>
                                )}
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Last Name</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.fromUser?.lastName}</Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Company Name</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.fromUser?.companyName != null ? data[0]?.fromUser?.companyName : '----'}</Text>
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

                        </View>
                        <View style={styles.spaceVerticalSmall}></View>
                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Recipient Account</Text>
                                    </View>
                                )}

                            </View>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Account Number</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.toAccount?.accountNumber}</Text>
                                    </View>
                                )}
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Account Type</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.toAccount?.accountType}</Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Currency</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.toAccount?.currency}</Text>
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
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVertical} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Profile</Text>
                                    </View>
                                )}

                            </View>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>First Name</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.toUser?.firstName}</Text>
                                    </View>
                                )}
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Last Name</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.toUser?.lastName}</Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Company Name</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.toUser?.companyName != null ? data[0]?.toUser?.companyName : '----'}</Text>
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

                        </View>
                        <View style={styles.spaceVertical} />

                    </ScrollView>

                ) : (
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.spaceVerticalSmall}></View>
                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Transaction</Text>
                                    </View>
                                )}

                            </View>

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Transaction ID</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.txnId}</Text>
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
                                        <Text style={TextStyle(theme).startText}>Date/Time</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Amount</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.amount}</Text>
                                    </View>
                                )}

                            </View>

                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Debit/Credit</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.debitCredit}</Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Description</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.description}</Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Request ID</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.id}</Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Supporting Documentation</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.supportDocument !== null ? 'Yes' : 'No'}</Text>

                                    </View>
                                )}
                            </View>

                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}></Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}></Text>
                                    </View>
                                )}

                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.endColumn}>
                                        <Text style={TextStyle(theme).startText}>Status</Text>
                                        <View style={styles.spaceBwText} />
                                        {data[0]?.transaction?.status == 1 ? (
                                            <View style={styles.statusBg}>
                                                <Text style={TextStyle(theme).greenStatus}>Executed</Text>
                                            </View>
                                        ) : (
                                            <View style={styles.statusBgPending}>
                                                <Text style={TextStyle(theme).statusText}>Pending</Text>
                                            </View>
                                        )}

                                    </View>
                                )}
                            </View>

                        </View>
                        <View style={styles.spaceVerticalSmall}></View>
                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Beneficiary Bank</Text>
                                    </View>
                                )}

                            </View>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>SWIFT / BIC</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.bankSwiftCode}</Text>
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
                                        <Text style={TextStyle(theme).startText}>Name</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.bankName}</Text>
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
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.bankAddress}</Text>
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
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.bankLocation}</Text>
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
                                        <Text style={TextStyle(theme).startText}>Country</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.bankCountry}</Text>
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

                        </View>
                        <View style={styles.spaceVerticalSmall}></View>
                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Beneficiary Customer</Text>
                                    </View>
                                )}

                            </View>

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Name</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.customerName}</Text>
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
                                        <Text style={TextStyle(theme).startText}>Address Line 1</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.customerAddress1}</Text>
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
                                        <Text style={TextStyle(theme).startText}>City</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.customerCity}</Text>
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
                                        <Text style={TextStyle(theme).startText}>State/Province/Region</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.customerState}</Text>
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
                                        <Text style={TextStyle(theme).startText}>Country</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.customerCountry}</Text>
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
                                        <Text style={TextStyle(theme).startText}>Acc#/IBAN</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.accIban}</Text>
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

                        </View>
                        <View style={styles.spaceVerticalSmall}></View>

                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (

                                    <View>
                                        <Text style={TextStyle(theme).SideHeadingText}>Additional Information</Text>
                                    </View>
                                )}

                            </View>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.spaceBwText} />
                            <View style={styles.rowStyle}>
                                {isLoading ? (
                                    <ShimmerPlaceholder style={styles.shimmerBox} />
                                ) : (
                                    <View style={styles.column}>
                                        <Text style={TextStyle(theme).startText}>Ref Message</Text>
                                        <View style={styles.spaceBwText} />

                                        <Text style={TextStyle(theme).endboldText}>{data[0]?.transaction?.refMessage}</Text>
                                    </View>
                                )}

                            </View>
                            <View style={styles.spaceVerticalSmall} />

                        </View>

                        <View style={styles.spaceVertical} />

                    </ScrollView>
                )}

            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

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
    statusBgPending: {
        backgroundColor: '#FFD7001A',  // Light transparent yellow  
        borderColor: '#FFC107',  // Bright yellow border  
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
    horizontalCardContainerLog: {
        width: screenWidth * 0.80,
        height: screenHeight * 0.45,
        padding: 20,
        borderRadius: 15,
    },
    Container: {
        padding: 20,
        height: screenHeight * 0.95,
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
