import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenBackground from '../components/ScreenBackground';
import EventImage from '../components/EventImage';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function SeeAllEventsScreen({ route, navigation }) {
  const bookmarkedOnly = route?.params?.bookmarkedOnly;
  const { filteredEvents, bookmarks, setFilterVisible } = useApp();

  const figmaOrder = ['2', '3', '4', '5', '6', '7'];
  const raw = bookmarkedOnly
    ? filteredEvents.filter((e) => bookmarks.includes(e.id))
    : filteredEvents;
  const data = bookmarkedOnly
    ? raw
    : [
        ...figmaOrder.map((id) => raw.find((e) => e.id === id)).filter(Boolean),
        ...raw.filter((e) => !figmaOrder.includes(e.id)),
      ];

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
              <Ionicons name="arrow-back" size={24} color={COLORS.title} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>
              {bookmarkedOnly ? 'Bookmarked' : 'Events'}
            </Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Search')}
              hitSlop={10}
            >
              <Ionicons name="search" size={23} color={COLORS.title} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setFilterVisible(true)} hitSlop={10}>
              <Ionicons name="ellipsis-vertical" size={22} color={COLORS.title} />
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No events match your current selection.</Text>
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
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '500',
    color: COLORS.title,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  listContent: {
    paddingHorizontal: 22,
    paddingTop: 4,
    paddingBottom: 30,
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
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.primary,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
    marginTop: 4,
    lineHeight: 21,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 7,
  },
  locText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  emptyBox: {
    paddingTop: 80,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
});
