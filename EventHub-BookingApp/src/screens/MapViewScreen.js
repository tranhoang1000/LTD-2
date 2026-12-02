import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  PanResponder,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Rect, Line } from 'react-native-svg';
import { CATEGORIES, COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import EventImage from '../components/EventImage';

function MinimalistCityMap({ width, height }) {
  return (
    <View style={[StyleSheet.absoluteFillObject, { backgroundColor: '#F6F7F9' }]}>
      <Svg
        width={width}
        height={height}
        viewBox="0 0 375 812"
        preserveAspectRatio="none"
      >
        <Rect x="0" y="0" width="375" height="812" fill="#F6F7F9" />
        {/* Soft Green Park Patches matching Figma Map View */}
        <Path d="M240 248 L365 242 L375 352 L248 358 Z" fill="#DDF1E0" />
        <Path d="M-10 475 L72 470 L66 595 L-10 605 Z" fill="#E3F3E5" />

        {/* Subtle Light Gray Urban Blocks */}
        <Rect x="64" y="128" width="76" height="68" rx="6" fill="#ECEEF2" />
        <Rect x="158" y="126" width="84" height="72" rx="6" fill="#ECEEF2" />
        <Rect x="256" y="126" width="74" height="72" rx="6" fill="#ECEEF2" />
        <Rect x="72" y="256" width="76" height="86" rx="6" fill="#ECEEF2" />
        <Rect x="164" y="256" width="66" height="86" rx="6" fill="#ECEEF2" />
        <Rect x="82" y="378" width="84" height="78" rx="6" fill="#ECEEF2" />
        <Rect x="184" y="382" width="72" height="74" rx="6" fill="#ECEEF2" />
        <Rect x="276" y="380" width="74" height="84" rx="6" fill="#ECEEF2" />
        <Rect x="94" y="492" width="80" height="84" rx="6" fill="#ECEEF2" />
        <Rect x="192" y="494" width="78" height="82" rx="6" fill="#ECEEF2" />

        {/* Clean White Street Grid */}
        <Path d="M-10 226 L385 216" stroke="#FFFFFF" strokeWidth="14" />
        <Path d="M-10 362 L385 354" stroke="#FFFFFF" strokeWidth="16" />
        <Path d="M-10 476 L385 486" stroke="#FFFFFF" strokeWidth="13" />
        <Path d="M-10 608 L385 595" stroke="#FFFFFF" strokeWidth="12" />

        <Path d="M56 0 L68 812" stroke="#FFFFFF" strokeWidth="12" />
        <Path d="M154 0 L166 812" stroke="#FFFFFF" strokeWidth="14" />
        <Path d="M248 0 L264 812" stroke="#FFFFFF" strokeWidth="13" />

        {/* Subtle Diagonal Avenue */}
        <Path d="M20 620 L355 180" stroke="#FFFFFF" strokeWidth="10" />
        <Line x1="154" y1="0" x2="166" y2="812" stroke="#EAECF0" strokeWidth="1" />
        <Line x1="0" y1="362" x2="375" y2="354" stroke="#EAECF0" strokeWidth="1" />
      </Svg>

      <Text style={[styles.regionLabel, { top: height * 0.43, right: 32 }]}>
        NORTHEAST{'\n'}LATITUDE
      </Text>
      <Text style={[styles.streetLabel, { top: height * 0.3, left: 90 }]}>
        5th Avenue
      </Text>
      <Text style={[styles.streetLabel, { top: height * 0.56, left: 175 }]}>
        Guild Street
      </Text>
    </View>
  );
}

const FIGMA_MAP_PINS = [
  { eventId: '5', category: 'Food', x: 0.67, y: 0.34 },
  { eventId: '3', category: 'Music', x: 0.27, y: 0.47 },
  { eventId: '2', category: 'Art', x: 0.72, y: 0.55 },
  { eventId: '8', category: 'Sports', x: 0.35, y: 0.62 },
];

export default function MapViewScreen({ navigation }) {
  const { filteredEvents, bookmarks, toggleBookmark, showToast } = useApp();
  const { width: winWidth, height: winHeight } = useWindowDimensions();
  const mapWidth = Math.min(winWidth, 430);
  const mapHeight = Math.min(winHeight, 900);

  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0 });
  const carouselRef = useRef(null);

  // Start on Jo Malone London's Mother's Day Presents (id '2') matching Figma screenshot
  const orderedEvents = useMemo(() => {
    const base = filteredEvents.filter((ev) => {
      const matchCat = !selectedCat || ev.category === selectedCat;
      const matchQuery =
        !query.trim() ||
        ev.title.toLowerCase().includes(query.toLowerCase()) ||
        ev.address.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
    const joMalone = base.find((e) => e.id === '2');
    if (!joMalone) return base;
    return [joMalone, ...base.filter((e) => e.id !== '2')];
  }, [filteredEvents, selectedCat, query]);

  const [selectedEventId, setSelectedEventId] = useState('2');
  const activeEvent =
    orderedEvents.find((e) => e.id === selectedEventId) || orderedEvents[0];

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dx) > 6 || Math.abs(g.dy) > 6,
        onPanResponderGrant: () => {
          panStart.current = { ...pan };
        },
        onPanResponderMove: (_, g) => {
          setPan({
            x: Math.max(-70, Math.min(70, panStart.current.x + g.dx)),
            y: Math.max(-70, Math.min(70, panStart.current.y + g.dy)),
          });
        },
      }),
    [pan]
  );

  const getPinStyle = (category) => {
    const found = CATEGORIES.find((c) => c.id === category);
    return {
      color: found ? found.color : COLORS.primary,
      icon: found ? found.icon : 'location',
    };
  };

  const mapPins = useMemo(() => {
    const customPins = orderedEvents
      .filter((e) => !FIGMA_MAP_PINS.some((p) => p.eventId === e.id) && e.id.startsWith('custom-'))
      .map((e) => ({
        eventId: e.id,
        category: e.category,
        x: e.mapPos.x,
        y: e.mapPos.y,
      }));
    return [...FIGMA_MAP_PINS, ...customPins].filter((pin) => {
      const ev = orderedEvents.find((e) => e.id === pin.eventId);
      return !!ev;
    });
  }, [orderedEvents]);

  const cardWidth = mapWidth - 40;

  return (
    <View style={styles.root}>
      {/* Interactive Pannable Minimalist Map */}
      <View
        {...panResponder.panHandlers}
        style={[
          StyleSheet.absoluteFillObject,
          { transform: [{ translateX: pan.x }, { translateY: pan.y }] },
        ]}
      >
        <MinimalistCityMap width={mapWidth} height={mapHeight} />

        {mapPins.map((pinMeta) => {
          const ev = orderedEvents.find((e) => e.id === pinMeta.eventId);
          if (!ev) return null;
          const pin = getPinStyle(ev.category);
          const isSelected = activeEvent?.id === ev.id;
          const idx = orderedEvents.findIndex((e) => e.id === ev.id);

          return (
            <TouchableOpacity
              key={ev.id}
              activeOpacity={0.9}
              onPress={() => {
                setSelectedEventId(ev.id);
                if (idx >= 0) {
                  carouselRef.current?.scrollToIndex({ index: idx, animated: true });
                }
              }}
              style={[
                styles.pinOuter,
                {
                  left: pinMeta.x * mapWidth - 22,
                  top: pinMeta.y * mapHeight - 22,
                  transform: [{ scale: isSelected ? 1.12 : 1 }],
                },
              ]}
            >
              <View style={[styles.pinInner, { backgroundColor: pin.color }]}>
                <Ionicons name={pin.icon} size={18} color={COLORS.white} />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Top Search Bar + Category Pills */}
      <SafeAreaView edges={['top']} pointerEvents="box-none" style={styles.topOverlay}>
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
              <Ionicons name="chevron-back" size={22} color={COLORS.title} />
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="#8B8D9B"
              value={query}
              onChangeText={setQuery}
            />
          </View>
          <TouchableOpacity
            onPress={() => {
              setPan({ x: 0, y: 0 });
              showToast('Centered on New York, USA', 'locate', 'info');
            }}
            style={styles.gpsBtn}
          >
            <Ionicons name="locate" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.slice(0, 4).map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                activeOpacity={0.85}
                onPress={() => setSelectedCat((p) => (p === cat.id ? null : cat.id))}
                style={[styles.chip, active && { backgroundColor: cat.color }]}
              >
                <Ionicons
                  name={cat.icon}
                  size={16}
                  color={active ? COLORS.white : cat.color}
                />
                <Text style={[styles.chipText, active && { color: COLORS.white }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </SafeAreaView>

      {/* Bottom Floating Event Card Carousel */}
      {orderedEvents.length > 0 && (
        <SafeAreaView edges={['bottom']} style={styles.bottomWrap}>
          <FlatList
            ref={carouselRef}
            data={orderedEvents}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={cardWidth + 12}
            decelerationRate="fast"
            contentContainerStyle={styles.carouselList}
            getItemLayout={(_, index) => ({
              length: cardWidth + 12,
              offset: (cardWidth + 12) * index,
              index,
            })}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(
                e.nativeEvent.contentOffset.x / (cardWidth + 12)
              );
              if (orderedEvents[idx]) {
                setSelectedEventId(orderedEvents[idx].id);
              }
            }}
            renderItem={({ item }) => {
              const saved = bookmarks.includes(item.id);
              return (
                <TouchableOpacity
                  activeOpacity={0.92}
                  onPress={() => navigation.navigate('EventDetails', { event: item })}
                  style={[styles.bottomCard, { width: cardWidth }]}
                >
                  <EventImage
                    source={item.cardImage}
                    artworkKey={item.artworkKey}
                    fallbackColor={item.fallbackColor}
                    style={styles.cardThumb}
                  />
                  <View style={styles.cardBody}>
                    <View style={styles.cardTopRow}>
                      <Text style={styles.cardDate}>{item.listDate}</Text>
                      <TouchableOpacity
                        onPress={() => toggleBookmark(item.id)}
                        hitSlop={8}
                      >
                        <Ionicons
                          name={saved ? 'bookmark' : 'bookmark-outline'}
                          size={18}
                          color={saved ? COLORS.red : '#B0B1BC'}
                        />
                      </TouchableOpacity>
                    </View>
                    <Text numberOfLines={2} style={styles.cardTitle}>
                      {item.title}
                    </Text>
                    <View style={styles.cardLocRow}>
                      <Ionicons name="location" size={14} color="#B0B1BC" />
                      <Text numberOfLines={1} style={styles.cardLocText}>
                        {item.address}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </SafeAreaView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F6F7F9',
    overflow: 'hidden',
  },
  regionLabel: {
    position: 'absolute',
    fontSize: 11,
    fontWeight: '600',
    color: '#A1A5B3',
    letterSpacing: 1.4,
    textAlign: 'center',
  },
  streetLabel: {
    position: 'absolute',
    fontSize: 9,
    color: '#B2B6C4',
  },
  topOverlay: {
    paddingTop: 8,
    zIndex: 20,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 12,
  },
  searchBox: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
    ...SHADOWS.card,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.title,
  },
  gpsBtn: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  chipsRow: {
    paddingHorizontal: 20,
    paddingTop: 14,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    height: 38,
    borderRadius: 20,
    ...SHADOWS.soft,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  pinOuter: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    padding: 5,
    ...SHADOWS.card,
  },
  pinInner: {
    flex: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 84,
    zIndex: 20,
  },
  carouselList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  bottomCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    ...SHADOWS.card,
  },
  cardThumb: {
    width: 82,
    height: 92,
    borderRadius: 12,
  },
  cardBody: {
    flex: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardDate: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 4,
    lineHeight: 21,
  },
  cardLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  cardLocText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
});
