import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { AVATAR_COLORS } from '../data/mockEvents';
import { COLORS } from '../constants/theme';

function MiniAvatar({ bg, hair, shirt, size }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="16" cy="16" r="16" fill={bg} />
      <Path d="M6 31 C7 24, 11 21, 16 21 C21 21, 25 24, 26 31 Z" fill={shirt} />
      <Circle cx="16" cy="13" r="5.5" fill="#F6C3AC" />
      <Path d="M10.5 12 C11 7.5, 21 7.5, 21.5 12 C19 9.5, 13 9.5, 10.5 12 Z" fill={hair} />
    </Svg>
  );
}

export default function AvatarStack({ count = 20, size = 24, textColor = '#3F38DD' }) {
  return (
    <View style={styles.row}>
      <View style={styles.avatars}>
        {AVATAR_COLORS.map((item, idx) => (
          <View
            key={idx}
            style={[
              styles.avatarWrap,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                marginLeft: idx === 0 ? 0 : -(size * 0.35),
                zIndex: AVATAR_COLORS.length - idx,
              },
            ]}
          >
            <MiniAvatar {...item} size={size - 2} />
          </View>
        ))}
      </View>
      <Text style={[styles.goingText, { color: textColor }]}>+{count} Going</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrap: {
    borderWidth: 1.5,
    borderColor: COLORS.white,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0E3FF',
  },
  goingText: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '600',
  },
});
