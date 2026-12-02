import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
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
import {
  InviteFriendsModal,
  OrganizerModal,
  TicketCheckoutModal,
} from '../components/DemoModals';

export default function EventDetailsScreen({ route, navigation }) {
  const paramEvent = route.params.event;
  const {
    events,
    bookmarks,
    toggleBookmark,
    followedOrganizers,
    toggleFollow,
    tickets,
    addReview,
    showToast,
  } = useApp();

  const event = events.find((e) => e.id === paramEvent.id) || paramEvent;
  const [expanded, setExpanded] = useState(false);
  const [ticketModalVisible, setTicketModalVisible] = useState(false);
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [organizerVisible, setOrganizerVisible] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const isSaved = bookmarks.includes(event.id);
  const isFollowing = followedOrganizers.includes(event.organizer.name);
  const existingTicket = tickets.find(
    (t) => t.eventId === event.id && t.status !== 'cancelled'
  );
  const isBooked = !!existingTicket;

  const capacity = event.capacity || 200;
  const ticketsLeft = Math.max(1, (event.ticketsLeft || 40) - (isBooked ? existingTicket.quantity : 0));
  const soldRatio = Math.min(0.95, Math.max(0.15, (capacity - ticketsLeft) / capacity));

  const handleSubmitReview = () => {
    if (!reviewText.trim()) return;
    addReview(event.id, { rating: reviewRating, text: reviewText.trim() });
    setReviewText('');
  };

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Hero Image */}
        <View style={styles.heroWrap}>
          <EventImage
            source={event.heroImage || event.cardImage}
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
          <AvatarStack
            count={(event.goingCount || 20) + (isBooked ? existingTicket.quantity : 0)}
            size={32}
            textColor="#3F38DD"
          />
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
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setOrganizerVisible(true)}
            style={styles.organizerRow}
          >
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
          </TouchableOpacity>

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

          {/* Reviews & Live Comment Input */}
          <Text style={[styles.aboutHeading, { marginTop: 24 }]}>
            Reviews ({(event.reviews || []).length})
          </Text>

          <View style={styles.reviewBox}>
            <View style={styles.starsSelectRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setReviewRating(star)}>
                  <Ionicons
                    name={star <= reviewRating ? 'star' : 'star-outline'}
                    size={18}
                    color="#FFB703"
                  />
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.reviewInputRow}>
              <TextInput
                style={styles.reviewInput}
                placeholder="Write a review for this event..."
                placeholderTextColor="#9D9898"
                value={reviewText}
                onChangeText={setReviewText}
              />
              <TouchableOpacity onPress={handleSubmitReview} style={styles.reviewSendBtn}>
                <Ionicons name="send" size={16} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          </View>

          {(event.reviews || []).map((rev) => (
            <View key={rev.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewAuthor}>{rev.author}</Text>
                <View style={styles.reviewStars}>
                  <Ionicons name="star" size={13} color="#FFB703" />
                  <Text style={styles.reviewScore}>{rev.rating}.0</Text>
                </View>
              </View>
              <Text style={styles.reviewBody}>{rev.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Sticky Buy Ticket CTA */}
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.96)', '#FFFFFF']}
        style={styles.bottomBar}
      >
        <SafeAreaView edges={['bottom']}>
          <PrimaryButton
            title={
              isBooked
                ? `VIEW E-TICKET (${existingTicket.quantity}x)`
                : `BUY TICKET $${event.price}`
            }
            onPress={() => setTicketModalVisible(true)}
            style={styles.buyBtn}
          />
        </SafeAreaView>
      </LinearGradient>

      <TicketCheckoutModal
        visible={ticketModalVisible}
        event={event}
        existingTicket={existingTicket}
        initialShowPass={isBooked}
        onClose={() => setTicketModalVisible(false)}
      />
      <InviteFriendsModal
        visible={inviteModalVisible}
        onClose={() => setInviteModalVisible(false)}
      />
      <OrganizerModal
        visible={organizerVisible}
        organizer={event.organizer}
        onClose={() => setOrganizerVisible(false)}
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
  headerActions: {
    flexDirection: 'row',
    gap: 8,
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
    paddingTop: 18,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  catBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  catBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B87D00',
  },
  title: {
    fontSize: 30,
    fontWeight: '500',
    color: COLORS.title,
    lineHeight: 38,
    marginBottom: 18,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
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
  capacityBox: {
    backgroundColor: '#F7F8FC',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },
  capacityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  capacityLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  capacityLeft: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  capacityTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E1E5FA',
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 22,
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
    fontSize: 15,
    lineHeight: 24,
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
  reviewBox: {
    backgroundColor: '#F7F8FC',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    gap: 8,
  },
  starsSelectRow: {
    flexDirection: 'row',
    gap: 6,
  },
  reviewInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reviewInput: {
    flex: 1,
    height: 40,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 13,
    color: COLORS.title,
    borderWidth: 1,
    borderColor: '#E6E7F2',
  },
  reviewSendBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EFEFF6',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  reviewAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.title,
  },
  reviewStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  reviewScore: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.title,
  },
  reviewBody: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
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
