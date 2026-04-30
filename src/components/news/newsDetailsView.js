import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../../context/ThemeProvider';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { CancelButton, SubmitButton } from '../../styles/button';
import { Label } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import { ScrollView } from 'react-native-gesture-handler';
import TextStyle from '../../styles/TextStyle/textStyle';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const NewsDetail = ({ route }) => {
    const { article } = route.params;
    const { theme } = useTheme();

    const scale = useSharedValue(0.5);

    const textProgress = useSharedValue(0);
    const navigation = useNavigation();

    useEffect(() => {
        scale.value = withTiming(1, { duration: 800 }); // Expand image
        textProgress.value = withTiming(1, { duration: 4000 }); // Animate text appearance
    }, []);

    const animatedImageStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const renderAnimatedText = (text) => {
        const words = text.split(' ');
        return words.map((word, index) => {
            const animatedStyle = useAnimatedStyle(() => ({
                opacity: textProgress.value >= (index / words.length) ? 1 : 0,
            }));

            return (
                <Animated.Text key={index} style={[styles.animatedText , animatedStyle , {color: theme.text.subHeading}]}>
                    {word}{' '}
                </Animated.Text>
            );
        });
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={styles.fullPadding}>
                <Animated.Image
                    source={{ uri: article.imageUpload }}
                    style={[styles.image, animatedImageStyle]}
                    sharedTransitionTag={`newsImage-${article.id}`}
                />
                <Text style={[TextStyle(theme).newsTitle]}>{article.title}</Text>
                <ScrollView style={{ height: screenHeight * 0.60 }} showsVerticalScrollIndicator={false}>

                    <View style={styles.textContainer}>
                        {renderAnimatedText(article.content.replace(/<\/?[^>]+(>|$)/g, ""))}
                    </View>
                    <View style={styles.spaceVerticalSmall} />
                    <View style={{justifyContent:'center', alignItems:'center'}}>
                        <SubmitButton onPress={() => navigation.goBack()} title="Back" />

                    </View>
                    <View style={styles.spaceVertical} />
                    <View style={styles.spaceVertical} />

                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    spaceVertical: {
        height: 25
    },
    spaceVerticalSmall: {
        height: 12
    },
    spaceBwText: {
        height: 5
    },
    fullPadding: {
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: width * 0.9,
        height: 250,
        borderRadius: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        color: '#000',
        textAlign: 'center',
    },
    textContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 20,
        marginTop: 10,
    },
    animatedText: {
        fontSize: 16,
        fontFamily: 'DMSans-Regular',

    },
});

export default NewsDetail;
