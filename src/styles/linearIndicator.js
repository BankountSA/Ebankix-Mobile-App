import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';

const LinearIndicator = () => {
  const [selectedProgress, setSelectedProgress] = useState(0);

  const handleMarkerPress = (value) => {
    setSelectedProgress(value);
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${selectedProgress}%` },
          ]}
        />
      </View>

      {/* Markers */}
      <View style={styles.markersContainer}>
        {[0, 25, 50, 75, 100].map((value, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleMarkerPress(value)}
            style={styles.marker}
          >
            <Text
              style={[
                styles.markerText,
                selectedProgress === value && styles.selectedMarkerText,
              ]}
            >
              {value}%
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 20,
  },
  progressBar: {
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFDD55',
  },
  markersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  marker: {
    alignItems: 'center',
  },
  markerText: {
    fontSize: 12,
    color: '#888888',
  },
  selectedMarkerText: {
    color: '#FFDD55',
    fontWeight: 'bold',
  },
});


export default LinearIndicator;
