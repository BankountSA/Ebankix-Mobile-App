import { View, Text, StatusBar, SafeAreaView, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler, Modal } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../context/ThemeProvider';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../utils/loader';
import TextStyle from '../../styles/TextStyle/textStyle';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { handleCardDetails, handleCardList, handleRequestCard } from './cardController';
import ToastNotification from '../../utils/toast/toastNotification';
import CreateTicketIcon from '../../styles/commonSVG/support/createIcon';
import { SelectList } from "react-native-dropdown-select-list";
import { CancelButton, SubmitButton } from '../../styles/button';
import * as Animatable from 'react-native-animatable'
import { useRoute } from '@react-navigation/native';
import NoRecordIcon from '../../styles/commonSVG/support/noRecord';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;




const ListItem = ({ item, isVisible, isLoading }) => {
    const { theme } = useTheme();
    const date = new Date(item.createdAt);
    const formattedDate = date.toLocaleString();

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    return (

        <>
            <Animatable.View
                animation="bounceIn"
                duration={500}
                delay={100}
                style={[styles.horizontalCardcontainer, { backgroundColor: theme.contentBox }]}
            >
                <View style={styles.rowStyle}>

                    <View style={styles.column}>
                        <Text style={TextStyle(theme).startText}>Card Number</Text>
                        <View style={styles.spaceBwText} />

                        <Text style={TextStyle(theme).endboldText}>{item.cardNumber}</Text>
                    </View>




                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Expiration Date</Text>
                        <View style={styles.spaceBwText} />
                        <Text style={TextStyle(theme).endboldText}>{item.expireMonth}/{item.expireYear}</Text>
                    </View>



                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>

                    <View style={styles.column}>
                        <Text style={TextStyle(theme).startText}>Currency</Text>
                        <View style={styles.spaceBwText} />
                        <Text style={TextStyle(theme).endboldText}>{item.currency}</Text>
                    </View>



                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Card Holder</Text>
                        <View style={styles.spaceBwText} />
                        <Text style={TextStyle(theme).endboldText}>{item.userName}</Text>
                    </View>

                </View>


            </Animatable.View>

            <View style={styles.spaceVerticalSmall}></View>

        </>


    );
};


export default function CardDetails() {

    const [data, setData] = useState([]);
    const [cardData, setCardData] = useState([]);
    const [userDatas, setUserDatas] = useState([]);

    const route = useRoute();


    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const toastRef = useRef(null);
    const [isCardVisible, setIsCardVisible] = useState(false);

    const [selected, setSelected] = useState(null);

    const [viewableItems, setViewableItems] = useState([]);

    // useEffect(() => {
    //     const fetchDataAndShowModal = async () => {
    //         if (route.params?.showModal) {
    //             await handleCardDetails(setIsLoading, setUserDatas, setCardData, toastRef);
    //             setIsCardVisible(true);  // Show modal if navigated with showModal=true
    //         }
    //     };

    //     fetchDataAndShowModal();
    // }, [route.params]);


    const onViewableItemsChanged = useCallback(({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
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
        const fetchData = async () => {
            setIsLoading(true);
            await handleCardList(setIsLoading, setData, toastRef);
        };

        fetchData();
    }, []);




    const cardOptions = cardData.length
        ? cardData.map((item) => ({
            key: item.id,
            value: item.type,
            label: item.type
        }))
        : [{ key: '0', label: 'No Card found', value: '0' }];




    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            {/* <Loader visible={isLoading} /> */}

            <ToastNotification ref={toastRef} />

            <View style={styles.fullPadding}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>

                    <Text style={TextStyle(theme).title}>Card Details</Text>
                </View>
                <View style={styles.spaceVerticalSmall}></View>

                {/* <View style={{ justifyContent: "flex-end", paddingHorizontal: 8, alignItems: 'flex-end' }}>
                    <TouchableOpacity onPress={async () => {
                        //setIsLoading(true);
                        await handleCardDetails(setIsLoading, setUserDatas, setCardData, toastRef);
                        setIsCardVisible(true);
                    }}>
                        <View style={styles.button}>
                            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                                <CreateTicketIcon />
                                <View style={styles.spaceWidth} />
                                <Text style={TextStyle(theme).viewButtonText}>New Card</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                </View>
                <View style={styles.spaceVerticalSmall}></View> */}

                {isLoading ?
                    (
                        <View>
                            {Array(4).fill({}).map((_, index) => (
                                <View key={index}>
                                    <Animated.View style={[styles.horizontalCardcontainer, { backgroundColor: theme.contentBox }]}>
                                        <View style={styles.rowStyle}>
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        </View>
                                        <View style={styles.spaceVerticalSmall} />
                                        <View style={styles.rowStyle}>
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        </View>
                                        <View style={styles.spaceVerticalSmall} />
                                        <View style={styles.rowStyle}>
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        </View>
                                        <View style={styles.spaceVerticalSmall} />
                                        <View style={styles.rowStyle}>
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                            <ShimmerPlaceholder style={styles.shimmerBox} />
                                        </View>
                                    </Animated.View>
                                    <View style={styles.spaceVerticalSmall} />
                                </View>
                            ))}
                        </View>


                    ) :
                    data.length === 0 ?
                        (
                            <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                                <NoRecordIcon width={30} height={30} />
                                <View style={styles.spaceVerticalSmall}></View>
                                <Text style={TextStyle(theme).noRecord}>No Card Avilable</Text>
                            </View>
                        ) :
                        (

                            <FlatList
                                data={data}
                                renderItem={({ item }) => (
                                    <ListItem
                                        item={item}
                                        isVisible={viewableItems.includes(item.id)}
                                        isLoading={isLoading}
                                    />
                                )}
                                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                                onViewableItemsChanged={onViewableItemsChanged}
                                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                                nestedScrollEnabled={true}
                                showsVerticalScrollIndicator={false}
                            />

                        )
                }






                <Modal visible={isCardVisible} transparent animationType="fade">
                    <View style={styles.modalOverlay}>
                        <View style={[styles.modalContent, { backgroundColor: theme.background }]}>

                            <Text style={[TextStyle(theme).editProfileText, { color: theme.text.heading }]}>Username</Text>
                            <TextInput
                                style={[TextStyle(theme).input, { width: screenWidth * 0.70 }]}
                                value={userDatas?.name ?? ""}
                                editable={false}
                                selectionColor="#ffdd55"
                            />
                            <SelectList
                                setSelected={(val) => setSelected(val)}
                                data={cardOptions}
                                placeholder="Select card type"

                                search={false}
                                boxStyles={{
                                    borderColor: 'transparent',
                                    backgroundColor: theme.swipeBorder,
                                    color: theme.inputBox,
                                }}
                                dropdownStyles={{
                                    borderColor: theme.black,
                                    backgroundColor: theme.inputBox,
                                }}
                                dropdownTextStyles={{
                                    color: theme.text.heading,
                                }}

                            />

                            <View style={styles.spaceVertical} />


                            <View style={{ justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                                <CancelButton onPress={() => setIsCardVisible(false)}
                                    title="Cancel" />
                                <View style={styles.spaceWidth} />
                                <View style={styles.spaceWidth} />



                                <SubmitButton onPress={() => {

                                    handleRequestCard({ cardtype: selected }, setIsLoading, toastRef);
                                    setIsCardVisible(false);

                                }} title="Submit" />
                            </View>


                        </View>
                    </View>
                </Modal>

            </View>
            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    closeButton: {
        alignSelf: 'flex-end',
        padding: 5,
    },
    closeButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        borderRadius: 10,
        width: '80%',
        padding: 20,
    },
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
    neumorphicWrapper: {
        width: screenWidth * 0.92,
        borderRadius: 15,
        backgroundColor: '#E0E5EC', // Soft UI background
        shadowColor: '#FFFFFF', // Light top-left shadow
        shadowOffset: { width: -6, height: -6 },
        shadowOpacity: 1,
        shadowRadius: 6,
        elevation: 6, // Android compatibility
    },
    horizontalCardcontainer: {
        width: '100%',
        padding: 20,
        borderRadius: 15,
        backgroundColor: '#E0E5EC', // Card background
        shadowColor: '#A3B1C6', // Dark bottom-right shadow
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 1,
        shadowRadius: 6,
        elevation: 6,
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