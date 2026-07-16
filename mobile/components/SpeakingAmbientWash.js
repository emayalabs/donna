import React, { useEffect, useMemo, useRef } from "react";
import { Animated, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useApp } from "../context/AppContext";

function hexToRgba(hex, alpha) {
  if (typeof hex !== "string" || !hex) {
    return `rgba(139, 92, 246, ${alpha})`;
  }
  const raw = hex.replace("#", "");
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) {
    return `rgba(139, 92, 246, ${alpha})`;
  }
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function SpeakingAmbientWash({
  active,
  color,
  heightRatio = 0.5,
}) {
  const { themeName, colors } = useApp();
  const washColor = color || colors?.primary || "#8B5CF6";
  const opacity = useRef(new Animated.Value(0)).current;
  const isDark = themeName === "dark";
  const peak = isDark ? 0.85 : 0.7;

  const gradientColors = useMemo(() => {
    const a = isDark
      ? [0, 0.18, 0.1, 0]
      : [0, 0.1, 0.06, 0];
    return [
      hexToRgba(washColor, a[0]),
      hexToRgba(washColor, a[1]),
      hexToRgba(washColor, a[2]),
      hexToRgba(washColor, a[3]),
    ];
  }, [washColor, isDark]);

  useEffect(() => {
    let cancelled = false;
    let loop;

    if (active) {
      Animated.timing(opacity, {
        toValue: peak,
        duration: 450,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (!finished || cancelled) return;
        loop = Animated.loop(
          Animated.sequence([
            Animated.timing(opacity, {
              toValue: peak * 0.75,
              duration: 1200,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: peak,
              duration: 1200,
              useNativeDriver: true,
            }),
          ]),
        );
        loop.start();
      });
    } else {
      opacity.stopAnimation();
      Animated.timing(opacity, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }).start();
    }

    return () => {
      cancelled = true;
      if (loop) loop.stop();
      opacity.stopAnimation();
    };
  }, [active, peak, opacity]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.wash,
        {
          height: `${Math.round(heightRatio * 100)}%`,
          opacity,
        },
      ]}
    >
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.35, 0.65, 1]}
        start={{ x: 0.5, y: 1 }}
        end={{ x: 0.5, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wash: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
});
