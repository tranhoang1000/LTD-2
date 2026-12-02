import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Circle } from 'react-native-svg';
import { CATEGORIES, COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import EventImage from '../components/EventImage';
import AvatarStack from '../components/AvatarStack';
import { InviteFriendsModal, NotificationsModal } from '../components/DemoModals';

function GiftBoxIllustration() {
  return (
    <Svg width={128} height={96} viewBox="0 0 132 100">
      {/* Confetti sparkles */}
      <Circle cx="18" cy="22" r="3" fill="#FFD166" />
      <Circle cx="114" cy="22" r="3.5" fill="#FF6B6B" />
      <Circle cx="104" cy="80" r="3" fill="#5669FF" />
      <Circle cx="36" cy="78" r="2.5" fill="#29D697" />
      {/* Top-right reaching hand */}
      <Path
        d="M132 10 L96 34 C90 38, 86 34, 90 29 L124 2 Z"
        fill="#F3AC92"
      />
      {/* Bottom-left reaching hand */}
      <Path
        d="M12 96 L44 68 C50 63, 55 68, 49 74 L22 100 Z"
        fill="#F3AC92"
      />
      {/* Gift Box Body */}
      <Path d="M46 42 L86 30 L96 68 L56 80 Z" fill="#FFD166" />
      {/* Vertical Ribbon */}
      <Path d="M63 37 L69 35 L79 73 L73 75 Z" fill="#FF6B6B" />
      {/* Gift Box Lid */}
      <Path d="M41 35 L87 21 L91 33 L45 47 Z" fill="#FFE08A" />
      {/* Bow on top */}
      <Path
        d="M64 28 C57 18, 48 21, 52 30 L64 28 Z M66 27 C70 17, 81 18, 77 27 L66 27 Z"
        fill="#FF6B6B"
      />
    </Svg>
  );
}

export default function HomeScreen({ navigation }) {
  const {
    user,
    filteredEvents,
    activeFilterCount,
    bookmarks,
    toggleBookmark,
    setDrawerOpen,
    setFilterVisible,
    unreadNotifications,
    setUnreadNotifications,
  } = useApp();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [notifVisible, setNotifVisible] = useState(false);
  const [inviteVisible, setInviteVisible] = useState(false);

  const upcomingEvents = selectedCategory
    ? filteredEvents.filter((e) => e.category === selectedCategory)
    : filteredEvents;

  const nearbyEvents = upcomingEvents.filter((e) => e.isNearby);

  const homeCategories = CATEGORIES.slice(0, 4);

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Blue Curved Header */}
        <View style={styles.headerBg}>
          <SafeAreaView edges={['top']}>
            <View style={styles.topBar}>
              <TouchableOpacity
                onPress={() => setDrawerOpen(true)}
                style={styles.iconBtn}
                hitSlop={10}
              >
                <Ionicons name="menu" size={26} color={COLORS.white} />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setFilterVisible(true)}
                style={styles.locationBtn}
              >
                <View style={styles.locationLabelRow}>
                  <Text style={styles.locationLabel}>Current Location</Text>
                  <Ionicons name="caret-down" size={11} color="rgba(255,255,255,0.8)" />
                </View>
                <Text style={styles.locationValue}>{user.location}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setUnreadNotifications(false);
                  setNotifVisible(true);
                }}
                style={styles.bellBtn}
              >
                <Ionicons name="notifications-outline" size={20} color={COLORS.white} />
                {unreadNotifications && <View style={styles.bellDot} />}
              </TouchableOpacity>
            </View>

            {/* Search & Filters Row */}
            <View style={styles.searchRow}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Search')}
                style={styles.searchTapArea}
              >
                <Ionicons name="search" size={22} color={COLORS.white} />
                <View style={styles.searchDivider} />
                <Text style={styles.searchPlaceholder}>Search...</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setFilterVisible(true)}
                style={styles.filtersPill}
              >
                <View style={styles.filterIconCircle}>
                  <Ionicons name="options" size={13} color={COLORS.primaryDark} />
                </View>
                <Text style={styles.filtersText}>
                  {activeFilterCount > 0 ? `Filters (${activeFilterCount})` : 'Filters'}
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>

        {/* Overlapping Horizontal Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
          style={styles.categoriesScroll}
        >
          {homeCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                activeOpacity={0.85}
                onPress={() =>
                  setSelectedCategory((prev) => (prev === cat.id ? null : cat.id))
                }
                style={[
                  styles.categoryChip,
                  { backgroundColor: cat.color },
                  active && styles.categoryChipActive,
                ]}
              >
                <Ionicons name={cat.icon} size={17} color={COLORS.white} />
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Upcoming Events Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('SeeAllEvents')}
            style={styles.seeAllBtn}
          >
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="caret-forward" size={12} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {upcomingEvents.length === 0 ? (
          <View style={styles.emptyCategoryCard}>
            <Text style={styles.emptyCategoryText}>
              No events match the selected category or filters.
            </Text>
            <TouchableOpacity
              onPress={() => setSelectedCategory(null)}
              style={styles.clearFilterBtn}
            >
              <Text style={styles.clearFilterText}>Show All Events</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={upcomingEvents}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.cardsList}
            renderItem={({ item }) => {
              const saved = bookmarks.includes(item.id);
              return (
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate('EventDetails', { event: item })}
                  style={styles.eventCard}
                >
                  <View style={styles.cardImageWrap}>
                    <EventImage
                      artworkKey={item.artworkKey}
                      fallbackColor={item.fallbackColor}
                      style={styles.cardImage}
                    />
                    <View style={styles.dateBadge}>
                      <Text style={styles.dateDay}>{item.dateBadgeDay}</Text>
                      <Text style={styles.dateMonth}>{item.dateBadgeMonth}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => toggleBookmark(item.id)}
                      style={styles.bookmarkBtn}
                    >
                      <Ionicons
                        name={saved ? 'bookmark' : 'bookmark-outline'}
                        size={16}
                        color={COLORS.red}
                      />
                    </TouchableOpacity>
                  </View>

                  <Text numberOfLines={1} style={styles.cardTitle}>
                    {item.shortTitle}
                  </Text>

                  <View style={styles.avatarRow}>
                    <AvatarStack count={item.goingCount} size={24} />
                  </View>

                  <View style={styles.addressRow}>
                    <Ionicons name="location" size={15} color="#B0B1BC" />
                    <Text numberOfLines={1} style={styles.addressText}>
                      {item.address}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        )}

        {/* Invite Your Friends Banner */}
        <View style={styles.inviteBanner}>
          <View style={styles.inviteLeft}>
            <Text style={styles.inviteTitle}>Invite your friends</Text>
            <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setInviteVisible(true)}
              style={styles.inviteBtn}
            >
              <Text style={styles.inviteBtnText}>INVITE</Text>
            </TouchableOpacity>
          </View>
          <GiftBoxIllustration />
        </View>

        {/* Nearby You Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('SeeAllEvents')}
            style={styles.seeAllBtn}
          >
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="caret-forward" size={12} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={styles.nearbyList}>
          {nearbyEvents.slice(0, 3).map((item) => {
            const saved = bookmarks.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('EventDetails', { event: item })}
                style={styles.nearbyCard}
              >
                <EventImage
                  artworkKey={item.artworkKey}
                  fallbackColor={item.fallbackColor}
                  style={styles.nearbyThumb}
                />
                <View style={styles.nearbyInfo}>
                  <Text style={styles.nearbyDate}>{item.listDate}</Text>
                  <Text numberOfLines={2} style={styles.nearbyTitle}>
                    {item.title}
                  </Text>
                  <View style={styles.nearbyLocRow}>
                    <Ionicons name="location" size={13} color="#B0B1BC" />
                    <Text numberOfLines={1} style={styles.nearbyLocText}>
                      {item.address}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => toggleBookmark(item.id)} hitSlop={8}>
                  <Ionicons
                    name={saved ? 'bookmark' : 'bookmark-outline'}
                    size={18}
                    color={saved ? COLORS.red : '#B0B1BC'}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <NotificationsModal
        visible={notifVisible}
        onClose={() => setNotifVisible(false)}
      />
      <InviteFriendsModal
        visible={inviteVisible}
        onClose={() => setInviteVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FAFAFC',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  headerBg: {
    backgroundColor: COLORS.primaryDark,
    borderBottomLeftRadius: 33,
    borderBottomRightRadius: 33,
    paddingHorizontal: 22,
    paddingBottom: 38,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  iconBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  locationBtn: {
    alignItems: 'center',
  },
  locationLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
  },
  locationValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
    marginTop: 2,
  },
  bellBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.accentCyan,
    borderWidth: 1,
    borderColor: COLORS.primaryDark,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  searchTapArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchDivider: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 10,
  },
  searchPlaceholder: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.45)',
  },
  filtersPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5D56F3',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  filterIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#A29EF9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filtersText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '500',
  },
  categoriesScroll: {
    marginTop: -21,
  },
  categoriesRow: {
    paddingHorizontal: 22,
    gap: 11,
    paddingBottom: 6,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 20,
    gap: 8,
    ...SHADOWS.soft,
  },
  categoryChipActive: {
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  categoryLabel: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.title,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  seeAllText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  cardsList: {
    paddingHorizontal: 22,
    gap: 16,
    paddingBottom: 8,
  },
  eventCard: {
    width: 237,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 10,
    ...SHADOWS.card,
  },
  cardImageWrap: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 131,
    borderRadius: 12,
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 45,
    height: 45,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.red,
    lineHeight: 18,
  },
  dateMonth: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.red,
  },
  bookmarkBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 12,
    paddingHorizontal: 4,
  },
  avatarRow: {
    marginTop: 10,
    paddingHorizontal: 4,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 4,
    paddingHorizontal: 4,
    gap: 5,
  },
  addressText: {
    fontSize: 13,
    color: '#2B2849',
    opacity: 0.65,
    flex: 1,
  },
  inviteBanner: {
    marginHorizontal: 22,
    marginTop: 18,
    borderRadius: 16,
    backgroundColor: '#D6FEFF',
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inviteLeft: {
    flex: 1,
  },
  inviteTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.title,
  },
  inviteSubtitle: {
    fontSize: 14,
    color: '#484D70',
    marginTop: 4,
    marginBottom: 12,
  },
  inviteBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#00F8FF',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  inviteBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  nearbyList: {
    paddingHorizontal: 22,
    gap: 12,
  },
  nearbyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    gap: 12,
    ...SHADOWS.soft,
  },
  nearbyThumb: {
    width: 78,
    height: 84,
    borderRadius: 12,
  },
  nearbyInfo: {
    flex: 1,
  },
  nearbyDate: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  nearbyTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 3,
  },
  nearbyLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  nearbyLocText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  emptyCategoryCard: {
    marginHorizontal: 22,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 10,
    ...SHADOWS.soft,
  },
  emptyCategoryText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  clearFilterBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  clearFilterText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
});
