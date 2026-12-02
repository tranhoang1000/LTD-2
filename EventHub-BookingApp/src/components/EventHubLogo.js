import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { COLORS } from '../constants/theme';

export default function EventHubLogo({ inline = false, size = 48 }) {
  return (
    <View style={[styles.container, inline && styles.inlineContainer]}>
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Defs>
          <LinearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#5669FF" />
            <Stop offset="100%" stopColor="#00D2FF" />
          </LinearGradient>
        </Defs>
        {/* Stylized rounded 'e' pin mark matching EventHub brand */}
        <Path
          d="M32 8C18.745 8 8 18.745 8 32C8 45.255 18.745 56 32 56C40.5 56 47.9 51.6 52.2 44.9C53.6 42.7 52.1 39.8 49.5 39.8H43.2C41.8 39.8 40.5 40.5 39.7 41.6C37.8 44.1 35 45.6 31.8 45.6C25.3 45.6 20 40.9 19.1 34.7H50.5C53.3 34.7 55.6 32.5 55.9 29.7C56.7 17.6 46.2 8 32 8ZM19.4 26.8C20.8 21.3 25.9 17.4 32 17.4C38.1 17.4 43.2 21.3 44.6 26.8H19.4Z"
          fill="url(#logoGrad)"
        />
      </Svg>
      {inline ? (
        <Text style={styles.inlineText}>
          <Text style={{ color: '#37364A' }}>vent</Text>
          <Text style={{ color: COLORS.primary }}>Hub</Text>
        </Text>
      ) : (
        <Text style={styles.stackedText}>EventHub</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inlineText: {
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginLeft: -2,
  },
  stackedText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#37364A',
    marginTop: 6,
    letterSpacing: -0.3,
  },
});
