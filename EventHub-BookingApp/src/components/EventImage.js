import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import EventArtwork from './EventArtwork';

export default function EventImage({
  source,
  artworkKey = 'band_hands',
  fallbackColor = '#5669FF',
  style,
}) {
  return (
    <View style={[styles.wrapper, { backgroundColor: fallbackColor }, style]}>
      {source ? (
        <Image source={source} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
      ) : (
        <EventArtwork artworkKey={artworkKey} style={StyleSheet.absoluteFillObject} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
  },
});
