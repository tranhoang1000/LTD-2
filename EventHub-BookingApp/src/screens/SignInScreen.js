import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Switch,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenBackground from '../components/ScreenBackground';
import EventHubLogo from '../components/EventHubLogo';
import AuthInput from '../components/AuthInput';
import PrimaryButton from '../components/PrimaryButton';
import SocialButton from '../components/SocialButton';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function SignInScreen({ navigation }) {
  const { setUser, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSignIn = () => {
    if (email.trim() && !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length > 0 && password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    setError('');
    if (email.trim()) {
      setUser((prev) => ({ ...prev, email: email.trim() }));
    }
    showToast('Welcome back to EventHub!', 'sparkles');
    navigation.replace('MainApp');
  };

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.logoSection}>
              <EventHubLogo size={54} />
            </View>

            <Text style={styles.heading}>Sign in</Text>

            {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

            <AuthInput
              icon="mail-outline"
              placeholder="abc@email.com"
              keyboardType="email-address"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                setError('');
              }}
              style={styles.inputSpacing}
            />

            <AuthInput
              icon="lock-closed-outline"
              placeholder="Your password"
              secureTextEntry
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                setError('');
              }}
              style={styles.inputSpacing}
            />

            <View style={styles.optionsRow}>
              <View style={styles.rememberRow}>
                <Switch
                  value={rememberMe}
                  onValueChange={setRememberMe}
                  trackColor={{ false: '#D6D6E0', true: COLORS.primary }}
                  thumbColor={COLORS.white}
                />
                <Text style={styles.rememberText}>Remember Me</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            <PrimaryButton title="SIGN IN" onPress={handleSignIn} style={styles.ctaButton} />

            <Text style={styles.orText}>OR</Text>

            <SocialButton provider="google" onPress={handleSignIn} style={styles.socialSpacing} />
            <SocialButton provider="facebook" onPress={handleSignIn} />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don’t have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.footerLink}>Sign up</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 22,
    paddingBottom: 24,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 20,
  },
  errorBanner: {
    color: COLORS.red,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  inputSpacing: {
    marginBottom: 18,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rememberText: {
    fontSize: 14,
    color: COLORS.title,
  },
  forgotText: {
    fontSize: 14,
    color: COLORS.title,
  },
  ctaButton: {
    marginHorizontal: 14,
  },
  orText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginVertical: 22,
  },
  socialSpacing: {
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 26,
  },
  footerText: {
    fontSize: 15,
    color: COLORS.title,
  },
  footerLink: {
    fontSize: 15,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
