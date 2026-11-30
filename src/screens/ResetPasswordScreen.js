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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { appColors } from '../constants/appColors';
import { Text, Space, Button, Input } from '../components';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ResetPasswordScreen = ({
  navigation,
  onNavigateBack,
  onSubmitSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const goBack = () => {
    if (onNavigateBack) {
      onNavigateBack();
    } else {
      navigation?.goBack();
    }
  };

  const handleSend = () => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    if (onSubmitSuccess) {
      onSubmitSuccess(trimmedEmail);
    } else {
      navigation?.navigate('Verification', {
        email: trimmedEmail,
        mode: 'reset',
      });
    }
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
          <TouchableOpacity
            onPress={goBack}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <Text text="←" size={24} color={appColors.text} />
          </TouchableOpacity>

          <Space height={20} />

          {/* Title */}
          <Text text="Reset Password" size={26} weight="700" color={appColors.text} />

          <Space height={12} />

          {/* Subtitle / Description */}
          <Text
            text="Please enter your email address to request a password reset"
            size={15}
            color={appColors.textSecondary}
            style={styles.descText}
          />

          <Space height={28} />

          {/* Email Input */}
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

          {errorMessage ? (
            <View style={styles.errorBanner}>
              <Text text={errorMessage} size={13} color={appColors.danger} weight="500" />
            </View>
          ) : null}

          <Space height={36} />

          {/* Send Button */}
          <Button
            text="SEND"
            onPress={handleSend}
            icon={<Text text="  ➜" size={18} color={appColors.white} />}
            iconFlex="right"
          />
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
    paddingBottom: 24,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginTop: 6,
  },
  descText: {
    lineHeight: 23,
  },
  errorBanner: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#FFF0EF',
  },
  inputIcon: {
    width: 20,
    height: 20,
  },
});

export default ResetPasswordScreen;
