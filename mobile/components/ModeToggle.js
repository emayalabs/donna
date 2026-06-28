import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useApp } from '../context/AppContext';

const MODES = [
  { key: 'voice', label: 'Voice', icon: 'mic' },
  { key: 'chat', label: 'Chat', icon: 'chatbubble' },
];

export default function ModeToggle({ value, onChange }) {
  const { colors } = useApp();

  return (
    <View style={[styles.track, { backgroundColor: colors.base300 }]}>
      {MODES.map((mode) => {
        const isActive = value === mode.key;
        return (
          <TouchableOpacity
            key={mode.key}
            style={[
              styles.segment,
              isActive && { backgroundColor: colors.primary },
            ]}
            activeOpacity={0.8}
            onPress={() => onChange(mode.key)}
          >
            <Ionicons
              name={isActive ? mode.icon : `${mode.icon}-outline`}
              size={16}
              color={isActive ? '#FFFFFF' : colors.neutralContent}
            />
            <Text
              style={[
                styles.label,
                { color: isActive ? '#FFFFFF' : colors.neutralContent },
              ]}
            >
              {mode.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    borderRadius: 22,
    padding: 4,
    alignSelf: 'center',
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
    letterSpacing: 0.2,
  },
});
