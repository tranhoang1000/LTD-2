import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import { categories } from '../data/events';
import { colors, getThemeColors, radii } from '../constants/theme';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'priceAsc' | 'free'
  const { events } = useEvents();
  const { isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = events.filter((event) => {
      const matchCat = selectedCategory === 'All' || event.category === selectedCategory;
      const matchFree = sortBy !== 'free' || event.price === 0;
      const matchQuery =
        !q || `${event.title} ${event.category} ${event.location}`.toLowerCase().includes(q);
      return matchCat && matchFree && matchQuery;
    });

    if (sortBy === 'priceAsc') {
      return [...filtered].sort((a, b) => (a.price || 0) - (b.price || 0));
    }
    return filtered;
  }, [events, query, selectedCategory, sortBy]);

  return (
    <SafeAreaView style={[styles.background, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.kicker, { color: theme.primary }]}>DISCOVER</Text>
        <Text style={[styles.title, { color: theme.ink }]}>Search events</Text>
      </View>

      <View style={[styles.inputWrap, { backgroundColor: theme.surface }]}>
        <Text style={[styles.icon, { color: theme.primary }]}>⌕</Text>
        <TextInput
          placeholder="Event, city or category"
          placeholderTextColor={theme.muted}
          value={query}
          onChangeText={setQuery}
          style={[styles.input, { color: theme.ink }]}
        />
        {query ? (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
            <Text style={[styles.clearText, { color: theme.muted }]}>✕</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsContent}
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat.name;
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setSelectedCategory(cat.name)}
              style={[
                styles.chip,
                { backgroundColor: active ? theme.primary : theme.surface },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: active ? '#FFFFFF' : theme.muted },
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        contentContainerStyle={styles.results}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.resultsHeader}>
          <Text style={[styles.result, { color: theme.ink, marginBottom: 0 }]}>
            {query || selectedCategory !== 'All' || sortBy !== 'default'
              ? `${list.length} ${list.length === 1 ? 'event' : 'events'} found`
              : 'All events'}
          </Text>
          <View style={styles.sortRow}>
            {[
              { key: 'default', label: 'All' },
              { key: 'priceAsc', label: 'Price ↑' },
              { key: 'free', label: 'Free' },
            ].map((opt) => {
              const active = sortBy === opt.key;
              return (
                <TouchableOpacity
                  key={opt.key}
                  onPress={() => setSortBy(opt.key)}
                  style={[
                    styles.sortBtn,
                    { backgroundColor: active ? theme.primarySoft : theme.surface },
                  ]}
                >
                  <Text
                    style={[
                      styles.sortText,
                      { color: active ? theme.primary : theme.muted },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {list.length ? (
          list.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onPress={() => navigation.navigate('EventDetail', { event })}
            />
          ))
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No matching events found.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 16 },
  kicker: { color: colors.primary, fontSize: 11, fontWeight: '900', letterSpacing: 2 },
  title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 6 },
  inputWrap: {
    height: 54,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.medium,
  },
  icon: { color: colors.primary, fontSize: 26, marginRight: 9 },
  input: { flex: 1, color: colors.ink, fontSize: 14 },
  clearBtn: { padding: 6 },
  clearText: { color: colors.muted, fontSize: 14 },
  chipsScroll: { maxHeight: 46, marginTop: 14 },
  chipsContent: { paddingHorizontal: 20, gap: 8, alignItems: 'center' },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontSize: 13, fontWeight: '700', color: colors.muted },
  chipTextActive: { color: colors.surface },
  results: { padding: 20, paddingTop: 16, paddingBottom: 30 },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sortRow: { flexDirection: 'row', gap: 6 },
  sortBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  sortText: { fontSize: 12, fontWeight: '700' },
  result: { color: colors.ink, fontSize: 14, fontWeight: '800', marginBottom: 14 },
  hint: { color: colors.muted, fontSize: 14, marginBottom: 16 },
  empty: { paddingVertical: 40, alignItems: 'center' },
  emptyText: { color: colors.muted, fontSize: 14 },
});
