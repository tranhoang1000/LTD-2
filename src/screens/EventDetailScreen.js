import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';
import { getThemeColors } from '../constants/theme';

export default function EventDetailScreen({ route, navigation }) {
  const { event } = route.params;
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite, buyTicket, tickets } = useEvents();
  const { isDarkMode } = useAuth();
  const theme = getThemeColors(isDarkMode);
  const [quantity, setQuantity] = useState(1);

  const favorite = favorites.includes(event.id);
  const existingTicket = tickets.find((ticket) => ticket.id === event.id);
  const booked = Boolean(existingTicket);
  const totalPrice = (event.price || 0) * quantity;

  const buy = async () => {
    if (booked) {
      navigation.navigate('Main', { screen: 'Tickets' });
      return;
    }
    await buyTicket(event, quantity);
    Alert.alert(
      'Booking confirmed',
      `${quantity} ${quantity === 1 ? 'ticket' : 'tickets'} booked for ${event.title}.`,
      [
        { text: 'Stay here', style: 'cancel' },
        {
          text: 'View tickets',
          onPress: () => navigation.navigate('Main', { screen: 'Tickets' }),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.background, { backgroundColor: theme.background }]}
      contentContainerStyle={{ paddingBottom: Math.max(24, insets.bottom + 12) }}
      showsVerticalScrollIndicator={false}
    >
      <View>
        <Image source={{ uri: event.image }} style={styles.image} />
        <TouchableOpacity
          style={[styles.back, { top: Math.max(16, insets.top + 8) }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.favorite, { top: Math.max(16, insets.top + 8) }]}
          onPress={() => toggleFavorite(event.id)}
        >
          <Text style={[styles.favoriteText, { color: theme.primary }]}>
            {favorite ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.content, { backgroundColor: theme.background }]}>
        <Text style={[styles.category, { color: theme.primary }]}>{event.category}</Text>
        <Text style={[styles.title, { color: theme.ink }]}>{event.title}</Text>

        <View style={styles.info}>
          <Text
            style={[
              styles.infoIcon,
              { color: theme.primary, backgroundColor: theme.primarySoft },
            ]}
          >
            ◷
          </Text>
          <View style={styles.infoBody}>
            <Text style={[styles.infoLabel, { color: theme.muted }]}>DATE & TIME</Text>
            <Text style={[styles.infoText, { color: theme.ink }]}>
              {event.date} · {event.time}
            </Text>
          </View>
        </View>

        <View style={styles.info}>
          <Text
            style={[
              styles.infoIcon,
              { color: theme.primary, backgroundColor: theme.primarySoft },
            ]}
          >
            ⌖
          </Text>
          <View style={styles.infoBody}>
            <Text style={[styles.infoLabel, { color: theme.muted }]}>LOCATION</Text>
            <Text style={[styles.infoText, { color: theme.ink }]}>{event.location}</Text>
          </View>
        </View>

        <Text style={[styles.heading, { color: theme.ink }]}>About this event</Text>
        <Text style={[styles.description, { color: theme.muted }]}>{event.description}</Text>

        {!booked ? (
          <View style={[styles.qtyRow, { backgroundColor: theme.surface }]}>
            <View>
              <Text style={[styles.qtyLabel, { color: theme.ink }]}>Tickets</Text>
              <Text style={[styles.qtyHint, { color: theme.muted }]}>Max 5 per order</Text>
            </View>
            <View style={styles.stepper}>
              <TouchableOpacity
                onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                style={[styles.stepBtn, { backgroundColor: theme.primarySoft }]}
              >
                <Text style={[styles.stepText, { color: theme.primary }]}>−</Text>
              </TouchableOpacity>
              <Text style={[styles.qtyValue, { color: theme.ink }]}>{quantity}</Text>
              <TouchableOpacity
                onPress={() => setQuantity((q) => Math.min(5, q + 1))}
                style={[styles.stepBtn, { backgroundColor: theme.primarySoft }]}
              >
                <Text style={[styles.stepText, { color: theme.primary }]}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

        <View style={[styles.bottom, { borderTopColor: theme.line }]}>
          <View>
            <Text style={[styles.priceLabel, { color: theme.muted }]}>
              {booked ? `BOOKED (${existingTicket.quantity || 1}x)` : 'TOTAL PRICE'}
            </Text>
            <Text style={[styles.price, { color: theme.ink }]}>
              {booked
                ? existingTicket.totalPrice
                  ? `${existingTicket.totalPrice.toLocaleString('vi-VN')} đ`
                  : event.price
                    ? `${event.price.toLocaleString('vi-VN')} đ`
                    : 'Free'
                : totalPrice
                  ? `${totalPrice.toLocaleString('vi-VN')} đ`
                  : 'Free'}
            </Text>
          </View>
          <View style={styles.button}>
            <CustomButton title={booked ? 'Booked ✓' : 'Book now'} onPress={buy} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  image: { width: '100%', height: 320, backgroundColor: '#EEF0FF' },
  back: {
    position: 'absolute',
    left: 18,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: { color: colors.ink, fontSize: 34, lineHeight: 37 },
  favorite: {
    position: 'absolute',
    right: 18,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteText: { color: colors.primary, fontSize: 26 },
  content: {
    padding: 22,
    marginTop: -24,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.background,
  },
  category: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.ink,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    marginTop: 8,
  },
  info: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    textAlign: 'center',
    lineHeight: 38,
    fontSize: 20,
    marginRight: 12,
    overflow: 'hidden',
  },
  infoBody: { flex: 1 },
  infoLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  infoText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  heading: { fontSize: 20, fontWeight: '900', marginTop: 28 },
  description: { fontSize: 15, lineHeight: 23, marginTop: 9 },
  qtyRow: {
    marginTop: 22,
    padding: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyLabel: { fontSize: 15, fontWeight: '800' },
  qtyHint: { fontSize: 12, marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { fontSize: 20, fontWeight: '800', lineHeight: 22 },
  qtyValue: { fontSize: 17, fontWeight: '900', minWidth: 20, textAlign: 'center' },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    paddingTop: 18,
    borderTopWidth: 1,
  },
  priceLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  price: { fontSize: 20, fontWeight: '900', marginTop: 3 },
  button: { width: 150 },
});
