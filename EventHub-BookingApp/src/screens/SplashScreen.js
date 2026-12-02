import React, { useEffect } from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import ScreenBackground from '../components/ScreenBackground';
import EventHubLogo from '../components/EventHubLogo';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 1800);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ScreenBackground>
      <TouchableOpacity
        activeOpacity={1}
        style={styles.center}
        onPress={() => navigation.replace('Onboarding')}
      >
        <View style={styles.logoWrap}>
          <EventHubLogo inline size={54} />
        </View>
      </TouchableOpacity>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    transform: [{ scale: 1.05 }],
  },
});
