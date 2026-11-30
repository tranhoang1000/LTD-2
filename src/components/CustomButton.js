import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { getThemeColors } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

export default function CustomButton({ title, onPress, secondary = false }) {
  const { isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.btn,
        { backgroundColor: secondary ? theme.primarySoft : theme.primary },
      ]}
    >
      <Text style={[styles.text, { color: secondary ? theme.primary : '#FFFFFF' }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 52,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  text: {
    fontSize: 16,
    fontWeight: '800',
  },
});
