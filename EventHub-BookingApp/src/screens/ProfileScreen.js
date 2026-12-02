import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenBackground from '../components/ScreenBackground';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function ProfileScreen({ navigation }) {
  const { user, bookmarks, bookedIds, setDrawerOpen } = useApp();

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity onPress={() => setDrawerOpen(true)} hitSlop={10}>
            <Ionicons name="menu" size={24} color={COLORS.title} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Image source={user.avatar} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{bookedIds.length}</Text>
              <Text style={styles.statLabel}>Tickets</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{bookmarks.length}</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNum}>346</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('SeeAllEvents', { bookmarkedOnly: true })}
            style={styles.actionCard}
          >
            <Ionicons name="bookmark-outline" size={20} color={COLORS.primary} />
            <Text style={styles.actionText}>View Bookmarked Events</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('SeeAllEvents')}
            style={styles.actionCard}
          >
            <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
            <Text style={styles.actionText}>Browse All Events</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <Text style={styles.aboutHeading}>About Me</Text>
          <Text style={styles.aboutText}>
            Enjoy your favorite dishes and a lovely time with your friends and family.
            Music, art, and live community event enthusiast based in {user.location}.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '500',
    color: COLORS.title,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 110,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E5E7EB',
    marginTop: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 26,
  },
  statBox: {
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  statNum: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
  },
  statLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
  },
  actionCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    ...SHADOWS.soft,
  },
  actionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.title,
  },
  aboutHeading: {
    alignSelf: 'flex-start',
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 16,
    marginBottom: 8,
  },
  aboutText: {
    alignSelf: 'flex-start',
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
});
