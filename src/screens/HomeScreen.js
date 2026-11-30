import React, { useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
  Image,
  Dimensions,
  Alert,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { appColors } from '../constants/appColors';
import { getThemeColors } from '../constants/theme';
import { Text, Space } from '../components';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import { categories as eventCategories } from '../data/events';

const { width } = Dimensions.get('window');

const CATEGORY_ICONS = {
  Music: require('../../img/music_icon.png'),
  Sports: require('../../img/ball_icon.png'),
  Food: require('../../img/food_icon.png'),
};

export const HomeScreen = ({ navigation, onOpenDrawer, onNotificationPress, onEventPress }) => {
  const { events, favorites, toggleFavorite } = useEvents();
  const { isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [freeOnly, setFreeOnly] = useState(false);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((event) => {
      const matchCategory = selectedCategory === 'All' || event.category === selectedCategory;
      const matchFree = !freeOnly || event.price === 0;
      const matchQuery =
        !q ||
        `${event.title} ${event.category} ${event.location}`.toLowerCase().includes(q);
      return matchCategory && matchFree && matchQuery;
    });
  }, [events, selectedCategory, freeOnly, searchQuery]);

  const upcomingEvents = useMemo(
    () => filteredEvents.filter((e) => e.isUpcoming !== false),
    [filteredEvents]
  );

  const nearbyEvents = useMemo(
    () => filteredEvents.filter((e) => e.isNearby),
    [filteredEvents]
  );

  const openMenu = () => {
    if (onOpenDrawer) onOpenDrawer();
    else navigation?.navigate('Menu');
  };

  const openEvent = (event) => {
    if (onEventPress) onEventPress(event);
    else navigation?.navigate('EventDetail', { event });
  };

  const openNotifications = () => {
    if (onNotificationPress) {
      onNotificationPress();
      return;
    }
    Alert.alert(
      'Notifications',
      `You have ${events.length} upcoming events in Da Nang. Tap any event to view details or book a ticket.`
    );
  };

  const handleInvite = async () => {
    try {
      await Share.share({
        message: 'Join me on EventHub to discover and book upcoming events in Da Nang!',
      });
    } catch {
      Alert.alert('Invite Friends', 'Share EventHub with your friends to explore events together!');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={appColors.primary} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.headerContainer}>
          <SafeAreaView edges={['top']}>
            {/* Top Bar: Menu / Location / Notification */}
            <View style={styles.topBar}>
              <TouchableOpacity
                onPress={openMenu}
                style={styles.headerIconBtn}
                activeOpacity={0.7}
              >
                <Text text="☰" size={22} color={appColors.white} />
              </TouchableOpacity>

              <View style={styles.locationContainer}>
                <View style={styles.locationRow}>
                  <Text
                    text="Current Location"
                    size={12}
                    color="rgba(255, 255, 255, 0.75)"
                  />
                  <Text text=" ▾" size={12} color="rgba(255, 255, 255, 0.75)" />
                </View>
                <Text
                  text="Da Nang, Vietnam"
                  size={14}
                  weight="600"
                  color={appColors.white}
                />
              </View>

              <TouchableOpacity
                onPress={openNotifications}
                style={styles.notificationBtn}
                activeOpacity={0.7}
              >
                <Image
                  source={require('../../img/ring_icon.png')}
                  style={{ width: 18, height: 18, tintColor: appColors.white }}
                  resizeMode="contain"
                />
                <View style={styles.badgeDot} />
              </TouchableOpacity>
            </View>

            <Space height={18} />

            {/* Search Bar + Filter Button */}
            <View style={styles.searchRow}>
              <View style={styles.searchBar}>
                <Text text="🔍" size={16} color="rgba(255, 255, 255, 0.8)" style={{ marginRight: 8 }} />
                <TextInput
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Search events..."
                  placeholderTextColor="rgba(255, 255, 255, 0.65)"
                  style={styles.searchInput}
                />
                {searchQuery ? (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Text text="✕" size={14} color="rgba(255, 255, 255, 0.8)" />
                  </TouchableOpacity>
                ) : null}
              </View>

              <TouchableOpacity
                style={[styles.filterBtn, freeOnly && styles.filterBtnActive]}
                activeOpacity={0.8}
                onPress={() => setFreeOnly((prev) => !prev)}
              >
                <Text
                  text={freeOnly ? '✓ Free Only' : '⚙️ Free'}
                  size={12}
                  weight="600"
                  color={freeOnly ? appColors.white : appColors.primary}
                />
              </TouchableOpacity>
            </View>

            <Space height={24} />
          </SafeAreaView>
        </View>

        {/* Floating Categories Bar */}
        <View style={styles.categoryContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {eventCategories.map((cat) => {
              const isSelected = selectedCategory === cat.name;
              const iconSource = CATEGORY_ICONS[cat.name];
              const iconTintColor = isSelected ? appColors.white : cat.color;

              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setSelectedCategory(cat.name)}
                  activeOpacity={0.8}
                  style={[
                    styles.categoryItem,
                    { backgroundColor: isSelected ? cat.color : theme.surface },
                  ]}
                >
                  {iconSource ? (
                    <Image
                      source={iconSource}
                      style={{
                        width: 17,
                        height: 17,
                        marginRight: 6,
                        tintColor: iconTintColor,
                      }}
                      resizeMode="contain"
                    />
                  ) : null}
                  <Text
                    text={cat.name}
                    size={14}
                    weight="600"
                    color={isSelected ? appColors.white : '#6F7285'}
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <Space height={24} />

        {/* Section 1: Upcoming Events */}
        <View style={styles.sectionHeader}>
          <Text text="Upcoming Events" size={18} weight="700" color={theme.ink} />
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation?.navigate('Search')}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text text="See All " size={14} color={theme.muted} />
              <Text text="▸" size={14} color={theme.muted} />
            </View>
          </TouchableOpacity>
        </View>

        <Space height={14} />

        {upcomingEvents.length ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.upcomingScroll}
          >
            {upcomingEvents.map((event) => {
              const isBookmarked = favorites.includes(event.id);
              return (
                <TouchableOpacity
                  key={event.id}
                  activeOpacity={0.9}
                  onPress={() => openEvent(event)}
                  style={[styles.eventCard, { backgroundColor: theme.surface }]}
                >
                  <View
                    style={[
                      styles.eventBanner,
                      { backgroundColor: event.bgGradient || appColors.primary },
                    ]}
                  >
                    <Image
                      source={{ uri: event.image }}
                      style={StyleSheet.absoluteFillObject}
                      resizeMode="cover"
                    />
                    <View style={styles.bannerOverlay} />
                    <View style={styles.dateBadge}>
                      <Text
                        text={event.shortDay || event.date.split('/')[0]}
                        size={17}
                        weight="700"
                        color="#EB5757"
                      />
                      <Text
                        text={event.shortMonth || 'EVT'}
                        size={10}
                        weight="700"
                        color="#EB5757"
                      />
                    </View>

                    <TouchableOpacity
                      onPress={() => toggleFavorite(event.id)}
                      style={styles.bookmarkBtn}
                      activeOpacity={0.7}
                    >
                      <Text
                        text={isBookmarked ? '♥' : '♡'}
                        size={18}
                        color={isBookmarked ? '#EB5757' : appColors.white}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.eventInfo}>
                    <Text
                      text={event.title}
                      size={16}
                      weight="700"
                      color={theme.ink}
                      numberOfLines={1}
                    />

                    <Space height={8} />

                    <View style={styles.attendeesRow}>
                      <View style={styles.avatarGroup}>
                        {['#5669FF', '#FF8D5D', '#29D697'].map((color, idx) => (
                          <View
                            key={idx}
                            style={[
                              styles.avatarCircle,
                              { backgroundColor: color, marginLeft: idx > 0 ? -8 : 0 },
                            ]}
                          >
                            <Image
                              source={require('../../img/Profile.png')}
                              style={{ width: 12, height: 12, tintColor: appColors.white }}
                              resizeMode="contain"
                            />
                          </View>
                        ))}
                      </View>
                      <Text
                        text={` +${event.joinedCount || 20} Going`}
                        size={12}
                        weight="600"
                        color={appColors.primary}
                      />
                    </View>

                    <Space height={10} />

                    <View style={styles.locationRowCard}>
                      <Image
                        source={require('../../img/Location.png')}
                        style={{
                          width: 14,
                          height: 14,
                          tintColor: appColors.textSecondary,
                          marginRight: 4,
                        }}
                        resizeMode="contain"
                      />
                      <Text
                        text={event.location}
                        size={13}
                        color={appColors.textSecondary}
                        numberOfLines={1}
                        style={{ flex: 1 }}
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        ) : (
          <View style={styles.emptyBox}>
            <Text
              text="No upcoming events match your filter."
              size={14}
              color={appColors.textSecondary}
            />
          </View>
        )}

        <Space height={24} />

        {/* Invite Friends Banner */}
        <View style={[styles.inviteBanner, { backgroundColor: theme.inviteBg }]}>
          <View style={{ flex: 1 }}>
            <Text text="Invite your friends" size={18} weight="700" color={theme.ink} />
            <Space height={4} />
            <Text
              text="Share EventHub and discover events together"
              size={13}
              color={theme.muted}
            />
            <Space height={12} />
            <TouchableOpacity style={styles.inviteBtn} activeOpacity={0.8} onPress={handleInvite}>
              <Text text="INVITE" size={12} weight="700" color={appColors.white} />
            </TouchableOpacity>
          </View>
          <View style={styles.inviteGraphic}>
            <Text text="🎁" size={50} />
          </View>
        </View>

        <Space height={24} />

        {/* Section 2: Nearby Events */}
        <View style={styles.sectionHeader}>
          <Text text="Nearby You" size={18} weight="700" color={theme.ink} />
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation?.navigate('Search')}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text text="See All " size={14} color={theme.muted} />
              <Text text="▸" size={14} color={theme.muted} />
            </View>
          </TouchableOpacity>
        </View>

        <Space height={14} />

        {nearbyEvents.length ? (
          nearbyEvents.map((event) => (
            <TouchableOpacity
              key={event.id}
              activeOpacity={0.9}
              onPress={() => openEvent(event)}
              style={[styles.nearbyCard, { backgroundColor: theme.surface }]}
            >
              <Image
                source={{ uri: event.image }}
                style={[styles.nearbyImageThumb, { backgroundColor: event.bgGradient || appColors.primary }]}
                resizeMode="cover"
              />
              <View style={styles.nearbyInfo}>
                <Text
                  text={`${event.date} • ${
                    event.price ? `${event.price.toLocaleString('vi-VN')} đ` : 'Free'
                  }`}
                  size={12}
                  weight="600"
                  color={theme.primary}
                />
                <Space height={4} />
                <Text
                  text={event.title}
                  size={15}
                  weight="700"
                  color={theme.ink}
                  numberOfLines={1}
                />
                <Space height={6} />
                <View style={styles.locationRowCard}>
                  <Image
                    source={require('../../img/Location.png')}
                    style={{
                      width: 12,
                      height: 12,
                      tintColor: appColors.textSecondary,
                      marginRight: 4,
                    }}
                    resizeMode="contain"
                  />
                  <Text
                    text={event.location}
                    size={12}
                    color={appColors.textSecondary}
                    numberOfLines={1}
                    style={{ flex: 1 }}
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyBox}>
            <Text
              text="No nearby events match your filter."
              size={14}
              color={appColors.textSecondary}
            />
          </View>
        )}

        <Space height={24} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FD',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  headerContainer: {
    backgroundColor: appColors.primary,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerIconBtn: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  locationContainer: {
    alignItems: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00F8FF',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    paddingHorizontal: 12,
    marginRight: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: appColors.white,
    height: '100%',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  filterBtnActive: {
    backgroundColor: '#3D56F0',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  categoryContainer: {
    marginTop: -16,
  },
  categoryScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  upcomingScroll: {
    paddingHorizontal: 20,
    gap: 16,
  },
  eventCard: {
    width: width * 0.66,
    backgroundColor: appColors.white,
    borderRadius: 18,
    padding: 10,
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  eventBanner: {
    height: 132,
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(18, 13, 38, 0.16)',
  },
  dateBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  bookmarkBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: 'rgba(18, 13, 38, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventInfo: {
    paddingHorizontal: 6,
    paddingTop: 12,
    paddingBottom: 4,
  },
  attendeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: appColors.white,
  },
  locationRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inviteBanner: {
    marginHorizontal: 24,
    backgroundColor: '#D1E6FF',
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inviteBtn: {
    backgroundColor: appColors.primary,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  inviteGraphic: {
    marginLeft: 12,
  },
  nearbyCard: {
    marginHorizontal: 24,
    marginBottom: 14,
    backgroundColor: appColors.white,
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  nearbyImageThumb: {
    width: 74,
    height: 74,
    borderRadius: 12,
  },
  nearbyInfo: {
    flex: 1,
    marginLeft: 14,
  },
  emptyBox: {
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 14,
    backgroundColor: appColors.white,
    alignItems: 'center',
  },
});

export default HomeScreen;
