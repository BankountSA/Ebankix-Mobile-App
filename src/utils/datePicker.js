import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, TouchableOpacity, Modal, Dimensions, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../context/ThemeProvider';
import TextStyle from '../styles/TextStyle/textStyle';
import moment from 'moment';
import { moderateScale } from 'react-native-size-matters';
import DateIcon from '../styles/commonSVG/dropdown/date';
import DateDarkIcon from '../styles/commonSVG/dropdown/dateDark';



const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const CustomDatePicker = ({ label, selectedDate, onSelectDate }) => {
  
  const { theme, isLightTheme } = useTheme();
  const [tempDate, setTempDate] = useState(new Date());
  const [isFocused, setIsFocused] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const labelPosition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(labelPosition, {
      toValue: isFocused || selectedDate ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, selectedDate]);

  const handleConfirm = () => {
    setShowPicker(false);
    onSelectDate(tempDate);
    setIsFocused(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => {
          setShowPicker(true);
          setIsFocused(true);
        }}
        style={[
          styles.dateContainer,
          {
            backgroundColor: theme.contentBox,
            borderColor: isFocused ? '#FFDD55' : '#F5F5F5',
          },
        ]}
      >
        <Animated.Text
          style={[
            TextStyle(theme).innerDropdownText,
            styles.label,
            {
              backgroundColor: theme.contentBox,
              top: labelPosition.interpolate({
                inputRange: [0, 1],
                outputRange: [15, -5],
              }),
              transform: [
                {
                  scale: labelPosition.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 0.85], // Scale down instead of changing font size
                  }),
                },
              ],
              color: isFocused ? '#FFDD55' : '#848484',
            },
          ]}
        >
          {label}
        </Animated.Text>

        <Text style={[TextStyle(theme).selectedDropdownText]}>
          {selectedDate ? moment(selectedDate).format('DD-MM-YYYY') : ''}
        </Text>

        <View style={styles.iconContainer}>
          {isLightTheme ? <DateIcon/> : <DateDarkIcon />}
        </View>
      </TouchableOpacity>

      <Modal
        transparent={true}
        animationType="slide"
        visible={showPicker}
        onRequestClose={() => setShowPicker(false)}
      >
        <View style={styles.modalBackground}>
          <View style={[styles.modalContainer, { backgroundColor: theme.contentBox }]}>
            <Text style={[TextStyle(theme).boldText, { marginBottom: 10 }]}>Select Date</Text>
            <DateTimePicker
              value={tempDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'calendar'}
              onChange={(_, selectedDateValue) => {
                if (selectedDateValue) {
                  setTempDate(selectedDateValue);
                }
              }}
              themeVariant={isLightTheme ? 'light' : 'dark'}
            />
            <TouchableOpacity
              onPress={handleConfirm}
              style={[styles.confirmButton, { backgroundColor: '#FFDD55' }]}
            >
              <Text style={[TextStyle(theme).confirmButtonText, { color: '#000000' }]}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    width: screenWidth * 0.465,
    paddingHorizontal: 7,
  },
  dateContainer: {
    borderWidth: 0,
    borderRadius: 5,
    paddingHorizontal: 10,
    position: 'relative',
    height: 45,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    position: 'absolute',
    left: 10,
    paddingHorizontal: 5,
    zIndex: 10,
    fontFamily: 'DMSans-Regular'
  },

  iconContainer: {
    paddingRight: 10,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    width: '80%',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  confirmButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
});

export default CustomDatePicker;
