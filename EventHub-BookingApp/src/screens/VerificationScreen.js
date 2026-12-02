import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenBackground from '../components/ScreenBackground';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

const KEYPAD_ROWS = [
  [
    { num: '1', letters: '' },
    { num: '2', letters: 'ABC' },
    { num: '3', letters: 'DEF' },
  ],
  [
    { num: '4', letters: 'GHI' },
    { num: '5', letters: 'JKL' },
    { num: '6', letters: 'MNO' },
  ],
  [
    { num: '7', letters: 'PQRS' },
    { num: '8', letters: 'TUV' },
    { num: '9', letters: 'WXYZ' },
  ],
  [
    null,
    { num: '0', letters: '' },
    { num: 'del', letters: '' },
  ],
];

export default function VerificationScreen({ navigation }) {
  const { user } = useApp();
  const [digits, setDigits] = useState(['4', '4', '', '']);
  const [activeIndex, setActiveIndex] = useState(2);
  const [secondsLeft, setSecondsLeft] = useState(20);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleKeyPress = (key) => {
    if (key === 'del') {
      const next = [...digits];
      if (next[activeIndex]) {
        next[activeIndex] = '';
        setDigits(next);
      } else if (activeIndex > 0) {
        next[activeIndex - 1] = '';
        setDigits(next);
        setActiveIndex(activeIndex - 1);
      }
      return;
    }
    const next = [...digits];
    next[activeIndex] = key;
    setDigits(next);
    if (activeIndex < 3) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const formattedTime = `0:${secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}`;

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.topContent}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={10}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.title} />
          </TouchableOpacity>

          <Text style={styles.heading}>Verification</Text>
          <Text style={styles.subtitle}>
            We’ve send you the verification{'\n'}code on {user.phone}
          </Text>

          <View style={styles.otpRow}>
            {digits.map((digit, idx) => {
              const isFocused = idx === activeIndex;
              return (
                <TouchableOpacity
                  key={idx}
                  activeOpacity={0.8}
                  onPress={() => setActiveIndex(idx)}
                  style={[styles.otpBox, isFocused && styles.otpBoxActive]}
                >
                  <Text style={styles.otpChar}>
                    {digit ? digit : isFocused ? '—' : ''}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <PrimaryButton
            title="CONTINUE"
            onPress={() => navigation.replace('MainApp')}
            style={styles.ctaButton}
          />

          <TouchableOpacity
            disabled={secondsLeft > 0}
            onPress={() => setSecondsLeft(20)}
            style={styles.resendWrap}
          >
            <Text style={styles.resendLabel}>
              {secondsLeft > 0 ? (
                <>
                  Re-send code in <Text style={styles.resendTime}>{formattedTime}</Text>
                </>
              ) : (
                <Text style={styles.resendTime}>Re-send code now</Text>
              )}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypadContainer}>
          {KEYPAD_ROWS.map((row, rIdx) => (
            <View key={rIdx} style={styles.keypadRow}>
              {row.map((item, cIdx) => {
                if (!item) {
                  return <View key={cIdx} style={styles.keyEmpty} />;
                }
                if (item.num === 'del') {
                  return (
                    <TouchableOpacity
                      key={cIdx}
                      onPress={() => handleKeyPress('del')}
                      style={styles.keyEmpty}
                    >
                      <Ionicons name="backspace-outline" size={24} color={COLORS.title} />
                    </TouchableOpacity>
                  );
                }
                return (
                  <TouchableOpacity
                    key={cIdx}
                    activeOpacity={0.7}
                    onPress={() => handleKeyPress(item.num)}
                    style={styles.keyButton}
                  >
                    <Text style={styles.keyNum}>{item.num}</Text>
                    {item.letters ? (
                      <Text style={styles.keyLetters}>{item.letters}</Text>
                    ) : null}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topContent: {
    paddingHorizontal: 28,
    paddingTop: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    marginBottom: 14,
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.title,
    lineHeight: 24,
    marginBottom: 26,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 34,
  },
  otpBox: {
    width: 58,
    height: 58,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  otpChar: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.title,
  },
  ctaButton: {
    marginHorizontal: 14,
  },
  resendWrap: {
    alignItems: 'center',
    marginTop: 22,
  },
  resendLabel: {
    fontSize: 15,
    color: COLORS.title,
  },
  resendTime: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  keypadContainer: {
    backgroundColor: '#D1D5DB',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 7,
  },
  keypadRow: {
    flexDirection: 'row',
    gap: 7,
  },
  keyButton: {
    flex: 1,
    height: 48,
    borderRadius: 6,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 1,
    elevation: 1,
  },
  keyEmpty: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyNum: {
    fontSize: 22,
    fontWeight: '400',
    color: COLORS.title,
    lineHeight: 25,
  },
  keyLetters: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.title,
    letterSpacing: 1,
  },
});
