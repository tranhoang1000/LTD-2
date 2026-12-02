import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function ScreenBackground({ children, style }) {
  return (
    <View style={[styles.root, style]}>
      <View pointerEvents="none" style={styles.topRightGlow} />
      <View pointerEvents="none" style={styles.bottomLeftGlow} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
    position: 'relative',
  },
  topRightGlow: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(185, 218, 251, 0.25)',
  },
  bottomLeftGlow: {
    position: 'absolute',
    bottom: -70,
    left: -70,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(210, 198, 255, 0.22)',
  },
});
