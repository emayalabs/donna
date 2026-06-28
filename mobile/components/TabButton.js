import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useApp } from '../context/AppContext';

export default function TabButton({ label, iconName, isActive, onPress }) {
  const { colors } = useApp();

  const resolvedIconName = isActive ? iconName : `${iconName}-outline`;
  const tintColor = isActive ? colors.primary : colors.neutralContent;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconWrapper}>
        <Ionicons
          name={resolvedIconName}
          size={24}
          color={tintColor}
        />
      </View>
      
      <Text 
        style={[
          styles.label, 
          { color: tintColor }
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 26,
    marginBottom: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
});
