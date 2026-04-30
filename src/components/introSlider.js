import React, { useState, useEffect, useRef } from 'react';
import { Image, StyleSheet, FlatList, View, Text, StatusBar, TouchableOpacity, Dimensions, Button, ImageBackground } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';

import MySvgImage from '../styles/commonSVG/intro/MySvgImage';
import ArrowOne from '../styles/commonSVG/intro/ArrowOne';
import ArrowTwo from '../styles/commonSVG/intro/ArrowTwo';
import ArrowThree from '../styles/commonSVG/intro/ArrowThree';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { GestureHandlerRootView } from "react-native-gesture-handler"
import Animated, {
  useSharedValue, runOnJS, interpolate, withSpring, withTiming, Easing,
  Extrapolation, useAnimatedStyle
} from 'react-native-reanimated';


import { useTheme } from '../context/ThemeProvider';
import MySvgImageDark from '../styles/commonSVG/intro/dark/MySvgImageDark';
import ArrowThreeDark from '../styles/commonSVG/intro/dark/ArrowThreeDark';
import ArrowTwoDark from '../styles/commonSVG/intro/dark/ArrowTwoDark';
import ArrowOneDark from '../styles/commonSVG/intro/dark/ArrowOneDark';
import TextStyle from '../styles/TextStyle/textStyle';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';

const { width, height } = Dimensions.get('window');

const BUTTON_WIDTH = wp('100%');
const BUTTON_HEIGHT = hp('10%');
const SWIPE_BUTTON_WIDTH = wp('20%');

const slides = [
  {
    id: '1',
    image: require('../../assets/intro/light/women-image.png'),
    imageDark: require('../../assets/intro/dark/women-image.png'),

    title: 'Your Financial Future Starts Here',
    subtitle: 'eBANKIX combines modern banking with cutting-edge crypto services to give you total financial control.',
  },
  {
    id: '2',
    image: require('../../assets/intro/light/card-image-1.png'),
    imageDark: require('../../assets/intro/dark/card-image-1.png'),

    title: 'Card Payment Integration',
    subtitle: 'Link your credit or debit card smooth global payments.',
  },
  {
    id: '3',
    image: require('../../assets/intro/light/card-image-2.png'),
    imageDark: require('../../assets/intro/dark/card-image-2.png'),

    title: "Let's go with PayEasy Solutions.",
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },

];

const Slide = ({ item, isLightTheme, currentIndex, slideIndex }) => {
  const { theme } = useTheme();
  const imageSource = isLightTheme ? item.image : item.imageDark;

  const spinValue = useSharedValue(0);

  useEffect(() => {
    if (currentIndex === slideIndex) {
      // Reset and animate smoothly
      spinValue.value = 0;
      spinValue.value = withTiming(1, { duration: 1500, easing: Easing.out(Easing.ease) });
    }
  }, [currentIndex, slideIndex]);

  // Interpolations for rotation & scaling
  const animatedStyle = useAnimatedStyle(() => {
    const spin = interpolate(spinValue.value, [0, 1], [-90, 0], Extrapolation.CLAMP);
    const scale = interpolate(spinValue.value, [0, 0.5, 1], [0.8, 1.05, 1], Extrapolation.CLAMP);

    return {
      transform: [
        { rotateY: `${spin}deg` },
        { scale }
      ],
    };
  });

  return (
    <View style={styles.slideContainer}>
      {item.id === '1' && (
        <View style={{ width: wp('90%'), flex: 1, justifyContent: 'center', alignContent: 'center', alignItems: 'center' }}>

          <Text style={[TextStyle(theme).titleOnboard, { color: theme.text.onBoardTitle }]}>{item.title}</Text>
          <View style={styles.minHeight}></View>
          <View style={{ justifyContent: 'center', alignContent: 'center', alignItems: 'center', width: "100%" }}>
            <Text style={[TextStyle(theme).subtitleOnboard, { color: theme.text.subHeading }]}>{item.subtitle}</Text>
          </View>
          <Animated.Image
            source={imageSource}
            style={[styles.slideImage, animatedStyle]}
          />
        </View>
      )}

      {item.id === '2' && (
        <View style={{ width: wp('100%'), flex: 1, justifyContent: 'center', alignContent: 'center', alignItems: 'center' }}>
          <Animated.Image
            source={imageSource}
            style={[styles.slideImage1, animatedStyle]}
          />
          <View style={{ width: wp('80%'), justifyContent: 'center', alignContent: 'center', alignItems: 'center' }}>

            <Text style={[TextStyle(theme).titleOnboard, { color: theme.text.onBoardTitle }]}>{item.title}</Text>
          </View>
          <View style={styles.minHeight}></View>

          <Text style={[TextStyle(theme).subtitleOnboard, { color: theme.text.subHeading }]}>{item.subtitle}</Text>
        </View>
      )}

      {item.id === '3' && (
        <View style={{ width: wp('90%'), flex: 1, }}>
          <Animated.Image
            source={imageSource}
            style={[styles.slideImage2, animatedStyle]}
          />
          <Text style={[TextStyle(theme).titleOnboard, { color: theme.text.onBoardTitle }]}>{item.title}</Text>
        </View>
      )}

    </View>
  );
};

const IntroSlider = ({ navigation }) => {

  const X = useSharedValue(0);
  const [toggled, setToggled] = useState(false);
  const { theme, isLightTheme } = useTheme();

  const [disableCBButton, setDisableCBButton] = useState(false);
  const defaultStatusMessage = 'Swipe status appears here';
  const [swipeStatusMessage, setSwipeStatusMessage] = useState(defaultStatusMessage);
  const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0);
  const ref = React.useRef();

  useEffect(() => {
    if (toggled) {
      navigation.navigate('Login');
    }
  }, [toggled, navigation]);

  const handleComplete = (isToggled) => {
    if (isToggled !== toggled) {
      setToggled(isToggled)
    }
  }

  const handleGesture = Gesture.Pan()
  .simultaneousWithExternalGesture(Gesture.Native())
  .onUpdate((event) => {
    let velocityFactor = Math.max(0.1, Math.min(0.5, Math.abs(event.velocityX / 2000))); 
    let newValue = X.value + event.translationX * velocityFactor;

    if (newValue >= 0 && newValue <= BUTTON_WIDTH) {
      X.value = newValue;
    }
  })
  .onEnd((event) => {
    let threshold = BUTTON_WIDTH / 2;
    
    if (X.value < threshold) {
      X.value = withTiming(0, { duration: 700, easing: Easing.out(Easing.ease) });
    } else {
      runOnJS(handleComplete)(true);
      X.value = withTiming(BUTTON_WIDTH, { duration: 900, easing: Easing.out(Easing.ease) });
    }
  });

    

  const AnimatedStyles = {
    swipeStyle: useAnimatedStyle(() => ({
      transform: [{ translateX: X.value }],
      opacity: interpolate(X.value, [0, 300], [1, 0], Extrapolation.CLAMP), // Button fades out
    })),
    swipeContainer: useAnimatedStyle(() => ({
      opacity: interpolate(X.value, [0, 300], [1, 0], Extrapolation.CLAMP), // Container fades out
    })),
    swipeArrow: useAnimatedStyle(() => ({
      opacity: interpolate(X.value, [0, BUTTON_WIDTH * 0.3, BUTTON_WIDTH], [1, 0.7, 0], Extrapolation.CLAMP),
      transform: [{ translateX: interpolate(X.value, [0, BUTTON_WIDTH], [0, 10], Extrapolation.CLAMP) }]
    })),
    overlayView: useAnimatedStyle(() => ({
      width: X.value + SWIPE_BUTTON_WIDTH / 2,
    })),
  };

  setInterval(() => setSwipeStatusMessage(defaultStatusMessage), 5000);

  const updateCurrentSlideIndex = (e) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / width);
    setCurrentSlideIndex(currentIndex);
  };

  const Header = () => (
    <View style={styles.headerContainer}>
      <View style={styles.indicatorContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              (currentSlideIndex === index || currentSlideIndex - 1 === index || currentSlideIndex - 2 === index) && { backgroundColor: theme.indicatorOnboard, },
            ]}
          />
        ))}
      </View>
    </View>
  );

  const Footer = ({ theme, isLightTheme }) => (
    <View style={styles.footerContainer} pointerEvents="auto">
      <View style={{ marginTop: verticalScale(1), }}>
        <Animated.View style={[styles.swipeContainer, AnimatedStyles.swipeContainer]}>
          <ImageBackground
            source={isLightTheme ? require('../../assets/intro/light/swipe-bg-light.png') : require('../../assets/intro/dark/swipe-bg-dark.png')}
            style={styles.swipeContainer}
          >
            {/* Overlay View */}
            <Animated.View style={[styles.overlay, AnimatedStyles.overlayView]} />

            <GestureDetector gesture={handleGesture}>
              <Animated.View style={[styles.swipeButton, { transform: [{ translateX: X }] }]} hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}>
                {isLightTheme ? <MySvgImage /> : <MySvgImageDark />}
              </Animated.View>
            </GestureDetector>

            {/* Animated Arrow Icons */}
            <View style={styles.arrowsContainer}>
              <Animated.View style={[styles.arrowIcon, AnimatedStyles.swipeArrow]}>
                {isLightTheme ? <ArrowOne /> : <ArrowOneDark />}
              </Animated.View>
              <View style={styles.space} />

              <Animated.View style={[styles.arrowIcon, AnimatedStyles.swipeArrow]}>
                {isLightTheme ? <ArrowTwo /> : <ArrowTwoDark />}
              </Animated.View>
              <View style={styles.space} />

              <Animated.View style={[styles.arrowIcon, AnimatedStyles.swipeArrow]}>
                {isLightTheme ? <ArrowThree /> : <ArrowThreeDark />}
              </Animated.View>
              <View style={styles.spaceSmall} />
            </View>
          </ImageBackground>
        </Animated.View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={isLightTheme ? 'dark-content' : 'light-content'}
      />
      <ImageBackground source={isLightTheme ? require('../../assets/intro/light/bg.png') : require('../../assets/intro/dark/bg.png')} style={styles.background}>
        <Header />
        <FlatList
          ref={ref}
          onMomentumScrollEnd={updateCurrentSlideIndex}
          contentContainerStyle={{ height: height * 0.75 }}
          showsHorizontalScrollIndicator={false}
          horizontal
          data={slides}
          pagingEnabled
          keyExtractor={(item) => item.id}
          snapToAlignment="center"
          snapToInterval={wp('100%')} // Ensure each item snaps perfectly
          decelerationRate="fast"
          renderItem={({ item, index }) =>
            <View style={{ width: wp('100%'), alignItems: 'center', justifyContent: 'center' }}>
              <Slide item={item} theme={theme} isLightTheme={isLightTheme} currentIndex={currentSlideIndex} slideIndex={index} />
            </View>
          }
        />

        {/* <View style = {styles.wrapper}>
        <SwipeButton thumbIconImageSource={thumbIcon} railBackgroundColor="#ffffff"   label=""  // or label={null}
 />
      </View> */}

        <Footer theme={theme} isLightTheme={isLightTheme} />
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  slideContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  minHeight: {
    height: 20
  },
  slideImage: {
    width: wp('80%'), height: hp('50%'),
    justifyContent: 'center',
    alignItems: 'center',
    resizeMode: 'contain',
  },
  slideImage1: {
    width: wp('90%'), height: hp('30%'),
    justifyContent: 'center',
    alignItems: 'center',
    resizeMode: 'contain',
  },
  slideImage2: {
    width: wp('80%'), height: hp('50%'),

    justifyContent: 'center',
    alignItems: 'center',
    resizeMode: 'contain',
  },

  headerContainer: {
    // height: height * 0,
    justifyContent: 'space-between',
    paddingBottom: scale(40)
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: verticalScale(10),
  },
  indicator: {
    height: hp('0.7%'),
    width: wp('30%'),
    backgroundColor: '#cccccc',
    marginHorizontal: wp('0.5%'),
    borderRadius: moderateScale(15),
  },
  footerContainer: {
    height: hp('25%'),
  },

  swipeContainer: {
    position: 'absolute',
    width: BUTTON_WIDTH,
    height: BUTTON_HEIGHT,
    borderRadius: moderateScale(25),
    overflow: 'hidden', // Ensures background doesn't overflow
    justifyContent: 'center',
    alignItems: 'center',

  },
  overlay: {
    position: 'absolute',
    overflow: 'hidden', // Ensures background doesn't overflow
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(102, 102, 102, 0)',
    width: BUTTON_WIDTH,
    height: BUTTON_HEIGHT,
    borderRadius: moderateScale(30),
  },
  swipeButton: {
    width: wp('12%'),
    position: 'absolute',
    left: scale(30),

    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowsContainer: {
    position: 'absolute', 
    bottom: scale(30), 
    right: scale(35), 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowIcon: {
    width: moderateScale(20), 
    height: moderateScale(20),
    resizeMode: 'contain',
  },
  
});

export default gestureHandlerRootHOC(IntroSlider);

