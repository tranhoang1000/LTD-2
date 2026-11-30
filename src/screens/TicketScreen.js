import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEvents } from '../context/EventContext';
import { colors, radii } from '../constants/theme';

export default function TicketScreen({ navigation }) {
  const { tickets, cancelTicket } = useEvents();

  const handleCancel = (event) => {
    Alert.alert('Cancel booking', `Cancel your ticket for "${event.title}"?`, [
      { text: 'Keep ticket', style: 'cancel' },
      {
        text: 'Cancel ticket',
        style: 'destructive',
        onPress: () => cancelTicket(event.id),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.background} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>YOUR PLANS</Text>
        <Text style={styles.title}>My tickets</Text>
        <Text style={styles.subtitle}>Everything you have booked, in one place.</Text>

        {tickets.length ? (
          tickets.map((event) => (
            <TouchableOpacity
              key={event.id}
              activeOpacity={0.9}
              onPress={() => navigation?.navigate('EventDetail', { event })}
              style={styles.ticket}
            >
              <View style={styles.ticketTop}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={styles.category}>{event.category}</Text>
                  <Text style={styles.name}>{event.title}</Text>
                </View>
                <Text style={styles.status}>CONFIRMED</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailIcon}>◷</Text>
                <Text style={styles.detail}>
                  {event.date} · {event.time}
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailIcon}>⌖</Text>
                <Text style={styles.detail}>{event.location}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.ticketFooter}>
                <View>
                  <Text style={styles.codeLabel}>TICKET CODE</Text>
                  <Text style={styles.code}>
                    EVENTHUB · {event.id.toUpperCase()} · {event.date.replaceAll('/', '')}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => handleCancel(event)}
                  style={styles.cancelBtn}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>▱</Text>
            <Text style={styles.emptyTitle}>No tickets yet</Text>
            <Text style={styles.emptyText}>Your booked events will appear here.</Text>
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
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 7, marginBottom: 24 },
  ticket: {
    padding: 18,
    borderRadius: radii.large,
    backgroundColor: colors.surface,
    marginBottom: 16,
  },
  ticketTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  category: { color: colors.primary, fontSize: 11, fontWeight: '900' },
  name: { color: colors.ink, fontSize: 18, fontWeight: '900', marginTop: 5 },
  status: { color: '#29D697', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  detailIcon: { color: colors.primary, fontSize: 18, width: 25 },
  detail: { color: colors.muted, fontSize: 13, flex: 1 },
  divider: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderTopColor: colors.line,
    marginTop: 16,
    paddingTop: 14,
  },
  ticketFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  codeLabel: { color: colors.muted, fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  code: { color: colors.ink, fontSize: 12, fontWeight: '900', marginTop: 5 },
  cancelBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#FFF0EF',
  },
  cancelText: { color: colors.danger, fontSize: 12, fontWeight: '800' },
  empty: { alignItems: 'center', marginTop: 90 },
  emptyIcon: { color: colors.primary, fontSize: 64 },
  emptyTitle: { color: colors.ink, fontSize: 20, fontWeight: '900', marginTop: 12 },
  emptyText: { color: colors.muted, marginTop: 7 },
});
