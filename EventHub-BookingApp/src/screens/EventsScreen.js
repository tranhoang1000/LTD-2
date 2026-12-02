import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path } from 'react-native-svg';
import ScreenBackground from '../components/ScreenBackground';
import PrimaryButton from '../components/PrimaryButton';
import EventImage from '../components/EventImage';
import { TicketCheckoutModal } from '../components/DemoModals';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';

function EmptyCalendarIllustration() {
  return (
    <Svg width={196} height={196} viewBox="0 0 200 200">
      <Circle cx="100" cy="100" r="88" fill="#F2F4FF" />
      <Rect x="44" y="48" width="106" height="104" rx="14" fill="#FFFFFF" />
      <Path
        d="M44 62C44 54.268 50.268 48 58 48H136C143.732 48 150 54.268 150 62V78H44V62Z"
        fill="#EF5350"
      />
      <Rect x="64" y="38" width="10" height="22" rx="5" fill="#B0BEC5" />
      <Rect x="120" y="38" width="10" height="22" rx="5" fill="#B0BEC5" />
      {/* Calendar Grid Dots */}
      <Rect x="58" y="92" width="14" height="12" rx="3" fill="#E3E7F0" />
      <Rect x="82" y="92" width="14" height="12" rx="3" fill="#E3E7F0" />
      <Rect x="106" y="92" width="14" height="12" rx="3" fill="#E3E7F0" />
      <Rect x="58" y="114" width="14" height="12" rx="3" fill="#E3E7F0" />
      <Rect x="82" y="114" width="14" height="12" rx="3" fill="#E3E7F0" />
      <Rect x="106" y="114" width="14" height="12" rx="3" fill="#E3E7F0" />
      {/* Clock Badge */}
      <Circle cx="144" cy="140" r="24" fill="#E5E9FA" />
      <Circle cx="144" cy="140" r="19" fill="#FFFFFF" stroke="#5669FF" strokeWidth="3.5" />
      <Path
        d="M144 130V141L151 145"
        stroke="#5669FF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function EventsScreen({ navigation }) {
  const { events, tickets, bookedIds } = useApp();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedTicketEvent, setSelectedTicketEvent] = useState(null);

  const myBookedEvents = events.filter((e) => bookedIds.includes(e.id));
  const showEmpty = activeTab === 'past' || myBookedEvents.length === 0;
  const activeTicket = selectedTicketEvent
    ? tickets.find((t) => t.eventId === selectedTicketEvent.id)
    : null;

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
              <Ionicons name="arrow-back" size={24} color={COLORS.title} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Events</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Calendar')}
              hitSlop={10}
            >
              <Ionicons name="calendar-outline" size={22} color={COLORS.title} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('SeeAllEvents')}
              hitSlop={10}
            >
              <Ionicons name="ellipsis-vertical" size={22} color={COLORS.title} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Segmented Control */}
        <View style={styles.segmentWrap}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('upcoming')}
            style={[styles.segmentBtn, activeTab === 'upcoming' && styles.segmentBtnActive]}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === 'upcoming' && styles.segmentTextActive,
              ]}
            >
              UPCOMING
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('past')}
            style={[styles.segmentBtn, activeTab === 'past' && styles.segmentBtnActive]}
          >
            <Text
              style={[styles.segmentText, activeTab === 'past' && styles.segmentTextActive]}
            >
              PAST EVENTS
            </Text>
          </TouchableOpacity>
        </View>

        {showEmpty ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyMiddle}>
              <EmptyCalendarIllustration />
              <Text style={styles.emptyTitle}>
                {activeTab === 'upcoming' ? 'No Upcoming Event' : 'No Past Events'}
              </Text>
              <Text style={styles.emptySubtitle}>
                Lorem ipsum dolor sit amet,{'\n'}consectetur
              </Text>
            </View>

            <View style={styles.ctaWrap}>
              <PrimaryButton
                title="EXPLORE EVENTS"
                onPress={() => navigation.navigate('SeeAllEvents')}
              />
            </View>
          </View>
        ) : (
          <FlatList
            data={myBookedEvents}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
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
                <View style={styles.cardInfo}>
                  <Text style={styles.dateText}>{item.listDate}</Text>
                  <Text numberOfLines={2} style={styles.titleText}>
                    {item.title}
                  </Text>
                  <View style={styles.locRow}>
                    <Ionicons name="location" size={14} color="#B0B1BC" />
                    <Text numberOfLines={1} style={styles.locText}>
                      {item.address}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => setSelectedTicketEvent(item)}
                  style={styles.qrChip}
                >
                  <Ionicons name="qr-code-outline" size={16} color={COLORS.primary} />
                  <Text style={styles.qrChipText}>Ticket</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        )}

        <TicketCheckoutModal
          visible={!!selectedTicketEvent}
          event={selectedTicketEvent}
          existingTicket={activeTicket}
          initialShowPass
          onClose={() => setSelectedTicketEvent(null)}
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
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '500',
    color: COLORS.title,
  },
  segmentWrap: {
    alignSelf: 'center',
    width: 295,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#F3F3F7',
    flexDirection: 'row',
    padding: 4,
    marginTop: 6,
  },
  segmentBtn: {
    flex: 1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: COLORS.white,
    ...SHADOWS.soft,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#9B9BA8',
    letterSpacing: 0.4,
  },
  segmentTextActive: {
    color: COLORS.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 100,
  },
  emptyMiddle: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 24,
  },
  emptySubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 10,
  },
  ctaWrap: {
    paddingHorizontal: 52,
  },
  listContent: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 100,
    gap: 14,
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
    width: 79,
    height: 92,
    borderRadius: 12,
  },
  cardInfo: {
    flex: 1,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 4,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  locText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  qrChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  qrChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
});
