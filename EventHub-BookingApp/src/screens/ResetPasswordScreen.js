import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenBackground from '../components/ScreenBackground';
import AuthInput from '../components/AuthInput';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS } from '../constants/theme';

export default function ResetPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!sent) {
      setSent(true);
    } else {
      navigation.navigate('SignIn');
    }
  };

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={10}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.title} />
          </TouchableOpacity>

          <Text style={styles.heading}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Please enter your email address to{'\n'}request a password reset
          </Text>

          <AuthInput
            icon="mail-outline"
            placeholder="abc@email.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />

          {sent && (
            <View style={styles.sentBanner}>
              <Ionicons name="checkmark-circle" size={18} color="#29D697" />
              <Text style={styles.sentText}>
                Reset instructions sent to {email.trim() || 'your email'}!
              </Text>
            </View>
          )}

          <PrimaryButton
            title={sent ? 'BACK TO SIGN IN' : 'SEND'}
            onPress={handleSend}
            style={styles.ctaButton}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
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
  input: {
    marginBottom: 34,
  },
  sentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EAFBF4',
    padding: 12,
    borderRadius: 10,
    marginBottom: 18,
  },
  sentText: {
    color: '#199A6A',
    fontWeight: '600',
    fontSize: 13,
  },
  ctaButton: {
    marginHorizontal: 14,
  },
});
