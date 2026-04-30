import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Menu, MenuTrigger, MenuOptions, MenuOption } from 'react-native-popup-menu';
import InfoIcon from './commonSVG/login/info';
import TextStyle from './TextStyle/textStyle';
import { useTheme } from '../context/ThemeProvider';

const TestMenu = () => {

    const { theme, isLightTheme } = useTheme();

    const menuOptionsStyles = {
        optionsContainer: {
            padding: 10,
            borderRadius: 8,
            backgroundColor: theme.contentBox || '#fff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
            maxWidth: 300,
        },
    };

    return (
            <Menu>
                <MenuTrigger>
                    <InfoIcon />
                </MenuTrigger>
                <MenuOptions customStyles={menuOptionsStyles}>
                    <MenuOption>
                        <Text style={TextStyle(theme).menuOptionText}>
                            Password must contain at least:
                            {"\n"}- 8 characters
                            {"\n"}- One lowercase letter (a-z)
                            {"\n"}- One uppercase letter (A-Z)
                            {"\n"}- One number (0-9)
                            {"\n"}- One special character (!, @, #, $, %, ^, &)
                            {"\n"}- No spaces
                        </Text>
                    </MenuOption>
                </MenuOptions>
            </Menu>
    );
};

export default TestMenu;
