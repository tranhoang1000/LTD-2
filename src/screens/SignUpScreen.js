import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { appColors } from '../constants/appColors';
import { Text, Space, Button, Input } from '../components';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SignUpScreen = ({ navigation, onNavigateToLogin, onSignUpSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const goBackToLogin = () => {
    if (onNavigateToLogin) {
      onNavigateToLogin();
    } else {
      navigation?.goBack();
    }
  };

  const handleSignUp = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      setErrorMessage('Please fill in all fields.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setErrorMessage('');
    if (onSignUpSuccess) {
      onSignUpSuccess(trimmedEmail);
    } else {
      navigation?.navigate('Verification', {
        email: trimmedEmail,
        fullName: trimmedName,
        password,
        mode: 'signup',
      });
    }
  };

  const handleSocialDemo = (provider) => {
    Alert.alert(
      `${provider} Sign-Up`,
      `${provider} OAuth is not configured in this local demo. Please create an account with your email.`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={appColors.white} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back Button */}
          <TouchableOpacity onPress={goBackToLogin} style={styles.backBtn}>
            <Text text="←" size={24} color={appColors.text} />
          </TouchableOpacity>

          <Space height={12} />

          {/* Title */}
          <Text text="Sign up" size={26} weight="700" color={appColors.text} />

          <Space height={20} />

          {/* Inputs */}
          <Input
            value={fullName}
            onChangeText={(text) => {
              setFullName(text);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="Full name"
            autoCapitalize="words"
            prefix={
              <Image
                source={require('../../img/Profile.png')}
                style={styles.inputIcon}
                resizeMode="contain"
              />
            }
          />

          <Space height={16} />

          <Input
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="abc@email.com"
            type="email-address"
            allowClear
            prefix={
              <Image
                source={require('../../img/Mail_icon.png')}
                style={styles.inputIcon}
                resizeMode="contain"
              />
            }
          />

          <Space height={16} />

          <Input
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="Your password"
            isPassword
            prefix={
              <Image
                source={require('../../img/Password_icon.png')}
                style={styles.inputIcon}
                resizeMode="contain"
              />
            }
          />

          <Space height={16} />

          <Input
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="Confirm password"
            isPassword
            prefix={
              <Image
                source={require('../../img/Password_icon.png')}
                style={styles.inputIcon}
                resizeMode="contain"
              />
            }
          />

          {errorMessage ? (
            <View style={styles.errorBanner}>
              <Text text={errorMessage} size={13} color={appColors.danger} weight="500" />
            </View>
          ) : null}

          <Space height={28} />

          {/* Sign Up Button */}
          <Button
            text="SIGN UP"
            onPress={handleSignUp}
            icon={<Text text="  ➜" size={18} color={appColors.white} />}
            iconFlex="right"
          />

          <Space height={22} />

          {/* OR Divider */}
          <View style={styles.orSection}>
            <Text text="OR" size={16} weight="600" color={appColors.textSecondary} />
          </View>

          <Space height={18} />

          {/* Social Buttons */}
          <TouchableOpacity
            style={styles.socialBtn}
            activeOpacity={0.8}
            onPress={() => handleSocialDemo('Google')}
          >
            <Image
              source={require('../../img/logo_gg.png')}
              style={styles.socialIconImage}
              resizeMode="contain"
            />
            <Text text="Login with Google" size={15} color={appColors.text} weight="500" />
          </TouchableOpacity>

          <Space height={14} />

          <TouchableOpacity
            style={styles.socialBtn}
            activeOpacity={0.8}
            onPress={() => handleSocialDemo('Facebook')}
          >
            <Image
              source={require('../../img/logo_fb.png')}
              style={styles.socialIconImage}
              resizeMode="contain"
            />
            <Text text="Login with Facebook" size={15} color={appColors.text} weight="500" />
          </TouchableOpacity>

          <Space height={28} />

          {/* Bottom Sign In Link */}
          <View style={styles.bottomRow}>
            <Text text="Already have an account? " size={15} color={appColors.text} />
            <TouchableOpacity onPress={goBackToLogin}>
              <Text text="Sign in" size={15} weight="600" color={appColors.primary} />
            </TouchableOpacity>
          </View>

          <Space height={20} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColors.white,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginTop: 6,
  },
  errorBanner: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#FFF0EF',
  },
  orSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 14,
    backgroundColor: appColors.white,
    borderWidth: 1,
    borderColor: '#ECECEC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  socialIconImage: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  inputIcon: {
    width: 20,
    height: 20,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SignUpScreen;
