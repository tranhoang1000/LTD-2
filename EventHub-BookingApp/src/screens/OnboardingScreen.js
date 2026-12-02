import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  useWindowDimensions,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../constants/theme';
import EventArtwork from '../components/EventArtwork';

const SLIDES = [
  {
    id: '1',
    title: 'Explore Upcoming and Nearby Events',
    subtitle: 'In publishing and graphic design, Lorem is a placeholder text commonly',
  },
  {
    id: '2',
    title: 'Web Have Modern Events Calendar Feature',
    subtitle: 'In publishing and graphic design, Lorem is a placeholder text commonly',
  },
  {
    id: '3',
    title: 'To Look Up More Events or Activities Nearby By Map',
    subtitle: 'In publishing and graphic design, Lorem is a placeholder text commonly',
  },
];

function PhoneMockupExplore() {
  return (
    <View style={styles.phoneFrame}>
      <View style={styles.phoneNotch} />
      <View style={styles.mockBlueHeader}>
        <View style={styles.mockTopRow}>
          <Ionicons name="menu" size={14} color="#FFF" />
          <Text style={styles.mockHeaderTitle}>New York, USA</Text>
          <Ionicons name="notifications-outline" size={14} color="#FFF" />
        </View>
        <View style={styles.mockSearchBar}>
          <Ionicons name="search" size={12} color="rgba(255,255,255,0.75)" />
          <Text style={styles.mockSearchText}>Search...</Text>
        </View>
      </View>
      <View style={styles.mockPillsRow}>
        <View style={[styles.mockPill, { backgroundColor: COLORS.sports }]}>
          <Text style={styles.mockPillText}>Sports</Text>
        </View>
        <View style={[styles.mockPill, { backgroundColor: COLORS.music }]}>
          <Text style={styles.mockPillText}>Music</Text>
        </View>
        <View style={[styles.mockPill, { backgroundColor: COLORS.food }]}>
          <Text style={styles.mockPillText}>Food</Text>
        </View>
      </View>
      <View style={styles.mockSection}>
        <Text style={styles.mockSectionTitle}>Upcoming Events</Text>
        <View style={styles.mockCardsRow}>
          <View style={styles.mockEventCard}>
            <View style={styles.mockCardImg}>
              <Image
                source={require('../../assets/images/event_gala_festival.jpg')}
                style={styles.mockCardImgFill}
                resizeMode="cover"
              />
              <View style={styles.mockDateBadge}>
                <Text style={styles.mockDateText}>10{'\n'}JUN</Text>
              </View>
            </View>
            <Text numberOfLines={1} style={styles.mockCardTitle}>
              International Jazz Day
            </Text>
            <Text style={styles.mockCardSub}>+20 Going</Text>
          </View>
          <View style={styles.mockEventCard}>
            <View style={styles.mockCardImg}>
              <Image
                source={require('../../assets/images/event_band_hands.jpg')}
                style={styles.mockCardImgFill}
                resizeMode="cover"
              />
              <View style={styles.mockDateBadge}>
                <Text style={styles.mockDateText}>14{'\n'}JUN</Text>
              </View>
            </View>
            <Text numberOfLines={1} style={styles.mockCardTitle}>
              Jo Malone London
            </Text>
            <Text style={styles.mockCardSub}>+18 Going</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function PhoneMockupCalendar() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const dotColors = { 4: '#F0635A', 10: '#5669FF', 14: '#29D697', 19: '#F59762', 24: '#46CDFB' };
  return (
    <View style={styles.phoneFrame}>
      <View style={styles.phoneNotch} />
      <View style={styles.mockCalendarHeader}>
        <Ionicons name="arrow-back" size={14} color={COLORS.title} />
        <Text style={styles.mockCalendarTitle}>Calendar</Text>
        <Ionicons name="ellipsis-vertical" size={14} color={COLORS.title} />
      </View>
      <Text style={styles.mockMonthLabel}>March 2021</Text>
      <View style={styles.mockCalGrid}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <Text key={i} style={styles.mockCalDayHead}>
            {d}
          </Text>
        ))}
        {days.map((d) => {
          const highlight = dotColors[d];
          return (
            <View
              key={d}
              style={[
                styles.mockCalCell,
                d === 10 && { backgroundColor: COLORS.primary, borderRadius: 10 },
              ]}
            >
              <Text style={[styles.mockCalNum, d === 10 && { color: '#FFF', fontWeight: '700' }]}>
                {d}
              </Text>
              {highlight && d !== 10 && (
                <View style={[styles.mockCalDot, { backgroundColor: highlight }]} />
              )}
            </View>
          );
        })}
      </View>
      <View style={styles.mockReminderCard}>
        <View style={styles.mockReminderAccent} />
        <View style={{ flex: 1 }}>
          <Text style={styles.mockReminderDate}>1st May - Sat - 2:00 PM</Text>
          <Text style={styles.mockReminderTitle}>A Virtual Evening of Jazz</Text>
        </View>
      </View>
    </View>
  );
}

function PhoneMockupMap() {
  return (
    <View style={styles.phoneFrame}>
      <View style={styles.phoneNotch} />
      <View style={styles.mockMapBg}>
        <View style={[styles.mockRoad, { top: 65, width: '120%', height: 8, transform: [{ rotate: '-12deg' }] }]} />
        <View style={[styles.mockRoad, { top: 140, width: '120%', height: 10, transform: [{ rotate: '16deg' }] }]} />
        <View style={[styles.mockRoad, { left: 85, width: 8, height: '100%' }]} />
        <View style={styles.mockMapSearch}>
          <Ionicons name="search" size={11} color={COLORS.textSecondary} />
          <Text style={styles.mockMapSearchText}>Find for food or music...</Text>
        </View>
        <View style={styles.mockMapPills}>
          <View style={[styles.mockMiniChip, { borderColor: COLORS.sports }]}>
            <Ionicons name="basketball" size={10} color={COLORS.sports} />
          </View>
          <View style={[styles.mockMiniChip, { borderColor: COLORS.music }]}>
            <Ionicons name="musical-notes" size={10} color={COLORS.music} />
          </View>
          <View style={[styles.mockMiniChip, { borderColor: COLORS.food }]}>
            <Ionicons name="restaurant" size={10} color={COLORS.food} />
          </View>
        </View>
        <View style={[styles.mockPin, { top: 110, left: 44, backgroundColor: COLORS.sports }]}>
          <Ionicons name="basketball" size={11} color="#FFF" />
        </View>
        <View style={[styles.mockPin, { top: 96, right: 48, backgroundColor: COLORS.food }]}>
          <Ionicons name="restaurant" size={11} color="#FFF" />
        </View>
        <View style={[styles.mockPin, { top: 158, left: 104, backgroundColor: COLORS.primary }]}>
          <Ionicons name="musical-notes" size={11} color="#FFF" />
        </View>
        <View style={styles.mockMapBottomCard}>
          <Image
            source={require('../../assets/images/event_mother_day.jpg')}
            style={styles.mockMapThumb}
            resizeMode="cover"
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.mockReminderDate}>Wed, Apr 28 • 5:30 PM</Text>
            <Text numberOfLines={1} style={styles.mockReminderTitle}>
              Jo Malone London's Event
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function OnboardingScreen({ navigation }) {
  const listRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { width: winWidth } = useWindowDimensions();
  const slideWidth = Math.min(winWidth, 430);

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      navigation.replace('SignIn');
    }
  };

  const handleSkip = () => {
    navigation.replace('SignIn');
  };

  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0 && viewableItems[0].index != null) {
      setCurrentIndex(viewableItems[0].index);
    }
  });

  const renderMockup = (index) => {
    if (index === 0) return <PhoneMockupExplore />;
    if (index === 1) return <PhoneMockupCalendar />;
    return <PhoneMockupMap />;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: slideWidth,
          offset: slideWidth * index,
          index,
        })}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item, index }) => (
          <View style={[styles.slide, { width: slideWidth }]}>
            <View style={styles.mockupStage}>
              {renderMockup(index)}
              <LinearGradient
                colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.95)', '#FFFFFF']}
                style={styles.bottomFade}
              />
            </View>
            <View style={styles.bottomCard}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
              <View style={styles.controlsRow}>
                <TouchableOpacity onPress={handleSkip} hitSlop={10}>
                  <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
                <View style={styles.dotsRow}>
                  {SLIDES.map((s, idx) => (
                    <View
                      key={s.id}
                      style={[styles.dot, idx === currentIndex && styles.dotActive]}
                    />
                  ))}
                </View>
                <TouchableOpacity onPress={handleNext} hitSlop={10}>
                  <Text style={styles.nextText}>Next</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  slide: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  mockupStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 18,
    overflow: 'hidden',
  },
  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 55,
  },
  phoneFrame: {
    width: 245,
    height: 365,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    backgroundColor: '#FFFFFF',
    borderWidth: 7,
    borderBottomWidth: 0,
    borderColor: '#1E1B3A',
    overflow: 'hidden',
    ...SHADOWS.card,
  },
  phoneNotch: {
    alignSelf: 'center',
    width: 84,
    height: 14,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: '#1E1B3A',
    zIndex: 10,
  },
  mockBlueHeader: {
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  mockTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mockHeaderTitle: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  mockSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  mockSearchText: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 10,
    marginLeft: 5,
  },
  mockPillsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: -12,
  },
  mockPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  mockPillText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '600',
  },
  mockSection: {
    padding: 12,
  },
  mockSectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.title,
    marginBottom: 8,
  },
  mockCardsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  mockEventCard: {
    width: 115,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 6,
    borderWidth: 1,
    borderColor: '#F1F1F5',
  },
  mockCardImg: {
    width: '100%',
    height: 76,
    borderRadius: 9,
    padding: 5,
    overflow: 'hidden',
    position: 'relative',
  },
  mockCardImgFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  mockDateBadge: {
    width: 26,
    height: 28,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mockDateText: {
    fontSize: 7,
    fontWeight: '700',
    color: COLORS.red,
    textAlign: 'center',
  },
  mockCardTitle: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 6,
  },
  mockCardSub: {
    fontSize: 8,
    color: COLORS.primary,
    marginTop: 3,
    fontWeight: '600',
  },
  mockCalendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 10,
  },
  mockCalendarTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.title,
  },
  mockMonthLabel: {
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 8,
    marginBottom: 6,
  },
  mockCalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  mockCalDayHead: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  mockCalCell: {
    width: '14.28%',
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mockCalNum: {
    fontSize: 9,
    color: COLORS.title,
  },
  mockCalDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 1,
  },
  mockReminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginTop: 14,
    backgroundColor: '#FFF4E8',
    borderRadius: 10,
    padding: 8,
  },
  mockReminderAccent: {
    width: 3,
    height: 28,
    borderRadius: 2,
    backgroundColor: COLORS.music,
    marginRight: 8,
  },
  mockReminderDate: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.primary,
  },
  mockReminderTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 2,
  },
  mockMapBg: {
    flex: 1,
    backgroundColor: '#F3F5F9',
    position: 'relative',
    padding: 10,
  },
  mockRoad: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
  },
  mockMapSearch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingHorizontal: 8,
    height: 28,
    marginTop: 6,
  },
  mockMapSearchText: {
    fontSize: 8,
    color: COLORS.textSecondary,
    marginLeft: 5,
  },
  mockMapPills: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  mockMiniChip: {
    backgroundColor: '#FFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  mockPin: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mockMapBottomCard: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 24,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mockMapThumb: {
    width: 34,
    height: 34,
    borderRadius: 8,
  },
  bottomCard: {
    backgroundColor: COLORS.primary,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    paddingHorizontal: 36,
    paddingTop: 38,
    paddingBottom: 34,
    minHeight: 280,
    justifyContent: 'space-between',
  },
  title: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 31,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 14,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
  },
  skipText: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 18,
    fontWeight: '500',
  },
  nextText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  dotActive: {
    backgroundColor: COLORS.white,
  },
});
