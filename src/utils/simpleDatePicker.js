import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, TouchableOpacity, Modal, Dimensions, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../context/ThemeProvider';
import TextStyle from '../styles/TextStyle/textStyle';
import moment from 'moment';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const SimpleDatePicker = ({ label, selectedDate, onSelectDate, fieldName, setFieldValue }) => {
  const { theme, isLightTheme } = useTheme();

  const [date, setDate] = useState(selectedDate ? new Date(selectedDate) : null); // Actual date (only updates on Confirm)
  const [tempDate, setTempDate] = useState(new Date()); // Temporary date (updates live in DatePicker)

  const [isFocused, setIsFocused] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const labelPosition = useRef(new Animated.Value(0)).current;

  // Update local state when selectedDate changes (important!)
  useEffect(() => {
    if (selectedDate) {
      setDate(new Date(selectedDate));
    }
  }, [selectedDate]);

  useEffect(() => {
    Animated.timing(labelPosition, {
      toValue: isFocused || date ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, date]);

  const handleConfirm = () => {
    setShowPicker(false);
    if (tempDate) {
      const formattedDate = moment(tempDate).format('YYYY-MM-DD'); // Store in ISO format
      setDate(tempDate); // Only update date when confirmed
      if (onSelectDate) onSelectDate(formattedDate); // Pass formatted value to parent
      if (setFieldValue && fieldName) setFieldValue(fieldName, formattedDate); // Store in Formik
    }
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
            borderColor: theme.contentBox,
            backgroundColor: theme.inputBox,
          },
        ]}
      >
        <Text style={[styles.dateText, TextStyle(theme).selectedDropdownText
        ]}>
          {date ? moment(date).format('DD-MM-YYYY') : ''}
        </Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        animationType="slide"
        visible={showPicker}
        onRequestClose={() => setShowPicker(false)}
      >
        <View style={styles.modalBackground}>
          <View style={[styles.modalContainer, { backgroundColor: isLightTheme ? theme.text.onBoardSubtitle : theme.contentBox }]}> 
            <Text style={[TextStyle(theme).boldText, { color: theme.text.heading }]}>Select Date</Text>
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
              onPress={handleConfirm} // Now properly sets the date only on confirm
              style={[styles.confirmButton, { backgroundColor: '#FFDD55' }]}>
              <Text style={TextStyle(theme).confirmButtonText}>Confirm</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: 0,
  },
  dateContainer: {
    width: screenWidth * 0.90,
    height: 45,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
    paddingLeft: 12,
    fontSize: 16,
    justifyContent: 'center',
  },
  label: {
    position: 'absolute',
    left: 10,
    paddingHorizontal: 3,
    zIndex: 10,
  },
  dateText: {
    fontSize: 16,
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
  modalTitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  confirmButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
});

export default SimpleDatePicker;
