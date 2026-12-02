import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenBackground from '../components/ScreenBackground';
import EventImage from '../components/EventImage';
import { CATEGORIES, COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';

const DAYS_IN_MONTH = Array.from({ length: 30 }, (_, i) => i + 1);
const WEEK_DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export default function CalendarScreen({ navigation }) {
  const { events } = useApp();
  const [selectedDay, setSelectedDay] = useState(null);

  const getCategoryColor = (catId) =>
    CATEGORIES.find((c) => c.id === catId)?.color || COLORS.primary;

  const dayEvents = selectedDay
    ? events.filter((e) => e.calendarDay === selectedDay)
    : events;

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
              <Ionicons name="arrow-back" size={24} color={COLORS.title} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Events Calendar</Text>
          </View>
          {selectedDay && (
            <TouchableOpacity onPress={() => setSelectedDay(null)}>
              <Text style={styles.clearLink}>Show All</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.calendarCard}>
          <View style={styles.monthBar}>
            <Text style={styles.monthTitle}>May 2026</Text>
            <Text style={styles.monthCount}>{dayEvents.length} Events</Text>
          </View>

          <View style={styles.weekRow}>
            {WEEK_DAYS.map((d) => (
              <Text key={d} style={styles.weekLabel}>
                {d}
              </Text>
            ))}
          </View>

          <View style={styles.grid}>
            {DAYS_IN_MONTH.map((day) => {
              const matching = events.filter((e) => e.calendarDay === day);
              const isSelected = selectedDay === day;
              return (
                <TouchableOpacity
                  key={day}
                  activeOpacity={0.8}
                  onPress={() => setSelectedDay((p) => (p === day ? null : day))}
                  style={[
                    styles.dayCell,
                    isSelected && styles.dayCellActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      isSelected && styles.dayTextActive,
                      matching.length > 0 && !isSelected && styles.dayTextHasEvent,
                    ]}
                  >
                    {day}
                  </Text>
                  <View style={styles.dotsWrap}>
                    {matching.slice(0, 3).map((ev) => (
                      <View
                        key={ev.id}
                        style={[
                          styles.eventDot,
                          {
                            backgroundColor: isSelected
                              ? COLORS.white
                              : getCategoryColor(ev.category),
                          },
                        ]}
                      />
                    ))}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <FlatList
          data={dayEvents}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyText}>No events scheduled on May {selectedDay}.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => navigation.navigate('EventDetails', { event: item })}
              style={styles.card}
            >
              <EventImage
                source={item.cardImage}
                artworkKey={item.artworkKey}
                fallbackColor={item.fallbackColor}
                style={styles.thumb}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.cardDate}>
                  May {item.calendarDay} • ${item.price}
                </Text>
                <Text numberOfLines={2} style={styles.cardTitle}>
                  {item.title}
                </Text>
                <View style={styles.locRow}>
                  <Ionicons name="location" size={13} color="#B0B1BC" />
                  <Text numberOfLines={1} style={styles.locText}>
                    {item.address}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.title,
  },
  clearLink: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  calendarCard: {
    marginHorizontal: 22,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    ...SHADOWS.card,
  },
  monthBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  monthTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
  },
  monthCount: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCellActive: {
    backgroundColor: COLORS.primary,
  },
  dayText: {
    fontSize: 13,
    color: COLORS.title,
  },
  dayTextHasEvent: {
    fontWeight: '700',
    color: COLORS.primary,
  },
  dayTextActive: {
    color: COLORS.white,
    fontWeight: '700',
  },
  dotsWrap: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 2,
    height: 5,
  },
  eventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  listContent: {
    paddingHorizontal: 22,
    paddingBottom: 28,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    gap: 14,
    ...SHADOWS.soft,
  },
  thumb: {
    width: 74,
    height: 82,
    borderRadius: 12,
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
    marginTop: 3,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  locText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  emptyWrap: {
    paddingTop: 36,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
});
