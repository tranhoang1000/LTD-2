import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import { colors, getThemeColors } from '../constants/theme';

export default function FavoriteScreen({ navigation }) {
  const { events, favorites } = useEvents();
  const { isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);
  const list = events.filter((event) => favorites.includes(event.id));

  return (
    <SafeAreaView style={[styles.background, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.kicker, { color: theme.primary }]}>YOUR COLLECTION</Text>
        <Text style={[styles.title, { color: theme.ink }]}>Saved events</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>
          Keep the experiences you do not want to miss.
        </Text>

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
            <Text style={[styles.emptyIcon, { color: theme.primary }]}>♡</Text>
            <Text style={[styles.emptyTitle, { color: theme.ink }]}>Nothing saved yet</Text>
            <Text style={[styles.emptyText, { color: theme.muted }]}>
              Tap the heart on an event to save it here.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingTop: 14, paddingBottom: 30 },
  kicker: { color: colors.primary, fontSize: 11, fontWeight: '900', letterSpacing: 2 },
  title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 6 },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 7, marginBottom: 24 },
  empty: { alignItems: 'center', marginTop: 90, paddingHorizontal: 28 },
  emptyIcon: { color: colors.primary, fontSize: 64, lineHeight: 70 },
  emptyTitle: { color: colors.ink, fontSize: 20, fontWeight: '900', marginTop: 12 },
  emptyText: { color: colors.muted, textAlign: 'center', lineHeight: 21, marginTop: 8 },
});
