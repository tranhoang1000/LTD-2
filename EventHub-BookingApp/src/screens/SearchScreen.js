import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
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

export default function SearchScreen({ navigation }) {
  const { filteredEvents, setFilterVisible } = useApp();
  const [query, setQuery] = useState('');

  const figmaSearchOrder = ['3', '2', '4', '5', '7'];
  const results = useMemo(() => {
    const base = filteredEvents.filter((ev) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.address.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q)
      );
    });
    if (query.trim()) return base;
    const ordered = figmaSearchOrder
      .map((id) => base.find((e) => e.id === id))
      .filter(Boolean);
    const rest = base.filter((e) => !figmaSearchOrder.includes(e.id));
    return [...ordered, ...rest];
  }, [filteredEvents, query]);

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color={COLORS.title} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search</Text>
        </View>

        {/* Search Input + Filters Pill */}
        <View style={styles.searchBarRow}>
          <Ionicons name="search" size={24} color={COLORS.primary} />
          <View style={styles.divider} />
          <TextInput
            style={styles.input}
            placeholder="Search..."
            placeholderTextColor="#B0B1BC"
            value={query}
            onChangeText={setQuery}
            autoFocus={false}
          />
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setFilterVisible(true)}
            style={styles.filtersPill}
          >
            <View style={styles.filterCircle}>
              <Ionicons name="options" size={12} color={COLORS.white} />
            </View>
            <Text style={styles.filtersText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {/* Results List */}
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Ionicons name="search-outline" size={44} color="#C7C8D4" />
              <Text style={styles.emptyText}>No matching events found</Text>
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
                <Text style={styles.dateText}>{item.compactDate}</Text>
                <Text numberOfLines={2} style={styles.titleText}>
                  {item.title}
                </Text>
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
    gap: 14,
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '500',
    color: COLORS.title,
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    marginBottom: 16,
  },
  divider: {
    width: 1.5,
    height: 22,
    backgroundColor: COLORS.primary,
    marginHorizontal: 10,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    fontSize: 20,
    color: COLORS.title,
    paddingVertical: 6,
  },
  filtersPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 6,
  },
  filterCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filtersText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 32,
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    gap: 16,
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
    marginBottom: 6,
  },
  titleText: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.title,
    lineHeight: 23,
  },
  emptyWrap: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 10,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
});
