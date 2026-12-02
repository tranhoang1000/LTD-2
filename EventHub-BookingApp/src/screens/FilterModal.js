import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  PanResponder,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, COLORS, SHADOWS } from '../constants/theme';
import { DEFAULT_FILTERS, useApp } from '../context/AppContext';

const TIME_OPTIONS = ['Today', 'Tomorrow', 'This week'];
const CITIES = ['New York, USA', 'London, UK', 'San Francisco, CA', 'Oakland, CA'];
const MIN_PRICE = 0;
const MAX_PRICE = 200;

export default function FilterModal() {
  const { filterVisible, setFilterVisible, filters, setFilters, events } = useApp();
  const [draft, setDraft] = useState(filters);
  const [sliderWidth, setSliderWidth] = useState(280);
  const [cityIndex, setCityIndex] = useState(0);
  const [calendarOpen, setCalendarOpen] = useState(false);

  useEffect(() => {
    if (filterVisible) {
      setDraft(filters);
      setCalendarOpen(false);
    }
  }, [filterVisible, filters]);

  const toggleCat = (catId) => {
    setDraft((prev) => {
      const exists = prev.categories.includes(catId);
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((c) => c !== catId)
          : [...prev.categories, catId],
      };
    });
  };

  const priceToX = (price) =>
    ((price - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * sliderWidth;

  const xToPrice = (x) => {
    const clamped = Math.max(0, Math.min(sliderWidth, x));
    return Math.round(MIN_PRICE + (clamped / sliderWidth) * (MAX_PRICE - MIN_PRICE));
  };

  const leftStartRef = useRef(0);
  const rightStartRef = useRef(0);

  const leftResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      leftStartRef.current = priceToX(draft.priceMin);
    },
    onPanResponderMove: (_, g) => {
      const nextPrice = xToPrice(leftStartRef.current + g.dx);
      setDraft((prev) => ({
        ...prev,
        priceMin: Math.min(nextPrice, prev.priceMax - 10),
        priceActive: true,
      }));
    },
  });

  const rightResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      rightStartRef.current = priceToX(draft.priceMax);
    },
    onPanResponderMove: (_, g) => {
      const nextPrice = xToPrice(rightStartRef.current + g.dx);
      setDraft((prev) => ({
        ...prev,
        priceMax: Math.max(nextPrice, prev.priceMin + 10),
        priceActive: true,
      }));
    },
  });

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
  };

  const handleApply = () => {
    setFilters(draft);
    setFilterVisible(false);
  };

  const cycleLocation = () => {
    const nextIdx = (cityIndex + 1) % CITIES.length;
    setCityIndex(nextIdx);
    setDraft((prev) => ({ ...prev, location: CITIES[nextIdx] }));
  };

  const leftPos = priceToX(draft.priceMin);
  const rightPos = priceToX(draft.priceMax);

  return (
    <Modal
      visible={filterVisible}
      transparent
      animationType="slide"
      onRequestClose={() => setFilterVisible(false)}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.dismissArea}
          activeOpacity={1}
          onPress={() => setFilterVisible(false)}
        />
        <View style={[styles.sheet, { maxHeight: '88%' }]}>
          <View style={styles.dragHandle} />
          <Text style={styles.heading}>Filter</Text>
          <ScrollView showsVerticalScrollIndicator={false}>

          {/* Categories Horizontal Icon Row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {CATEGORIES.map((cat) => {
              const selected = draft.categories.includes(cat.id);
              return (
                <TouchableOpacity
                  key={cat.id}
                  activeOpacity={0.85}
                  onPress={() => toggleCat(cat.id)}
                  style={styles.catItem}
                >
                  <View
                    style={[
                      styles.catCircle,
                      selected ? styles.catCircleActive : styles.catCircleInactive,
                    ]}
                  >
                    <Ionicons
                      name={cat.icon}
                      size={26}
                      color={selected ? COLORS.white : '#B2B2BD'}
                    />
                  </View>
                  <Text style={styles.catLabel}>{cat.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Time & Date */}
          <Text style={styles.sectionTitle}>Time & Date</Text>
          <View style={styles.timeRow}>
            {TIME_OPTIONS.map((opt) => {
              const active = draft.timeOption === opt;
              return (
                <TouchableOpacity
                  key={opt}
                  activeOpacity={0.85}
                  onPress={() =>
                    setDraft((prev) => ({
                      ...prev,
                      timeOption: prev.timeOption === opt ? null : opt,
                    }))
                  }
                  style={[styles.timeChip, active && styles.timeChipActive]}
                >
                  <Text style={[styles.timeChipText, active && styles.timeChipTextActive]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setCalendarOpen((p) => !p)}
            style={styles.calendarBtn}
          >
            <Ionicons name="calendar" size={20} color={COLORS.primary} />
            <Text style={styles.calendarBtnText}>
              {draft.selectedDate ? `May ${draft.selectedDate}, 2021` : 'Choose from calendar'}
            </Text>
            <Ionicons
              name={calendarOpen ? 'chevron-down' : 'chevron-forward'}
              size={18}
              color={COLORS.primary}
            />
          </TouchableOpacity>

          {calendarOpen && (
            <View style={styles.inlineCalendar}>
              <View style={styles.calHeaderRow}>
                <Text style={styles.calHeader}>May 2026</Text>
                {draft.selectedDate && (
                  <TouchableOpacity
                    onPress={() => setDraft((prev) => ({ ...prev, selectedDate: null }))}
                  >
                    <Text style={styles.calClearText}>Clear</Text>
                  </TouchableOpacity>
                )}
              </View>
              <View style={styles.calGrid}>
                {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
                  const picked = draft.selectedDate === day;
                  const hasEvent = events.some((e) => e.calendarDay === day);
                  return (
                    <TouchableOpacity
                      key={day}
                      onPress={() => {
                        setDraft((prev) => ({
                          ...prev,
                          selectedDate: prev.selectedDate === day ? null : day,
                        }));
                        setCalendarOpen(false);
                      }}
                      style={[styles.calDayCell, picked && styles.calDayPicked]}
                    >
                      <Text
                        style={[
                          styles.calDayText,
                          hasEvent && !picked && { color: COLORS.primary, fontWeight: '700' },
                          picked && { color: '#FFF' },
                        ]}
                      >
                        {day}
                      </Text>
                      {hasEvent && !picked && <View style={styles.calEventDot} />}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {/* Location */}
          <Text style={styles.sectionTitle}>Location</Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={cycleLocation}
            style={styles.locationCard}
          >
            <View style={styles.locationIconBox}>
              <Ionicons name="location" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.locationText}>{draft.location}</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.primary} />
          </TouchableOpacity>

          {/* Select Price Range */}
          <View style={styles.priceHeader}>
            <Text style={styles.sectionTitle}>Select price range</Text>
            <Text style={styles.priceValue}>
              ${draft.priceMin}-${draft.priceMax}
            </Text>
          </View>

          <View style={styles.histogramRow}>
            {[10, 16, 22, 18, 28, 36, 30, 42, 34, 40, 26, 20, 16, 24, 18, 12, 8].map(
              (h, idx) => (
                <View key={idx} style={[styles.histBar, { height: h }]} />
              )
            )}
          </View>

          <View
            style={styles.sliderWrap}
            onLayout={(e) => setSliderWidth(Math.max(160, e.nativeEvent.layout.width - 36))}
          >
            <View style={styles.sliderTrack} />
            <View
              style={[
                styles.sliderActiveTrack,
                {
                  left: leftPos + 18,
                  width: Math.max(0, rightPos - leftPos),
                },
              ]}
            />
            <View
              {...leftResponder.panHandlers}
              style={[styles.thumb, { left: leftPos }]}
            >
              <Ionicons name="swap-horizontal" size={14} color={COLORS.primary} />
            </View>
            <View
              {...rightResponder.panHandlers}
              style={[styles.thumb, { left: rightPos }]}
            >
              <Ionicons name="swap-horizontal" size={14} color={COLORS.primary} />
            </View>
          </View>

          {/* Bottom Reset & Apply Buttons */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleReset}
              style={styles.resetBtn}
            >
              <Text style={styles.resetText}>RESET</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleApply}
              style={styles.applyBtn}
            >
              <Text style={styles.applyText}>APPLY</Text>
            </TouchableOpacity>
          </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.55)',
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
  },
  dragHandle: {
    alignSelf: 'center',
    width: 30,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6D6DC',
    marginBottom: 14,
  },
  heading: {
    fontSize: 25,
    fontWeight: '500',
    color: COLORS.title,
    marginBottom: 18,
  },
  catRow: {
    gap: 18,
    paddingBottom: 8,
  },
  catItem: {
    alignItems: 'center',
    gap: 9,
  },
  catCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catCircleActive: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.button,
  },
  catCircleInactive: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E6E6EB',
  },
  catLabel: {
    fontSize: 13,
    color: COLORS.title,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 18,
    marginBottom: 12,
  },
  timeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  timeChip: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6E6EB',
    backgroundColor: COLORS.white,
  },
  timeChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  timeChipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  timeChipTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  calendarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 12,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6E6EB',
  },
  calendarBtnText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  inlineCalendar: {
    marginTop: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#F7F8FC',
    borderWidth: 1,
    borderColor: '#E4E6F5',
  },
  calHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  calHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  calClearText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.red,
  },
  calEventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    marginTop: 1,
  },
  calGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  calDayCell: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  calDayPicked: {
    backgroundColor: COLORS.primary,
  },
  calDayText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.title,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E6EB',
    borderRadius: 14,
    padding: 10,
    gap: 14,
  },
  locationIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.title,
  },
  priceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceValue: {
    fontSize: 17,
    fontWeight: '600',
    color: '#3F38DD',
    marginTop: 6,
  },
  histogramRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 44,
    paddingHorizontal: 22,
    marginBottom: -14,
  },
  histBar: {
    width: 7,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: '#ECEDF3',
  },
  sliderWrap: {
    height: 44,
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 14,
  },
  sliderTrack: {
    height: 3,
    marginHorizontal: 18,
    borderRadius: 2,
    backgroundColor: '#E4E6FB',
  },
  sliderActiveTrack: {
    position: 'absolute',
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  thumb: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.soft,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 10,
  },
  resetBtn: {
    flex: 1,
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
    letterSpacing: 0.8,
  },
  applyBtn: {
    flex: 1.4,
    height: 54,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.button,
  },
  applyText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 0.8,
  },
});
