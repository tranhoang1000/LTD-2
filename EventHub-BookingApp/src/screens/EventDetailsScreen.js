import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import EventImage from '../components/EventImage';
import AvatarStack from '../components/AvatarStack';
import PrimaryButton from '../components/PrimaryButton';
import { InviteFriendsModal, TicketCheckoutModal } from '../components/DemoModals';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  const { bookmarks, toggleBookmark, followedOrganizers, toggleFollow, bookTicket, bookedIds } =
    useApp();
  const [expanded, setExpanded] = useState(false);
  const [ticketModalVisible, setTicketModalVisible] = useState(false);
  const [inviteModalVisible, setInviteModalVisible] = useState(false);

  const isSaved = bookmarks.includes(event.id);
  const isFollowing = followedOrganizers.includes(event.organizer.name);
  const isBooked = bookedIds.includes(event.id);

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Hero Image */}
        <View style={styles.heroWrap}>
          <EventImage
            source={event.heroImage}
            artworkKey={event.artworkKey === 'band_hands' ? 'concert_hero' : event.artworkKey}
            fallbackColor={event.fallbackColor}
            style={styles.heroImage}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.45)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.3)']}
            style={StyleSheet.absoluteFillObject}
          />
          <SafeAreaView edges={['top']} style={styles.heroHeader}>
            <View style={styles.headerLeft}>
              <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
                <Ionicons name="arrow-back" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Event Details</Text>
            </View>
            <TouchableOpacity
              onPress={() => toggleBookmark(event.id)}
              style={styles.headerBookmark}
            >
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={18}
                color={COLORS.white}
              />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        {/* Overlapping Going + Invite Pill */}
        <View style={styles.invitePill}>
          <AvatarStack count={event.goingCount} size={32} textColor="#3F38DD" />
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setInviteModalVisible(true)}
            style={styles.inviteBtn}
          >
            <Text style={styles.inviteBtnText}>Invite</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <Text style={styles.title}>{event.title}</Text>

          {/* Date Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="calendar" size={22} color={COLORS.primary} />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoPrimary}>{event.dateFormatted}</Text>
              <Text style={styles.infoSecondary}>{event.timeFormatted}</Text>
            </View>
          </View>

          {/* Location Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="location" size={22} color={COLORS.primary} />
            </View>
            <View style={styles.infoTextWrap}>
              <Text style={styles.infoPrimary}>{event.venue}</Text>
              <Text style={styles.infoSecondary}>{event.address}</Text>
            </View>
          </View>

          {/* Organizer Row */}
          <View style={styles.organizerRow}>
            <Image source={event.organizer.avatar} style={styles.orgAvatar} />
            <View style={styles.orgInfo}>
              <Text style={styles.orgName}>{event.organizer.name}</Text>
              <Text style={styles.orgRole}>{event.organizer.role}</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => toggleFollow(event.organizer.name)}
              style={[styles.followBtn, isFollowing && styles.followingBtn]}
            >
              <Text style={[styles.followText, isFollowing && styles.followingText]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* About Event */}
          <Text style={styles.aboutHeading}>About Event</Text>
          <Text numberOfLines={expanded ? undefined : 3} style={styles.aboutBody}>
            {event.about}
          </Text>
          <TouchableOpacity onPress={() => setExpanded((p) => !p)} style={styles.readMoreBtn}>
            <Text style={styles.readMoreText}>
              {expanded ? 'Show Less' : 'Read More...'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Sticky Buy Ticket CTA */}
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.96)', '#FFFFFF']}
        style={styles.bottomBar}
      >
        <SafeAreaView edges={['bottom']}>
          <PrimaryButton
            title={isBooked ? `VIEW E-TICKET ($${event.price})` : `BUY TICKET $${event.price}`}
            onPress={() => setTicketModalVisible(true)}
            style={styles.buyBtn}
          />
        </SafeAreaView>
      </LinearGradient>

      <TicketCheckoutModal
        visible={ticketModalVisible}
        event={event}
        initialShowPass={isBooked}
        onClose={() => setTicketModalVisible(false)}
        onConfirmBook={(id) => bookTicket(id)}
      />
      <InviteFriendsModal
        visible={inviteModalVisible}
        onClose={() => setInviteModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  heroWrap: {
    height: 244,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 22,
    paddingTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '500',
  },
  headerBookmark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  invitePill: {
    marginHorizontal: 38,
    marginTop: -30,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...SHADOWS.card,
  },
  inviteBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  inviteBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  body: {
    paddingHorizontal: 24,
    paddingTop: 22,
  },
  title: {
    fontSize: 32,
    fontWeight: '500',
    color: COLORS.title,
    lineHeight: 40,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 18,
  },
  infoIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextWrap: {
    flex: 1,
  },
  infoPrimary: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.title,
  },
  infoSecondary: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  orgAvatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  orgInfo: {
    flex: 1,
    marginLeft: 13,
  },
  orgName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
  },
  orgRole: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  followBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  followingBtn: {
    backgroundColor: COLORS.primary,
  },
  followText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  followingText: {
    color: COLORS.white,
  },
  aboutHeading: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 10,
  },
  aboutBody: {
    fontSize: 16,
    lineHeight: 26,
    color: COLORS.title,
    opacity: 0.85,
  },
  readMoreBtn: {
    marginTop: 6,
  },
  readMoreText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 46,
    paddingTop: 24,
    paddingBottom: 14,
  },
  buyBtn: {
    width: '100%',
  },
});
