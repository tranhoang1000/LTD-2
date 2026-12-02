import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import PrimaryButton from './PrimaryButton';
import EventArtwork from './EventArtwork';

const ARTWORK_OPTIONS = [
  { key: 'gala_festival', label: 'Festival' },
  { key: 'band_hands', label: 'Concert' },
  { key: 'smooth_jazz', label: 'Jazz' },
  { key: 'basketball', label: 'Sports' },
  { key: 'mother_day', label: 'Art' },
  { key: 'kids_night', label: 'Food' },
];

export default function CreateEventModal() {
  const { createEventVisible, setCreateEventVisible, createEvent, user } = useApp();
  const [title, setTitle] = useState('');
  const [venue, setVenue] = useState('');
  const [price, setPrice] = useState('45');
  const [day, setDay] = useState('20');
  const [category, setCategory] = useState('Music');
  const [artworkKey, setArtworkKey] = useState('gala_festival');
  const [about, setAbout] = useState('');
  const [error, setError] = useState('');

  const handlePublish = () => {
    if (!title.trim()) {
      setError('Please enter an event title.');
      return;
    }
    if (!venue.trim()) {
      setError('Please enter a venue name.');
      return;
    }
    createEvent({
      title: title.trim(),
      venue: venue.trim(),
      city: user.location,
      price,
      day,
      month: 'MAY',
      dateFormatted: `${day || '20'} May, 2026`,
      category,
      artworkKey,
      about: about.trim(),
    });
    setTitle('');
    setVenue('');
    setAbout('');
    setError('');
    setCreateEventVisible(false);
  };

  return (
    <Modal
      visible={createEventVisible}
      transparent
      animationType="slide"
      onRequestClose={() => setCreateEventVisible(false)}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.dismissArea}
          activeOpacity={1}
          onPress={() => setCreateEventVisible(false)}
        />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.heading}>Host New Event</Text>
            <TouchableOpacity onPress={() => setCreateEventVisible(false)} hitSlop={10}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Text style={styles.label}>Event Artwork</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.artRow}
            >
              {ARTWORK_OPTIONS.map((opt) => {
                const selected = artworkKey === opt.key;
                return (
                  <TouchableOpacity
                    key={opt.key}
                    onPress={() => setArtworkKey(opt.key)}
                    style={[styles.artOption, selected && styles.artOptionSelected]}
                  >
                    <EventArtwork artworkKey={opt.key} style={styles.artThumb} />
                    <Text style={[styles.artLabel, selected && { color: COLORS.primary }]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={styles.label}>Event Title</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Summer Indie Live Night"
              placeholderTextColor="#9D9898"
              value={title}
              onChangeText={(t) => {
                setTitle(t);
                setError('');
              }}
            />

            <Text style={styles.label}>Category</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.catRow}
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setCategory(cat.id)}
                    style={[
                      styles.catChip,
                      active && { backgroundColor: cat.color, borderColor: cat.color },
                    ]}
                  >
                    <Ionicons
                      name={cat.icon}
                      size={15}
                      color={active ? COLORS.white : cat.color}
                    />
                    <Text style={[styles.catText, active && { color: COLORS.white }]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={styles.twoCol}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Day (May)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="20"
                  keyboardType="numeric"
                  value={day}
                  onChangeText={setDay}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Ticket Price ($)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="45"
                  keyboardType="numeric"
                  value={price}
                  onChangeText={setPrice}
                />
              </View>
            </View>

            <Text style={styles.label}>Venue</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Madison Square Garden"
              placeholderTextColor="#9D9898"
              value={venue}
              onChangeText={(t) => {
                setVenue(t);
                setError('');
              }}
            />

            <Text style={styles.label}>About Event</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe schedule, lineup, and highlights..."
              placeholderTextColor="#9D9898"
              multiline
              value={about}
              onChangeText={setAbout}
            />

            <PrimaryButton
              title="PUBLISH EVENT"
              onPress={handlePublish}
              style={styles.publishBtn}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.55)',
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
    maxHeight: '88%',
  },
  handle: {
    alignSelf: 'center',
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6D6DC',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.title,
  },
  errorText: {
    color: COLORS.red,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 6,
    marginTop: 10,
  },
  artRow: {
    gap: 10,
    paddingBottom: 4,
  },
  artOption: {
    alignItems: 'center',
    padding: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  artOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  artThumb: {
    width: 66,
    height: 48,
    borderRadius: 8,
  },
  artLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    fontSize: 14,
    color: COLORS.title,
    backgroundColor: COLORS.white,
  },
  textArea: {
    height: 82,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  catRow: {
    gap: 8,
    paddingVertical: 2,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  catText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.title,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 12,
  },
  publishBtn: {
    marginTop: 18,
    marginBottom: 8,
  },
});
