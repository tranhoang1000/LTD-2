import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Rect, Line } from 'react-native-svg';
import { CATEGORIES, COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import EventImage from '../components/EventImage';

function StyledMapBackground({ mapHeight }) {
  return (
    <View style={StyleSheet.absoluteFillObject}>
      <Svg width="100%" height="100%" viewBox="0 0 375 812" preserveAspectRatio="none">
        {/* Base soft urban map background */}
        <Rect x="0" y="0" width="375" height="812" fill="#F4F5F7" />
        {/* Parks / Green zones */}
        <Path d="M-20 110 L75 110 L65 210 L-20 220 Z" fill="#DFF2D8" />
        <Path d="M275 300 L395 290 L395 450 L285 455 Z" fill="#E3F3DD" />
        <Path d="M180 620 L310 600 L330 750 L170 760 Z" fill="#E6F4E0" />
        {/* City Blocks */}
        <Rect x="95" y="130" width="75" height="65" rx="6" fill="#EBEDF0" />
        <Rect x="195" y="120" width="85" height="75" rx="6" fill="#EBEDF0" />
        <Rect x="85" y="245" width="90" height="85" rx="8" fill="#EBEDF0" />
        <Rect x="198" y="250" width="60" height="85" rx="8" fill="#EBEDF0" />
        <Rect x="35" y="380" width="80" height="90" rx="8" fill="#EBEDF0" />
        <Rect x="145" y="375" width="95" height="75" rx="8" fill="#EBEDF0" />
        {/* Major Horizontal Roads */}
        <Path d="M-10 218 L390 210" stroke="#FFFFFF" strokeWidth="14" />
        <Path d="M-10 355 L390 345" stroke="#FFFFFF" strokeWidth="18" />
        <Path d="M-10 495 L390 520" stroke="#FFFFFF" strokeWidth="14" />
        <Path d="M-10 640 L390 615" stroke="#FFFFFF" strokeWidth="12" />
        {/* Major Vertical Roads */}
        <Path d="M72 0 L62 812" stroke="#FFFFFF" strokeWidth="14" />
        <Path d="M182 0 L190 812" stroke="#FFFFFF" strokeWidth="16" />
        <Path d="M272 0 L288 812" stroke="#FFFFFF" strokeWidth="14" />
        {/* Diagonal Avenue */}
        <Path d="M0 570 L375 180" stroke="#FFFFFF" strokeWidth="10" />
        {/* Subtle Street Outlines */}
        <Line x1="182" y1="0" x2="190" y2="812" stroke="#E4E6EB" strokeWidth="1" />
        <Line x1="0" y1="355" x2="375" y2="345" stroke="#E4E6EB" strokeWidth="1" />
      </Svg>

      {/* Street & Area Labels */}
      <Text style={[styles.mapRegionLabel, { top: mapHeight * 0.45, right: 32 }]}>
        NORTHEAST{'\n'}LATITUDE
      </Text>
      <Text style={[styles.streetLabel, { top: mapHeight * 0.31, left: 95 }]}>
        Oak St
      </Text>
      <Text style={[styles.streetLabel, { top: mapHeight * 0.56, left: 190 }]}>
        Guild Ave
      </Text>
    </View>
  );
}

export default function MapViewScreen({ navigation }) {
  const { filteredEvents, bookmarks, toggleBookmark } = useApp();
  const { width: winWidth, height: winHeight } = useWindowDimensions();
  const mapWidth = Math.min(winWidth, 430);
  const mapHeight = Math.min(winHeight, 900);
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState(null);

  const visibleEvents = filteredEvents.filter((ev) => {
    const matchCat = !selectedCat || ev.category === selectedCat;
    const matchQuery =
      !query.trim() || ev.title.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  const [selectedEventId, setSelectedEventId] = useState(
    visibleEvents[0]?.id || filteredEvents[0]?.id
  );

  const activeEvent =
    visibleEvents.find((e) => e.id === selectedEventId) ||
    visibleEvents[0] ||
    filteredEvents[0];

  const getPinStyle = (category) => {
    const found = CATEGORIES.find((c) => c.id === category);
    return {
      color: found ? found.color : COLORS.primary,
      icon: found ? found.icon : 'location',
    };
  };

  return (
    <View style={styles.root}>
      <StyledMapBackground mapHeight={mapHeight} />

      {/* Top Search Bar + Category Pills */}
      <SafeAreaView edges={['top']} style={styles.topOverlay}>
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
              if (visibleEvents[0]) setSelectedEventId(visibleEvents[0].id);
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
                style={[
                  styles.chip,
                  active && { backgroundColor: cat.color },
                ]}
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

      {/* Interactive Event Pins */}
      {visibleEvents.map((ev) => {
        const pin = getPinStyle(ev.category);
        const isSelected = activeEvent?.id === ev.id;
        return (
          <TouchableOpacity
            key={ev.id}
            activeOpacity={0.9}
            onPress={() => setSelectedEventId(ev.id)}
            style={[
              styles.pinOuter,
              {
                left: ev.mapPos.x * mapWidth - 22,
                top: ev.mapPos.y * mapHeight - 22,
                transform: [{ scale: isSelected ? 1.15 : 1 }],
              },
            ]}
          >
            <View style={[styles.pinInner, { backgroundColor: pin.color }]}>
              <Ionicons name={pin.icon} size={18} color={COLORS.white} />
            </View>
          </TouchableOpacity>
        );
      })}

      {/* Bottom Selected Event Preview Card */}
      {activeEvent && (
        <SafeAreaView edges={['bottom']} style={styles.bottomWrap}>
          <TouchableOpacity
            activeOpacity={0.92}
            onPress={() => navigation.navigate('EventDetails', { event: activeEvent })}
            style={styles.bottomCard}
          >
            <EventImage
              artworkKey={activeEvent.artworkKey}
              fallbackColor={activeEvent.fallbackColor}
              style={styles.cardThumb}
            />
            <View style={styles.cardBody}>
              <View style={styles.cardTopRow}>
                <Text style={styles.cardDate}>{activeEvent.listDate}</Text>
                <TouchableOpacity
                  onPress={() => toggleBookmark(activeEvent.id)}
                  hitSlop={8}
                >
                  <Ionicons
                    name={
                      bookmarks.includes(activeEvent.id)
                        ? 'bookmark'
                        : 'bookmark-outline'
                    }
                    size={18}
                    color={bookmarks.includes(activeEvent.id) ? COLORS.red : '#B0B1BC'}
                  />
                </TouchableOpacity>
              </View>
              <Text numberOfLines={2} style={styles.cardTitle}>
                {activeEvent.title}
              </Text>
              <View style={styles.cardLocRow}>
                <Ionicons name="location" size={14} color="#B0B1BC" />
                <Text numberOfLines={1} style={styles.cardLocText}>
                  {activeEvent.address}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </SafeAreaView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
  mapRegionLabel: {
    position: 'absolute',
    fontSize: 12,
    fontWeight: '600',
    color: '#9598A6',
    letterSpacing: 1.4,
    textAlign: 'center',
  },
  streetLabel: {
    position: 'absolute',
    fontSize: 10,
    color: '#A5A8B6',
  },
  topOverlay: {
    paddingTop: 8,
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
    left: 20,
    right: 20,
    bottom: 84,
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
