import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TextInput,
  Animated,
  StyleSheet,
  Pressable,
} from "react-native";
import { useTheme } from "../context/ThemeProvider";
import TextStyle from "../styles/TextStyle/textStyle";
import SearchIcon from "../styles/commonSVG/dropdown/searchIcon";

const SearchBar = ({ label, onSearch }) => {
  const { theme } = useTheme();
  const [searchText, setSearchText] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const labelPosition = useRef(new Animated.Value(0)).current;
  const inputRef = useRef(null);

  useEffect(() => {
    Animated.timing(labelPosition, {
      toValue: isFocused || searchText ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, searchText]);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => inputRef.current?.focus()}
        style={({ pressed }) => [
          styles.searchContainer,
          {
            backgroundColor: theme.contentBox,
            borderColor: isFocused ? "#FFDD55" : "#F5F5F5",
            opacity: pressed ? 0.95 : 1,
          },
        ]}
      >
        <View style={styles.iconContainer}>
          <SearchIcon />
        </View>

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
                    outputRange: [1, 0.85],
                  }),
                },
              ],
              color: isFocused ? "#FFDD55" : "#848484",
            },
          ]}
        >
          {label}
        </Animated.Text>

        <TextInput
          ref={inputRef}
          style={[styles.input, TextStyle(theme).selectedDropdownText]}
          value={searchText}
          onChangeText={(text) => {
            setSearchText(text);
            if (onSearch) onSearch(text);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder=""
          selectionColor="#FFDD55"
          placeholderTextColor={theme.text.heading}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 7,
  },
  searchContainer: {
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 5,
    paddingHorizontal: 15,
    height: 45,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  iconContainer: {
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },
  label: {
    position: "absolute",
    left: 40,
    paddingHorizontal: 3,
    zIndex: 10,
    pointerEvents: "none",
  },
  input: {
    fontSize: 14,
    flex: 1,
    padding: 0,
  },
});

export default SearchBar;
