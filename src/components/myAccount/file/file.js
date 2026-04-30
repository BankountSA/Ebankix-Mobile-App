import { View, Text, StatusBar, Modal, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput } from 'react-native';
import React, { useState, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import { SubmitButton } from '../../../styles/button';
import UploadIcon from '../../../styles/commonSVG/kyc/upload';
import { handleDeleteFile, handleDownloadFile, handleFileConfig, handleFileDetails, handleProofUpload } from './FileController';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import ToastNotification from '../../../utils/toast/toastNotification';
import { Formik } from 'formik';
import FilePickerBottomSheet from '../../../utils/fileUpload';
import ProofImageModal from '../../../utils/viewImage';
import { SafeAreaView } from 'react-native-safe-area-context';
// import RNFetchBlob from 'rn-fetch-blob';
// import { Platform, PermissionsAndroid, Alert } from 'react-native';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

// const requestStoragePermission = async () => {
//   if (Platform.OS === 'android') {
//     try {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
//         {
//           title: 'Storage Permission Required',
//           message: 'App needs access to your storage to download files',
//         }
//       );
//       return granted === PermissionsAndroid.RESULTS.GRANTED;
//     } catch (err) {
//       console.warn(err);
//       return false;
//     }
//   } else {
//     return true;
//   }
// };

// const downloadFile = async (fileUrl) => {
//     const hasPermission = await requestStoragePermission();
//     if (!hasPermission) {
//       Alert.alert('Permission Denied', 'Storage permission is required to download files.');
//       return;
//     }

//     const { config, fs } = RNFetchBlob;
//     const date = new Date();
//     const fileExtension = fileUrl.split('.').pop();
//     const fileName = `file_${Math.floor(date.getTime() + date.getSeconds() / 2)}.${fileExtension}`;
//     const downloadDir = Platform.OS === 'android' ? fs.dirs.DownloadDir : fs.dirs.DocumentDir;
//     const filePath = `${downloadDir}/${fileName}`;

//     const options = {
//       fileCache: true,
//       path: filePath,
//       addAndroidDownloads: {
//         useDownloadManager: true,
//         notification: true,
//         path: filePath,
//         description: 'Downloading file...',
//       },
//     };

//     config(options)
//       .fetch('GET', fileUrl)
//       .then((res) => {
//         Alert.alert('Download Successful', `File saved to ${res.path()}`);
//       })
//       .catch((error) => {
//         console.error(error);
//         Alert.alert('Download Failed', 'An error occurred while downloading the file.');
//       });
//   };

const ListItem = ({ item, isVisible, setLoading, isDeleteOption, setData, toastRef }) => {

    const { theme, isLightTheme } = useTheme();
    const [bounceValueView] = useState(new Animated.Value(1));
    const [bounceValueDownload] = useState(new Animated.Value(1));
    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedProofImage, setSelectedProofImage] = useState('');

    const date = new Date(item.createdAt);
    const formattedDate = date.toLocaleString();
    const navigation = useNavigation();
    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    const handleOpenModal = (imageUrl) => {
        setSelectedProofImage(imageUrl);
        setModalVisible(true);
    };

    const handleCloseModal = () => {
        setModalVisible(false);
        setSelectedProofImage('');
    };

    return (
        // <Animated.View style={[styles.horizontalCardContainerList, {
        //     backgroundColor: theme.contentBox,
        // }, rStyle]}>
        <Animated.View style={[styles.horizontalCardContainer, { backgroundColor: theme.contentBox }]}>

            <View style={styles.row}>
                <View style={styles.column}>
                    <Text style={TextStyle(theme).startText}>Date/Time</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.row}>
                <View style={styles.column}>
                    <Text style={TextStyle(theme).startText}>Name</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText, { width: 260 }]}>{item.proofImage.substring(item.proofImage.lastIndexOf('/') + 1)}
                    </Text>
                </View>
            </View>

            <View style={styles.spaceVerticalSmall} />

            <View style={styles.row}>
                <View style={styles.column}>
                    <Text style={TextStyle(theme).startText}>Size</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{item.proofImageSize}</Text>
                </View>
            </View>

            <View style={styles.spaceVerticalSmall} />

            <View style={styles.endColumn}>
                <Text style={TextStyle(theme).startText}>Action</Text>

                <View style={styles.spaceBwText} />
                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                        onPress={() => handleOpenModal(item.proofImage)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.actionBg}>
                            <Text style={TextStyle(theme).viewButtonText}> View </Text>
                        </View>
                    </TouchableOpacity>
                    <ProofImageModal
                        isVisible={isModalVisible}
                        onClose={handleCloseModal}
                        proofImageUrl={selectedProofImage}
                    />
                    <View style={styles.space} />

                    <TouchableOpacity
                        onPress={() => {
                            const url = item.proofImage;
                            const filename = url.substring(url.lastIndexOf('/') + 1);
                            handleDownloadFile({ filename }, setLoading, toastRef)

                        }}
                        activeOpacity={0.7}
                    >
                        <View style={styles.actionBg}>
                            <Text style={TextStyle(theme).viewButtonText}> Download </Text>
                        </View>
                    </TouchableOpacity>

                    {isDeleteOption === 'yes' && (
                        <>
                            <View style={styles.space} />

                            <TouchableOpacity
                                onPress={() => {
                                    console.log('file id >>>>', item.id);
                                    handleDeleteFile({ fileID: item.id }, setLoading, setData, toastRef);
                                }}
                                activeOpacity={0.7}
                            >
                                <View style={styles.actionBg}>
                                    <Text style={TextStyle(theme).viewButtonText}> Delete </Text>
                                </View>
                            </TouchableOpacity>
                        </>
                    )
                    }
                </View>

            </View>
        </Animated.View>
    );
};

export default function Files() {

    const [viewableItems, setViewableItems] = useState([]);

    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);
    const [selectedFieldName, setSelectedFieldName] = useState("profile_image");
    const [isSheetVisible, setSheetVisible] = useState(false);
    const toastRef = useRef(null);
    const isPickingMedia = useRef(false);
    const [isDeleteOption, setIsDeleteOption] = useState(null);
    const [isImageModalVisible, setImageModalVisible] = useState(false);

    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedProofImage, setSelectedProofImage] = useState('');

    useFocusEffect(
        useCallback(() => {
            console.log("Fetching files...");
            handleFileDetails(setIsLoading, setData, toastRef);
            handleFileConfig(setIsDeleteOption, toastRef)
        }, [])
    );

    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };

    const handleOpenModal = (imageUrl) => {
        setSelectedProofImage(imageUrl);
        setModalVisible(true);
    };

    const handleCloseModal = () => {
        setModalVisible(false);
        setSelectedProofImage('');
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />

            <ToastNotification ref={toastRef} />

            <View style={styles.spaceVerticalSmall} />
            <View style={styles.spaceVerticalSmall} />

            <View style={styles.spaceVerticalSmall}></View>

            <Formik
                initialValues={{ proof_image: null }}
                onSubmit={(values, { resetForm }) => {
                    console.log("Form Submitted", values);

                    if (!values.proof_image) {
                        toastRef.current?.show("Please select a file before submitting", 'error', 400);
                        return;
                    }

                    handleProofUpload(
                        { proof_image: values.proof_image },
                        () => {
                            console.log("Form Reset");
                            resetForm();
                        },
                        setIsLoading,
                        navigation,
                        toastRef,
                        setData
                    );
                }}
            >
                {({ setFieldValue, values, handleSubmit }) => (
                    <>
                        <View style={[
                            styles.cardContainer,
                            { backgroundColor: isLightTheme ? '#FFFFFF' : '#1D1D1D' },
                        ]}>
                            <View style={styles.spaceVerticalSmall} />

                            <TouchableOpacity
                                onPress={() => {
                                    console.log("Upload Button Pressed");
                                    setSelectedFieldName("proof_image");
                                    setSheetVisible(true);
                                }}
                            >
                                {values.proof_image ? (
                                    <TouchableOpacity onPress={() => handleOpenModal(values.proof_image.uri)}>
                                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>

                                            <Text
                                                style={[TextStyle(theme).startText, { justifyContent: "center", alignItems: 'center' }]}

                                            >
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
                        <Text style={TextStyle(theme).startText}>(Allowed file extensions: pdf, doc, jpeg, png, jpg. Maximum file size: 5 MB)</Text>
                        <View style={styles.spaceVerticalSmall} />
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <SubmitButton
                                onPress={handleSubmit}
                                title="Save"
                            />
                        </View>
                    </>
                )}
            </Formik>

            <View style={styles.spaceVerticalSmall} />
            <View style={styles.flatListContainer}>
                <FlatList
                    data={data}
                    renderItem={({ item, index }) => (
                        <ListItem item={item} isVisible={viewableItems.includes(item.userId)} setLoading={setIsLoading} isDeleteOption={isDeleteOption} setData={setData} toastRef={toastRef} />
                    )}
                    keyExtractor={(item, index) => `user-${item.userId}-${index}`}
                    onViewableItemsChanged={onViewableItemsChanged}
                    viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                    nestedScrollEnabled={true}
                    showsVerticalScrollIndicator={true}
                />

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
    flatListContainer: {
        height: screenHeight * 0.60,
    },
    horizontalCardContainer: {
        width: screenWidth * 0.92,
        padding: 15,
        borderRadius: 10,
        marginTop: 20,

    },
    horizontalCardContainerList: {
        width: '100%',
        padding: 15,
        borderRadius: 15,
        backgroundColor: '#F5F5F5', // Adjust based on theme
        alignSelf: 'center',
        marginTop: 20,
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
        paddingEnd: 10,
        paddingTop: 3,
        paddingBottom: 3,
        borderWidth: 1
    },
    statusText: {
        color: '#00C48D',
        fontFamily: 'DMSans-Regular',
        fontWeight: 'bold',
        fontSize: 12
    },

    cardContainer: {
        width: screenWidth * 0.90,
        padding: 15,
        borderRadius: 15,
        borderColor: '#848484',
        borderWidth: 1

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
        justifyContent: 'space-around'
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
        height: 8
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