import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import { colors, getThemeColors, radii } from '../constants/theme';

export default function ProfileScreen({ navigation }) {
  const { user, logout, isDarkMode } = useAuth();
  const { favorites, tickets } = useEvents();
  const theme = getThemeColors(isDarkMode);

  const confirmLogout = () =>
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ]);

  return (
    <SafeAreaView style={[styles.background, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.kicker, { color: theme.primary }]}>YOUR SPACE</Text>
        <Text style={[styles.title, { color: theme.ink }]}>Profile</Text>

        <View style={styles.profile}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Text style={styles.avatarText}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: theme.ink }]}>{user?.name || 'Event Explorer'}</Text>
            <Text style={[styles.email, { color: theme.muted }]}>{user?.email}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <TouchableOpacity
            style={[styles.statCard, { backgroundColor: theme.surface }]}
            onPress={() => navigation?.navigate('Favorites')}
          >
            <Text style={[styles.statNumber, { color: theme.primary }]}>{favorites.length}</Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>Saved Events</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statCard, { backgroundColor: theme.surface }]}
            onPress={() => navigation?.navigate('Tickets')}
          >
            <Text style={[styles.statNumber, { color: theme.primary }]}>{tickets.length}</Text>
            <Text style={[styles.statLabel, { color: theme.muted }]}>My Tickets</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.menu, { backgroundColor: theme.surface }]}>
          <Text style={[styles.menuTitle, { color: theme.muted }]}>ACCOUNT</Text>
          <TouchableOpacity
            style={[styles.item, { borderBottomColor: theme.line }]}
            onPress={() =>
              Alert.alert(
                'Personal information',
                `Name: ${user?.name || 'Event Explorer'}\nEmail: ${user?.email || ''}`
              )
            }
          >
            <Text style={[styles.itemIcon, { color: theme.primary }]}>◉</Text>
            <Text style={[styles.itemText, { color: theme.ink }]}>Personal information</Text>
            <Text style={[styles.chevron, { color: theme.muted }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.item, { borderBottomColor: theme.line }]}
            onPress={() => navigation?.navigate('Tickets')}
          >
            <Text style={[styles.itemIcon, { color: theme.primary }]}>🎟</Text>
            <Text style={[styles.itemText, { color: theme.ink }]}>My booked tickets</Text>
            <Text style={[styles.chevron, { color: theme.muted }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.item, { borderBottomWidth: 0 }]}
            onPress={() => navigation?.navigate('Menu')}
          >
            <Text style={[styles.itemIcon, { color: theme.primary }]}>⚙</Text>
            <Text style={[styles.itemText, { color: theme.ink }]}>App menu & settings</Text>
            <Text style={[styles.chevron, { color: theme.muted }]}>›</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.logout, { backgroundColor: theme.dangerSoft }]}
          onPress={confirmLogout}
        >
          <Text style={[styles.logoutText, { color: theme.danger }]}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: colors.background },
  container: { padding: 22, paddingTop: 14 },
  kicker: { color: colors.primary, fontSize: 11, fontWeight: '900', letterSpacing: 2 },
  title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 6 },
  profile: { flexDirection: 'row', alignItems: 'center', paddingVertical: 24 },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatarText: { color: colors.surface, fontSize: 30, fontWeight: '900' },
  name: { color: colors.ink, fontSize: 19, fontWeight: '900' },
  email: { color: colors.muted, marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: radii.medium,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  statNumber: { color: colors.primary, fontSize: 24, fontWeight: '900' },
  statLabel: { color: colors.muted, fontSize: 12, fontWeight: '700', marginTop: 4 },
  menu: { padding: 18, borderRadius: radii.large, backgroundColor: colors.surface },
  menuTitle: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  item: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  itemIcon: { width: 30, color: colors.primary, fontSize: 20 },
  itemText: { flex: 1, color: colors.ink, fontSize: 14, fontWeight: '700' },
  chevron: { color: colors.muted, fontSize: 25 },
  logout: {
    height: 54,
    borderRadius: radii.medium,
    backgroundColor: '#FDECEF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  logoutText: { color: colors.danger, fontWeight: '900' },
});
