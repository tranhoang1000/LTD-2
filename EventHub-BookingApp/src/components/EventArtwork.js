import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, {
  Rect,
  Circle,
  Path,
  Ellipse,
  Polygon,
  G,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';

export default function EventArtwork({ artworkKey = 'band_hands', style }) {
  const renderSvg = () => {
    switch (artworkKey) {
      case 'band_hands':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#FCE5DD" />
            <Circle cx="132" cy="24" r="26" fill="#F8CFC0" opacity="0.55" />
            <Circle cx="24" cy="98" r="22" fill="#F9D8CC" opacity="0.6" />
            {/* Left arm & hand */}
            <Path d="M40 120 L58 70 L72 74 L58 120 Z" fill="#F19B84" />
            <Path
              d="M57 72 C53 58, 56 40, 62 36 C65 34, 67 45, 67 52 C68 40, 72 30, 76 32 C79 34, 77 48, 76 54 C79 42, 83 35, 86 38 C88 41, 84 55, 82 62 L73 76 Z"
              fill="#F4A894"
            />
            {/* Right arm & hand */}
            <Path d="M120 120 L98 68 L84 72 L102 120 Z" fill="#E6816A" />
            <Path
              d="M84 72 C80 58, 82 40, 86 35 C89 32, 92 43, 92 50 C94 38, 98 30, 102 32 C105 34, 102 49, 100 56 C104 46, 109 42, 111 46 C112 51, 105 64, 99 72 Z"
              fill="#ED957F"
            />
            {/* Sparkles & music notes */}
            <Circle cx="36" cy="34" r="4" fill="#FF7B54" />
            <Circle cx="122" cy="40" r="3.5" fill="#5669FF" />
            <Circle cx="110" cy="22" r="2.5" fill="#FFB26B" />
            <Path d="M46 22 L49 28 L55 29 L49 32 L48 38 L44 33 L38 32 L44 28 Z" fill="#FFB26B" />
            <Path d="M116 56 V42 L126 39 V52" stroke="#5669FF" strokeWidth="2.5" fill="none" />
            <Circle cx="113" cy="57" r="3" fill="#5669FF" />
            <Circle cx="123" cy="53" r="3" fill="#5669FF" />
          </Svg>
        );

      case 'mother_day':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#FADEE4" />
            <Circle cx="80" cy="60" r="46" fill="#FCEBF0" />
            {/* Botanical leaves */}
            <Path d="M46 86 C32 68, 34 46, 52 40 C58 58, 56 76, 46 86 Z" fill="#77CBB9" />
            <Path d="M114 86 C128 68, 126 46, 108 40 C102 58, 104 76, 114 86 Z" fill="#5DB8A6" />
            {/* Jo Malone style perfume / gift bottle */}
            <Rect x="62" y="44" width="36" height="50" rx="6" fill="#FFFFFF" stroke="#E8B4C2" strokeWidth="2" />
            <Rect x="72" y="28" width="16" height="16" rx="4" fill="#2B2849" />
            <Rect x="67" y="56" width="26" height="24" rx="3" fill="#FFF7EB" stroke="#D9C3A3" strokeWidth="1.2" />
            <Path d="M62 50 L98 50" stroke="#2B2849" strokeWidth="3" />
            {/* Pink flowers */}
            <Circle cx="50" cy="46" r="9" fill="#FF8FA3" />
            <Circle cx="50" cy="46" r="3.5" fill="#FFD166" />
            <Circle cx="110" cy="48" r="8" fill="#FF758F" />
            <Circle cx="110" cy="48" r="3" fill="#FFD166" />
            <Circle cx="34" cy="28" r="3" fill="#FF758F" />
            <Circle cx="126" cy="26" r="3.5" fill="#5669FF" />
          </Svg>
        );

      case 'smooth_jazz':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#6F65F6" />
            <Circle cx="130" cy="20" r="32" fill="#857DF8" opacity="0.6" />
            <Circle cx="26" cy="100" r="24" fill="#584EE0" opacity="0.7" />
            {/* Tilted yellow guitar */}
            <G transform="translate(80, 62) rotate(-32)">
              <Ellipse cx="-16" cy="10" rx="22" ry="18" fill="#FFB72B" />
              <Ellipse cx="6" cy="10" rx="16" ry="14" fill="#FFCA4B" />
              <Circle cx="-6" cy="10" r="6" fill="#3D2C8D" />
              <Rect x="16" y="6" width="38" height="7" rx="2" fill="#2E236C" />
              <Rect x="50" y="3" width="12" height="13" rx="3" fill="#FFB72B" />
              <Rect x="-24" y="6" width="5" height="9" rx="1" fill="#2E236C" />
            </G>
            {/* Floating notes */}
            <Path d="M36 42 V24 L48 21 V38" stroke="#FFFFFF" strokeWidth="2.8" fill="none" />
            <Circle cx="33" cy="43" r="4" fill="#FFFFFF" />
            <Circle cx="45" cy="39" r="4" fill="#FFFFFF" />
            <Circle cx="124" cy="92" r="4" fill="#00F8FF" />
          </Svg>
        );

      case 'women_leadership':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#D5D8FC" />
            <Circle cx="124" cy="30" r="28" fill="#BFC3FA" />
            <Circle cx="30" cy="32" r="14" fill="#ECEEFE" />
            {/* Stylized woman profile with flowing hair */}
            <Path
              d="M32 120 C34 90, 44 68, 60 54 C62 34, 78 22, 96 26 C112 30, 120 46, 114 66 C110 80, 96 86, 98 120 Z"
              fill="#4E46A6"
            />
            {/* Face & neck */}
            <Path
              d="M84 40 C98 40, 108 50, 106 64 C104 75, 95 80, 88 80 L88 94 L72 94 L72 74 C68 62, 72 40, 84 40 Z"
              fill="#F7C5B4"
            />
            {/* Hair sweep */}
            <Path
              d="M66 44 C70 28, 92 22, 106 34 C96 36, 86 42, 82 56 C76 68, 66 78, 52 86 C48 70, 56 52, 66 44 Z"
              fill="#3A3185"
            />
            {/* Blazer */}
            <Path d="M48 120 C54 96, 68 90, 82 90 C96 90, 108 98, 112 120 Z" fill="#5669FF" />
            <Polygon points="74,90 82,108 90,90" fill="#FFFFFF" />
          </Svg>
        );

      case 'kids_night':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#BEE2FF" />
            {/* Night crescent moon & stars */}
            <Circle cx="126" cy="32" r="14" fill="#FFD166" />
            <Circle cx="132" cy="28" r="12" fill="#BEE2FF" />
            <Circle cx="34" cy="28" r="4" fill="#FFD166" />
            <Circle cx="54" cy="20" r="2.5" fill="#FFFFFF" />
            <Circle cx="102" cy="22" r="3" fill="#FFFFFF" />
            {/* Cheerful kid/family figure */}
            <Path d="M46 120 C48 92, 64 82, 80 82 C96 82, 112 92, 114 120 Z" fill="#2A3A75" />
            <Circle cx="80" cy="60" r="20" fill="#F9C9B6" />
            <Path d="M58 58 C58 40, 74 34, 88 36 C100 38, 104 52, 98 62 C92 48, 70 46, 58 58 Z" fill="#222B59" />
            {/* Yellow hoodie collar & smile */}
            <Rect x="64" y="80" width="32" height="12" rx="6" fill="#FFD166" />
            <Path d="M74 64 Q80 70 86 64" stroke="#2A3A75" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <Circle cx="73" cy="57" r="2" fill="#2A3A75" />
            <Circle cx="87" cy="57" r="2" fill="#2A3A75" />
          </Svg>
        );

      case 'jimi_music':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#A5C4FA" />
            {/* Stage light beam */}
            <Polygon points="80,0 24,120 136,120" fill="#C4DAFC" opacity="0.65" />
            {/* Electric rock guitar */}
            <G transform="translate(80, 66) rotate(22)">
              <Path
                d="M-18,-6 C-28,4 -24,26 -8,28 C6,30 16,18 14,4 C12,-6 24,-12 16,-20 C8,-26 -6,-14 -18,-6 Z"
                fill="#3E49B8"
              />
              <Path d="M-8,-4 C-14,4 -12,18 -2,18 C6,18 10,8 4,-2 Z" fill="#FFFFFF" />
              <Rect x="0" y="-52" width="6" height="48" rx="2" fill="#20255E" />
              <Polygon points="-3,-58 9,-58 6,-48 0,-48" fill="#FF6B6B" />
            </G>
            {/* Stars */}
            <Circle cx="32" cy="36" r="4" fill="#FFFFFF" />
            <Circle cx="132" cy="48" r="5" fill="#FFD166" />
            <Circle cx="42" cy="90" r="3" fill="#5669FF" />
          </Svg>
        );

      case 'gala_festival':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#6FD9BE" />
            <Circle cx="128" cy="28" r="28" fill="#8FE5CF" />
            {/* Performer silhouette */}
            <Path d="M36 120 C40 88, 56 76, 72 78 C88 80, 96 96, 98 120 Z" fill="#1F3B5C" />
            <Circle cx="68" cy="54" r="14" fill="#F5B895" />
            <Path d="M54 50 C54 38, 70 34, 80 42 C72 44, 62 46, 54 50 Z" fill="#1F3B5C" />
            {/* Golden Saxophone */}
            <Path
              d="M78 58 L98 76 C104 82, 114 78, 114 66 L124 66 C126 86, 108 98, 92 86 L74 66 Z"
              fill="#FFD166"
            />
            <Ellipse cx="119" cy="65" rx="7" ry="4" fill="#FFB703" />
            {/* Sound waves & confetti */}
            <Circle cx="134" cy="44" r="4" fill="#FF6B6B" />
            <Circle cx="122" cy="24" r="3.5" fill="#5669FF" />
            <Circle cx="34" cy="36" r="4" fill="#FFD166" />
          </Svg>
        );

      case 'basketball':
        return (
          <Svg width="100%" height="100%" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
            <Rect width="160" height="120" fill="#FFDCD2" />
            <Circle cx="80" cy="110" r="64" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            {/* Basketball */}
            <Circle cx="80" cy="56" r="28" fill="#F0635A" />
            <Path d="M52 56 H108" stroke="#8C2721" strokeWidth="2.2" />
            <Path d="M80 28 V84" stroke="#8C2721" strokeWidth="2.2" />
            <Path d="M62 34 C72 48, 72 64, 62 78" stroke="#8C2721" strokeWidth="2.2" fill="none" />
            <Path d="M98 34 C88 48, 88 64, 98 78" stroke="#8C2721" strokeWidth="2.2" fill="none" />
            <Circle cx="32" cy="28" r="4" fill="#FFB703" />
            <Circle cx="130" cy="34" r="3.5" fill="#5669FF" />
          </Svg>
        );

      case 'concert_hero':
      default:
        return (
          <Svg width="100%" height="100%" viewBox="0 0 375 244" preserveAspectRatio="xMidYMid slice">
            <Defs>
              <LinearGradient id="stageGlow" x1="0.5" y1="0" x2="0.5" y2="1">
                <Stop offset="0%" stopColor="#1A0B2E" />
                <Stop offset="45%" stopColor="#7C1D36" />
                <Stop offset="80%" stopColor="#E65C3A" />
                <Stop offset="100%" stopColor="#14091D" />
              </LinearGradient>
            </Defs>
            <Rect width="375" height="244" fill="url(#stageGlow)" />
            <Polygon points="90,0 10,244 190,244" fill="rgba(255,180,100,0.18)" />
            <Polygon points="285,0 175,244 365,244" fill="rgba(255,110,90,0.18)" />
            <Circle cx="187" cy="95" r="70" fill="rgba(255,130,80,0.28)" />
            {/* Crowd & raised hands silhouettes */}
            <Path
              d="M0 244 L0 195 Q20 185 36 196 L44 148 L52 148 L50 192 Q70 180 90 194 L98 136 L108 136 L104 190 Q126 176 146 192 L154 150 L164 150 L160 194 Q188 175 212 192 L222 130 L232 130 L226 188 Q250 178 274 194 L286 142 L296 142 L290 192 Q320 182 346 196 L354 152 L364 152 L360 196 L375 190 L375 244 Z"
              fill="#0E0717"
            />
          </Svg>
        );
    }
  };

  return <View style={[styles.wrap, style]}>{renderSvg()}</View>;
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
  },
});
