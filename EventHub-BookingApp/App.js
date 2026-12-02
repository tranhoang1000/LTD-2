import React, { useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import RootNavigator from './src/navigation/RootNavigator';
import MenuDrawer from './src/screens/MenuDrawer';
import FilterModal from './src/screens/FilterModal';

export default function App() {
  const navigationRef = useRef(null);

  const appTree = (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer ref={navigationRef}>
          <StatusBar style="auto" />
          <RootNavigator />
          <MenuDrawer navigationRef={navigationRef} />
          <FilterModal />
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webBackdrop}>
        <View style={styles.phoneViewport}>{appTree}</View>
      </View>
    );
  }

  return appTree;
}

const styles = StyleSheet.create({
  webBackdrop: {
    flex: 1,
    backgroundColor: '#EAEBF3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneViewport: {
    width: '100%',
    maxWidth: 430,
    flex: 1,
    maxHeight: 900,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.14,
    shadowRadius: 36,
  },
});
