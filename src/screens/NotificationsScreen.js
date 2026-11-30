import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import { getThemeColors, radii } from '../constants/theme';

export default function NotificationsScreen({ navigation }) {
  const { events, tickets, favorites } = useEvents();
  const { isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);

  const notifications = useMemo(() => {
    const items = [];

    tickets.forEach((ticket) => {
      items.push({
        id: `ticket-${ticket.id}`,
        badge: 'TICKET',
        title: `Booking confirmed: ${ticket.title}`,
        body: `Your pass for ${ticket.date} at ${ticket.time} is ready in My Tickets.`,
        event: ticket,
      });
    });

    if (favorites.length > 0) {
      items.push({
        id: 'favorites-summary',
        badge: 'SAVED',
        title: `You saved ${favorites.length} ${favorites.length === 1 ? 'event' : 'events'}`,
        body: 'Check your Favorites tab before tickets sell out.',
        route: 'Favorites',
      });
    }

    events.slice(0, 3).forEach((event) => {
      items.push({
        id: `upcoming-${event.id}`,
        badge: 'UPCOMING',
        title: event.title,
        body: `${event.date} · ${event.location}`,
        event,
      });
    });

    return items;
  }, [events, tickets, favorites]);

  const handlePress = (item) => {
    if (item.event) {
      navigation.navigate('EventDetail', { event: item.event });
    } else if (item.route) {
      navigation.navigate('Main', { screen: item.route });
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: theme.line }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.backBtn, { backgroundColor: theme.surface }]}
        >
          <Text style={[styles.backText, { color: theme.ink }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.ink }]}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {notifications.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.85}
            onPress={() => handlePress(item)}
            style={[styles.card, { backgroundColor: theme.surface }]}
          >
            <View style={[styles.badge, { backgroundColor: theme.primarySoft }]}>
              <Text style={[styles.badgeText, { color: theme.primary }]}>{item.badge}</Text>
            </View>
            <Text style={[styles.title, { color: theme.ink }]}>{item.title}</Text>
            <Text style={[styles.body, { color: theme.muted }]}>{item.body}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: { fontSize: 28, marginTop: -4 },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  list: { padding: 20, gap: 12 },
  card: {
    padding: 16,
    borderRadius: radii.medium,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  badgeText: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  title: { fontSize: 15, fontWeight: '800' },
  body: { fontSize: 13, marginTop: 4, lineHeight: 19 },
});
