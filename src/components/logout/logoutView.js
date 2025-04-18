import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, Button, Animated } from 'react-native';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import { CancelButton, SubmitButton } from '../../styles/button';

const Logout = ({ isVisible, onClose, onLogout }) => {
    const [slideAnim] = useState(new Animated.Value(300));
    const { theme, isLightTheme } = useTheme();

    React.useEffect(() => {
        if (isVisible) {
            Animated.spring(slideAnim, {
                toValue: 0,
                friction: 8,
                tension: 100,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.spring(slideAnim, {
                toValue: 300,
                friction: 8,
                tension: 100,
                useNativeDriver: true,
            }).start();
        }
    }, [isVisible]);

    return (
        <Modal visible={isVisible} transparent={true} animationType="fade" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <Animated.View
                    style={[styles.bottomSheet, { transform: [{ translateY: slideAnim }], backgroundColor: theme.background }]}
                >
                    <Text style={TextStyle(theme).LogoutText}>Are you sure you want to exit from the App?</Text>
                    <View style={styles.rowButton}>

                        <CancelButton
                            onPress={onClose}
                            title="No" />
                        <View style={styles.space} />
                        <View style={styles.space} />


                        <SubmitButton
                            onPress={onLogout}
                            title="Yes" />

                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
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
    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    bottomSheet: {
        width: '100%',
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        paddingBottom: 30,
    },

    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
});

export default Logout;
