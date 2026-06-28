import React, { useRef, useEffect } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { useMultibandTrackVolume } from '@livekit/react-native';
import { useApp } from '../context/AppContext';

const NUM_BARS = 7;
const MIN_H = 4;
const MAX_H = 32;
const SPRING = { tension: 180, friction: 14, useNativeDriver: false };

export default function WaveformVisualizer({ isActive, trackRef }) {
  const { colors } = useApp();
  const barAnims = useRef(
    Array.from({ length: NUM_BARS }, () => new Animated.Value(MIN_H))
  ).current;

  const magnitudes = useMultibandTrackVolume(trackRef, { bands: NUM_BARS, updateInterval: 40 });

  useEffect(() => {
    barAnims.forEach((anim, i) => {
      const level = magnitudes?.[i] ?? 0;
      const targetH = isActive
        ? MIN_H + Math.max(level, 0) * (MAX_H - MIN_H)
        : MIN_H;
      Animated.spring(anim, { toValue: targetH, ...SPRING }).start();
    });
  }, [isActive, magnitudes]);

  return (
    <View style={styles.container}>
      {barAnims.map((anim, i) => (
        <Animated.View
          key={i}
          style={[styles.bar, { height: anim, backgroundColor: colors.primary }]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: MAX_H + 4,
  },
  bar: {
    width: 3,
    borderRadius: 2,
    marginHorizontal: 2,
  },
});
