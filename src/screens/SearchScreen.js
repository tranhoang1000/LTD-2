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
import EventCard from '../components/EventCard';
import { categories } from '../data/events';
import { colors, radii } from '../constants/theme';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { events } = useEvents();

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((event) => {
      const matchCat = selectedCategory === 'All' || event.category === selectedCategory;
      const matchQuery =
        !q || `${event.title} ${event.category} ${event.location}`.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [events, query, selectedCategory]);

  return (
    <SafeAreaView style={styles.background} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.kicker}>DISCOVER</Text>
        <Text style={styles.title}>Search events</Text>
      </View>

      <View style={styles.inputWrap}>
        <Text style={styles.icon}>⌕</Text>
        <TextInput
          placeholder="Event, city or category"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
          style={styles.input}
        />
        {query ? (
          <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
            <Text style={styles.clearText}>✕</Text>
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
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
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
        {query || selectedCategory !== 'All' ? (
          <Text style={styles.result}>
            {list.length} {list.length === 1 ? 'event' : 'events'} found
          </Text>
        ) : (
          <Text style={styles.hint}>Try “music”, “workshop” or “Da Nang”</Text>
        )}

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
  result: { color: colors.ink, fontSize: 14, fontWeight: '800', marginBottom: 14 },
  hint: { color: colors.muted, fontSize: 14, marginBottom: 16 },
  empty: { paddingVertical: 40, alignItems: 'center' },
  emptyText: { color: colors.muted, fontSize: 14 },
});
