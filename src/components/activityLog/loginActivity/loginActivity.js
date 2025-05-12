import { View, Text, StatusBar, SafeAreaView, Image, TouchableOpacity, StyleSheet, ImageBackground, Dimensions, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import TextStyle from '../../../styles/TextStyle/textStyle';

import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { FlatList } from 'react-native-gesture-handler';
import { activityLog } from '../activityLogController';
import Toast from 'react-native-toast-message';
import ToastNotification from '../../../utils/toast/toastNotification';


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

 

    return (
        <Animated.View style={[styles.horizontalCardContainer, rStyle, {backgroundColor: theme.contentBox}]}>
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Device</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{item.type}</Text>
                </View>
                <View style={styles.spaceBwText} />
                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Date & Time</Text>
                        <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Location</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{item.location}</Text>
                </View>
                <View style={styles.spaceBwText} />
                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>IP</Text>
                        <Text style={TextStyle(theme).endboldText}>{item.ip}</Text>
                    </View>
                </View>
            </View>
        </Animated.View>
    );
};


export default function LoginActivity() {


    const [viewableItems, setViewableItems] = useState([]);
    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);

    const toastRef = useRef(null);


    useEffect(() => {
        activityLog(setData, setIsLoading, toastRef);
    }, []);

    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };

   return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <ToastNotification ref={toastRef} />

            <View style={styles.container}>
                <View style={styles.fullPadding}>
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

                </View>
                <View style={styles.spaceVertical} />


            </View>

            {/* {
                !isLoading && (
                    <View></View>
                )
            } */}
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    flatListContainer: {
        height: screenHeight * 0.92
    },
    horizontalCardContainer: {
        width: '100%',
        padding: 15,
        borderRadius: 15,
        backgroundColor: '#F5F5F5', // Adjust based on theme
        alignSelf: 'center',
        marginTop: 20,
    },

    container: {
        flex: 1,
        //   padding:15
    },
    fullPadding: {
        padding: 5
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
        paddingHorizontal: 5,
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
        flexDirection: 'row', // Align items horizontally
        justifyContent: 'space-between', // Space between items
        alignItems: 'center', // Align items vertically in the center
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
        justifyContent: 'space-between'

    },
    filterContainer: {
        paddingVertical: 7,
        borderWidth: 2,
        padding: 12,
        justifyContent: 'center'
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
    box: {
        flex: 1,
        justifyContent: 'center',
        resizeMode: 'cover',
    },
    spaceBwText: {
        height: 5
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
