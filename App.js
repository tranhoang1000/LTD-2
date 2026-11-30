import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { EventProvider } from './src/context/EventContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <EventProvider>
          <RootNavigator />
          <StatusBar style="auto" />
        </EventProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
