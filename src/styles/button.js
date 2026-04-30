import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, Dimensions } from 'react-native';
import TextStyle from './TextStyle/textStyle';
import { useTheme } from '../context/ThemeProvider';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import FingerprintIcon from './commonSVG/biometric/fingerprintIcon';
import FingerprintDarkIcon from './commonSVG/biometric/fingerprintIconDark';
import FaceidIcon from './commonSVG/biometric/faceidIcon';
import FaceidDarkIcon from './commonSVG/biometric/faceidIconDark';



const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const BouncingButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{ paddingBottom: 5, paddingTop: 2 }}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={styles.button}>
            <Text style={TextStyle(theme).button}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const DeleteButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{ paddingBottom: 5, paddingTop: 2 }}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={styles.deleteButton}>
            <Text style={[TextStyle(theme).button, {color:'#fff'}]}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const FingerPrintButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme, isLightTheme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{ paddingBottom: 5, paddingTop: 7 }}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={[styles.fingerPrintButton, {
            flexDirection: 'row',
            backgroundColor: theme.popupBG,
            borderColor: theme.text.fingerprint,
          }]}>
            {isLightTheme ? <FingerprintIcon /> : <FingerprintDarkIcon />}
            <View style={{ width: 10 }}></View>

            <Text style={TextStyle(theme).buttonCancel}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const FaceIdButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme, isLightTheme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{ paddingBottom: 5, paddingTop: 7 }}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={[styles.fingerPrintButton, {
            flexDirection: 'row',
            backgroundColor: theme.popupBG,
            borderColor: theme.text.fingerprint,
          }]}>
            {isLightTheme ? <FaceidIcon /> : <FaceidDarkIcon />}
            <View style={{ width: 10 }}></View>

            <Text style={TextStyle(theme).buttonCancel}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};


const SubmitButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{}}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={styles.submitButton}>
            <Text style={TextStyle(theme).buttonSubmit}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const SaveChangesButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{}}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={styles.saveChangesButton}>
            <Text style={TextStyle(theme).buttonSubmit}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const SkipButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{}}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={[styles.skipButton, {
            backgroundColor: theme.popupBG,
            borderColor: theme.text.codeRoute,
          }]}>
            <Text style={TextStyle(theme).buttonCancel}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const CancelButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{}}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={[styles.cancelButton, {
            backgroundColor: theme.popupBG,
            borderColor: theme.text.codeRoute,
          }]}>
            <Text style={TextStyle(theme).buttonCancel}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const ResetButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{}}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={[styles.resetButton, {
            backgroundColor: theme.disableRed,
            borderColor: theme.disableRed,
          }]}>
            <Text style={TextStyle(theme).resetCancel}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const SearchButton = ({ onPress, title }) => {
  const [scale] = useState(new Animated.Value(1));
  const { theme } = useTheme();


  const bounceButton = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 3,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={{}}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={() => { bounceButton(); onPress(); }}>
          <View style={styles.searchButton}>
            <Text style={TextStyle(theme).buttonSubmit}>{title}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};


const styles = StyleSheet.create({

  cancelButton: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: 100, // Button width is 80% of the screen width
    height: 40,
    borderRadius: 5,
  },

  resetButton: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: screenWidth * 0.43,
    height: screenHeight * 0.05,
    borderRadius: 5,
  },
  searchButton: {
    backgroundColor: '#FFDD55',
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    width: screenWidth * 0.43,
    height: screenHeight * 0.05,
    borderRadius: 5,
  },
  skipButton: {
    backgroundColor: '#FFDD55',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%', // Button width is 80% of the screen width
    height: wp('12%'),
    borderRadius: 10, // Adjust this value for more or less curvature
    borderWidth: 1,

  },
  submitButton: {
    backgroundColor: '#FFDD55',
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100, // Button width is 80% of the screen width
    height: 40,
    borderRadius: 5,
  },

  saveChangesButton: {
    backgroundColor: '#FFDD55',
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    width: 130, // Button width is 80% of the screen width
    height: 40,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#FFDD55',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%', // Button width is 80% of the screen width
    height: wp('12%'),
    borderRadius: 10, // Adjust this value for more or less curvature

  },
  deleteButton: {
    backgroundColor: '#EE2C37',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: wp('12%'),
    borderRadius: 10,

  },

  fingerPrintButton: {
    backgroundColor: '#FFDD55',
    width: '100%',
    height: wp('12%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1
  },

});

export { BouncingButton, DeleteButton,  SkipButton, FingerPrintButton,FaceIdButton, CancelButton, SubmitButton, SaveChangesButton, ResetButton, SearchButton };


