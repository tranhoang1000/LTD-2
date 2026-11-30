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
import { useAuth } from '../context/AuthContext';
import { colors, getThemeColors, radii } from '../constants/theme';

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1];

export default function TicketScreen({ navigation }) {
  const { tickets, cancelTicket } = useEvents();
  const { isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);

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
    <SafeAreaView style={[styles.background, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.kicker, { color: theme.primary }]}>YOUR PLANS</Text>
        <Text style={[styles.title, { color: theme.ink }]}>My tickets</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>
          Everything you have booked, in one place.
        </Text>

        {tickets.length ? (
          tickets.map((event) => (
            <TouchableOpacity
              key={event.id}
              activeOpacity={0.9}
              onPress={() => navigation?.navigate('EventDetail', { event })}
              style={[styles.ticket, { backgroundColor: theme.surface }]}
            >
              <View style={styles.ticketTop}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={[styles.category, { color: theme.primary }]}>
                    {event.category}
                  </Text>
                  <Text style={[styles.name, { color: theme.ink }]}>{event.title}</Text>
                </View>
                <Text style={styles.status}>CONFIRMED</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={[styles.detailIcon, { color: theme.primary }]}>◷</Text>
                <Text style={[styles.detail, { color: theme.muted }]}>
                  {event.date} · {event.time}
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={[styles.detailIcon, { color: theme.primary }]}>⌖</Text>
                <Text style={[styles.detail, { color: theme.muted }]}>{event.location}</Text>
              </View>

              <View style={styles.metaStrip}>
                <Text style={[styles.metaPill, { backgroundColor: theme.primarySoft, color: theme.primary }]}>
                  {event.quantity || 1} {(event.quantity || 1) === 1 ? 'ticket' : 'tickets'}
                </Text>
                <Text style={[styles.metaTotal, { color: theme.ink }]}>
                  {event.totalPrice
                    ? `${event.totalPrice.toLocaleString('vi-VN')} đ`
                    : event.price
                      ? `${event.price.toLocaleString('vi-VN')} đ`
                      : 'Free'}
                </Text>
              </View>

              <View style={[styles.divider, { borderTopColor: theme.line }]} />

              <View style={styles.barcodeRow}>
                {BARCODE_WIDTHS.map((w, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.barcodeBar,
                      { width: w * 2, backgroundColor: theme.ink, opacity: 0.75 },
                    ]}
                  />
                ))}
              </View>

              <View style={styles.ticketFooter}>
                <View>
                  <Text style={[styles.codeLabel, { color: theme.muted }]}>TICKET CODE</Text>
                  <Text style={[styles.code, { color: theme.ink }]}>
                    EVENTHUB · {event.id.toUpperCase()} · {event.date.replaceAll('/', '')}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => handleCancel(event)}
                  style={[styles.cancelBtn, { backgroundColor: theme.dangerSoft }]}
                >
                  <Text style={[styles.cancelText, { color: theme.danger }]}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.empty}>
            <Text style={[styles.emptyIcon, { color: theme.primary }]}>▱</Text>
            <Text style={[styles.emptyTitle, { color: theme.ink }]}>No tickets yet</Text>
            <Text style={[styles.emptyText, { color: theme.muted }]}>
              Your booked events will appear here.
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
  metaStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  metaPill: {
    fontSize: 11,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  metaTotal: { fontSize: 14, fontWeight: '900' },
  barcodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 28,
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  barcodeBar: { height: '100%', borderRadius: 1 },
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
