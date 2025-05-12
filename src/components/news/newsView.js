import { View, Text, StatusBar, SafeAreaView, Image, TouchableOpacity, useWindowDimensions, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../utils/loader';

import NavigateIcon from '../../styles/commonSVG/transfer/navigate';

import { handleNews } from './newsController';
import RenderHTML from 'react-native-render-html';
import { SharedElement } from 'react-navigation-shared-element';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';

import { SharedTransition, withSpring } from 'react-native-reanimated';
import ToastNotification from '../../utils/toast/toastNotification';


const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const customTransition = SharedTransition.custom((values) => {
    'worklet';
    return {
        height: withSpring(values.targetHeight),
        width: withSpring(values.targetWidth),
        originX: withSpring(values.targetOriginX),
        originY: withSpring(values.targetOriginY),
    };
});

export default function News() {


    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const toastRef = useRef(null);

    const { width } = useWindowDimensions();


    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            handleNews(setIsLoading, setData, toastRef);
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

    const getPreviewContent = (htmlContent) => {
        const plainText = htmlContent.replace(/<[^>]+>/g, '');
        return plainText.length > 20 ? plainText.substring(0, 20) + '.....' : plainText;
    };


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />

            <ToastNotification ref={toastRef} />
            <View style={styles.fullPadding}>
                <View style={styles.header}>

                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>Latest News</Text>
                </View>
                <View style={styles.spaceVerticalSmall}></View>

                <FlatList

                    data={isLoading ? Array(3).fill({}) : data}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                    renderItem={({ item }) => {
                        const date = new Date(item.createdAt);
                        const formattedDate = date.toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                        });

                        return (
                            isLoading ? (
                                <View>
                                    <Animated.View style={[styles.horizontalCardcontainer, { backgroundColor: theme.contentBox }]}>
                                        <View style={styles.rowStyle}>
                                            <ShimmerPlaceholder style={styles.shimmerBoxSquare} />
                                            <View style={{ flexDirection: 'column', justifyContent: 'space-evenly' }}>
                                                <View style={styles.spaceVerticalSmall} />
                                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                                <View style={styles.spaceVerticalSmall} />
                                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                                <View style={styles.spaceVerticalSmall} />
                                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                                <View style={styles.spaceVerticalSmall} />
                                            </View>
                                        </View>



                                    </Animated.View>
                                    <View style={styles.spaceVerticalSmall} />
                                </View>


                            ) :

                                (
                                    <View>
                                        <TouchableOpacity
                                            onPress={() => navigation.navigate('NewsDetail', { article: item })}
                                            style={{ flexDirection: 'row', alignItems: 'center' }}
                                        >
                                            <View style={[
                                                styles.horizontalCardcontainer,
                                                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                            ]}>
                                                <View style={styles.sideMenuRowStyle}>
                                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                        <Animated.Image
                                                            source={{ uri: item.imageUpload }}

                                                            style={{ width: 80, height: 80 }}
                                                            sharedTransitionTag={`newsImage-${item.id}`}
                                                            sharedTransitionStyle={customTransition} // add this to both elements on both screens
                                                        />
                                                        {/* <SharedElement id={`newsImage-${item.id}`}>
                                                            <Image
                                                                source={{ uri: item.imageUpload }}
                                                                style={{ width: 100, height: 100, borderRadius: 5 }}
                                                            />
                                                        </SharedElement> */}

                                                        <View style={styles.space} />
                                                        <View>
                                                            <Text style={[TextStyle(theme).SideHeadingText, { width: 190 }]}>
                                                                {getPreviewContent(item.title)}
                                                            </Text>
                                                            <View style={styles.spaceBwText} />
                                                            <Text style={TextStyle(theme).startText}>{formattedDate}</Text>
                                                            <View style={styles.spaceVerticalSmall} />
                                                            <Text style={TextStyle(theme).newsSub}>
                                                                {getPreviewContent(item.content)}
                                                            </Text>
                                                        </View>
                                                    </View>
                                                    <NavigateIcon />
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        <View style={styles.spaceVerticalSmall} />
                                    </View>
                                )

                        );
                    }}
                />
            </View>
            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    shimmerBox: {
        width: 200,
        height: 15,
        borderRadius: 5,
    },
    shimmerBoxSquare: {
        width: 80,
        height: 80,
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
        padding: 15,
        height: screenHeight * 0.95,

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
        padding: 20,
        borderRadius: 10,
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
        justifyContent: 'space-between'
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
    }
});