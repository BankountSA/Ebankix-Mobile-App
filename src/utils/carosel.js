import React from 'react';
import { View, Text, Dimensions, TouchableOpacity } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import * as Animatable from 'react-native-animatable';

const { width: screenWidth } = Dimensions.get('window');

const CardCarousel = ({ data, theme, isLightTheme, navigation }) => {
  const maxLength = 20;

  return (
    <View style={{ flex: 1 }}>
      <Carousel
        data={data}
        width={screenWidth} // Full screen width
        height={500}
        mode="parallax"
        loop={false}
        scrollAnimationDuration={500}
        modeConfig={{
          parallaxScrollingScale: 0.94,
          parallaxScrollingOffset: 60,
        }}
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10],
        }}
        renderItem={({ item, index }) => (
          <Animatable.View
            animation="fadeInUp"
            duration={400}
            delay={100}
            style={{
              marginHorizontal: 10,
              borderRadius: 16,
              padding: 16,
              backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              elevation: 4,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>Date/Time</Text>
            <Text style={{ color: theme.subtext }}>
              {new Date(item.createdAt).toLocaleString()}
            </Text>

            <View style={{ height: 10 }} />

            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>Transaction ID</Text>
            <Text style={{ color: theme.subtext }}>
              {item.txnId.length > maxLength
                ? item.txnId.substring(0, maxLength) + '...'
                : item.txnId}
            </Text>

            <View style={{ height: 10 }} />

            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>Description</Text>
            <Text style={{ color: theme.subtext }}>{item.description || 'N/A'}</Text>

            <View style={{ height: 10 }} />

            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>Status</Text>
            <Text
              style={{
                color: item.status == 1 ? 'green' : 'orange',
                fontWeight: '700',
              }}
            >
              {item.status == 1 ? 'Executed' : 'Pending'}
            </Text>

            <View style={{ height: 16 }} />
 
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ViewAllTransaction', { txnId: item.txnId })
              }
              style={{
                backgroundColor: theme.primary,
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 10,
                alignSelf: 'flex-start',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '600' }}>View</Text>
            </TouchableOpacity>
          </Animatable.View>
        )}
      />
    </View>
  );
};

export default CardCarousel;
