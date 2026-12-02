import React, { useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import EventArtwork from './EventArtwork';

export default function EventImage({
  source,
  artworkKey = 'band_hands',
  fallbackColor = '#5669FF',
  style,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.wrapper, { backgroundColor: fallbackColor }, style]}>
      {source && !failed ? (
        <Image
          source={source}
          style={styles.fullSize}
          resizeMode="cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <EventArtwork artworkKey={artworkKey} style={styles.fullSize} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    position: 'relative',
  },
  fullSize: {
    width: '100%',
    height: '100%',
  },
});
