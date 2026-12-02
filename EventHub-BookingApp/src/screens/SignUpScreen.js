import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenBackground from '../components/ScreenBackground';
import AuthInput from '../components/AuthInput';
import PrimaryButton from '../components/PrimaryButton';
import SocialButton from '../components/SocialButton';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function SignUpScreen({ navigation }) {
  const { setUser } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = () => {
    setUser((prev) => ({
      ...prev,
      name: fullName.trim() || prev.name,
      email: email.trim() || prev.email,
    }));
    navigation.navigate('Verification');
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
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backBtn}
              hitSlop={10}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.title} />
            </TouchableOpacity>

            <Text style={styles.heading}>Sign up</Text>

            <AuthInput
              icon="person-outline"
              placeholder="Full name"
              autoCapitalize="words"
              value={fullName}
              onChangeText={setFullName}
              style={styles.inputSpacing}
            />

            <AuthInput
              icon="mail-outline"
              placeholder="abc@email.com"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              style={styles.inputSpacing}
            />

            <AuthInput
              icon="lock-closed-outline"
              placeholder="Your password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={styles.inputSpacing}
            />

            <AuthInput
              icon="lock-closed-outline"
              placeholder="Confirm password"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={styles.inputSpacing}
            />

            <PrimaryButton title="SIGN UP" onPress={handleSignUp} style={styles.ctaButton} />

            <Text style={styles.orText}>OR</Text>

            <SocialButton
              provider="google"
              onPress={() => navigation.replace('MainApp')}
              style={styles.socialSpacing}
            />
            <SocialButton
              provider="facebook"
              onPress={() => navigation.replace('MainApp')}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                <Text style={styles.footerLink}>Sign in</Text>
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
    paddingTop: 12,
    paddingBottom: 24,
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
    marginBottom: 20,
  },
  inputSpacing: {
    marginBottom: 18,
  },
  ctaButton: {
    marginHorizontal: 14,
    marginTop: 12,
  },
  orText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginVertical: 20,
  },
  socialSpacing: {
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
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
