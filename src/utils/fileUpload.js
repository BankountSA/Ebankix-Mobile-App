import React, { useRef, useEffect } from "react";
import { View, Text, Modal, Animated, TouchableOpacity, Platform } from "react-native";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import DocumentPicker from "react-native-document-picker";
import TextStyle from "../styles/TextStyle/textStyle";
import { useTheme } from "../context/ThemeProvider";
import RNFS from 'react-native-fs';
import { check, request, PERMISSIONS, RESULTS } from "react-native-permissions";
import { AppState } from "react-native";

const FilePickerBottomSheet = ({ isVisible, onClose, onFileSelect, setFieldValue, fieldName, isPickingMedia }) => {
    const { theme } = useTheme();
    const slideAnim = useRef(new Animated.Value(300)).current;

    useEffect(() => {
        if (isVisible) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: 300,
                duration: 200,
                useNativeDriver: true,
            }).start();
        }
    }, [isVisible]);

    const requestStoragePermission = async () => {
        if (Platform.OS === "android") {
            const permissions = Platform.Version >= 33
                ? [
                    PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
                    PERMISSIONS.ANDROID.READ_MEDIA_VIDEO,
                    PERMISSIONS.ANDROID.READ_MEDIA_AUDIO,
                ]
                : [PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE, PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE];

            const statuses = await Promise.all(permissions.map(check));
            if (statuses.includes(RESULTS.DENIED)) {
                const granted = await Promise.all(permissions.map(request));
                return granted.every(status => status === RESULTS.GRANTED);
            }
            return statuses.every(status => status === RESULTS.GRANTED);
        }
        return true; // iOS doesn't need extra permissions
    };


    const checkPermissions = async () => {
        const cameraPermission = await check(PERMISSIONS.ANDROID.CAMERA);
        const storagePermission = await check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
        console.log('Camera Permission:', cameraPermission);
        console.log('Storage Permission:', storagePermission);
    };


    const requestCameraPermission = async () => {
        const permission = Platform.OS === "ios" ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
        const result = await check(permission);
        if (result === RESULTS.DENIED) {
            const granted = await request(permission);
            return granted === RESULTS.GRANTED;
        }
        return result === RESULTS.GRANTED;
    };



    const saveImageToCache = async (fileUri) => {
        if (!fileUri.startsWith("content://")) return fileUri;
        try {
            const fileName = `image_${Date.now()}.jpg`;
            const destPath = `${RNFS.CachesDirectoryPath}/${fileName}`;
            await RNFS.copyFileAssets(fileUri, destPath);
            return `file://${destPath}`;
        } catch (error) {
            console.error("Error copying file:", error);
            return null;
        }
    };



    const handleFileSelection = async (type) => {
        console.log(`📸 Handling selection for: ${type}`);
        isPickingMedia.current = true;  // Prevents logout while media picker is open
        console.log("isPickingMedia set to true");

        let result = null;

        try {
            onClose();  

            if (type === "camera") {
                const permissionGranted = await requestCameraPermission();
                if (!permissionGranted) {
                    console.log("🚨 Camera permission denied.");
                    isPickingMedia.current = false;
                    return;
                }
                console.log("📷 Launching Camera...");
                result = await launchCamera({ mediaType: "photo", quality: 1 });
            }

            if (type === "gallery") {
                const permissionGranted = await requestStoragePermission();
                if (!permissionGranted) {
                    console.log("🚨 Gallery permission denied.");
                    isPickingMedia.current = false;
                    return;
                }
                console.log("🖼️ Launching Gallery...");
                result = await launchImageLibrary({ mediaType: "photo", quality: 1 });
            }

            console.log("📷 Media selection result:", result);

            if (!result.didCancel && result.assets && result.assets.length > 0) {
                console.log("✅ File selected:", result.assets[0].uri);

                onFileSelect(result.assets[0].uri); 

            }

        } catch (error) {
            console.error("❌ Error in media selection:", error);
        }

        const subscription = AppState.addEventListener("change", (nextAppState) => {
            if (nextAppState === "active") {
                console.log("✅ App is active again. Resetting isPickingMedia.");
                isPickingMedia.current = false;
                subscription.remove(); // Cleanup event listener
            }
        });
    };







    return (
        <Modal visible={isVisible} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <Animated.View style={[styles.bottomSheet, { transform: [{ translateY: slideAnim }], backgroundColor: theme.background }]}>
                    <Text style={TextStyle(theme).LogoutText}>Choose a File</Text>

                    <View style={styles.buttonRow}>
                        <TouchableOpacity
                            onPress={() => {
                                console.log("Camera button pressed");
                                handleFileSelection("camera");
                            }}
                            style={[
                                styles.button,
                            ]}
                        >
                            <Text style={styles.buttonText}>Take Photo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                                console.log("Gallery button pressed");
                                handleFileSelection("gallery");
                            }}
                            style={[
                                styles.button,
                            ]}
                        >
                            <Text style={styles.buttonText}>From Gallery</Text>
                        </TouchableOpacity>
                    </View>

                </Animated.View>
            </View>
        </Modal>

    );
};

const styles = {
    buttonRow: {
        flexDirection: "row", // ✅ Align buttons in a row
        justifyContent: "space-between", // ✅ Space between buttons
        alignItems: "center",
        marginVertical: 10,
    },
    button: {
        backgroundColor: "#FD5",  // ✅ Yellow shade color
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        flex: 1,  // ✅ Make buttons flexible
        marginHorizontal: 5, // ✅ Add spacing between buttons
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,  // ✅ Adds shadow for Android
    },
    buttonText: {
        color: "#000",  // ✅ Black text for contrast
        fontSize: 16,
        fontFamily: 'DMSans-Medium',
        textAlign: "center",
    },
    disabledButton: {
        backgroundColor: "#DDD",  // ✅ Gray when disabled
    },
    space: { height: 10 },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "flex-end",
    },
    bottomSheet: {
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        alignItems: "center",
    },
    rowButton: {
        width: "100%",
        flexDirection: "column",
        alignItems: "center",
    },
    option: {
        padding: 15,
        width: "100%",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#ccc",
    },
    optionText: {
        fontSize: 18,
        color: "#000",
    },
};

export default FilePickerBottomSheet;
