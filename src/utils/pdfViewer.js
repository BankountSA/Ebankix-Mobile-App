import React from 'react';
import { View } from 'react-native';
import Pdf from 'react-native-pdf';

const PDFViewer = ({ route }) => {
    const { filePath } = route.params;

    return (
        <View style={{ flex: 1 }}>
            <Pdf
                source={{ uri: filePath, cache: true }}
                style={{ flex: 1 }}
            />
        </View>
    );
};

export default PDFViewer;
