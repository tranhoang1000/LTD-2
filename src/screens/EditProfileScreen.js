import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { getThemeColors, radii } from '../constants/theme';
import CustomButton from '../components/CustomButton';

export default function EditProfileScreen({ navigation }) {
  const { user, updateProfile, isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile(name);
      Alert.alert('Profile updated', 'Your display name has been saved.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Invalid input', error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={[styles.header, { borderBottomColor: theme.line }]}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.backBtn, { backgroundColor: theme.surface }]}
          >
            <Text style={[styles.backText, { color: theme.ink }]}>‹</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.ink }]}>Edit Profile</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.body}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Text style={styles.avatarText}>
              {(name.trim() || user?.name || 'U')[0].toUpperCase()}
            </Text>
          </View>

          <Text style={[styles.label, { color: theme.muted }]}>DISPLAY NAME</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor={theme.muted}
            style={[
              styles.input,
              {
                backgroundColor: theme.surface,
                color: theme.ink,
                borderColor: theme.line,
              },
            ]}
          />

          <Text style={[styles.label, { color: theme.muted }]}>EMAIL ADDRESS</Text>
          <View
            style={[
              styles.readOnlyBox,
              { backgroundColor: theme.surfaceAlt, borderColor: theme.line },
            ]}
          >
            <Text style={[styles.readOnlyText, { color: theme.muted }]}>
              {user?.email || 'guest@eventhub.app'}
            </Text>
          </View>

          <View style={{ marginTop: 20 }}>
            <CustomButton
              title={saving ? 'Saving...' : 'Save changes'}
              onPress={handleSave}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: { fontSize: 28, marginTop: -4 },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  body: { padding: 22 },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 28,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 26,
  },
  avatarText: { color: '#FFFFFF', fontSize: 34, fontWeight: '900' },
  label: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 8,
    marginTop: 14,
  },
  input: {
    height: 54,
    borderRadius: radii.medium,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
    fontWeight: '600',
  },
  readOnlyBox: {
    height: 54,
    borderRadius: radii.medium,
    borderWidth: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  readOnlyText: { fontSize: 15 },
});
