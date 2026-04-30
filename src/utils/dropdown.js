import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Animated,
  StyleSheet,
  Dimensions
} from "react-native";
import { useTheme } from "../context/ThemeProvider";
import TextStyle from "../styles/TextStyle/textStyle";
import DropdownDarkIcon from "../styles/commonSVG/dropdown/DropdownDarkIcon";
import DropdownIcon from "../styles/commonSVG/dropdown/dropdownIcon";

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const Dropdown = ({ label, items, selectedValue, onSelect }) => {
  const { theme, isLightTheme } = useTheme();
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const labelPosition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(labelPosition, {
      toValue: isDropdownOpen || selectedValue ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isDropdownOpen, selectedValue]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => setDropdownOpen(true)}
        style={[
          styles.dropdownContainer,
          isDropdownOpen && styles.focusedBorder,
          { backgroundColor: theme.contentBox }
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
                outputRange: [15, -5], // Moves label into the border
              }),
              transform: [
                {
                  scale: labelPosition.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 0.85], // Scale down instead of changing font size
                  }),
                },
              ],
              color: isDropdownOpen ? "#ffdd55" : '#848484',
            },
          ]}
        >
          {label}
        </Animated.Text>

        <View style={styles.dropdownContent}>
          <Text style={TextStyle(theme).selectedDropdownText}>
            {selectedValue ? selectedValue.label : ""}
          </Text>
          {isLightTheme ? <DropdownIcon /> : <DropdownDarkIcon />}
        </View>
      </TouchableOpacity>

      <Modal visible={isDropdownOpen} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setDropdownOpen(false)}
        />
        <View style={styles.modalContent}>
          <FlatList
            data={items}
            keyExtractor={(item) => item.value}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  onSelect(item);  // ✅ Pass the entire object, not just value
                  setDropdownOpen(false);
                }}
              >
                <Text style={styles.itemText}>{item.label}</Text>
              </TouchableOpacity>

            )}
          />
        </View>
      </Modal>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 5.5,

  },
  dropdownContainer: {
    borderWidth: 0,
    borderColor: '#F5F5F5',
    borderRadius: 5,
    height: 45,
    paddingHorizontal: 6,
    paddingVertical: 10,
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  focusedBorder: {
    borderColor: "#ffdd55",
    borderWidth: 2,
  },
  label: {
    position: "absolute",
    left: 12,
    backgroundColor: "white",
    paddingHorizontal: 5,
    zIndex: 10,
  },
  dropdownContent: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 5,
    marginTop: 2,
    justifyContent: "space-between",
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  // modalContent: {
  //   backgroundColor: "white",
  //   marginHorizontal: 20,
  //   borderRadius: 10,
  //   padding: 10,
  //   position: "absolute",
  //   top: "30%",
  //   alignSelf: "center",
  //   width: "80%",
  //   shadowColor: "#000",
  //   shadowOpacity: 0.3,
  //   shadowOffset: { width: 0, height: 2 },
  //   elevation: 5,
  // },

  modalContent: {
    backgroundColor: "white",
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 10,
    position: "absolute",
    top: "30%",
    alignSelf: "center",
    width: "80%",
    maxHeight: screenHeight * 0.5, // 🔸 This enables scrolling
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  
  dropdownItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  itemText: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'DMSans-Regular',
  },
});

export default Dropdown;
