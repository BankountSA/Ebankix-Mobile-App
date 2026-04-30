import React from 'react';
import { View, Text } from 'react-native';
import { WebView } from 'react-native-webview';

const PDFViewer = ({ route }) => {
    const { filePath } = route.params || {};

    if (!filePath) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>No PDF to display.</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <WebView
                source={{ uri: filePath }}
                style={{ flex: 1 }}
                originWhitelist={["*"]}
                javaScriptEnabled
                allowingReadAccessToURL={filePath}
                allowFileAccess
            />
        </View>
    );
};

export default PDFViewer;
