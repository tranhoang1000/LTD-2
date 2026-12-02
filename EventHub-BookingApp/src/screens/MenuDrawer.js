import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import EventArtwork from '../components/EventArtwork';
import AvatarStack from '../components/AvatarStack';
import { DrawerInfoModal } from '../components/DemoModals';

const MENU_ITEMS = [
  { id: 'profile', label: 'My Profile', icon: 'person-outline' },
  { id: 'message', label: 'Message', icon: 'chatbubble-ellipses-outline', badge: 2 },
  { id: 'calendar', label: 'Calendar', icon: 'calendar-outline' },
  { id: 'bookmark', label: 'Bookmark', icon: 'bookmark-outline' },
  { id: 'contact', label: 'Contact Us', icon: 'mail-outline' },
  { id: 'settings', label: 'Settings', icon: 'settings-outline' },
  { id: 'help', label: 'Helps & FAQs', icon: 'help-circle-outline' },
  { id: 'signout', label: 'Sign Out', icon: 'log-out-outline' },
];

export default function MenuDrawer({ navigationRef }) {
  const { user, drawerOpen, setDrawerOpen, bookmarks } = useApp();
  const { width: winWidth, height: winHeight } = useWindowDimensions();
  const [modalSection, setModalSection] = useState(null);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const frameWidth = Math.min(winWidth, 430);

  useEffect(() => {
    if (drawerOpen) {
      slideAnim.setValue(0);
      Animated.spring(slideAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    }
  }, [drawerOpen, slideAnim]);

  if (!drawerOpen && !modalSection) return null;

  const handleMenuPress = (id) => {
    setDrawerOpen(false);
    if (id === 'signout') {
      navigationRef.current?.reset({
        index: 0,
        routes: [{ name: 'SignIn' }],
      });
      return;
    }
    if (id === 'calendar') {
      navigationRef.current?.navigate('Calendar');
      return;
    }
    if (id === 'bookmark') {
      navigationRef.current?.navigate('SeeAllEvents', { bookmarkedOnly: true });
      return;
    }
    if (id === 'profile') {
      navigationRef.current?.navigate('MainApp', { screen: 'ProfileTab' });
      return;
    }
    setModalSection(id);
  };

  return (
    <>
      {drawerOpen && (
        <View style={styles.overlay}>
          {/* Left White Drawer Panel */}
          <Animated.View
            style={{
              opacity: slideAnim,
              transform: [
                {
                  translateX: slideAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-60, 0],
                  }),
                },
              ],
            }}
          >
            <SafeAreaView
              style={[styles.drawerPanel, { width: frameWidth * 0.68, flex: 1 }]}
              edges={['top', 'bottom']}
            >
              <View style={styles.topSection}>
                <View style={styles.profileSection}>
                  <Image source={user.avatar} style={styles.avatar} />
                  <View style={styles.nameRow}>
                    <Text style={styles.userName}>{user.name}</Text>
                    {user.isPro && (
                      <View style={styles.proPill}>
                        <Text style={styles.proPillText}>PRO</Text>
                      </View>
                    )}
                  </View>
                </View>

              <View style={styles.menuList}>
                {MENU_ITEMS.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={0.75}
                    onPress={() => handleMenuPress(item.id)}
                    style={styles.menuItem}
                  >
                    <Ionicons name={item.icon} size={22} color="#767687" />
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    {item.id === 'bookmark' && bookmarks.length > 0 && (
                      <View style={styles.countPill}>
                        <Text style={styles.countText}>{bookmarks.length}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => {
                setDrawerOpen(false);
                setModalSection('upgrade');
              }}
              style={styles.upgradeBtn}
            >
              <MaterialCommunityIcons name="crown" size={20} color="#00D2E6" />
              <Text style={styles.upgradeText}>
                {user.isPro ? 'Pro Active' : 'Upgrade Pro'}
              </Text>
            </TouchableOpacity>
          </SafeAreaView>
          </Animated.View>

          {/* Right Scaled Home Preview Card matching Figma "Menu White" */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setDrawerOpen(false)}
            style={[styles.rightBackdrop, { paddingVertical: winHeight * 0.08 }]}
          >
            <Animated.View
              style={[
                styles.homePreviewCard,
                {
                  width: frameWidth * 0.72,
                  transform: [
                    {
                      scale: slideAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 0.96],
                      }),
                    },
                  ],
                },
              ]}
            >
          <View style={styles.previewBlueTop}>
            <View style={styles.previewTopRow}>
              <Ionicons name="menu" size={18} color="#FFF" />
              <Text style={styles.previewLoc}>New York, USA</Text>
              <Ionicons name="notifications-outline" size={16} color="#FFF" />
            </View>
            <View style={styles.previewSearchRow}>
              <Ionicons name="search" size={15} color="rgba(255,255,255,0.7)" />
              <Text style={styles.previewSearchTxt}>Search...</Text>
            </View>
          </View>
          <View style={styles.previewBody}>
            <View style={styles.previewChipsRow}>
              <View style={[styles.previewChip, { backgroundColor: COLORS.sports }]}>
                <Text style={styles.previewChipTxt}>Sports</Text>
              </View>
              <View style={[styles.previewChip, { backgroundColor: COLORS.music }]}>
                <Text style={styles.previewChipTxt}>Music</Text>
              </View>
            </View>
            <Text style={styles.previewSectionTitle}>Upcoming Events</Text>
            <View style={styles.previewCardBox}>
              <Image
                source={require('../../assets/images/event_band_hands.jpg')}
                style={styles.previewCardThumb}
                resizeMode="cover"
              />
              <Text numberOfLines={1} style={styles.previewCardTxt}>
                International Band...
              </Text>
              <View style={{ marginTop: 6 }}>
                <AvatarStack count={20} size={18} />
              </View>
              <Text numberOfLines={1} style={styles.previewCardSub}>
                36 Guild Street London
              </Text>
            </View>
            <View style={styles.previewInviteMini}>
              <Text style={styles.previewInviteTitle}>Invite your friends</Text>
              <Text style={styles.previewInviteSub}>Get $20 for ticket</Text>
            </View>
            <Text style={[styles.previewSectionTitle, { marginTop: 14 }]}>Nearby You</Text>
            <View style={styles.previewCardBox}>
              <Image
                source={require('../../assets/images/event_mother_day.jpg')}
                style={styles.previewCardThumb}
                resizeMode="cover"
              />
            </View>
          </View>
            </Animated.View>
          </TouchableOpacity>
        </View>
      )}
      <DrawerInfoModal
        section={modalSection}
        onClose={() => setModalSection(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    zIndex: 999,
  },
  drawerPanel: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 22,
    justifyContent: 'space-between',
  },
  topSection: {
    flex: 1,
  },
  profileSection: {
    marginBottom: 32,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E5E7EB',
    marginBottom: 14,
  },
  userName: {
    fontSize: 19,
    fontWeight: '600',
    color: COLORS.title,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  proPill: {
    backgroundColor: '#E7FCFF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  proPillText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00B8D4',
  },
  menuList: {
    gap: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  menuLabel: {
    fontSize: 16,
    color: COLORS.title,
    fontWeight: '400',
  },
  countPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  upgradeBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#E7FCFF',
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 10,
  },
  upgradeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00C7E6',
  },
  rightBackdrop: {
    flex: 1,
    justifyContent: 'center',
  },
  homePreviewCard: {
    flex: 1,
    borderRadius: 34,
    backgroundColor: '#FAFAFC',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EFEFF6',
    ...SHADOWS.card,
  },
  previewBlueTop: {
    backgroundColor: COLORS.primaryDark,
    padding: 16,
    paddingTop: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  previewTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewLoc: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  previewSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  previewSearchTxt: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
  },
  previewBody: {
    padding: 14,
  },
  previewChipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: -24,
    marginBottom: 14,
  },
  previewChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
  },
  previewChipTxt: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  previewSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 10,
  },
  previewCardBox: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 8,
    ...SHADOWS.soft,
  },
  previewCardThumb: {
    width: '100%',
    height: 90,
    borderRadius: 10,
    overflow: 'hidden',
  },
  previewInviteMini: {
    marginTop: 12,
    backgroundColor: '#D6FEFF',
    borderRadius: 12,
    padding: 10,
  },
  previewInviteTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.title,
  },
  previewInviteSub: {
    fontSize: 10,
    color: '#484D70',
    marginTop: 2,
  },
  previewCardTxt: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 8,
  },
  previewCardSub: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
});
