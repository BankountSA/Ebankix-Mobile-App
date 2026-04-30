import React from 'react'
import { ScrollView, View } from 'react-native'
import { MotiView } from 'moti'

const SkeletonBox = ({ width, height, borderRadius = 8, style = {} }) => {
  return (
    <MotiView
      from={{ opacity: 0.3 }}
      animate={{ opacity: 1 }}
      transition={{
        type: 'timing',
        duration: 800,
        loop: true,
      }}
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: '#e0e0e0',
        marginBottom: 16,
        ...style,
      }}
    />
  )
}

const SkeletonScreen = () => {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <SkeletonBox width="100%" height={60} />
      <SkeletonBox width="100%" height={60} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <SkeletonBox width={100} height={80} />
        <SkeletonBox width={100} height={80} />
        <SkeletonBox width={100} height={80} />
      </View>
      <SkeletonBox width="100%" height={40} />
      <SkeletonBox width="100%" height={40} />

      {[...Array(3)].map((_, i) => (
        <View key={i} style={{ flexDirection: 'row', marginTop: 16 }}>
          <SkeletonBox width={60} height={60} borderRadius={30} />
          <View style={{ marginLeft: 12 }}>
            <SkeletonBox width={220} height={20} />
            <SkeletonBox width={140} height={20} style={{ marginTop: 8 }} />
          </View>
        </View>
      ))}
    </ScrollView>
  )
}

export default SkeletonScreen
