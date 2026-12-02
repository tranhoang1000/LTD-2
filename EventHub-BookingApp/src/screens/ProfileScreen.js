import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenBackground from '../components/ScreenBackground';
import EventImage from '../components/EventImage';
import { EditProfileModal } from '../components/DemoModals';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function ProfileScreen({ navigation }) {
  const {
    user,
    events,
    bookmarks,
    bookedIds,
    followedOrganizers,
    setDrawerOpen,
  } = useApp();
  const [editVisible, setEditVisible] = useState(false);
  const [tab, setTab] = useState('about');

  const savedEvents = events.filter((e) => bookmarks.includes(e.id));
  const bookedEvents = events.filter((e) => bookedIds.includes(e.id));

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
          <View style={styles.avatarWrap}>
            <Image source={user.avatar} style={styles.avatar} />
            {user.isPro && (
              <View style={styles.crownBadge}>
                <MaterialCommunityIcons name="crown" size={14} color="#00B8D4" />
              </View>
            )}
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.locationSub}>{user.location}</Text>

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
              <Text style={styles.statNum}>{346 + followedOrganizers.length}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setEditVisible(true)}
            style={styles.editBtn}
          >
            <Ionicons name="create-outline" size={18} color={COLORS.primary} />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>

          {/* Profile Tabs */}
          <View style={styles.tabsRow}>
            {[
              { id: 'about', label: 'ABOUT' },
              { id: 'tickets', label: `TICKETS (${bookedEvents.length})` },
              { id: 'saved', label: `SAVED (${savedEvents.length})` },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => setTab(item.id)}
                  style={[styles.tabBtn, active && styles.tabBtnActive]}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {tab === 'about' && (
            <View style={{ width: '100%' }}>
              <Text style={styles.aboutHeading}>About Me</Text>
              <Text style={styles.aboutText}>{user.bio}</Text>

              <Text style={[styles.aboutHeading, { marginTop: 20 }]}>Interests</Text>
              <View style={styles.interestsWrap}>
                {(user.interests || []).map((tag) => (
                  <View key={tag} style={styles.interestPill}>
                    <Text style={styles.interestText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {(tab === 'tickets' || tab === 'saved') && (
            <View style={{ width: '100%', gap: 12 }}>
              {(tab === 'tickets' ? bookedEvents : savedEvents).map((ev) => (
                <TouchableOpacity
                  key={ev.id}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate('EventDetails', { event: ev })}
                  style={styles.miniEventCard}
                >
                  <EventImage
                    source={ev.cardImage}
                    artworkKey={ev.artworkKey}
                    fallbackColor={ev.fallbackColor}
                    style={styles.miniThumb}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.miniDate}>{ev.listDate}</Text>
                    <Text numberOfLines={1} style={styles.miniTitle}>
                      {ev.title}
                    </Text>
                    <Text numberOfLines={1} style={styles.miniLoc}>
                      {ev.address}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
              {(tab === 'tickets' ? bookedEvents : savedEvents).length === 0 && (
                <Text style={styles.emptyTabText}>
                  {tab === 'tickets'
                    ? 'No booked tickets yet. Explore events to book one!'
                    : 'No saved events yet.'}
                </Text>
              )}
            </View>
          )}
        </ScrollView>

        <EditProfileModal
          visible={editVisible}
          onClose={() => setEditVisible(false)}
        />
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
  avatarWrap: {
    position: 'relative',
    marginTop: 8,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E5E7EB',
  },
  crownBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E7FCFF',
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 14,
  },
  locationSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 18,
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
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    marginBottom: 22,
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  tabsRow: {
    flexDirection: 'row',
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFF6',
    marginBottom: 18,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabBtnActive: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.primary,
  },
  aboutHeading: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  interestsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
  },
  interestText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  miniEventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    padding: 10,
    borderRadius: 14,
    ...SHADOWS.soft,
  },
  miniThumb: {
    width: 60,
    height: 64,
    borderRadius: 10,
  },
  miniDate: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
  },
  miniTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 2,
  },
  miniLoc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  emptyTabText: {
    textAlign: 'center',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 20,
  },
});
