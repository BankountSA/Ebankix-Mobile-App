import React, { useRef, useCallback } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { DrawerLayout } from 'react-native-gesture-handler';
import Drawer from './drawerAfterLogin';
import { SafeAreaView } from 'react-native-safe-area-context';
const drawerWidth = Math.min(Dimensions.get('window').width * 0.82, 320);

const withDrawer = (WrappedComponent) => {
  const ComponentWithDrawer = (props) => {
    const drawerRef = useRef(null);

    const openDrawer = useCallback(() => {
      drawerRef.current?.openDrawer();
    }, []);

    const closeDrawer = useCallback(() => {
      drawerRef.current?.closeDrawer();
    }, []);

    const renderDrawerContent = useCallback(() => {
      return (
        <SafeAreaView style={styles.drawer}>
          <Drawer closeDrawer={closeDrawer} />
        </SafeAreaView>
      );
    }, [closeDrawer]);

    return (
      <DrawerLayout
        ref={drawerRef}
        drawerWidth={drawerWidth}
        drawerPosition="right"
        drawerType="front"
        overlayColor="rgba(0,0,0,0.6)"
        renderNavigationView={renderDrawerContent}
      >
        <WrappedComponent
          {...props}
          openDrawer={openDrawer}
          closeDrawer={closeDrawer}
        />
      </DrawerLayout>
    );
  };

  ComponentWithDrawer.displayName = `withDrawer(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithDrawer;
};

const styles = StyleSheet.create({
  drawer: {
    flex: 1,
  },
});

export default withDrawer;
